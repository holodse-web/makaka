(()=>{var en=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var mg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function of(i,e){return(i%e+e)%e}function gg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xg(i,e,t){return i!==e?(t-i)/(e-i):0}function aa(i,e,t){return(1-t)*i+t*e}function _g(i,e,t,n){return aa(i,e,1-Math.exp(-t*n))}function yg(i,e=1){return e-Math.abs(of(i,e*2)-e)}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sg(i,e){return i+Math.random()*(e-i)}function wg(i){return i*(.5-Math.random())}function Tg(i){i!==void 0&&(zd=i);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eg(i){return i*oa}function Ag(i){return i*xr}function Rg(i){return(i&i-1)===0&&i!==0}function Cg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ig(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function cf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hm(){let i=po("canvas");return i.style.display="block",i}function mo(i){i in Vd||(Vd[i]=!0,console.warn(i))}function fm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lg(){let i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function th(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),c=e.dot(lr),l=t.dot(lr),u=n.dot(lr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Xg(i,e,t,n,s,r,o,a){let c;if(e.side===Wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;Ac.copy(a),Ac.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ac);return l<t.near||l>t.far?null:{distance:l,point:Ac.clone(),object:i}}function Rc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Sc),i.getVertexPosition(c,wc),i.getVertexPosition(l,Tc);let u=Xg(i,e,t,n,Sc,wc,Tc,ep);if(u){let h=new q;ks.getBarycoord(ep,Sc,wc,Tc,h),s&&(u.uv=ks.getInterpolatedAttribute(s,a,c,l,h,new Re)),r&&(u.uv1=ks.getInterpolatedAttribute(r,a,c,l,h,new Re)),o&&(u.normal=ks.getInterpolatedAttribute(o,a,c,l,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};ks.getNormal(Sc,wc,Tc,f.normal),u.face=f,u.barycoord=h}return u}function Rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Rr(i[t]);for(let s in n)e[s]=n[s]}return e}function qg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}function Dc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Kc.fromBufferAttribute(a,s),Jc.fromBufferAttribute(a,r),t.distanceSqToSegment(Kc,Jc,vh,fp)>n)return;vh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vh);if(!(l<e.near||l>e.far))return{distance:l,point:fp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function gp(i,e,t,n,s,r,o){let a=Lh.distanceSqToPoint(i);if(a<t){let c=new q;Lh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function uf(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function xp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function n1(i,e){let t=1-i;return t*t*e}function i1(i,e){return 2*(1-i)*i*e}function s1(i,e){return i*i*e}function ca(i,e,t,n){return n1(i,e)+i1(i,t)+s1(i,n)}function r1(i,e){let t=1-i;return t*t*t*e}function o1(i,e){let t=1-i;return 3*t*t*i*e}function a1(i,e){return 3*(1-i)*i*i*e}function c1(i,e){return i*i*i*e}function la(i,e,t,n,s){return r1(i,e)+o1(i,t)+a1(i,n)+c1(i,s)}function l1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=mm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=p1(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return La(r,o,t,a,c,l,0),o}function mm(i,e,t,n,s){let r;if(s===T1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_p(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_p(o/n|0,i[o],i[o+1],r);return r&&To(r,r.next)&&(Na(r),r=r.next),r}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(To(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function La(i,e,t,n,s,r,o){if(!i)return;!o&&r&&y1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?h1(i,n,s,r):u1(i)){e.push(c.i,i.i,l.i),Na(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=f1(br(i),e),La(i,e,t,n,s,r,2)):o===2&&d1(i,e,t,n,s,r):La(br(i),e,t,n,s,r,1);break}}}function u1(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&ra(s,a,r,c,o,l,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ht(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),p=Dh(d,m,e,t,n),v=Dh(x,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ra(a,u,c,h,l,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&ra(a,u,c,h,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ra(a,u,c,h,l,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&ra(a,u,c,h,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function f1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!To(n,s)&&xm(n,t,t.next,s)&&Da(n,s)&&Da(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return br(t)}function d1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b1(o,a)){let c=_m(o,a);o=br(o,o.next),c=br(c,c.next),La(o,e,t,n,s,r,0),La(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function p1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=mm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(M1(l))}s.sort(m1);for(let r=0;r<s.length;r++)t=g1(s[r],t);return t}function m1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function g1(i,e){let t=x1(i,e);if(!t)return e;let n=_m(t,i);return br(n,n.next),br(t,t.next)}function x1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(To(i,t))return t;do{if(To(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&gm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Da(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&_1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function _1(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function y1(i,e,t,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,v1(s)}function v1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function M1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ra(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&gm(i,e,t,n,s,r,o,a)}function b1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!S1(i,e)&&(Da(i,e)&&Da(e,i)&&w1(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||To(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function To(i,e){return i.x===e.x&&i.y===e.y}function xm(i,e,t,n){let s=Bc(Ht(i,e,t)),r=Bc(Ht(i,e,n)),o=Bc(Ht(t,n,i)),a=Bc(Ht(t,n,e));return!!(s!==r&&o!==a||s===0&&Oc(i,t,e)||r===0&&Oc(i,n,e)||o===0&&Oc(t,i,n)||a===0&&Oc(t,e,n))}function Oc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bc(i){return i>0?1:i<0?-1:0}function S1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Da(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function w1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _m(i,e){let t=Nh(i.i,i.x,i.y),n=Nh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _p(i,e,t,n){let s=Nh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function yp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function A1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function R1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function zc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function C1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function I1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function ym(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function P1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return Oa;case"quaternion":return Xi;case"bool":case"boolean":return ys;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function L1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=P1(i.type);if(i.times===void 0){let t=[],n=[];ym(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function df(i,e,t,n){let s=V1(n);switch(t){case $h:return i*e;case wl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case ef:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case Jl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eu:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V1(i){switch(i){case Li:case Zh:return{byteLength:1,components:1};case Io:case Kh:case Po:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case Ys:case Ml:case mi:return{byteLength:4,components:1};case Jh:case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Tp,Vh,Ep,Hh,ul,Zi,si,Wn,nn,bs,dr,Gh,Wh,Xh,Ap,Vs,Rp,Cp,Ip,Pp,Lp,Dp,Np,Up,Vc,Hc,Fp,Op,Bp,zp,kp,Vp,Hp,Gp,Wp,hl,fl,dl,pr,pl,ml,gl,xl,qh,Xp,qp,Ss,Yp,Zp,Kp,Jp,jp,$p,Qp,Ah,em,Yh,Tr,Er,_l,yl,Xa,Hs,zi,ho,un,vl,Ar,Vn,Co,Pi,Li,Zh,Kh,Io,Ml,Ys,mi,Po,bl,Sl,Lo,Jh,jh,$h,Qh,ai,fo,Do,wl,Tl,ef,El,Al,qa,Ya,Za,Ka,Rl,Cl,Il,Pl,Ll,Dl,Nl,Ul,Fl,Ol,Bl,zl,kl,Vl,Hl,Gl,Wl,Xl,ql,Yl,Zl,Kl,Jl,jl,$l,Ql,eu,tu,mr,gr,kc,Rh,Ch,Ih,tm,tf,Ja,No,nm,nu,nf,im,ws,ln,An,ua,Ot,fr,Ph,sm,rm,om,sf,am,cm,lm,um,Gc,rf,Ai,ha,ps,Dn,zd,oa,xr,af,Re,bn,q,ju,kd,ot,$u,Vd,Hd,Gd,yt,Jr,Wc,Dg,go,Ng,eh,hn,mt,Xc,Hi,fa,qc,Hn,as,Si,dc,jr,$r,Qr,Ns,Us,cr,jo,pc,mc,lr,Ug,$o,nh,jn,cs,ih,gc,Fs,sh,xc,rh,_r,it,eo,wi,Fg,Og,Os,_c,ni,Wd,Xd,ri,da,Bg,qd,to,ls,yc,Qo,zg,kg,Yd,Zd,Kd,Jd,Vg,no,oh,zt,Ti,us,ah,hs,io,so,jd,ch,lh,uh,hh,fh,dh,ks,dm,Bs,vc,et,Nn,Hg,Gn,Rn,tn,Mc,Gg,Xt,pa,ma,wt,Wg,fi,mh,ro,ii,ea,vn,Wt,$d,ur,bc,Qd,Sc,wc,Tc,gh,Ec,ep,Ac,Lt,Gs,pm,Yg,Zg,Cn,ga,zs,tp,np,Mn,oo,ao,Yc,xa,Zc,Gt,Kg,xo,yr,_o,kn,yo,ip,sp,rp,Jg,op,Cc,xh,ap,_h,vr,vo,_a,cp,jg,ya,Gi,co,lp,Ic,up,$g,ta,na,ms,yh,Qg,e1,Bi,hr,t1,Pc,Mo,bo,Kc,Jc,hp,ia,Lc,vh,fp,Mr,dp,pp,va,Ma,So,mp,Lh,Nc,Uc,ba,Sa,wa,Ta,Ws,oi,wo,jc,Fc,Mh,bh,Sh,gs,Ea,$c,Aa,Qc,Ra,Ca,Ia,el,tl,Pa,xs,Uh,ki,Ua,E1,pi,Eo,Ri,Xs,Fa,Ci,$n,Ao,nl,_s,il,sl,rl,Qn,ys,Oa,Wi,ol,Xi,vs,qi,Ba,Vi,al,vm,Yi,fs,Fh,Ro,lo,cl,za,Sr,wr,wh,bp,Sp,ka,Oh,Va,wp,sa,Th,Bh,Ha,Ii,zh,qs,Ms,Ga,Eh,Wa,ll,hf,D1,ff,N1,U1,F1,O1,B1,z1,k1,kh,Bt,$M,pf=en(()=>{Tp=0,Vh=1,Ep=2,Hh=1,ul=2,Zi=3,si=0,Wn=1,nn=2,bs=0,dr=1,Gh=2,Wh=3,Xh=4,Ap=5,Vs=100,Rp=101,Cp=102,Ip=103,Pp=104,Lp=200,Dp=201,Np=202,Up=203,Vc=204,Hc=205,Fp=206,Op=207,Bp=208,zp=209,kp=210,Vp=211,Hp=212,Gp=213,Wp=214,hl=0,fl=1,dl=2,pr=3,pl=4,ml=5,gl=6,xl=7,qh=0,Xp=1,qp=2,Ss=0,Yp=1,Zp=2,Kp=3,Jp=4,jp=5,$p=6,Qp=7,Ah="attached",em="detached",Yh=300,Tr=301,Er=302,_l=303,yl=304,Xa=306,Hs=1e3,zi=1001,ho=1002,un=1003,vl=1004,Ar=1005,Vn=1006,Co=1007,Pi=1008,Li=1009,Zh=1010,Kh=1011,Io=1012,Ml=1013,Ys=1014,mi=1015,Po=1016,bl=1017,Sl=1018,Lo=1020,Jh=35902,jh=35899,$h=1021,Qh=1022,ai=1023,fo=1026,Do=1027,wl=1028,Tl=1029,ef=1030,El=1031,Al=1033,qa=33776,Ya=33777,Za=33778,Ka=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Vl=37814,Hl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Kl=36492,Jl=36494,jl=36495,$l=36283,Ql=36284,eu=36285,tu=36286,mr=2300,gr=2301,kc=2302,Rh=2400,Ch=2401,Ih=2402,tm=2500,tf=0,Ja=1,No=2,nm=3200,nu=3201,nf=0,im=1,ws="",ln="srgb",An="srgb-linear",ua="linear",Ot="srgb",fr=7680,Ph=519,sm=512,rm=513,om=514,sf=515,am=516,cm=517,lm=518,um=519,Gc=35044,rf="300 es",Ai=2e3,ha=2001,ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,oa=Math.PI/180,xr=180/Math.PI;af={DEG2RAD:oa,RAD2DEG:xr,generateUUID:di,clamp:ht,euclideanModulo:of,mapLinear:gg,inverseLerp:xg,lerp:aa,damp:_g,pingpong:yg,smoothstep:vg,smootherstep:Mg,randInt:bg,randFloat:Sg,randFloatSpread:wg,seededRandom:Tg,degToRad:Eg,radToDeg:Ag,isPowerOfTwo:Rg,ceilPowerOfTwo:Cg,floorPowerOfTwo:Ig,setQuaternionFromProperEuler:Pg,normalize:Ft,denormalize:Ei},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,p*v);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w}let _=a*v;if(c=c*g+f*_,l=l*g+d*_,u=u*g+m*_,h=h*g+x*_,g===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ju=new q,kd=new bn,ot=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],_=s[7],w=s[2],E=s[5],T=s[8];return r[0]=o*x+a*v+c*w,r[3]=o*g+a*y+c*E,r[6]=o*p+a*_+c*T,r[1]=l*x+u*v+h*w,r[4]=l*g+u*y+h*E,r[7]=l*p+u*_+h*T,r[2]=f*x+d*v+m*w,r[5]=f*g+d*y+m*E,r[8]=f*p+d*_+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($u.makeScale(e,t)),this}rotate(e){return this.premultiply($u.makeRotation(-e)),this}translate(e,t){return this.premultiply($u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$u=new ot;Vd={};Hd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);yt=Lg();Wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Jr===void 0&&(Jr=po("canvas")),Jr.width=e.width,Jr.height=e.height;let s=Jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dg=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qu(s[o].image)):r.push(Qu(s[o]))}else r=Qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Ng=0,eh=new q,hn=class i extends ps{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zi,s=zi,r=Vn,o=Pi,a=ai,c=Li,l=i.DEFAULT_ANISOTROPY,u=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=di(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Yh;hn.DEFAULT_ANISOTROPY=1;mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,w=(p+1)/2,E=(u+f)/4,T=(h+x)/4,I=(m+g)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=T/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends ps{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new hn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qc=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),pc.subVectors(this.max,jo),jr.subVectors(e.a,jo),$r.subVectors(e.b,jo),Qr.subVectors(e.c,jo),Ns.subVectors($r,jr),Us.subVectors(Qr,$r),cr.subVectors(jr,Qr);let t=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-cr.z,cr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,cr.z,0,-cr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-cr.y,cr.x,0];return!th(t,jr,$r,Qr,pc)||(t=[1,0,0,0,1,0,0,0,1],!th(t,jr,$r,Qr,pc))?!1:(mc.crossVectors(Ns,Us),t=[mc.x,mc.y,mc.z],th(t,jr,$r,Qr,pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new q,new q,new q,new q,new q,new q,new q,new q],Si=new q,dc=new Hn,jr=new q,$r=new q,Qr=new q,Ns=new q,Us=new q,cr=new q,jo=new q,pc=new q,mc=new q,lr=new q;Ug=new Hn,$o=new q,nh=new q,jn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ug.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(nh)),this.expandByPoint($o.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cs=new q,ih=new q,gc=new q,Fs=new q,sh=new q,xc=new q,rh=new q,_r=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ih.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(ih);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gc),a=Fs.dot(this.direction),c=-Fs.dot(gc),l=Fs.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ih).addScaledVector(gc,f),d}intersectSphere(e,t){cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){sh.subVectors(t,e),xc.subVectors(n,e),rh.crossVectors(sh,xc);let o=this.direction.dot(rh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fs.subVectors(this.origin,e);let c=a*this.direction.dot(xc.crossVectors(Fs,xc));if(c<0)return null;let l=a*this.direction.dot(sh.cross(Fs));if(l<0||c+l>o)return null;let u=-a*Fs.dot(rh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,m,x,g)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/eo.setFromMatrixColumn(e,0).length(),r=1/eo.setFromMatrixColumn(e,1).length(),o=1/eo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,Og)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Os.crossVectors(n,ni),Os.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Os.crossVectors(n,ni)),Os.normalize(),_c.crossVectors(ni,Os),s[0]=Os.x,s[4]=_c.x,s[8]=ni.x,s[1]=Os.y,s[5]=_c.y,s[9]=ni.y,s[2]=Os.z,s[6]=_c.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],_=n[11],w=n[15],E=s[0],T=s[4],I=s[8],M=s[12],b=s[1],R=s[5],k=s[9],F=s[13],O=s[2],B=s[6],V=s[10],J=s[14],D=s[3],Y=s[7],ee=s[11],ae=s[15];return r[0]=o*E+a*b+c*O+l*D,r[4]=o*T+a*R+c*B+l*Y,r[8]=o*I+a*k+c*V+l*ee,r[12]=o*M+a*F+c*J+l*ae,r[1]=u*E+h*b+f*O+d*D,r[5]=u*T+h*R+f*B+d*Y,r[9]=u*I+h*k+f*V+d*ee,r[13]=u*M+h*F+f*J+d*ae,r[2]=m*E+x*b+g*O+p*D,r[6]=m*T+x*R+g*B+p*Y,r[10]=m*I+x*k+g*V+p*ee,r[14]=m*M+x*F+g*J+p*ae,r[3]=v*E+y*b+_*O+w*D,r[7]=v*T+y*R+_*B+w*Y,r[11]=v*I+y*k+_*V+w*ee,r[15]=v*M+y*F+_*J+w*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=h*g*l-x*f*l+x*c*d-a*g*d-h*c*p+a*f*p,y=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,_=u*x*l-m*h*l+m*a*d-o*x*d-u*a*p+o*h*p,w=m*h*c-u*x*c-m*a*f+o*x*f+u*a*g-o*h*g,E=t*v+n*y+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=v*T,e[1]=(x*f*r-h*g*r-x*s*d+n*g*d+h*s*p-n*f*p)*T,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*T,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=y*T,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*T,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*T,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=_*T,e[9]=(m*h*r-u*x*r-m*n*d+t*x*d+u*n*p-t*h*p)*T,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=w*T,e[13]=(u*x*s-m*h*s+m*n*f-t*x*f-u*n*g+t*h*g)*T,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*T,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,v=c*l,y=c*u,_=c*h,w=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+_)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+y)*T,s[9]=(g-v)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=eo.set(s[0],s[1],s[2]).length(),o=eo.set(s[4],s[5],s[6]).length(),a=eo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);let l=1/r,u=1/o,h=1/a;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ai,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Ai)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ha)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Ai)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ha)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},eo=new q,wi=new it,Fg=new q(0,0,0),Og=new q(1,1,1),Os=new q,_c=new q,ni=new q,Wd=new it,Xd=new bn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bg=0,qd=new q,to=new bn,ls=new it,yc=new q,Qo=new q,zg=new q,kg=new bn,Yd=new q(1,0,0),Zd=new q(0,1,0),Kd=new q(0,0,1),Jd={type:"added"},Vg={type:"removed"},no={type:"childadded",child:null},oh={type:"childremoved",child:null},zt=class i extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new ri,n=new bn,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new ot}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Kd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yc.copy(e):yc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Qo,yc,this.up):ls.lookAt(yc,Qo,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),to.setFromRotationMatrix(ls),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),no.child=e,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new q(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ti=new q,us=new q,ah=new q,hs=new q,io=new q,so=new q,jd=new q,ch=new q,lh=new q,uh=new q,hh=new mt,fh=new mt,dh=new mt,ks=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),us.subVectors(n,t),ah.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(us),c=Ti.dot(ah),l=us.dot(us),u=us.dot(ah),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hs.x),c.addScaledVector(o,hs.y),c.addScaledVector(a,hs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return hh.setScalar(0),fh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),us.subVectors(e,t),Ti.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ti.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;io.subVectors(s,n),so.subVectors(r,n),ch.subVectors(e,n);let c=io.dot(ch),l=so.dot(ch);if(c<=0&&l<=0)return t.copy(n);lh.subVectors(e,s);let u=io.dot(lh),h=so.dot(lh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(io,o);uh.subVectors(e,r);let d=io.dot(uh),m=so.dot(uh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(so,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return jd.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(jd,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(io,o).addScaledVector(so,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},vc={h:0,s:0,l:0};et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=of(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ph(o,r,e+1/3),this.g=ph(o,r,e),this.b=ph(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return yt.workingToColorSpace(Nn.copy(this),e),Math.round(ht(Nn.r*255,0,255))*65536+Math.round(ht(Nn.g*255,0,255))*256+Math.round(ht(Nn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ln){yt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(vc);let n=aa(Bs.h,vc.h,t),s=aa(Bs.s,vc.s,t),r=aa(Bs.l,vc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new et;et.NAMES=dm;Hg=0,Gn=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=di(),this.name="",this.type="Material",this.blending=dr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hc&&(n.blendDst=this.blendDst),this.blendEquation!==Vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rn=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tn=new q,Mc=new Re,Gg=0,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mc.fromBufferAttribute(this,t),Mc.applyMatrix3(e),this.setXY(t,Mc.x,Mc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gc&&(e.usage=this.usage),e}},pa=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ma=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},wt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wg=0,fi=new it,mh=new zt,ro=new q,ii=new Hn,ea=new Hn,vn=new q,Wt=class i extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cf(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ii.min,ea.min),ii.expandByPoint(vn),vn.addVectors(ii.max,ea.max),ii.expandByPoint(vn)):(ii.expandByPoint(ea.min),ii.expandByPoint(ea.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(ro.fromBufferAttribute(e,l),vn.add(ro)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new q,c[I]=new q;let l=new q,u=new q,h=new q,f=new Re,d=new Re,m=new Re,x=new q,g=new q;function p(I,M,b){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),a[I].add(x),a[M].add(x),a[b].add(x),c[I].add(g),c[M].add(g),c[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,M=v.length;I<M;++I){let b=v[I],R=b.start,k=b.count;for(let F=R,O=R+k;F<O;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new q,_=new q,w=new q,E=new q;function T(I){w.fromBufferAttribute(s,I),E.copy(w);let M=a[I];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(E,M);let R=_.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,M=v.length;I<M;++I){let b=v[I],R=b.start,k=b.count;for(let F=R,O=R+k;F<O;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new it,ur=new _r,bc=new jn,Qd=new q,Sc=new q,wc=new q,Tc=new q,gh=new q,Ec=new q,ep=new q,Ac=new q,Lt=class extends zt{constructor(e=new Wt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ec.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(gh.fromBufferAttribute(h,e),o?Ec.addScaledVector(gh,u):Ec.addScaledVector(gh.sub(t),u))}t.add(Ec)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),ur.copy(e.ray).recast(e.near),!(bc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(bc,Qd)===null||ur.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&($d.copy(r).invert(),ur.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let E=a.getX(_),T=a.getX(_+1),I=a.getX(_+2);s=Rc(this,p,e,n,l,u,h,E,T,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Rc(this,o,e,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let E=_,T=_+1,I=_+2;s=Rc(this,p,e,n,l,u,h,E,T,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,_=g+2;s=Rc(this,o,e,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Gs=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function m(x,g,p,v,y,_,w,E,T,I,M){let b=_/T,R=w/I,k=_/2,F=w/2,O=E/2,B=T+1,V=I+1,J=0,D=0,Y=new q;for(let ee=0;ee<V;ee++){let ae=ee*R-F;for(let ge=0;ge<B;ge++){let _e=ge*b-k;Y[x]=_e*v,Y[g]=ae*y,Y[p]=O,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[p]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(ge/T),h.push(1-ee/I),J+=1}}for(let ee=0;ee<I;ee++)for(let ae=0;ae<T;ae++){let ge=f+ae+B*ee,_e=f+ae+B*(ee+1),ye=f+(ae+1)+B*(ee+1),z=f+(ae+1)+B*ee;c.push(ge,_e,z),c.push(_e,ye,z),D+=6}a.addGroup(d,D,M),d+=D,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};pm={clone:Rr,merge:Un},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ga=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new q,tp=new Re,np=new Re,Mn=class extends ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,tp,np),t.subVectors(np,tp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oo=-90,ao=1,Yc=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(oo,ao,e,t);s.layers=this.layers,this.add(s);let r=new Mn(oo,ao,e,t);r.layers=this.layers,this.add(r);let o=new Mn(oo,ao,e,t);o.layers=this.layers,this.add(o);let a=new Mn(oo,ao,e,t);a.layers=this.layers,this.add(a);let c=new Mn(oo,ao,e,t);c.layers=this.layers,this.add(c);let l=new Mn(oo,ao,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xa=class extends hn{constructor(e=[],t=Tr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zc=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gs(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:bs});r.uniforms.tEquirect.value=t;let o=new Lt(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Vn),new Yc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yr=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new q,yo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ip=new q,sp=new mt,rp=new mt,Jg=new q,op=new it,Cc=new q,xh=new jn,ap=new it,_h=new _r,vr=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingBox.expandByPoint(Cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingSphere.expandByPoint(Cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),e.ray.intersectsSphere(xh)!==!1&&(ap.copy(s).invert(),_h.copy(e.ray).applyMatrix4(ap),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_h)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===em?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;sp.fromBufferAttribute(s.attributes.skinIndex,e),rp.fromBufferAttribute(s.attributes.skinWeight,e),ip.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=rp.getComponent(r);if(o!==0){let a=sp.getComponent(r);op.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jg.copy(ip).applyMatrix4(op),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},vo=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_a=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=un,u=un,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cp=new it,jg=new it,ya=class i{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jg;cp.multiplyMatrices(a,t[r]),cp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _a(t,e,e,ai,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vo),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Gi=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},co=new it,lp=new it,Ic=[],up=new Hn,$g=new it,ta=new Lt,na=new jn,ms=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,co),up.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,co),na.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,co),lp.multiplyMatrices(n,co),ta.matrixWorld=lp,ta.raycast(e,Ic);for(let o=0,a=Ic.length;o<a;o++){let c=Ic[o];c.instanceId=r,c.object=this,t.push(c)}Ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(s*this.count),s,this.count,wl,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yh=new q,Qg=new q,e1=new ot,Bi=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yh.subVectors(n,t).cross(Qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e1.getNormalMatrix(e),s=this.coplanarPoint(yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new jn,t1=new Re(.5,.5),Pc=new q,Mo=class{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,p-m,w-v).normalize(),s[1].setComponents(l+o,d+u,p+m,w+v).normalize(),s[2].setComponents(l+a,d+h,p+x,w+y).normalize(),s[3].setComponents(l-a,d-h,p-x,w-y).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,p-g,w-_).normalize();else if(s[4].setComponents(l-c,d-f,p-g,w-_).normalize(),t===Ai)s[5].setComponents(l+c,d+f,p+g,w+_).normalize();else if(t===ha)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=t1.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bo=class extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kc=new q,Jc=new q,hp=new it,ia=new _r,Lc=new jn,vh=new q,fp=new q,Mr=class extends zt{constructor(e=new Wt,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kc.fromBufferAttribute(t,s-1),Jc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kc.distanceTo(Jc);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,e.ray.intersectsSphere(Lc)===!1)return;hp.copy(s).invert(),ia.copy(e.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=u.getX(x),v=u.getX(x+1),y=Dc(this,e,ia,c,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=Dc(this,e,ia,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Dc(this,e,ia,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Dc(this,e,ia,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};dp=new q,pp=new q,va=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dp.fromBufferAttribute(t,s),pp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dp.distanceTo(pp);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ma=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},So=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mp=new it,Lh=new _r,Nc=new jn,Uc=new q,ba=class extends zt{constructor(e=new Wt,t=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(s),Nc.radius+=r,e.ray.intersectsSphere(Nc)===!1)return;mp.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Uc.fromBufferAttribute(h,g),gp(Uc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Uc.fromBufferAttribute(h,m),gp(Uc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Sa=class extends hn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=un,this.minFilter=un,this.generateMipmaps=!1,this.needsUpdate=!0}},wa=class extends hn{constructor(e,t,n=Ys,s,r,o,a=un,c=un,l,u=fo,h=1){if(u!==fo&&u!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ta=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ws=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function v(){let _=new q,w=new q,E=0,T=(t-e)/n;for(let I=0;I<=r;I++){let M=[],b=I/r,R=b*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,O=F*c+a,B=Math.sin(O),V=Math.cos(O);w.x=R*B,w.y=-b*n+g,w.z=R*V,h.push(w.x,w.y,w.z),_.set(B,T,V).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-b),M.push(m++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let b=x[M][I],R=x[M+1][I],k=x[M+1][I+1],F=x[M][I+1];(e>0||M!==0)&&(u.push(b,R,F),E+=3),(t>0||M!==r-1)&&(u.push(R,k,F),E+=3)}l.addGroup(p,E,0),p+=E}function y(_){let w=m,E=new Re,T=new q,I=0,M=_===!0?e:t,b=_===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let R=m;for(let k=0;k<=s;k++){let O=k/s*c+a,B=Math.cos(O),V=Math.sin(O);T.x=M*V,T.y=g*b,T.z=M*B,h.push(T.x,T.y,T.z),f.push(0,b,0),E.x=B*.5+.5,E.y=V*.5*b+.5,d.push(E.x,E.y),m++}for(let k=0;k<s;k++){let F=w+k,O=R+k;_===!0?u.push(O,O+1,F):u.push(O+1,O,F),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Re:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],a=new q,c=new it;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wo=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jc=class extends wo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Fc=new q,Mh=new uf,bh=new uf,Sh=new uf,gs=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),l=Fc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Mh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,x,g),bh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,x,g),Sh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),bh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Sh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Mh.calc(c),bh.calc(c),Sh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ea=class extends oi{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(e,s.x,r.x,o.x,a.x),la(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends oi{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(e,s.x,r.x,o.x,a.x),la(e,s.y,r.y,o.y,a.y),la(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends oi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends oi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends oi{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends oi{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y),ca(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(xp(a,c.x,l.x,u.x,h.x),xp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},el=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:gs,CubicBezierCurve:Ea,CubicBezierCurve3:$c,EllipseCurve:wo,LineCurve:Aa,LineCurve3:Qc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Ia}),tl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new el[s.type]().fromJSON(s))}return this}},Pa=class extends tl{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Aa(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ra(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ea(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new wo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xs=class extends Pa{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pa().fromJSON(s))}return this}};Uh=class{static triangulate(e,t,n=2){return l1(e,t,n)}},ki=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yp(e),vp(n,e);let o=e.length;t.forEach(yp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,vp(n,t[c]);let a=Uh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Ua=class i extends Wt{constructor(e=new xs([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:E1,y,_=!1,w,E,T,I;p&&(y=p.getSpacedPoints(u),_=!0,f=!1,w=p.computeFrenetFrames(u,!1),E=new q,T=new q,I=new q),f||(g=0,d=0,m=0,x=0);let M=a.extractPoints(l),b=M.shape,R=M.holes;if(!ki.isClockWise(b)){b=b.reverse();for(let N=0,G=R.length;N<G;N++){let U=R[N];ki.isClockWise(U)&&(R[N]=U.reverse())}}function F(N){let U=10000000000000001e-36,j=N[0];for(let H=1;H<=N.length;H++){let le=H%N.length,X=N[le],re=X.x-j.x,me=X.y-j.y,C=re*re+me*me,S=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(j.x),Math.abs(j.y)),K=U*S*S;if(C<=K){N.splice(le,1),H--;continue}j=X}}F(b),R.forEach(F);let O=R.length,B=b;for(let N=0;N<O;N++){let G=R[N];b=b.concat(G)}function V(N,G,U){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(G,U)}let J=b.length;function D(N,G,U){let j,H,le,X=N.x-G.x,re=N.y-G.y,me=U.x-N.x,C=U.y-N.y,S=X*X+re*re,K=X*C-re*me;if(Math.abs(K)>Number.EPSILON){let ce=Math.sqrt(S),ve=Math.sqrt(me*me+C*C),ue=G.x-re/ce,Ge=G.y+X/ce,Ce=U.x-C/ve,Ve=U.y+me/ve,Fe=((Ce-ue)*C-(Ve-Ge)*me)/(X*C-re*me);j=ue+X*Fe-N.x,H=Ge+re*Fe-N.y;let he=j*j+H*H;if(he<=2)return new Re(j,H);le=Math.sqrt(he/2)}else{let ce=!1;X>Number.EPSILON?me>Number.EPSILON&&(ce=!0):X<-Number.EPSILON?me<-Number.EPSILON&&(ce=!0):Math.sign(re)===Math.sign(C)&&(ce=!0),ce?(j=-re,H=X,le=Math.sqrt(S)):(j=X,H=re,le=Math.sqrt(S/2))}return new Re(j/le,H/le)}let Y=[];for(let N=0,G=B.length,U=G-1,j=N+1;N<G;N++,U++,j++)U===G&&(U=0),j===G&&(j=0),Y[N]=D(B[N],B[U],B[j]);let ee=[],ae,ge=Y.concat();for(let N=0,G=O;N<G;N++){let U=R[N];ae=[];for(let j=0,H=U.length,le=H-1,X=j+1;j<H;j++,le++,X++)le===H&&(le=0),X===H&&(X=0),ae[j]=D(U[j],U[le],U[X]);ee.push(ae),ge=ge.concat(ae)}let _e;if(g===0)_e=ki.triangulateShape(B,R);else{let N=[],G=[];for(let U=0;U<g;U++){let j=U/g,H=d*Math.cos(j*Math.PI/2),le=m*Math.sin(j*Math.PI/2)+x;for(let X=0,re=B.length;X<re;X++){let me=V(B[X],Y[X],le);fe(me.x,me.y,-H),j===0&&N.push(me)}for(let X=0,re=O;X<re;X++){let me=R[X];ae=ee[X];let C=[];for(let S=0,K=me.length;S<K;S++){let ce=V(me[S],ae[S],le);fe(ce.x,ce.y,-H),j===0&&C.push(ce)}j===0&&G.push(C)}}_e=ki.triangulateShape(N,G)}let ye=_e.length,z=m+x;for(let N=0;N<J;N++){let G=f?V(b[N],ge[N],z):b[N];_?(T.copy(w.normals[0]).multiplyScalar(G.x),E.copy(w.binormals[0]).multiplyScalar(G.y),I.copy(y[0]).add(T).add(E),fe(I.x,I.y,I.z)):fe(G.x,G.y,0)}for(let N=1;N<=u;N++)for(let G=0;G<J;G++){let U=f?V(b[G],ge[G],z):b[G];_?(T.copy(w.normals[N]).multiplyScalar(U.x),E.copy(w.binormals[N]).multiplyScalar(U.y),I.copy(y[N]).add(T).add(E),fe(I.x,I.y,I.z)):fe(U.x,U.y,h/u*N)}for(let N=g-1;N>=0;N--){let G=N/g,U=d*Math.cos(G*Math.PI/2),j=m*Math.sin(G*Math.PI/2)+x;for(let H=0,le=B.length;H<le;H++){let X=V(B[H],Y[H],j);fe(X.x,X.y,h+U)}for(let H=0,le=R.length;H<le;H++){let X=R[H];ae=ee[H];for(let re=0,me=X.length;re<me;re++){let C=V(X[re],ae[re],j);_?fe(C.x,C.y+y[u-1].y,y[u-1].x+U):fe(C.x,C.y,h+U)}}}L(),Z();function L(){let N=s.length/3;if(f){let G=0,U=J*G;for(let j=0;j<ye;j++){let H=_e[j];te(H[2]+U,H[1]+U,H[0]+U)}G=u+g*2,U=J*G;for(let j=0;j<ye;j++){let H=_e[j];te(H[0]+U,H[1]+U,H[2]+U)}}else{for(let G=0;G<ye;G++){let U=_e[G];te(U[2],U[1],U[0])}for(let G=0;G<ye;G++){let U=_e[G];te(U[0]+J*u,U[1]+J*u,U[2]+J*u)}}n.addGroup(N,s.length/3-N,0)}function Z(){let N=s.length/3,G=0;Q(B,G),G+=B.length;for(let U=0,j=R.length;U<j;U++){let H=R[U];Q(H,G),G+=H.length}n.addGroup(N,s.length/3-N,1)}function Q(N,G){let U=N.length;for(;--U>=0;){let j=U,H=U-1;H<0&&(H=N.length-1);for(let le=0,X=u+g*2;le<X;le++){let re=J*le,me=J*(le+1),C=G+j+re,S=G+H+re,K=G+H+me,ce=G+j+me;oe(C,S,K,ce)}}}function fe(N,G,U){c.push(N),c.push(G),c.push(U)}function te(N,G,U){xe(N),xe(G),xe(U);let j=s.length/3,H=v.generateTopUV(n,s,j-3,j-2,j-1);A(H[0]),A(H[1]),A(H[2])}function oe(N,G,U,j){xe(N),xe(G),xe(j),xe(G),xe(U),xe(j);let H=s.length/3,le=v.generateSideWallUV(n,s,H-6,H-3,H-2,H-1);A(le[0]),A(le[1]),A(le[3]),A(le[1]),A(le[2]),A(le[3])}function xe(N){s.push(c[N*3+0]),s.push(c[N*3+1]),s.push(c[N*3+2])}function A(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return A1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new el[s.type]().fromJSON(s)),new i(n,e.options)}},E1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Re(r,o),new Re(a,c),new Re(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Re(o,1-c),new Re(l,1-h),new Re(f,1-m),new Re(x,1-p)]:[new Re(a,1-c),new Re(u,1-h),new Re(d,1-m),new Re(g,1-p)]}};pi=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let v=p*f-o;for(let y=0;y<l;y++){let _=y*h-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),w=v+1+l*(p+1),E=v+1+l*p;d.push(y,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Eo=class i extends Wt{constructor(e=new xs([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(r,3)),this.setAttribute("uv",new wt(o,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;ki.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];ki.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=ki.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],y=v[0]+h,_=v[1]+h,w=v[2]+h;n.push(y,_,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return R1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};Ri=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new q,f=new q,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let E=w/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(E+_,1-y),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=u[p][v+1],_=u[p][v],w=u[p+1][v],E=u[p+1][v+1];(p!==0||o>0)&&d.push(y,_,E),(p!==n-1||c<Math.PI)&&d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xs=class i extends Wt{constructor(e=new Ca(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,c=new q,l=new Re,u=new q,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),p()}function g(y){u=e.getPointAt(y/t,u);let _=o.normals[y],w=o.binormals[y];for(let E=0;E<=s;E++){let T=E/s*Math.PI*2,I=Math.sin(T),M=-Math.cos(T);c.x=M*_.x+I*w.x,c.y=M*_.y+I*w.y,c.z=M*_.z+I*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),E=(s+1)*y+(_-1),T=(s+1)*y+_,I=(s+1)*(y-1)+_;m.push(w,E,I),m.push(E,T,I)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new el[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fa=class extends Gn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new et(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Ci=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$n=class extends Ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ao=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};_s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,a=2*t-n;break;case Ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ch:o=e,c=2*n-t;break;case Ih:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+v*o[l+w]+y*o[c+w]+_*o[h+w];return r}},sl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},rl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zc(t,this.TimeBufferType),this.values=zc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zc(e.times,Array),values:zc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&C1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=gr;ys=class extends Qn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=mr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;Oa=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="color";Wi=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="number";ol=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xi=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;vs=class extends Qn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=mr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};qi.prototype.ValueTypeName="vector";Ba=class{constructor(e="",t=-1,n=[],s=tm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(L1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=I1(c);c=Mp(c,1,u),l=Mp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Wi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,x){if(d.length!==0){let g=[],p=[];ym(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let v=0;v!==f[m].morphTargets.length;++v){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Wi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(qi,d+".position",f,"pos",s),n(Xi,d+".quaternion",f,"rot",s),n(qi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},al=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vm=new al,Yi=class{constructor(e){this.manager=e!==void 0?e:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";fs={},Fh=class extends Error{constructor(e,t){super(e),this.response=t}},Ro=class extends Yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:n,onError:s});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=fs[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){v();function v(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,T=u.length;E<T;E++){let I=u[E];I.onProgress&&I.onProgress(w)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Fh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Vi.add(`file:${e}`,l);let u=fs[e];delete fs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=fs[e];if(u===void 0)throw this.manager.itemError(e),l;delete fs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lo=new WeakMap,cl=class extends Yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=lo.get(o);h===void 0&&(h=[],lo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=po("img");function c(){u(),t&&t(this);let h=lo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}lo.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Vi.remove(`image:${e}`);let f=lo.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}lo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Vi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},za=class extends Yi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new cl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wr=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wh=new it,bp=new q,Sp=new q,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oh=class extends ka{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Va=class extends Sr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Oh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wp=new it,sa=new q,Th=new q,Bh=class extends ka{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),Th.copy(n.position),Th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Th),n.updateMatrixWorld(),s.makeTranslation(-sa.x,-sa.y,-sa.z),wp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wp,n.coordinateSystem,n.reversedDepth)}},Ha=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ii=class extends ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends ka{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ms=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ga=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Eh=new WeakMap,Wa=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Eh.has(o)===!0)s&&s(Eh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Eh.set(c,l),Vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Vi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ll=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},hf="\\[\\]\\.:\\/",D1=new RegExp("["+hf+"]","g"),ff="[^"+hf+"]",N1="[^"+hf.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",ff),F1=/(WCOD+)?/.source.replace("WCOD",N1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),z1=new RegExp("^"+U1+F1+O1+B1+"$"),k1=["material","materials","bones","map"],kh=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D1,"")}static parseTrackName(e){let t=z1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=kh;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];$M=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Wm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function G1(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function wy(i,e,t,n,s,r,o){let a=new et(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,w=m(y);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let w=m(_);w&&(w.isCubeTexture||w.mapping===Xa)?(u===void 0&&(u=new Lt(new Gs(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Rr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Cr.copy(_.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(Cr)),u.material.toneMapped=yt.getTransfer(w.colorSpace)!==Ot,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Lt(new pi(2,2),new Cn({name:"BackgroundMaterial",uniforms:Rr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=yt.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(iu,lf(i)),n.buffers.color.setClear(iu.r,iu.g,iu.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:v}}function Ty(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,R,k,F,O){let B=!1,V=h(F,k,R);r!==V&&(r=V,l(r.object)),B=d(b,F,k,O),B&&m(b,F,k,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(b,R,k,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,R,k){let F=k.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let B=O[R.id];B===void 0&&(B={},O[R.id]=B);let V=B[F];return V===void 0&&(V=f(c()),B[F]=V),V}function f(b){let R=[],k=[],F=[];for(let O=0;O<t;O++)R[O]=0,k[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,R,k,F){let O=r.attributes,B=R.attributes,V=0,J=k.getAttributes();for(let D in J)if(J[D].location>=0){let ee=O[D],ae=B[D];if(ae===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),ee===void 0||ee.attribute!==ae||ae&&ee.data!==ae.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(b,R,k,F){let O={},B=R.attributes,V=0,J=k.getAttributes();for(let D in J)if(J[D].location>=0){let ee=B[D];ee===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor));let ae={};ae.attribute=ee,ee&&ee.data&&(ae.data=ee.data),O[D]=ae,V++}r.attributes=O,r.attributesNum=V,r.index=F}function x(){let b=r.newAttributes;for(let R=0,k=b.length;R<k;R++)b[R]=0}function g(b){p(b,0)}function p(b,R){let k=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;k[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),O[b]!==R&&(i.vertexAttribDivisor(b,R),O[b]=R)}function v(){let b=r.newAttributes,R=r.enabledAttributes;for(let k=0,F=R.length;k<F;k++)R[k]!==b[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function y(b,R,k,F,O,B,V){V===!0?i.vertexAttribIPointer(b,R,k,O,B):i.vertexAttribPointer(b,R,k,F,O,B)}function _(b,R,k,F){x();let O=F.attributes,B=k.getAttributes(),V=R.defaultAttributeValues;for(let J in B){let D=B[J];if(D.location>=0){let Y=O[J];if(Y===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){let ee=Y.normalized,ae=Y.itemSize,ge=e.get(Y);if(ge===void 0)continue;let _e=ge.buffer,ye=ge.type,z=ge.bytesPerElement,L=ye===i.INT||ye===i.UNSIGNED_INT||Y.gpuType===Ml;if(Y.isInterleavedBufferAttribute){let Z=Y.data,Q=Z.stride,fe=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let te=0;te<D.locationSize;te++)p(D.location+te,Z.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let te=0;te<D.locationSize;te++)g(D.location+te);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let te=0;te<D.locationSize;te++)y(D.location+te,ae/D.locationSize,ye,ee,Q*z,(fe+ae/D.locationSize*te)*z,L)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<D.locationSize;Z++)p(D.location+Z,Y.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<D.locationSize;Z++)g(D.location+Z);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Z=0;Z<D.locationSize;Z++)y(D.location+Z,ae/D.locationSize,ye,ee,ae*z,ae/D.locationSize*Z*z,L)}}else if(V!==void 0){let ee=V[J];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(D.location,ee);break;case 3:i.vertexAttrib3fv(D.location,ee);break;case 4:i.vertexAttrib4fv(D.location,ee);break;default:i.vertexAttrib1fv(D.location,ee)}}}}v()}function w(){I();for(let b in n){let R=n[b];for(let k in R){let F=R[k];for(let O in F)u(F[O].object),delete F[O];delete R[k]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let k in R){let F=R[k];for(let O in F)u(F[O].object),delete F[O];delete R[k]}delete n[b.id]}function T(b){for(let R in n){let k=n[R];if(k[b.id]===void 0)continue;let F=k[b.id];for(let O in F)u(F[O].object),delete F[O];delete k[b.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Ey(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ai&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===Po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Li&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mi&&!I)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Ry(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bi,a=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=u(m,f,y,d);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Cy(i){let e=new WeakMap;function t(o,a){return a===_l?o.mapping=Tr:a===yl&&(o.mapping=Er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_l||a===yl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Zc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Py(i){let e=[],t=[],n=[],s=i,r=i-Fo+1+Mm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Fo?c=Mm[o-i+Fo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,I=E>2?0:-1,M=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];v.set(M,x*m*E),y.set(f,g*m*E);let b=[E,E,E,E,E,E];_.set(b,p*m*E)}let w=new Wt;w.setAttribute("position",new Xt(v,x)),w.setAttribute("uv",new Xt(y,g)),w.setAttribute("faceIndex",new Xt(_,p)),e.push(w),s>Fo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wm(i,e,t){let n=new Hi(i,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function su(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ly(i,e,t){let n=new Float32Array(Lr),s=new q(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Tm(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Em(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Cf(){return`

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
	`}function Dy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_l||c===yl,u=c===Tr||c===Er;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ou(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new ou(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ny(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uy(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],E=v[y+1],T=v[y+2];f.push(w,E,E,T,T,w)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,E=y+1,T=y+2;f.push(w,E,E,T,T,w)}}else return;let g=new(cf(f)?ma:pa)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Fy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function By(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*w*4*h),T=new fa(E,_,w,h);T.type=mi,T.needsUpdate=!0;let I=y*4;for(let b=0;b<h;b++){let R=g[b],k=p[b],F=v[b],O=_*w*4*b;for(let B=0;B<R.count;B++){let V=B*I;d===!0&&(s.fromBufferAttribute(R,B),E[O+V+0]=s.x,E[O+V+1]=s.y,E[O+V+2]=s.z,E[O+V+3]=0),m===!0&&(s.fromBufferAttribute(k,B),E[O+V+4]=s.x,E[O+V+5]=s.y,E[O+V+6]=s.z,E[O+V+7]=0),x===!0&&(s.fromBufferAttribute(F,B),E[O+V+8]=s.x,E[O+V+9]=s.y,E[O+V+10]=s.z,E[O+V+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new Re(_,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function Bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cu(i,e){let t=Cm[e];t===void 0&&(t=new Int32Array(e),Cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Lm.set(n),i.uniformMatrix2fv(this.addr,!1,Lm),dn(t,n)}}function Xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Pm.set(n),i.uniformMatrix3fv(this.addr,!1,Pm),dn(t,n)}}function qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Im.set(n),i.uniformMatrix4fv(this.addr,!1,Im),dn(t,n)}}function Yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Am.compareFunction=sf,r=Am):r=Xm,t.setTexture2D(e||r,s)}function nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ym,s)}function iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zm,s)}function sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qm,s)}function rv(i){switch(i){case 5126:return ky;case 35664:return Vy;case 35665:return Hy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return Zy;case 35668:case 35672:return Ky;case 35669:case 35673:return Jy;case 5125:return jy;case 36294:return $y;case 36295:return Qy;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function ov(i,e){i.uniform1fv(this.addr,e)}function av(i,e){let t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function cv(i,e){let t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function lv(i,e){let t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function uv(i,e){let t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hv(i,e){let t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fv(i,e){let t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dv(i,e){i.uniform1iv(this.addr,e)}function pv(i,e){i.uniform2iv(this.addr,e)}function mv(i,e){i.uniform3iv(this.addr,e)}function gv(i,e){i.uniform4iv(this.addr,e)}function xv(i,e){i.uniform1uiv(this.addr,e)}function _v(i,e){i.uniform2uiv(this.addr,e)}function yv(i,e){i.uniform3uiv(this.addr,e)}function vv(i,e){i.uniform4uiv(this.addr,e)}function Mv(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xm,r[o])}function bv(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ym,r[o])}function Sv(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zm,r[o])}function wv(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qm,r[o])}function Tv(i){switch(i){case 5126:return ov;case 35664:return av;case 35665:return cv;case 35666:return lv;case 35674:return uv;case 35675:return hv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return _v;case 36295:return yv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return wv}}function Dm(i,e){i.seq.push(e),i.map[e.id]=e}function Ev(i,e,t){let n=i.name,s=n.length;for(vf.lastIndex=0;;){let r=vf.exec(n),o=vf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dm(t,l===void 0?new Mf(a,i,e):new bf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Sf(a),Dm(t,h)),t=h}}}function Nm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Cv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Iv(i){yt._getMatrix(Um,yt.workingColorSpace,i);let e=`mat3( ${Um.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cv(i.getShaderSource(e),a)}else return r}function Pv(i,e){let t=Iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lv(i,e){let t;switch(e){case Yp:t="Linear";break;case Zp:t="Reinhard";break;case Kp:t="Cineon";break;case Jp:t="ACESFilmic";break;case $p:t="AgX";break;case Qp:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Dv(){yt.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ja(i){return i!==""}function Om(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function wf(i){return i.replace(Ov,zv)}function zv(i,e){let t=ut[e];if(t===void 0){let n=Bv.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wf(t)}function zm(i){return i.replace(kv,Vv)}function Vv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function km(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Hv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ul?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Gv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Tr:case Er:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function Xv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:e="ENVMAP_BLENDING_MULTIPLY";break;case Xp:e="ENVMAP_BLENDING_MIX";break;case qp:e="ENVMAP_BLENDING_ADD";break}return e}function qv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Yv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Hv(t),l=Gv(t),u=Wv(t),h=Xv(t),f=qv(t),d=Nv(t),m=Uv(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ja).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ja).join(`
`),p.length>0&&(p+=`
`)):(g=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),p=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ss?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Pv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),o=wf(o),o=Om(o,t),o=Bm(o,t),a=wf(a),a=Om(a,t),a=Bm(a,t),o=zm(o),a=zm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+o,_=v+p+a,w=Nm(s,s.VERTEX_SHADER,y),E=Nm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(E)||"",B=k.trim(),V=F.trim(),J=O.trim(),D=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{let ee=Fm(s,w,"vertex"),ae=Fm(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+ee+`
`+ae)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||J==="")&&(Y=!1);Y&&(R.diagnostics={runnable:D,programLog:B,vertexShader:{log:V,prefix:g},fragmentShader:{log:J,prefix:p}})}s.deleteShader(w),s.deleteShader(E),I=new Oo(s,x),M=Fv(s,x)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Av)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}function Kv(i,e,t,n,s,r,o){let a=new da,c=new Tf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,R,k,F){let O=k.fog,B=F.geometry,V=M.isMeshStandardMaterial?k.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),D=J&&J.mapping===Xa?J.image.height:null,Y=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ae=ee!==void 0?ee.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let _e,ye,z,L;if(Y){let nt=Ki[Y];_e=nt.vertexShader,ye=nt.fragmentShader}else _e=M.vertexShader,ye=M.fragmentShader,c.update(M),z=c.getVertexShaderID(M),L=c.getFragmentShaderID(M);let Z=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),fe=F.isInstancedMesh===!0,te=F.isBatchedMesh===!0,oe=!!M.map,xe=!!M.matcap,A=!!J,N=!!M.aoMap,G=!!M.lightMap,U=!!M.bumpMap,j=!!M.normalMap,H=!!M.displacementMap,le=!!M.emissiveMap,X=!!M.metalnessMap,re=!!M.roughnessMap,me=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,K=M.iridescence>0,ce=M.sheen>0,ve=M.transmission>0,ue=me&&!!M.anisotropyMap,Ge=C&&!!M.clearcoatMap,Ce=C&&!!M.clearcoatNormalMap,Ve=C&&!!M.clearcoatRoughnessMap,Fe=K&&!!M.iridescenceMap,he=K&&!!M.iridescenceThicknessMap,Se=ce&&!!M.sheenColorMap,Oe=ce&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,Pe=!!M.specularColorMap,tt=!!M.specularIntensityMap,$=ve&&!!M.transmissionMap,Ee=ve&&!!M.thicknessMap,Ie=!!M.gradientMap,ze=!!M.alphaMap,we=M.alphaTest>0,Me=!!M.alphaHash,De=!!M.extensions,ke=Ss;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ke=i.toneMapping);let rt={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:ye,defines:M.defines,customVertexShaderID:z,customFragmentShaderID:L,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:te,batchingColor:te&&F._colorsTexture!==null,instancing:fe,instancingColor:fe&&F.instanceColor!==null,instancingMorph:fe&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:An,alphaToCoverage:!!M.alphaToCoverage,map:oe,matcap:xe,envMap:A,envMapMode:A&&J.mapping,envMapCubeUVHeight:D,aoMap:N,lightMap:G,bumpMap:U,normalMap:j,displacementMap:f&&H,emissiveMap:le,normalMapObjectSpace:j&&M.normalMapType===im,normalMapTangentSpace:j&&M.normalMapType===nf,metalnessMap:X,roughnessMap:re,anisotropy:me,anisotropyMap:ue,clearcoat:C,clearcoatMap:Ge,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Ve,dispersion:S,iridescence:K,iridescenceMap:Fe,iridescenceThicknessMap:he,sheen:ce,sheenColorMap:Se,sheenRoughnessMap:Oe,specularMap:Ze,specularColorMap:Pe,specularIntensityMap:tt,transmission:ve,transmissionMap:$,thicknessMap:Ee,gradientMap:Ie,opaque:M.transparent===!1&&M.blending===dr&&M.alphaToCoverage===!1,alphaMap:ze,alphaTest:we,alphaHash:Me,combine:M.combine,mapUv:oe&&x(M.map.channel),aoMapUv:N&&x(M.aoMap.channel),lightMapUv:G&&x(M.lightMap.channel),bumpMapUv:U&&x(M.bumpMap.channel),normalMapUv:j&&x(M.normalMap.channel),displacementMapUv:H&&x(M.displacementMap.channel),emissiveMapUv:le&&x(M.emissiveMap.channel),metalnessMapUv:X&&x(M.metalnessMap.channel),roughnessMapUv:re&&x(M.roughnessMap.channel),anisotropyMapUv:ue&&x(M.anisotropyMap.channel),clearcoatMapUv:Ge&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(M.sheenRoughnessMap.channel),specularMapUv:Ze&&x(M.specularMap.channel),specularColorMapUv:Pe&&x(M.specularColorMap.channel),specularIntensityMapUv:tt&&x(M.specularIntensityMap.channel),transmissionMapUv:$&&x(M.transmissionMap.channel),thicknessMapUv:Ee&&x(M.thicknessMap.channel),alphaMapUv:ze&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(j||me),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(oe||ze),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ge,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:oe&&M.map.isVideoTexture===!0&&yt.getTransfer(M.map.colorSpace)===Ot,decodeVideoTextureEmissive:le&&M.emissiveMap.isVideoTexture===!0&&yt.getTransfer(M.emissiveMap.colorSpace)===Ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===Wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:De&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&M.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=m[M.type],R;if(b){let k=Ki[b];R=pm.clone(k.uniforms)}else R=M.uniforms;return R}function w(M,b){let R;for(let k=0,F=u.length;k<F;k++){let O=u[k];if(O.cacheKey===b){R=O,++R.usedTimes;break}}return R===void 0&&(R=new Yv(i,b,M,r),u.push(R)),R}function E(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function T(M){c.remove(M)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:I}}function Jv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||jv),n.length>1&&n.sort(f||Vm),s.length>1&&s.sort(f||Vm)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function $v(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hm,i.set(n,[o])):s>=r.length?(o=new Hm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new et};break;case"SpotLight":t={position:new q,direction:new q,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function eM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function nM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iM(i){let e=new Qv,t=eM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new it,o=new it;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,w=0,E=0,T=0;l.sort(nM);for(let M=0,b=l.length;M<b;M++){let R=l[M],k=R.color,F=R.intensity,O=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=k.r*F,h+=k.g*F,f+=k.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],F);T++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,D=t.get(R);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=V,d++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(k).multiplyScalar(F),V.distance=O,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[x]=V;let J=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,J.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=J.matrix,R.castShadow){let D=t.get(R);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=B,_++}x++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(k).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=V,g++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let J=R.shadow,D=t.get(R);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,D.shadowCameraNear=J.camera.near,D.shadowCameraFar=J.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=V,m++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,I.directionalLength=d,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=T,n.version=tM++)}function c(l,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Gm(i){let e=new iM(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gm(i),e.set(s,[a])):r>=o.length?(a=new Gm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function aM(i,e,t){let n=new Mo,s=new Re,r=new Re,o=new mt,a=new Ao({depthPacking:nu}),c=new nl,l={},u=t.maxTextureSize,h={[si]:Wn,[Wn]:si,[nn]:nn},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:rM,fragmentShader:oM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Wt;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let p=this.type;this.render=function(E,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(bs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==Zi&&this.type===Zi,O=p===Zi&&this.type!==Zi;for(let B=0,V=E.length;B<V;B++){let J=E[B],D=J.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Y=D.getFrameExtents();if(s.multiply(Y),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,D.mapSize.y=r.y)),D.map===null||F===!0||O===!0){let ae=this.type!==Zi?{minFilter:un,magFilter:un}:{};D.map!==null&&D.map.dispose(),D.map=new Hi(s.x,s.y,ae),D.map.texture.name=J.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let ee=D.getViewportCount();for(let ae=0;ae<ee;ae++){let ge=D.getViewport(ae);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),k.viewport(o),D.updateMatrices(J,ae),n=D.getFrustum(),_(T,I,D.camera,J,this.type)}D.isPointLightShadow!==!0&&this.type===Zi&&v(D,I),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,R)};function v(E,T){let I=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,I,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,I,d,x,null)}function y(E,T,I,M){let b=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=I.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let k=b.uuid,F=T.uuid,O=l[k];O===void 0&&(O={},l[k]=O);let B=O[F];B===void 0&&(B=b.clone(),O[F]=B,T.addEventListener("dispose",w)),b=B}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Zi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=I}return b}function _(E,T,I,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Zi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let F=e.update(E),O=E.material;if(Array.isArray(O)){let B=F.groups;for(let V=0,J=B.length;V<J;V++){let D=B[V],Y=O[D.materialIndex];if(Y&&Y.visible){let ee=y(E,Y,M,b);E.onBeforeShadow(i,E,T,I,F,ee,D),i.renderBufferDirect(I,null,F,ee,E,D),E.onAfterShadow(i,E,T,I,F,ee,D)}}}else if(O.visible){let B=y(E,O,M,b);E.onBeforeShadow(i,E,T,I,F,B,null),i.renderBufferDirect(I,null,F,B,E,null),E.onAfterShadow(i,E,T,I,F,B,null)}}let k=E.children;for(let F=0,O=k.length;F<O;F++)_(k[F],T,I,M,b)}function w(E){E.target.removeEventListener("dispose",w);for(let I in l){let M=l[I],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function lM(i,e){function t(){let $=!1,Ee=new mt,Ie=null,ze=new mt(0,0,0,0);return{setMask:function(we){Ie!==we&&!$&&(i.colorMask(we,we,we,we),Ie=we)},setLocked:function(we){$=we},setClear:function(we,Me,De,ke,rt){rt===!0&&(we*=ke,Me*=ke,De*=ke),Ee.set(we,Me,De,ke),ze.equals(Ee)===!1&&(i.clearColor(we,Me,De,ke),ze.copy(Ee))},reset:function(){$=!1,Ie=null,ze.set(-1,0,0,0)}}}function n(){let $=!1,Ee=!1,Ie=null,ze=null,we=null;return{setReversed:function(Me){if(Ee!==Me){let De=e.get("EXT_clip_control");Me?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Ee=Me;let ke=we;we=null,this.setClear(ke)}},getReversed:function(){return Ee},setTest:function(Me){Me?Z(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Me){Ie!==Me&&!$&&(i.depthMask(Me),Ie=Me)},setFunc:function(Me){if(Ee&&(Me=cM[Me]),ze!==Me){switch(Me){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=Me}},setLocked:function(Me){$=Me},setClear:function(Me){we!==Me&&(Ee&&(Me=1-Me),i.clearDepth(Me),we=Me)},reset:function(){$=!1,Ie=null,ze=null,we=null,Ee=!1}}}function s(){let $=!1,Ee=null,Ie=null,ze=null,we=null,Me=null,De=null,ke=null,rt=null;return{setTest:function(nt){$||(nt?Z(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(nt){Ee!==nt&&!$&&(i.stencilMask(nt),Ee=nt)},setFunc:function(nt,jt,on){(Ie!==nt||ze!==jt||we!==on)&&(i.stencilFunc(nt,jt,on),Ie=nt,ze=jt,we=on)},setOp:function(nt,jt,on){(Me!==nt||De!==jt||ke!==on)&&(i.stencilOp(nt,jt,on),Me=nt,De=jt,ke=on)},setLocked:function(nt){$=nt},setClear:function(nt){rt!==nt&&(i.clearStencil(nt),rt=nt)},reset:function(){$=!1,Ee=null,Ie=null,ze=null,we=null,Me=null,De=null,ke=null,rt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,w=null,E=null,T=new et(0,0,0),I=0,M=!1,b=null,R=null,k=null,F=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=J>=1):D.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=J>=2);let Y=null,ee={},ae=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),_e=new mt().fromArray(ae),ye=new mt().fromArray(ge);function z($,Ee,Ie,ze){let we=new Uint8Array(4),Me=i.createTexture();i.bindTexture($,Me),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<Ie;De++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Ee+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Me}let L={};L[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(pr),U(!1),j(Vh),Z(i.CULL_FACE),N(bs);function Z($){u[$]!==!0&&(i.enable($),u[$]=!0)}function Q($){u[$]!==!1&&(i.disable($),u[$]=!1)}function fe($,Ee){return h[$]!==Ee?(i.bindFramebuffer($,Ee),h[$]=Ee,$===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ee),$===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function te($,Ee){let Ie=d,ze=!1;if($){Ie=f.get(Ee),Ie===void 0&&(Ie=[],f.set(Ee,Ie));let we=$.textures;if(Ie.length!==we.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,De=we.length;Me<De;Me++)Ie[Me]=i.COLOR_ATTACHMENT0+Me;Ie.length=we.length,ze=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,ze=!0);ze&&i.drawBuffers(Ie)}function oe($){return m!==$?(i.useProgram($),m=$,!0):!1}let xe={[Vs]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Cp]:i.FUNC_REVERSE_SUBTRACT};xe[Ip]=i.MIN,xe[Pp]=i.MAX;let A={[Lp]:i.ZERO,[Dp]:i.ONE,[Np]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function N($,Ee,Ie,ze,we,Me,De,ke,rt,nt){if($===bs){x===!0&&(Q(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),$!==Ap){if($!==g||nt!==M){if((p!==Vs||_!==Vs)&&(i.blendEquation(i.FUNC_ADD),p=Vs,_=Vs),nt)switch($){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gh:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,y=null,w=null,E=null,T.set(0,0,0),I=0,g=$,M=nt}return}we=we||Ee,Me=Me||Ie,De=De||ze,(Ee!==p||we!==_)&&(i.blendEquationSeparate(xe[Ee],xe[we]),p=Ee,_=we),(Ie!==v||ze!==y||Me!==w||De!==E)&&(i.blendFuncSeparate(A[Ie],A[ze],A[Me],A[De]),v=Ie,y=ze,w=Me,E=De),(ke.equals(T)===!1||rt!==I)&&(i.blendColor(ke.r,ke.g,ke.b,rt),T.copy(ke),I=rt),g=$,M=!1}function G($,Ee){$.side===nn?Q(i.CULL_FACE):Z(i.CULL_FACE);let Ie=$.side===Wn;Ee&&(Ie=!Ie),U(Ie),$.blending===dr&&$.transparent===!1?N(bs):N($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let ze=$.stencilWrite;a.setTest(ze),ze&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),le($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function U($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function j($){$!==Tp?(Z(i.CULL_FACE),$!==R&&($===Vh?i.cullFace(i.BACK):$===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),R=$}function H($){$!==k&&(V&&i.lineWidth($),k=$)}function le($,Ee,Ie){$?(Z(i.POLYGON_OFFSET_FILL),(F!==Ee||O!==Ie)&&(i.polygonOffset(Ee,Ie),F=Ee,O=Ie)):Q(i.POLYGON_OFFSET_FILL)}function X($){$?Z(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function re($){$===void 0&&($=i.TEXTURE0+B-1),Y!==$&&(i.activeTexture($),Y=$)}function me($,Ee,Ie){Ie===void 0&&(Y===null?Ie=i.TEXTURE0+B-1:Ie=Y);let ze=ee[Ie];ze===void 0&&(ze={type:void 0,texture:void 0},ee[Ie]=ze),(ze.type!==$||ze.texture!==Ee)&&(Y!==Ie&&(i.activeTexture(Ie),Y=Ie),i.bindTexture($,Ee||L[$]),ze.type=$,ze.texture=Ee)}function C(){let $=ee[Y];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ce(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ve(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ce(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ve(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Fe(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function he(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Se($){_e.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),_e.copy($))}function Oe($){ye.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),ye.copy($))}function Ze($,Ee){let Ie=l.get(Ee);Ie===void 0&&(Ie=new WeakMap,l.set(Ee,Ie));let ze=Ie.get($);ze===void 0&&(ze=i.getUniformBlockIndex(Ee,$.name),Ie.set($,ze))}function Pe($,Ee){let ze=l.get(Ee).get($);c.get(Ee)!==ze&&(i.uniformBlockBinding(Ee,ze,$.__bindingPointIndex),c.set(Ee,ze))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,ee={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,w=null,E=null,T=new et(0,0,0),I=0,M=!1,b=null,R=null,k=null,F=null,O=null,_e.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:Q,bindFramebuffer:fe,drawBuffers:te,useProgram:oe,setBlending:N,setMaterial:G,setFlipSided:U,setCullFace:j,setLineWidth:H,setPolygonOffset:le,setScissorTest:X,activeTexture:re,bindTexture:me,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:K,texImage2D:Fe,texImage3D:he,updateUBOMapping:Ze,uniformBlockBinding:Pe,texStorage2D:Ce,texStorage3D:Ve,texSubImage2D:ce,texSubImage3D:ve,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ge,scissor:Se,viewport:Oe,reset:tt}}function uM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return d?new OffscreenCanvas(C,S):po("canvas")}function x(C,S,K){let ce=1,ve=me(C);if((ve.width>K||ve.height>K)&&(ce=K/Math.max(ve.width,ve.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ue=Math.floor(ce*ve.width),Ge=Math.floor(ce*ve.height);h===void 0&&(h=m(ue,Ge));let Ce=S?m(ue,Ge):h;return Ce.width=ue,Ce.height=Ge,Ce.getContext("2d").drawImage(C,0,0,ue,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ue+"x"+Ge+")."),Ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,S,K,ce,ve=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue=S;if(S===i.RED&&(K===i.FLOAT&&(ue=i.R32F),K===i.HALF_FLOAT&&(ue=i.R16F),K===i.UNSIGNED_BYTE&&(ue=i.R8)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.R8UI),K===i.UNSIGNED_SHORT&&(ue=i.R16UI),K===i.UNSIGNED_INT&&(ue=i.R32UI),K===i.BYTE&&(ue=i.R8I),K===i.SHORT&&(ue=i.R16I),K===i.INT&&(ue=i.R32I)),S===i.RG&&(K===i.FLOAT&&(ue=i.RG32F),K===i.HALF_FLOAT&&(ue=i.RG16F),K===i.UNSIGNED_BYTE&&(ue=i.RG8)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RG8UI),K===i.UNSIGNED_SHORT&&(ue=i.RG16UI),K===i.UNSIGNED_INT&&(ue=i.RG32UI),K===i.BYTE&&(ue=i.RG8I),K===i.SHORT&&(ue=i.RG16I),K===i.INT&&(ue=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),K===i.UNSIGNED_INT&&(ue=i.RGB32UI),K===i.BYTE&&(ue=i.RGB8I),K===i.SHORT&&(ue=i.RGB16I),K===i.INT&&(ue=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),K===i.UNSIGNED_INT&&(ue=i.RGBA32UI),K===i.BYTE&&(ue=i.RGBA8I),K===i.SHORT&&(ue=i.RGBA16I),K===i.INT&&(ue=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),S===i.RGBA){let Ge=ve?ua:yt.getTransfer(ce);K===i.FLOAT&&(ue=i.RGBA32F),K===i.HALF_FLOAT&&(ue=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ue=Ge===Ot?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(C,S){let K;return C?S===null||S===Ys||S===Lo?K=i.DEPTH24_STENCIL8:S===mi?K=i.DEPTH32F_STENCIL8:S===Io&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ys||S===Lo?K=i.DEPTH_COMPONENT24:S===mi?K=i.DEPTH_COMPONENT32F:S===Io&&(K=i.DEPTH_COMPONENT16),K}function w(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&u.delete(S)}function T(C){let S=C.target;S.removeEventListener("dispose",T),b(S)}function I(C){let S=n.get(C);if(S.__webglInit===void 0)return;let K=C.source,ce=f.get(K);if(ce){let ve=ce[S.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&M(C),Object.keys(ce).length===0&&f.delete(K)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let K=C.source,ce=f.get(K);delete ce[S.__cacheKey],o.memory.textures--}function b(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let ve=0;ve<S.__webglFramebuffer[ce].length;ve++)i.deleteFramebuffer(S.__webglFramebuffer[ce][ve]);else i.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let K=C.textures;for(let ce=0,ve=K.length;ce<ve;ce++){let ue=n.get(K[ce]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(K[ce])}n.remove(C)}let R=0;function k(){R=0}function F(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function O(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function B(C,S){let K=n.get(C);if(C.isVideoTexture&&X(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){let ce=C.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(K,C,S);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function V(C,S){let K=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){L(K,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function J(C,S){let K=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){L(K,C,S);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function D(C,S){let K=n.get(C);if(C.version>0&&K.__version!==C.version){Z(K,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let Y={[Hs]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},ee={[un]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},ae={[sm]:i.NEVER,[um]:i.ALWAYS,[rm]:i.LESS,[sf]:i.LEQUAL,[om]:i.EQUAL,[lm]:i.GEQUAL,[am]:i.GREATER,[cm]:i.NOTEQUAL};function ge(C,S){if(S.type===mi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===Co||S.magFilter===Ar||S.magFilter===Pi||S.minFilter===Vn||S.minFilter===Co||S.minFilter===Ar||S.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ee[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ee[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==Ar&&S.minFilter!==Pi||S.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function _e(C,S){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let ce=S.source,ve=f.get(ce);ve===void 0&&(ve={},f.set(ce,ve));let ue=O(S);if(ue!==C.__cacheKey){ve[ue]===void 0&&(ve[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ve[ue].usedTimes++;let Ge=ve[C.__cacheKey];Ge!==void 0&&(ve[C.__cacheKey].usedTimes--,Ge.usedTimes===0&&M(S)),C.__cacheKey=ue,C.__webglTexture=ve[ue].texture}return K}function ye(C,S,K){return Math.floor(Math.floor(C/K)/S)}function z(C,S,K,ce){let ue=C.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,ce,S.data);else{ue.sort((he,Se)=>he.start-Se.start);let Ge=0;for(let he=1;he<ue.length;he++){let Se=ue[Ge],Oe=ue[he],Ze=Se.start+Se.count,Pe=ye(Oe.start,S.width,4),tt=ye(Se.start,S.width,4);Oe.start<=Ze+1&&Pe===tt&&ye(Oe.start+Oe.count-1,S.width,4)===Pe?Se.count=Math.max(Se.count,Oe.start+Oe.count-Se.start):(++Ge,ue[Ge]=Oe)}ue.length=Ge+1;let Ce=i.getParameter(i.UNPACK_ROW_LENGTH),Ve=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let he=0,Se=ue.length;he<Se;he++){let Oe=ue[he],Ze=Math.floor(Oe.start/4),Pe=Math.ceil(Oe.count/4),tt=Ze%S.width,$=Math.floor(Ze/S.width),Ee=Pe,Ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,$),t.texSubImage2D(i.TEXTURE_2D,0,tt,$,Ee,Ie,K,ce,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function L(C,S,K){let ce=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=i.TEXTURE_3D);let ve=_e(C,S),ue=S.source;t.bindTexture(ce,C.__webglTexture,i.TEXTURE0+K);let Ge=n.get(ue);if(ue.version!==Ge.__version||ve===!0){t.activeTexture(i.TEXTURE0+K);let Ce=yt.getPrimaries(yt.workingColorSpace),Ve=S.colorSpace===ws?null:yt.getPrimaries(S.colorSpace),Fe=S.colorSpace===ws||Ce===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let he=x(S.image,!1,s.maxTextureSize);he=re(S,he);let Se=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),Ze=y(S.internalFormat,Se,Oe,S.colorSpace,S.isVideoTexture);ge(ce,S);let Pe,tt=S.mipmaps,$=S.isVideoTexture!==!0,Ee=Ge.__version===void 0||ve===!0,Ie=ue.dataReady,ze=w(S,he);if(S.isDepthTexture)Ze=_(S.format===Do,S.type),Ee&&($?t.texStorage2D(i.TEXTURE_2D,1,Ze,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ze,he.width,he.height,0,Se,Oe,null));else if(S.isDataTexture)if(tt.length>0){$&&Ee&&t.texStorage2D(i.TEXTURE_2D,ze,Ze,tt[0].width,tt[0].height);for(let we=0,Me=tt.length;we<Me;we++)Pe=tt[we],$?Ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Pe.width,Pe.height,Se,Oe,Pe.data):t.texImage2D(i.TEXTURE_2D,we,Ze,Pe.width,Pe.height,0,Se,Oe,Pe.data);S.generateMipmaps=!1}else $?(Ee&&t.texStorage2D(i.TEXTURE_2D,ze,Ze,he.width,he.height),Ie&&z(S,he,Se,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ze,he.width,he.height,0,Se,Oe,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Ze,tt[0].width,tt[0].height,he.depth);for(let we=0,Me=tt.length;we<Me;we++)if(Pe=tt[we],S.format!==ai)if(Se!==null)if($){if(Ie)if(S.layerUpdates.size>0){let De=df(Pe.width,Pe.height,S.format,S.type);for(let ke of S.layerUpdates){let rt=Pe.data.subarray(ke*De/Pe.data.BYTES_PER_ELEMENT,(ke+1)*De/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,ke,Pe.width,Pe.height,1,Se,rt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Pe.width,Pe.height,he.depth,Se,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,Ze,Pe.width,Pe.height,he.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Pe.width,Pe.height,he.depth,Se,Oe,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,Ze,Pe.width,Pe.height,he.depth,0,Se,Oe,Pe.data)}else{$&&Ee&&t.texStorage2D(i.TEXTURE_2D,ze,Ze,tt[0].width,tt[0].height);for(let we=0,Me=tt.length;we<Me;we++)Pe=tt[we],S.format!==ai?Se!==null?$?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,Pe.width,Pe.height,Se,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,we,Ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Pe.width,Pe.height,Se,Oe,Pe.data):t.texImage2D(i.TEXTURE_2D,we,Ze,Pe.width,Pe.height,0,Se,Oe,Pe.data)}else if(S.isDataArrayTexture)if($){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Ze,he.width,he.height,he.depth),Ie)if(S.layerUpdates.size>0){let we=df(he.width,he.height,S.format,S.type);for(let Me of S.layerUpdates){let De=he.data.subarray(Me*we/he.data.BYTES_PER_ELEMENT,(Me+1)*we/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,he.width,he.height,1,Se,Oe,De)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Se,Oe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,he.width,he.height,he.depth,0,Se,Oe,he.data);else if(S.isData3DTexture)$?(Ee&&t.texStorage3D(i.TEXTURE_3D,ze,Ze,he.width,he.height,he.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Se,Oe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,he.width,he.height,he.depth,0,Se,Oe,he.data);else if(S.isFramebufferTexture){if(Ee)if($)t.texStorage2D(i.TEXTURE_2D,ze,Ze,he.width,he.height);else{let we=he.width,Me=he.height;for(let De=0;De<ze;De++)t.texImage2D(i.TEXTURE_2D,De,Ze,we,Me,0,Se,Oe,null),we>>=1,Me>>=1}}else if(tt.length>0){if($&&Ee){let we=me(tt[0]);t.texStorage2D(i.TEXTURE_2D,ze,Ze,we.width,we.height)}for(let we=0,Me=tt.length;we<Me;we++)Pe=tt[we],$?Ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se,Oe,Pe):t.texImage2D(i.TEXTURE_2D,we,Ze,Se,Oe,Pe);S.generateMipmaps=!1}else if($){if(Ee){let we=me(he);t.texStorage2D(i.TEXTURE_2D,ze,Ze,we.width,we.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Oe,he)}else t.texImage2D(i.TEXTURE_2D,0,Ze,Se,Oe,he);g(S)&&p(ce),Ge.__version=ue.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Z(C,S,K){if(S.image.length!==6)return;let ce=_e(C,S),ve=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+K);let ue=n.get(ve);if(ve.version!==ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);let Ge=yt.getPrimaries(yt.workingColorSpace),Ce=S.colorSpace===ws?null:yt.getPrimaries(S.colorSpace),Ve=S.colorSpace===ws||Ge===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Fe=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,Se=[];for(let Me=0;Me<6;Me++)!Fe&&!he?Se[Me]=x(S.image[Me],!0,s.maxCubemapSize):Se[Me]=he?S.image[Me].image:S.image[Me],Se[Me]=re(S,Se[Me]);let Oe=Se[0],Ze=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),tt=y(S.internalFormat,Ze,Pe,S.colorSpace),$=S.isVideoTexture!==!0,Ee=ue.__version===void 0||ce===!0,Ie=ve.dataReady,ze=w(S,Oe);ge(i.TEXTURE_CUBE_MAP,S);let we;if(Fe){$&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,tt,Oe.width,Oe.height);for(let Me=0;Me<6;Me++){we=Se[Me].mipmaps;for(let De=0;De<we.length;De++){let ke=we[De];S.format!==ai?Ze!==null?$?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De,0,0,ke.width,ke.height,Ze,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De,tt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De,0,0,ke.width,ke.height,Ze,Pe,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De,tt,ke.width,ke.height,0,Ze,Pe,ke.data)}}}else{if(we=S.mipmaps,$&&Ee){we.length>0&&ze++;let Me=me(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,tt,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(he){$?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Se[Me].width,Se[Me].height,Ze,Pe,Se[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,tt,Se[Me].width,Se[Me].height,0,Ze,Pe,Se[Me].data);for(let De=0;De<we.length;De++){let rt=we[De].image[Me].image;$?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De+1,0,0,rt.width,rt.height,Ze,Pe,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De+1,tt,rt.width,rt.height,0,Ze,Pe,rt.data)}}else{$?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ze,Pe,Se[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,tt,Ze,Pe,Se[Me]);for(let De=0;De<we.length;De++){let ke=we[De];$?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De+1,0,0,Ze,Pe,ke.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De+1,tt,Ze,Pe,ke.image[Me])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),ue.__version=ve.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Q(C,S,K,ce,ve,ue){let Ge=r.convert(K.format,K.colorSpace),Ce=r.convert(K.type),Ve=y(K.internalFormat,Ge,Ce,K.colorSpace),Fe=n.get(S),he=n.get(K);if(he.__renderTarget=S,!Fe.__hasExternalTextures){let Se=Math.max(1,S.width>>ue),Oe=Math.max(1,S.height>>ue);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,ue,Ve,Se,Oe,S.depth,0,Ge,Ce,null):t.texImage2D(ve,ue,Ve,Se,Oe,0,Ge,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ve,he.__webglTexture,0,H(S)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ve,he.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ce=S.depthTexture,ve=ce&&ce.isDepthTexture?ce.type:null,ue=_(S.stencilBuffer,ve),Ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=H(S);le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,ue,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ue,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ue,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,C)}else{let ce=S.textures;for(let ve=0;ve<ce.length;ve++){let ue=ce[ve],Ge=r.convert(ue.format,ue.colorSpace),Ce=r.convert(ue.type),Ve=y(ue.internalFormat,Ge,Ce,ue.colorSpace),Fe=H(S);K&&le(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ve,S.width,S.height):le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(S.depthTexture);ce.__renderTarget=S,(!ce.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let ve=ce.__webglTexture,ue=H(S);if(S.depthTexture.format===fo)le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(S.depthTexture.format===Do)le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function oe(C){let S=n.get(C),K=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){let ve=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",ve)};ce.addEventListener("dispose",ve),S.__depthDisposeCallback=ve}S.__boundDepthTexture=ce}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ce=C.texture.mipmaps;ce&&ce.length>0?te(S.__webglFramebuffer[0],C):te(S.__webglFramebuffer,C)}else if(K){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=i.createRenderbuffer(),fe(S.__webglDepthbuffer[ce],C,!1);else{let ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,ue)}}else{let ce=C.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),fe(S.__webglDepthbuffer,C,!1);else{let ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,ue)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(C,S,K){let ce=n.get(C);S!==void 0&&Q(ce.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&oe(C)}function A(C){let S=C.texture,K=n.get(C),ce=n.get(S);C.addEventListener("dispose",T);let ve=C.textures,ue=C.isWebGLCubeRenderTarget===!0,Ge=ve.length>1;if(Ge||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=S.version,o.memory.textures++),ue){K.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[Ce]=[];for(let Ve=0;Ve<S.mipmaps.length;Ve++)K.__webglFramebuffer[Ce][Ve]=i.createFramebuffer()}else K.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)K.__webglFramebuffer[Ce]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let Ce=0,Ve=ve.length;Ce<Ve;Ce++){let Fe=n.get(ve[Ce]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&le(C)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ve.length;Ce++){let Ve=ve[Ce];K.__webglColorRenderbuffer[Ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Ce]);let Fe=r.convert(Ve.format,Ve.colorSpace),he=r.convert(Ve.type),Se=y(Ve.internalFormat,Fe,he,Ve.colorSpace,C.isXRRenderTarget===!0),Oe=H(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,K.__webglColorRenderbuffer[Ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(K.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ge(i.TEXTURE_CUBE_MAP,S);for(let Ce=0;Ce<6;Ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ve=0;Ve<S.mipmaps.length;Ve++)Q(K.__webglFramebuffer[Ce][Ve],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ve);else Q(K.__webglFramebuffer[Ce],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Ce=0,Ve=ve.length;Ce<Ve;Ce++){let Fe=ve[Ce],he=n.get(Fe),Se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,he.__webglTexture),ge(Se,Fe),Q(K.__webglFramebuffer,C,Fe,i.COLOR_ATTACHMENT0+Ce,Se,0),g(Fe)&&p(Se)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ce.__webglTexture),ge(Ce,S),S.mipmaps&&S.mipmaps.length>0)for(let Ve=0;Ve<S.mipmaps.length;Ve++)Q(K.__webglFramebuffer[Ve],C,S,i.COLOR_ATTACHMENT0,Ce,Ve);else Q(K.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Ce,0);g(S)&&p(Ce),t.unbindTexture()}C.depthBuffer&&oe(C)}function N(C){let S=C.textures;for(let K=0,ce=S.length;K<ce;K++){let ve=S[K];if(g(ve)){let ue=v(C),Ge=n.get(ve).__webglTexture;t.bindTexture(ue,Ge),p(ue),t.unbindTexture()}}}let G=[],U=[];function j(C){if(C.samples>0){if(le(C)===!1){let S=C.textures,K=C.width,ce=C.height,ve=i.COLOR_BUFFER_BIT,ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(C),Ce=S.length>1;if(Ce)for(let Fe=0;Fe<S.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let Ve=C.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Fe=0;Fe<S.length;Fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),Ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);let he=n.get(S[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,K,ce,0,0,K,ce,ve,i.NEAREST),c===!0&&(G.length=0,U.length=0,G.push(i.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(G.push(ue),U.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ce)for(let Fe=0;Fe<S.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);let he=n.get(S[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function H(C){return Math.min(s.maxSamples,C.samples)}function le(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function X(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function re(C,S){let K=C.colorSpace,ce=C.format,ve=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==An&&K!==ws&&(yt.getTransfer(K)===Ot?(ce!==ai||ve!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),S}function me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=D,this.rebindTextures=xe,this.setupRenderTarget=A,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=le}function hM(i,e){function t(n,s=ws){let r,o=yt.getTransfer(s);if(n===Li)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Po)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===Qh)return i.RGB;if(n===ai)return i.RGBA;if(n===fo)return i.DEPTH_COMPONENT;if(n===Do)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===ef)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===Za||n===Ka)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Il||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Jl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Ql||n===eu||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function mM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,lf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Wn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Wn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,Ir.copy(_),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),g.envMapRotation.value.setFromMatrix4(pM.makeRotationFromEuler(Ir)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(m(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let E=e.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function u(v){let y=h();v.__bindingPointIndex=y;let _=i.createBuffer(),w=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,T=_.length;E<T;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,b=I.length;M<b;M++){let R=I[M];if(d(R,E,M,w)===!0){let k=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],O=0;for(let B=0;B<F.length;B++){let V=F[B],J=x(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+O,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,w){let E=v.value,T=y+"_"+_;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{let I=w[T];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return w[T]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(v){let y=v.uniforms,_=0,w=16;for(let T=0,I=y.length;T<I;T++){let M=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,R=M.length;b<R;b++){let k=M[b],F=Array.isArray(k.value)?k.value:[k.value];for(let O=0,B=F.length;O<B;O++){let V=F[O],J=x(V),D=_%w,Y=D%J.boundary,ee=D+Y;_+=Y,ee!==0&&w-ee<J.storage&&(_+=w-ee),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=J.storage}}}let E=_%w;return E>0&&(_+=w-E),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var W1,X1,q1,Y1,Z1,K1,J1,j1,$1,Q1,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,xx,_x,yx,vx,Mx,bx,Sx,wx,Tx,Ex,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Vx,Hx,Gx,Wx,Xx,qx,Yx,Zx,Kx,Jx,jx,$x,Qx,e_,t_,n_,i_,s_,r_,o_,a_,c_,l_,u_,h_,f_,d_,p_,m_,g_,x_,__,y_,v_,M_,b_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,z_,k_,V_,H_,G_,W_,X_,q_,Y_,Z_,K_,J_,j_,$_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,uy,hy,fy,dy,py,my,gy,xy,_y,yy,vy,My,by,ut,Ne,Ki,iu,Cr,Sy,Fo,Mm,Lr,mf,bm,gf,xf,_f,yf,Pr,Uo,Sm,Iy,ou,Xm,Am,qm,Ym,Zm,Rm,Cm,Im,Pm,Lm,Mf,bf,Sf,vf,Oo,Av,Rv,Um,ru,Ov,Bv,kv,Zv,Tf,Ef,tM,rM,oM,cM,fM,dM,Af,Rf,Ir,pM,au,Di=en(()=>{pf();pf();W1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X1=`#ifdef USE_ALPHAHASH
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
#endif`,q1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J1=`#ifdef USE_AOMAP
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
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$1=`#ifdef USE_BATCHING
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
#endif`,Q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dx=`#define PI 3.141592653589793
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Hx=`struct PhysicalMaterial {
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
}`,Gx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,j_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define LAMBERT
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
}`,ay=`#define MATCAP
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
}`,cy=`#define MATCAP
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
}`,ly=`#define NORMAL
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
}`,uy=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,fy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,py=`#define STANDARD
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
}`,my=`#define TOON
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
}`,gy=`#define TOON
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
}`,xy=`uniform float size;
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,vy=`uniform vec3 color;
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
}`,My=`uniform float rotation;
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
}`,by=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:W1,alphahash_pars_fragment:X1,alphamap_fragment:q1,alphamap_pars_fragment:Y1,alphatest_fragment:Z1,alphatest_pars_fragment:K1,aomap_fragment:J1,aomap_pars_fragment:j1,batching_pars_vertex:$1,batching_vertex:Q1,begin_vertex:ex,beginnormal_vertex:tx,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:ax,clipping_planes_vertex:cx,color_fragment:lx,color_pars_fragment:ux,color_pars_vertex:hx,color_vertex:fx,common:dx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:_x,emissivemap_pars_fragment:yx,colorspace_fragment:vx,colorspace_pars_fragment:Mx,envmap_fragment:bx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Fx,envmap_vertex:Ex,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Ux,lights_toon_fragment:Ox,lights_toon_pars_fragment:Bx,lights_phong_fragment:zx,lights_phong_pars_fragment:kx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:Xx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Kx,map_fragment:Jx,map_pars_fragment:jx,map_particle_fragment:$x,map_particle_pars_fragment:Qx,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:o_,normal_fragment_begin:a_,normal_fragment_maps:c_,normal_pars_fragment:l_,normal_pars_vertex:u_,normal_vertex:h_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:y_,project_vertex:v_,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:T_,shadowmap_pars_vertex:E_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:I_,skinning_vertex:P_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:N_,tonemapping_fragment:U_,tonemapping_pars_fragment:F_,transmission_fragment:O_,transmission_pars_fragment:B_,uv_pars_fragment:z_,uv_pars_vertex:k_,uv_vertex:V_,worldpos_vertex:H_,background_vert:G_,background_frag:W_,backgroundCube_vert:X_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:Z_,depth_vert:K_,depth_frag:J_,distanceRGBA_vert:j_,distanceRGBA_frag:$_,equirect_vert:Q_,equirect_frag:ey,linedashed_vert:ty,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:sy,meshlambert_vert:ry,meshlambert_frag:oy,meshmatcap_vert:ay,meshmatcap_frag:cy,meshnormal_vert:ly,meshnormal_frag:uy,meshphong_vert:hy,meshphong_frag:fy,meshphysical_vert:dy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:xy,points_frag:_y,shadow_vert:yy,shadow_frag:vy,sprite_vert:My,sprite_frag:by},Ne={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ki={basic:{uniforms:Un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Un([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Un([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Un([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Un([Ne.points,Ne.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Un([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Un([Ne.common,Ne.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Un([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Un([Ne.sprite,Ne.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Un([Ne.common,Ne.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Un([Ne.lights,Ne.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Ki.physical={uniforms:Un([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};iu={r:0,b:0,g:0},Cr=new ri,Sy=new it;Fo=4,Mm=[.125,.215,.35,.446,.526,.582],Lr=20,mf=new Ii,bm=new et,gf=null,xf=0,_f=0,yf=!1,Pr=(1+Math.sqrt(5))/2,Uo=1/Pr,Sm=[new q(-Pr,Uo,0),new q(Pr,Uo,0),new q(-Uo,0,Pr),new q(Uo,0,Pr),new q(0,Pr,-Uo),new q(0,Pr,Uo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Iy=new q,ou=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Iy}=r;gf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gf,xf,_f),this._renderer.xr.enabled=yf,e.scissorTest=!1,su(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Po,format:ai,colorSpace:An,depthBuffer:!1},s=wm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Py(r)),this._blurMaterial=Ly(r,e,t)}return s}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,mf)}_sceneToCubeUV(e,t,n,s,r){let c=new Mn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(bm),h.toneMapping=Ss,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Rn({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),g=new Lt(new Gs,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(bm),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;su(s,_*w,y>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Tr||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;su(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,mf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sm[(s-r-1)%Sm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Lt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Lr-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Lr;g>Lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Lr}`);let p=[],v=0;for(let T=0;T<Lr;++T){let I=T/x,M=Math.exp(-I*I/2);p.push(M),T===0?v+=M:T<g&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-Fo?s-y+Fo:0),E=4*(this._cubeSize-_);su(t,w,E,3*_,2*_),c.setRenderTarget(t),c.render(h,mf)}};Xm=new hn,Am=new wa(1,1),qm=new fa,Ym=new qc,Zm=new xa,Rm=[],Cm=[],Im=new Float32Array(16),Pm=new Float32Array(9),Lm=new Float32Array(4);Mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rv(t.type)}},bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},vf=/(\w+)(\])?(\[|\.)?/g;Oo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ev(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};Av=37297,Rv=0;Um=new ot;ru=new q;Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;Bv=new Map;kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Zv=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ef(e),t.set(e,n)),n}},Ef=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};tM=0;rM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oM=`uniform sampler2D shadow_pass;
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
}`;cM={[hl]:fl,[dl]:gl,[pl]:xl,[pr]:ml,[fl]:hl,[gl]:dl,[xl]:pl,[ml]:pr};fM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:fM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends ps{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Af,p={},v=t.getContextAttributes(),y=null,_=null,w=[],E=[],T=new Re,I=null,M=new Mn;M.viewport=new mt;let b=new Mn;b.viewport=new mt;let R=[M,b],k=new ll,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let Z=w[L];return Z===void 0&&(Z=new xo,w[L]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(L){let Z=w[L];return Z===void 0&&(Z=new xo,w[L]=Z),Z.getGripSpace()},this.getHand=function(L){let Z=w[L];return Z===void 0&&(Z=new xo,w[L]=Z),Z.getHandSpace()};function B(L){let Z=E.indexOf(L.inputSource);if(Z===-1)return;let Q=w[Z];Q!==void 0&&(Q.update(L.inputSource,L.frame,l||o),Q.dispatchEvent({type:L.type,data:L.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let L=0;L<w.length;L++){let Z=E[L];Z!==null&&(E[L]=null,w[L].disconnect(Z))}F=null,O=null,g.reset();for(let L in p)delete p[L];e.setRenderTarget(y),d=null,f=null,h=null,s=null,_=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,fe=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?Do:fo,fe=v.stencil?Lo:Ys);let oe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Hi(f.textureWidth,f.textureHeight,{format:ai,type:Li,depthTexture:new wa(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Hi(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),z.setContext(s),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(L){for(let Z=0;Z<L.removed.length;Z++){let Q=L.removed[Z],fe=E.indexOf(Q);fe>=0&&(E[fe]=null,w[fe].disconnect(Q))}for(let Z=0;Z<L.added.length;Z++){let Q=L.added[Z],fe=E.indexOf(Q);if(fe===-1){for(let oe=0;oe<w.length;oe++)if(oe>=E.length){E.push(Q),fe=oe;break}else if(E[oe]===null){E[oe]=Q,fe=oe;break}if(fe===-1)break}let te=w[fe];te&&te.connect(Q)}}let D=new q,Y=new q;function ee(L,Z,Q){D.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(Q.matrixWorld);let fe=D.distanceTo(Y),te=Z.projectionMatrix.elements,oe=Q.projectionMatrix.elements,xe=te[14]/(te[10]-1),A=te[14]/(te[10]+1),N=(te[9]+1)/te[5],G=(te[9]-1)/te[5],U=(te[8]-1)/te[0],j=(oe[8]+1)/oe[0],H=xe*U,le=xe*j,X=fe/(-U+j),re=X*-U;if(Z.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(re),L.translateZ(X),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),te[10]===-1)L.projectionMatrix.copy(Z.projectionMatrix),L.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let me=xe+X,C=A+X,S=H-re,K=le+(fe-re),ce=N*A/C*me,ve=G*A/C*me;L.projectionMatrix.makePerspective(S,K,ce,ve,me,C),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ae(L,Z){Z===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(Z.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let Z=L.near,Q=L.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),k.near=b.near=M.near=Z,k.far=b.far=M.far=Q,(F!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,O=k.far),k.layers.mask=L.layers.mask|6,M.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;let fe=L.parent,te=k.cameras;ae(k,fe);for(let oe=0;oe<te.length;oe++)ae(te[oe],fe);te.length===2?ee(k,M,b):k.projectionMatrix.copy(M.projectionMatrix),ge(L,k,fe)};function ge(L,Z,Q){Q===null?L.matrix.copy(Z.matrixWorld):(L.matrix.copy(Q.matrixWorld),L.matrix.invert(),L.matrix.multiply(Z.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(Z.projectionMatrix),L.projectionMatrixInverse.copy(Z.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=xr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(L){c=L,f!==null&&(f.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(L){return p[L]};let _e=null;function ye(L,Z){if(u=Z.getViewerPose(l||o),m=Z,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let fe=!1;Q.length!==k.cameras.length&&(k.cameras.length=0,fe=!0);for(let A=0;A<Q.length;A++){let N=Q[A],G=null;if(d!==null)G=d.getViewport(N);else{let j=h.getViewSubImage(f,N);G=j.viewport,A===0&&(e.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(_))}let U=R[A];U===void 0&&(U=new Mn,U.layers.enable(A),U.viewport=new mt,R[A]=U),U.matrix.fromArray(N.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(N.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(G.x,G.y,G.width,G.height),A===0&&(k.matrix.copy(U.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),fe===!0&&k.cameras.push(U)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let A=h.getDepthInformation(Q[0]);A&&A.isValid&&A.texture&&g.init(A,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let A=0;A<Q.length;A++){let N=Q[A].camera;if(N){let G=p[N];G||(G=new Ta,p[N]=G);let U=h.getCameraImage(N);G.sourceTexture=U}}}}for(let Q=0;Q<w.length;Q++){let fe=E[Q],te=w[Q];fe!==null&&te!==void 0&&te.update(fe,Z,l||o)}_e&&_e(L,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let z=new Wm;z.setAnimationLoop(ye),this.setAnimationLoop=function(L){_e=L},this.dispose=function(){}}},Ir=new ri,pM=new it;au=class{constructor(e={}){let{canvas:t=hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=ln;let E=0,T=0,I=null,M=-1,b=null,R=new mt,k=new mt,F=null,O=new et(0),B=0,V=t.width,J=t.height,D=1,Y=null,ee=null,ae=new mt(0,0,V,J),ge=new mt(0,0,V,J),_e=!1,ye=new Mo,z=!1,L=!1,Z=new it,Q=new q,fe=new mt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function xe(){return I===null?D:1}let A=n;function N(P,ne){return t.getContext(P,ne)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),A===null){let ne="webgl2";if(A=N(ne,P),A===null)throw N(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let G,U,j,H,le,X,re,me,C,S,K,ce,ve,ue,Ge,Ce,Ve,Fe,he,Se,Oe,Ze,Pe,tt;function $(){G=new Ny(A),G.init(),Ze=new hM(A,G),U=new Ay(A,G,e,Ze),j=new lM(A,G),U.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),H=new Oy(A),le=new Jv,X=new uM(A,G,j,le,U,Ze,H),re=new Cy(_),me=new Dy(_),C=new G1(A),Pe=new Ty(A,C),S=new Uy(A,C,H,Pe),K=new zy(A,S,C,H),he=new By(A,U,X),Ce=new Ry(le),ce=new Kv(_,re,me,G,U,Pe,Ce),ve=new mM(_,le),ue=new $v,Ge=new sM(G),Fe=new wy(_,re,me,j,K,d,c),Ve=new aM(_,K,U),tt=new gM(A,H,U,j),Se=new Ey(A,G,H),Oe=new Fy(A,G,H),H.programs=ce.programs,_.capabilities=U,_.extensions=G,_.properties=le,_.renderLists=ue,_.shadowMap=Ve,_.state=j,_.info=H}$();let Ee=new Rf(_,A);this.xr=Ee,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let P=G.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=G.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(P){P!==void 0&&(D=P,this.setSize(V,J,!1))},this.getSize=function(P){return P.set(V,J)},this.setSize=function(P,ne,de=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=P,J=ne,t.width=Math.floor(P*D),t.height=Math.floor(ne*D),de===!0&&(t.style.width=P+"px",t.style.height=ne+"px"),this.setViewport(0,0,P,ne)},this.getDrawingBufferSize=function(P){return P.set(V*D,J*D).floor()},this.setDrawingBufferSize=function(P,ne,de){V=P,J=ne,D=de,t.width=Math.floor(P*de),t.height=Math.floor(ne*de),this.setViewport(0,0,P,ne)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(ae)},this.setViewport=function(P,ne,de,pe){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,ne,de,pe),j.viewport(R.copy(ae).multiplyScalar(D).round())},this.getScissor=function(P){return P.copy(ge)},this.setScissor=function(P,ne,de,pe){P.isVector4?ge.set(P.x,P.y,P.z,P.w):ge.set(P,ne,de,pe),j.scissor(k.copy(ge).multiplyScalar(D).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(P){j.setScissorTest(_e=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){ee=P},this.getClearColor=function(P){return P.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(P=!0,ne=!0,de=!0){let pe=0;if(P){let ie=!1;if(I!==null){let Ae=I.texture.format;ie=Ae===Al||Ae===El||Ae===Tl}if(ie){let Ae=I.texture.type,Le=Ae===Li||Ae===Ys||Ae===Io||Ae===Lo||Ae===bl||Ae===Sl,He=Fe.getClearColor(),Be=Fe.getClearAlpha(),Xe=He.r,$e=He.g,Je=He.b;Le?(m[0]=Xe,m[1]=$e,m[2]=Je,m[3]=Be,A.clearBufferuiv(A.COLOR,0,m)):(x[0]=Xe,x[1]=$e,x[2]=Je,x[3]=Be,A.clearBufferiv(A.COLOR,0,x))}else pe|=A.COLOR_BUFFER_BIT}ne&&(pe|=A.DEPTH_BUFFER_BIT),de&&(pe|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Fe.dispose(),ue.dispose(),Ge.dispose(),le.dispose(),re.dispose(),me.dispose(),K.dispose(),Pe.dispose(),tt.dispose(),ce.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",on),Ee.removeEventListener("sessionend",$i),Zn.stop()};function Ie(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let P=H.autoReset,ne=Ve.enabled,de=Ve.autoUpdate,pe=Ve.needsUpdate,ie=Ve.type;$(),H.autoReset=P,Ve.enabled=ne,Ve.autoUpdate=de,Ve.needsUpdate=pe,Ve.type=ie}function we(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Me(P){let ne=P.target;ne.removeEventListener("dispose",Me),De(ne)}function De(P){ke(P),le.remove(P)}function ke(P){let ne=le.get(P).programs;ne!==void 0&&(ne.forEach(function(de){ce.releaseProgram(de)}),P.isShaderMaterial&&ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,ne,de,pe,ie,Ae){ne===null&&(ne=te);let Le=ie.isMesh&&ie.matrixWorld.determinant()<0,He=ts(P,ne,de,pe,ie);j.setMaterial(pe,Le);let Be=de.index,Xe=1;if(pe.wireframe===!0){if(Be=S.getWireframeAttribute(de),Be===void 0)return;Xe=2}let $e=de.drawRange,Je=de.attributes.position,ct=$e.start*Xe,St=($e.start+$e.count)*Xe;Ae!==null&&(ct=Math.max(ct,Ae.start*Xe),St=Math.min(St,(Ae.start+Ae.count)*Xe)),Be!==null?(ct=Math.max(ct,0),St=Math.min(St,Be.count)):Je!=null&&(ct=Math.max(ct,0),St=Math.min(St,Je.count));let dt=St-ct;if(dt<0||dt===1/0)return;Pe.setup(ie,pe,He,de,Be);let xt,It=Se;if(Be!==null&&(xt=C.get(Be),It=Oe,It.setIndex(xt)),ie.isMesh)pe.wireframe===!0?(j.setLineWidth(pe.wireframeLinewidth*xe()),It.setMode(A.LINES)):It.setMode(A.TRIANGLES);else if(ie.isLine){let Qe=pe.linewidth;Qe===void 0&&(Qe=1),j.setLineWidth(Qe*xe()),ie.isLineSegments?It.setMode(A.LINES):ie.isLineLoop?It.setMode(A.LINE_LOOP):It.setMode(A.LINE_STRIP)}else ie.isPoints?It.setMode(A.POINTS):ie.isSprite&&It.setMode(A.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))It.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Qe=ie._multiDrawStarts,kt=ie._multiDrawCounts,pt=ie._multiDrawCount,$t=Be?C.get(Be).bytesPerElement:1,Tn=le.get(pe).currentProgram.getUniforms();for(let En=0;En<pt;En++)Tn.setValue(A,"_gl_DrawID",En),It.render(Qe[En]/$t,kt[En])}else if(ie.isInstancedMesh)It.renderInstances(ct,dt,ie.count);else if(de.isInstancedBufferGeometry){let Qe=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,kt=Math.min(de.instanceCount,Qe);It.renderInstances(ct,dt,kt)}else It.render(ct,dt)};function rt(P,ne,de){P.transparent===!0&&P.side===nn&&P.forceSinglePass===!1?(P.side=Wn,P.needsUpdate=!0,vt(P,ne,de),P.side=si,P.needsUpdate=!0,vt(P,ne,de),P.side=nn):vt(P,ne,de)}this.compile=function(P,ne,de=null){de===null&&(de=P),p=Ge.get(de),p.init(ne),y.push(p),de.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),P!==de&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights();let pe=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ae=ie.material;if(Ae)if(Array.isArray(Ae))for(let Le=0;Le<Ae.length;Le++){let He=Ae[Le];rt(He,de,ie),pe.add(He)}else rt(Ae,de,ie),pe.add(Ae)}),p=y.pop(),pe},this.compileAsync=function(P,ne,de=null){let pe=this.compile(P,ne,de);return new Promise(ie=>{function Ae(){if(pe.forEach(function(Le){le.get(Le).currentProgram.isReady()&&pe.delete(Le)}),pe.size===0){ie(P);return}setTimeout(Ae,10)}G.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let nt=null;function jt(P){nt&&nt(P)}function on(){Zn.stop()}function $i(){Zn.start()}let Zn=new Wm;Zn.setAnimationLoop(jt),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(P){nt=P,Ee.setAnimationLoop(P),P===null?Zn.stop():Zn.start()},Ee.addEventListener("sessionstart",on),Ee.addEventListener("sessionend",$i),this.render=function(P,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(ne),ne=Ee.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,ne,I),p=Ge.get(P,y.length),p.init(ne),y.push(p),Z.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ye.setFromProjectionMatrix(Z,Ai,ne.reversedDepth),L=this.localClippingEnabled,z=Ce.init(this.clippingPlanes,L),g=ue.get(P,v.length),g.init(),v.push(g),Ee.enabled===!0&&Ee.isPresenting===!0){let Ae=_.xr.getDepthSensingMesh();Ae!==null&&Qi(Ae,ne,-1/0,_.sortObjects)}Qi(P,ne,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,ee),oe=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,oe&&Fe.addToRenderList(g,P),this.info.render.frame++,z===!0&&Ce.beginShadows();let de=p.state.shadowsArray;Ve.render(de,P,ne),z===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let pe=g.opaque,ie=g.transmissive;if(p.setupLights(),ne.isArrayCamera){let Ae=ne.cameras;if(ie.length>0)for(let Le=0,He=Ae.length;Le<He;Le++){let Be=Ae[Le];er(pe,ie,P,Be)}oe&&Fe.render(P);for(let Le=0,He=Ae.length;Le<He;Le++){let Be=Ae[Le];Qs(g,P,Be,Be.viewport)}}else ie.length>0&&er(pe,ie,P,ne),oe&&Fe.render(P),Qs(g,P,ne);I!==null&&T===0&&(X.updateMultisampleRenderTarget(I),X.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(_,P,ne),Pe.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],z===!0&&Ce.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Qi(P,ne,de,pe){if(P.visible===!1)return;if(P.layers.test(ne.layers)){if(P.isGroup)de=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ne);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ye.intersectsSprite(P)){pe&&fe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Z);let Le=K.update(P),He=P.material;He.visible&&g.push(P,Le,He,de,fe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ye.intersectsObject(P))){let Le=K.update(P),He=P.material;if(pe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),fe.copy(P.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),fe.copy(Le.boundingSphere.center)),fe.applyMatrix4(P.matrixWorld).applyMatrix4(Z)),Array.isArray(He)){let Be=Le.groups;for(let Xe=0,$e=Be.length;Xe<$e;Xe++){let Je=Be[Xe],ct=He[Je.materialIndex];ct&&ct.visible&&g.push(P,Le,ct,de,fe.z,Je)}}else He.visible&&g.push(P,Le,He,de,fe.z,null)}}let Ae=P.children;for(let Le=0,He=Ae.length;Le<He;Le++)Qi(Ae[Le],ne,de,pe)}function Qs(P,ne,de,pe){let ie=P.opaque,Ae=P.transmissive,Le=P.transparent;p.setupLightsView(de),z===!0&&Ce.setGlobalState(_.clippingPlanes,de),pe&&j.viewport(R.copy(pe)),ie.length>0&&es(ie,ne,de),Ae.length>0&&es(Ae,ne,de),Le.length>0&&es(Le,ne,de),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function er(P,ne,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[pe.id]===void 0&&(p.state.transmissionRenderTarget[pe.id]=new Hi(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Po:Li,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[pe.id],Le=pe.viewport||R;Ae.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),Be=_.getActiveCubeFace(),Xe=_.getActiveMipmapLevel();_.setRenderTarget(Ae),_.getClearColor(O),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Fe.render(de);let $e=_.toneMapping;_.toneMapping=Ss;let Je=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),p.setupLightsView(pe),z===!0&&Ce.setGlobalState(_.clippingPlanes,pe),es(P,de,pe),X.updateMultisampleRenderTarget(Ae),X.updateRenderTargetMipmap(Ae),G.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let St=0,dt=ne.length;St<dt;St++){let xt=ne[St],It=xt.object,Qe=xt.geometry,kt=xt.material,pt=xt.group;if(kt.side===nn&&It.layers.test(pe.layers)){let $t=kt.side;kt.side=Wn,kt.needsUpdate=!0,Rs(It,de,pe,Qe,kt,pt),kt.side=$t,kt.needsUpdate=!0,ct=!0}}ct===!0&&(X.updateMultisampleRenderTarget(Ae),X.updateRenderTargetMipmap(Ae))}_.setRenderTarget(He,Be,Xe),_.setClearColor(O,B),Je!==void 0&&(pe.viewport=Je),_.toneMapping=$e}function es(P,ne,de){let pe=ne.isScene===!0?ne.overrideMaterial:null;for(let ie=0,Ae=P.length;ie<Ae;ie++){let Le=P[ie],He=Le.object,Be=Le.geometry,Xe=Le.group,$e=Le.material;$e.allowOverride===!0&&pe!==null&&($e=pe),He.layers.test(de.layers)&&Rs(He,ne,de,Be,$e,Xe)}}function Rs(P,ne,de,pe,ie,Ae){P.onBeforeRender(_,ne,de,pe,ie,Ae),P.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(_,ne,de,pe,P,Ae),ie.transparent===!0&&ie.side===nn&&ie.forceSinglePass===!1?(ie.side=Wn,ie.needsUpdate=!0,_.renderBufferDirect(de,ne,pe,ie,P,Ae),ie.side=si,ie.needsUpdate=!0,_.renderBufferDirect(de,ne,pe,ie,P,Ae),ie.side=nn):_.renderBufferDirect(de,ne,pe,ie,P,Ae),P.onAfterRender(_,ne,de,pe,ie,Ae)}function vt(P,ne,de){ne.isScene!==!0&&(ne=te);let pe=le.get(P),ie=p.state.lights,Ae=p.state.shadowsArray,Le=ie.state.version,He=ce.getParameters(P,ie.state,Ae,ne,de),Be=ce.getProgramCacheKey(He),Xe=pe.programs;pe.environment=P.isMeshStandardMaterial?ne.environment:null,pe.fog=ne.fog,pe.envMap=(P.isMeshStandardMaterial?me:re).get(P.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&P.envMap===null?ne.environmentRotation:P.envMapRotation,Xe===void 0&&(P.addEventListener("dispose",Me),Xe=new Map,pe.programs=Xe);let $e=Xe.get(Be);if($e!==void 0){if(pe.currentProgram===$e&&pe.lightsStateVersion===Le)return kr(P,He),$e}else He.uniforms=ce.getUniforms(P),P.onBeforeCompile(He,_),$e=ce.acquireProgram(He,Be),Xe.set(Be,$e),pe.uniforms=He.uniforms;let Je=pe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=Ce.uniform),kr(P,He),pe.needsLights=Wo(P),pe.lightsStateVersion=Le,pe.needsLights&&(Je.ambientLightColor.value=ie.state.ambient,Je.lightProbe.value=ie.state.probe,Je.directionalLights.value=ie.state.directional,Je.directionalLightShadows.value=ie.state.directionalShadow,Je.spotLights.value=ie.state.spot,Je.spotLightShadows.value=ie.state.spotShadow,Je.rectAreaLights.value=ie.state.rectArea,Je.ltc_1.value=ie.state.rectAreaLTC1,Je.ltc_2.value=ie.state.rectAreaLTC2,Je.pointLights.value=ie.state.point,Je.pointLightShadows.value=ie.state.pointShadow,Je.hemisphereLights.value=ie.state.hemi,Je.directionalShadowMap.value=ie.state.directionalShadowMap,Je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Je.spotShadowMap.value=ie.state.spotShadowMap,Je.spotLightMatrix.value=ie.state.spotLightMatrix,Je.spotLightMap.value=ie.state.spotLightMap,Je.pointShadowMap.value=ie.state.pointShadowMap,Je.pointShadowMatrix.value=ie.state.pointShadowMatrix),pe.currentProgram=$e,pe.uniformsList=null,$e}function zr(P){if(P.uniformsList===null){let ne=P.currentProgram.getUniforms();P.uniformsList=Oo.seqWithValue(ne.seq,P.uniforms)}return P.uniformsList}function kr(P,ne){let de=le.get(P);de.outputColorSpace=ne.outputColorSpace,de.batching=ne.batching,de.batchingColor=ne.batchingColor,de.instancing=ne.instancing,de.instancingColor=ne.instancingColor,de.instancingMorph=ne.instancingMorph,de.skinning=ne.skinning,de.morphTargets=ne.morphTargets,de.morphNormals=ne.morphNormals,de.morphColors=ne.morphColors,de.morphTargetsCount=ne.morphTargetsCount,de.numClippingPlanes=ne.numClippingPlanes,de.numIntersection=ne.numClipIntersection,de.vertexAlphas=ne.vertexAlphas,de.vertexTangents=ne.vertexTangents,de.toneMapping=ne.toneMapping}function ts(P,ne,de,pe,ie){ne.isScene!==!0&&(ne=te),X.resetTextureUnits();let Ae=ne.fog,Le=pe.isMeshStandardMaterial?ne.environment:null,He=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:An,Be=(pe.isMeshStandardMaterial?me:re).get(pe.envMap||Le),Xe=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,$e=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),Je=!!de.morphAttributes.position,ct=!!de.morphAttributes.normal,St=!!de.morphAttributes.color,dt=Ss;pe.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(dt=_.toneMapping);let xt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,It=xt!==void 0?xt.length:0,Qe=le.get(pe),kt=p.state.lights;if(z===!0&&(L===!0||P!==b)){let Ke=P===b&&pe.id===M;Ce.setState(pe,P,Ke)}let pt=!1;pe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==kt.state.version||Qe.outputColorSpace!==He||ie.isBatchedMesh&&Qe.batching===!1||!ie.isBatchedMesh&&Qe.batching===!0||ie.isBatchedMesh&&Qe.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Qe.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Qe.instancing===!1||!ie.isInstancedMesh&&Qe.instancing===!0||ie.isSkinnedMesh&&Qe.skinning===!1||!ie.isSkinnedMesh&&Qe.skinning===!0||ie.isInstancedMesh&&Qe.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Qe.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Qe.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Qe.instancingMorph===!1&&ie.morphTexture!==null||Qe.envMap!==Be||pe.fog===!0&&Qe.fog!==Ae||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Ce.numPlanes||Qe.numIntersection!==Ce.numIntersection)||Qe.vertexAlphas!==Xe||Qe.vertexTangents!==$e||Qe.morphTargets!==Je||Qe.morphNormals!==ct||Qe.morphColors!==St||Qe.toneMapping!==dt||Qe.morphTargetsCount!==It)&&(pt=!0):(pt=!0,Qe.__version=pe.version);let $t=Qe.currentProgram;pt===!0&&($t=vt(pe,ne,ie));let Tn=!1,En=!1,tr=!1,Pt=$t.getUniforms(),_n=Qe.uniforms;if(j.useProgram($t.program)&&(Tn=!0,En=!0,tr=!0),pe.id!==M&&(M=pe.id,En=!0),Tn||b!==P){j.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Pt.setValue(A,"projectionMatrix",P.projectionMatrix),Pt.setValue(A,"viewMatrix",P.matrixWorldInverse);let Qt=Pt.map.cameraPosition;Qt!==void 0&&Qt.setValue(A,Q.setFromMatrixPosition(P.matrixWorld)),U.logarithmicDepthBuffer&&Pt.setValue(A,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&Pt.setValue(A,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,En=!0,tr=!0)}if(ie.isSkinnedMesh){Pt.setOptional(A,ie,"bindMatrix"),Pt.setOptional(A,ie,"bindMatrixInverse");let Ke=ie.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Pt.setValue(A,"boneTexture",Ke.boneTexture,X))}ie.isBatchedMesh&&(Pt.setOptional(A,ie,"batchingTexture"),Pt.setValue(A,"batchingTexture",ie._matricesTexture,X),Pt.setOptional(A,ie,"batchingIdTexture"),Pt.setValue(A,"batchingIdTexture",ie._indirectTexture,X),Pt.setOptional(A,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Pt.setValue(A,"batchingColorTexture",ie._colorsTexture,X));let On=de.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&he.update(ie,de,$t),(En||Qe.receiveShadow!==ie.receiveShadow)&&(Qe.receiveShadow=ie.receiveShadow,Pt.setValue(A,"receiveShadow",ie.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(_n.envMap.value=Be,_n.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&ne.environment!==null&&(_n.envMapIntensity.value=ne.environmentIntensity),En&&(Pt.setValue(A,"toneMappingExposure",_.toneMappingExposure),Qe.needsLights&&Iu(_n,tr),Ae&&pe.fog===!0&&ve.refreshFogUniforms(_n,Ae),ve.refreshMaterialUniforms(_n,pe,D,J,p.state.transmissionRenderTarget[P.id]),Oo.upload(A,zr(Qe),_n,X)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Oo.upload(A,zr(Qe),_n,X),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&Pt.setValue(A,"center",ie.center),Pt.setValue(A,"modelViewMatrix",ie.modelViewMatrix),Pt.setValue(A,"normalMatrix",ie.normalMatrix),Pt.setValue(A,"modelMatrix",ie.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let Ke=pe.uniformsGroups;for(let Qt=0,Hr=Ke.length;Qt<Hr;Qt++){let ns=Ke[Qt];tt.update(ns,$t),tt.bind(ns,$t)}}return $t}function Iu(P,ne){P.ambientLightColor.needsUpdate=ne,P.lightProbe.needsUpdate=ne,P.directionalLights.needsUpdate=ne,P.directionalLightShadows.needsUpdate=ne,P.pointLights.needsUpdate=ne,P.pointLightShadows.needsUpdate=ne,P.spotLights.needsUpdate=ne,P.spotLightShadows.needsUpdate=ne,P.rectAreaLights.needsUpdate=ne,P.hemisphereLights.needsUpdate=ne}function Wo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,ne,de){let pe=le.get(P);pe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),le.get(P.texture).__webglTexture=ne,le.get(P.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:de,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,ne){let de=le.get(P);de.__webglFramebuffer=ne,de.__useDefaultFramebuffer=ne===void 0};let Xo=A.createFramebuffer();this.setRenderTarget=function(P,ne=0,de=0){I=P,E=ne,T=de;let pe=!0,ie=null,Ae=!1,Le=!1;if(P){let Be=le.get(P);if(Be.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(A.FRAMEBUFFER,null),pe=!1;else if(Be.__webglFramebuffer===void 0)X.setupRenderTarget(P);else if(Be.__hasExternalTextures)X.rebindTextures(P,le.get(P.texture).__webglTexture,le.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Je=P.depthTexture;if(Be.__boundDepthTexture!==Je){if(Je!==null&&le.has(Je)&&(P.width!==Je.image.width||P.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Le=!0);let $e=le.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[ne])?ie=$e[ne][de]:ie=$e[ne],Ae=!0):P.samples>0&&X.useMultisampledRTT(P)===!1?ie=le.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?ie=$e[de]:ie=$e,R.copy(P.viewport),k.copy(P.scissor),F=P.scissorTest}else R.copy(ae).multiplyScalar(D).floor(),k.copy(ge).multiplyScalar(D).floor(),F=_e;if(de!==0&&(ie=Xo),j.bindFramebuffer(A.FRAMEBUFFER,ie)&&pe&&j.drawBuffers(P,ie),j.viewport(R),j.scissor(k),j.setScissorTest(F),Ae){let Be=le.get(P.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be.__webglTexture,de)}else if(Le){let Be=ne;for(let Xe=0;Xe<P.textures.length;Xe++){let $e=le.get(P.textures[Xe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,de,Be)}}else if(P!==null&&de!==0){let Be=le.get(P.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Be.__webglTexture,de)}M=-1},this.readRenderTargetPixels=function(P,ne,de,pe,ie,Ae,Le,He=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=le.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Be){j.bindFramebuffer(A.FRAMEBUFFER,Be);try{let Xe=P.textures[He],$e=Xe.format,Je=Xe.type;if(!U.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!U.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=P.width-pe&&de>=0&&de<=P.height-ie&&(P.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+He),A.readPixels(ne,de,pe,ie,Ze.convert($e),Ze.convert(Je),Ae))}finally{let Xe=I!==null?le.get(I).__webglFramebuffer:null;j.bindFramebuffer(A.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(P,ne,de,pe,ie,Ae,Le,He=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=le.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Be)if(ne>=0&&ne<=P.width-pe&&de>=0&&de<=P.height-ie){j.bindFramebuffer(A.FRAMEBUFFER,Be);let Xe=P.textures[He],$e=Xe.format,Je=Xe.type;if(!U.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ct),A.bufferData(A.PIXEL_PACK_BUFFER,Ae.byteLength,A.STREAM_READ),P.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+He),A.readPixels(ne,de,pe,ie,Ze.convert($e),Ze.convert(Je),0);let St=I!==null?le.get(I).__webglFramebuffer:null;j.bindFramebuffer(A.FRAMEBUFFER,St);let dt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await fm(A,dt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ct),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ae),A.deleteBuffer(ct),A.deleteSync(dt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,ne=null,de=0){let pe=Math.pow(2,-de),ie=Math.floor(P.image.width*pe),Ae=Math.floor(P.image.height*pe),Le=ne!==null?ne.x:0,He=ne!==null?ne.y:0;X.setTexture2D(P,0),A.copyTexSubImage2D(A.TEXTURE_2D,de,0,0,Le,He,ie,Ae),j.unbindTexture()};let Vr=A.createFramebuffer(),qo=A.createFramebuffer();this.copyTextureToTexture=function(P,ne,de=null,pe=null,ie=0,Ae=null){Ae===null&&(ie!==0?(mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=ie,ie=0):Ae=0);let Le,He,Be,Xe,$e,Je,ct,St,dt,xt=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(de!==null)Le=de.max.x-de.min.x,He=de.max.y-de.min.y,Be=de.isBox3?de.max.z-de.min.z:1,Xe=de.min.x,$e=de.min.y,Je=de.isBox3?de.min.z:0;else{let On=Math.pow(2,-ie);Le=Math.floor(xt.width*On),He=Math.floor(xt.height*On),P.isDataArrayTexture?Be=xt.depth:P.isData3DTexture?Be=Math.floor(xt.depth*On):Be=1,Xe=0,$e=0,Je=0}pe!==null?(ct=pe.x,St=pe.y,dt=pe.z):(ct=0,St=0,dt=0);let It=Ze.convert(ne.format),Qe=Ze.convert(ne.type),kt;ne.isData3DTexture?(X.setTexture3D(ne,0),kt=A.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(X.setTexture2DArray(ne,0),kt=A.TEXTURE_2D_ARRAY):(X.setTexture2D(ne,0),kt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,ne.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,ne.unpackAlignment);let pt=A.getParameter(A.UNPACK_ROW_LENGTH),$t=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Tn=A.getParameter(A.UNPACK_SKIP_PIXELS),En=A.getParameter(A.UNPACK_SKIP_ROWS),tr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,xt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,xt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Xe),A.pixelStorei(A.UNPACK_SKIP_ROWS,$e),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Je);let Pt=P.isDataArrayTexture||P.isData3DTexture,_n=ne.isDataArrayTexture||ne.isData3DTexture;if(P.isDepthTexture){let On=le.get(P),Ke=le.get(ne),Qt=le.get(On.__renderTarget),Hr=le.get(Ke.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,Qt.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,Hr.__webglFramebuffer);for(let ns=0;ns<Be;ns++)Pt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,le.get(P).__webglTexture,ie,Je+ns),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,le.get(ne).__webglTexture,Ae,dt+ns)),A.blitFramebuffer(Xe,$e,Le,He,ct,St,Le,He,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||le.has(P)){let On=le.get(P),Ke=le.get(ne);j.bindFramebuffer(A.READ_FRAMEBUFFER,Vr),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,qo);for(let Qt=0;Qt<Be;Qt++)Pt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,On.__webglTexture,ie,Je+Qt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,On.__webglTexture,ie),_n?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ke.__webglTexture,Ae,dt+Qt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ke.__webglTexture,Ae),ie!==0?A.blitFramebuffer(Xe,$e,Le,He,ct,St,Le,He,A.COLOR_BUFFER_BIT,A.NEAREST):_n?A.copyTexSubImage3D(kt,Ae,ct,St,dt+Qt,Xe,$e,Le,He):A.copyTexSubImage2D(kt,Ae,ct,St,Xe,$e,Le,He);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else _n?P.isDataTexture||P.isData3DTexture?A.texSubImage3D(kt,Ae,ct,St,dt,Le,He,Be,It,Qe,xt.data):ne.isCompressedArrayTexture?A.compressedTexSubImage3D(kt,Ae,ct,St,dt,Le,He,Be,It,xt.data):A.texSubImage3D(kt,Ae,ct,St,dt,Le,He,Be,It,Qe,xt):P.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Ae,ct,St,Le,He,It,Qe,xt.data):P.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Ae,ct,St,xt.width,xt.height,It,xt.data):A.texSubImage2D(A.TEXTURE_2D,Ae,ct,St,Le,He,It,Qe,xt);A.pixelStorei(A.UNPACK_ROW_LENGTH,pt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,$t),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Tn),A.pixelStorei(A.UNPACK_SKIP_ROWS,En),A.pixelStorei(A.UNPACK_SKIP_IMAGES,tr),Ae===0&&ne.generateMipmaps&&A.generateMipmap(kt),j.unbindTexture()},this.initRenderTarget=function(P){le.get(P).__webglFramebuffer===void 0&&X.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?X.setTextureCube(P,0):P.isData3DTexture?X.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?X.setTexture2DArray(P,0):X.setTexture2D(P,0),j.unbindTexture()},this.resetState=function(){E=0,T=0,I=null,j.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}});function Km(i,e,t,{key:n,floor:s},r){let o=i.domElement,a=i.getContext?.(),c=[s,...r];for(let T of c)T.layers.enable(1);n.layers.enable(1);let l=new Re,u={value:null},h=new Lt(new pi(2,2),new Cn({uniforms:{image:u,shift:{value:l}},vertexShader:`uniform vec2 shift;
  void main(){gl_Position=vec4(position.xy+shift,0.,1.);}`,fragmentShader:`uniform sampler2D image;
  uniform vec2 shift;
  void main(){
   ivec2 size=textureSize(image,0);
   ivec2 px=ivec2(gl_FragCoord.xy)-ivec2(round(shift*vec2(size)*.5));
   gl_FragColor=texelFetch(image,clamp(px,ivec2(0),size-1),0);
  }`,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));h.layers.set(1),h.renderOrder=1e4,h.frustumCulled=!1,e.add(h);let f=new it,d=new it,m=!1,x=!1,g=!0,p=0,v=0,y=0,_=0;function w(){m=!1,u.value?.dispose(),u.value=null,clearTimeout(_),_=0}o.addEventListener("webglcontextlost",w),o.addEventListener("webglcontextrestored",()=>{w(),x=!1}),document.addEventListener("visibilitychange",()=>{document.hidden&&w()});function E(T,I,M,b){if(!b||x)return m&&(m=!1,_=setTimeout(w,4500)),i.render(e,t),!0;_&&(clearTimeout(_),_=0);let R=o.width,k=o.height,F=t.projectionMatrix.elements;(!u.value||u.value.image.width!==R||u.value.image.height!==k)&&(w(),u.value=new Sa(R,k),g=!0);let O=t.layers.mask,B=i.shadowMap.autoUpdate,V=F[0]*R*.5,J=F[5]*t.matrixWorldInverse.elements[5]*k*.5,D=!m||T-y>.047;try{if(D){let ge=Math.round(I*V),_e=Math.round((M-.35)*J);p=I,v=M;let ye=F[12],z=F[13];for(let L of c)L.layers.set(1);try{if(F[12]-=2*ge/R,F[13]-=2*_e/k,i.render(e,t),f.copy(n.shadow.matrix),i.copyFramebufferToTexture(u.value),g&&(g=!1,a.getError()!==a.NO_ERROR))throw Error("Framebuffer copy unavailable")}finally{F[12]=ye,F[13]=z;for(let L of c)L.layers.enable(0)}m=!0,y=T}let Y=M-v,ee=I-p,ae=n.position;return l.set(2*Math.round(I*V)/R,2*Math.round((M-.35)*J)/k),n.shadow.matrix.copy(f).multiply(d.makeTranslation(-ee+Y*ae.x/ae.y,0,Y*ae.z/ae.y)),i.shadowMap.autoUpdate=!1,t.layers.set(1),i.render(e,t),n.shadow.matrix.copy(f),D||(y=-1/0),D}catch(Y){x=!0,w(),console.warn("Using direct 3D rendering",Y)}finally{i.shadowMap.autoUpdate=B,t.layers.mask=O}return i.render(e,t),!0}return E}var Jm=en(()=>{Di()});function jm(i,e,t){let n=document.createElement("section"),s=document.createElement("span");n.className="frameTest",n.setAttribute("aria-label","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u0438"),n.innerHTML='<output>\u2014 FPS</output><button type="button" class="checkGo">\u0422\u0435\u0441\u0442 2 \u043C\u0438\u043D</button><a href="./" aria-label="\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0432 \u0438\u0433\u0440\u0443">\xD7</a>',s.className="touchTrace",s.hidden=!0,i.classList.add("checking"),i.append(n,s);let r=n.querySelector("output"),o=n.querySelector("button"),a=-53,c=!1,l=0,u=!1,h=!1,f=-1,d=0,m=0,x=0,g=0,p=0,v=0;function y(){h&&(h=!1,t.up({pointerId:a,type:"pointercancel"})),s.hidden=!0}function _(){y(),u=!1,o.textContent="\u0422\u0435\u0441\u0442 2 \u043C\u0438\u043D",delete i.dataset.checking}o.onclick=()=>{if(u){_();return}c=!1,l=0,u=!0,f=-1,d=m=p=performance.now()*.001,x=v=g=0,o.textContent="\u0421\u0442\u043E\u043F",i.dataset.checking="on",t.wake()},i.addEventListener("pointerdown",T=>{n.contains(T.target)||(u&&_(),c&&(c=!1,g=x=v=m=0,o.textContent="\u0422\u0435\u0441\u0442 2 \u043C\u0438\u043D",r.textContent="\u2014 FPS"))},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),window.addEventListener("blur",_);function w(T,I,M,b,R){if(!u)return;let k=T-d;if(k>=60&&!l&&(l=x),k>=120){_(),c=!0,r.textContent=Math.round(l/60)+" \u2192 "+Math.round((x-l)/60)+" FPS",r.title=v+" \u043F\u043E\u043B\u043D\u044B\u0445 \u043A\u0430\u0434\u0440\u043E\u0432 3D \u0438\u0437 "+x+" \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0439 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F",o.textContent="\u0415\u0449\u0451 \u0440\u0430\u0437";return}let F=Math.floor(k/4.5),O=k-4.5*F,B=I*.5,V=R-1.04*b;if(f!==F&&(y(),f=F,h=!0,t.down({pointerId:a,button:0,x:B,y:V})),O>=3.5){y();return}let J=Math.min(1,O*4),D=B+b*.91*Math.sin(O*5.2)*J,Y=V-J*b*(1.17+.68*Math.sin(O*4.57));t.move({pointerId:a,x:D,y:Y}),s.hidden=!1,s.style.transform="translate3d("+D+"px,"+Y+"px,0)"}function E(T,I){if(c)return;if(!m||T-p>2){g=0,m=p=T;return}if(T<m||(g++,x++,I&&v++,T-p<.93))return;let M=Math.round(g/(T-p)),b=Math.max(0,Math.floor(T-d));r.textContent=M+" FPS"+(u?" \xB7 "+Math.floor(b/60)+":"+String(b%60).padStart(2,"0"):""),r.title=v+" \u043F\u043E\u043B\u043D\u044B\u0445 \u043A\u0430\u0434\u0440\u043E\u0432 3D \u0438\u0437 "+x+" \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0439 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F",g=0,m=p=T}return{advance:w,sample:E}}var $m=en(()=>{});function xM(){return new Promise(i=>{if(typeof indexedDB>"u"){i(null);return}let e=indexedDB.open("makaka-saves",1);e.onupgradeneeded=()=>e.result.createObjectStore("game"),e.onblocked=e.onerror=()=>i(null),e.onsuccess=()=>i(e.result),setTimeout(()=>i(null),1350)}).catch(()=>null)}async function Qm(i,e,t=!1){let n=await xM(),s,r=0,o=!1,a=document.getElementById("saveNote"),c=f=>{a&&(a.textContent=f)};try{s=JSON.parse(localStorage.getItem($a))}catch{}let u=n?await new Promise(f=>{try{let d=n.transaction("game").objectStore("game").get($a);d.onsuccess=()=>f(d.result),d.onerror=()=>f(null),setTimeout(()=>f(null),950)}catch{f(null)}}):null;if(u&&(!s||(u.savedOn||0)>(s.savedOn||0))&&(s=u),s&&typeof s.name=="string"&&(Object.assign(i,s),r=i.savedOn||0),t)return()=>{};function h(){let f=!1;try{if(JSON.parse(localStorage.getItem($a))?.savedOn>r){!document.hidden&&!o&&(o=!0,window.location.reload());return}}catch{}i.savedOn=r=Math.max(r+1,Date.now());try{localStorage.setItem($a,JSON.stringify(i)),f=!0}catch{}try{if(n){let d=n.transaction("game","readwrite");return d.objectStore("game").put(i,$a),f||(d.onabort=()=>c("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441.")),d}}catch{}return f||c("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441."),f}return e.addEventListener("pointerdown",()=>{try{navigator.storage?.persist?.().catch(()=>{})}catch{}},{once:!0}),window.addEventListener("pageshow",f=>{f.persisted&&h()}),()=>h()}var $a,e0=en(()=>{$a="momo-v1"});function Ct(i,e={}){return new Ci({color:i,roughness:.75,side:nn,...e})}function i0(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}function Et(i,e,t,n){return i0(i,new zo,e,t,n)}function Xn(i,e,t,n,s,r){let o=i0(i,new Lt(e,t.isMaterial?t:Ct(t)),n,s,r);return o.castShadow=!o.material.transparent,o.receiveShadow=!0,o}function Ue(i,e,t,n,s,r,o,a){let c=Xn(i,uu,e,t,n,s);return c.scale.set(r,o,a),c}function Rt(i,e,t,n,s=38){let r=Array.from({length:s+1},(c,l)=>n(l/s)),o=r[0].distanceToSquared(r[s])<1e-10;o&&r.pop();let a=new gs(r,o);return Xn(i,new Xs(a,s,t,10,o),e,0,0,0)}function In(i,e,t,n=56,s=22){let r=new pi(1,1,n,s),o=r.attributes.position;for(let u=0;u<o.count;u++){let h=u%(n+1)/n,f=Math.floor(u/(n+1))/s;o.setXYZ(u,...t(h,f).toArray())}r.computeVertexNormals();let a=r.attributes.normal,c=new Mt,l=new Mt;for(let u=0;u<o.count;u+=n+1)if(!(c.fromBufferAttribute(o,u).distanceToSquared(l.fromBufferAttribute(o,u+n))>1e-10)){c.fromBufferAttribute(a,u).add(l.fromBufferAttribute(a,u+n)).normalize();for(let h of[u,u+n])a.setXYZ(h,c.x,c.y,c.z)}return Xn(i,r,e,0,0,0)}function li(i,e,t,n,s,r){let o=new xs;for(let a=0;a<10;a++){let c=qt*a/10,l=a%2?.55*r:r;o[a?"lineTo":"moveTo"](at(c)*l,Tt(c)*l)}return o.closePath(),Xn(i,new Ua(o,{depth:.012,bevelThickness:.008,bevelSize:.01,bevelSegments:3}),e,t,n,s)}function s0(i,e,t,n){function s(z){let L=Et(i[z]);return L.quaternion.copy(e[z].rot).invert(),L.position.copy(e[z].pos).multiplyScalar(-1).applyQuaternion(L.quaternion),L}let r=s("Head"),o=s("Spine"),a=[[],[],[],[],[]],c=a.map(()=>[]),l=Ct(16773053),u=Ct(16757802,{metalness:.22,roughness:.38}),h=["ArmL","ArmR","ElbowL","ElbowR"].map(s);function f(z,L,Z){let Q=e[L].pos,fe=e[Z].pos,te=Et(z,Q.x,Q.y,Q.z);return te.quaternion.setFromUnitVectors(new Mt(0,1,0),fe.clone().sub(Q).normalize()),te}function d(z,L,Z,Q,fe){Xn(z,new Ws(Q,Z,fe,36),L,0,fe/2,0),Ue(z,L,0,0,0,Z,Z*.76,Z)}function m(z,L,Z,Q){Xn(z,new Ws(Z-.013,Z+.012,.107,36),L,0,Q-.018,0),v(z,L,Q+.034,Z-.012,Z-.012,.017,0),v(z,l,Q-.067,Z+.008,Z+.008,.011,0)}let x=z=>{let L=Ct(z);return L.onBeforeCompile=Z=>{Z.uniforms.soil=t.uniforms.soil,Z.vertexShader=`varying vec3 textile;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
textile=position;`),Z.fragmentShader=`uniform float soil; varying vec3 textile;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 st=textile*143.;float knit=.042*sin(st.y*1.7+cos(st.x)*2.)+.031*cos(st.x*2.+sin(st.z*2.));float spot=sin(9.*textile.x+2.*cos(6.*textile.y))+cos(12.*textile.y+3.*sin(5.*textile.z))+.25*sin(st.y*.3+st.x*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.185,.075,.025),soil*(.24+.64*smoothstep(.38,1.17,spot)))*(.97+knit);`)},L},g=Ct(16774888),p=Ct(2562358,{roughness:.2});function v(z,L,Z,Q,fe,te,oe=.06){return Rt(z,L,te,xe=>new Mt(Q*at(qt*xe),Z,oe+fe*Tt(qt*xe)),80)}function y(z,L,Z=.71,Q=.936,fe=.916){In(z,L,(te,oe)=>{let xe=qt*te,A=oe*1.569;return new Mt(Q*at(xe)*Tt(A),3.545+Z*at(A),.06+fe*Tt(xe)*Tt(A))},80,25)}function _(z,L,Z,Q,fe,te){In(z,L,(oe,xe)=>new Mt(fe*at(oe*qt),Z+Q*xe,.06+te*Tt(oe*qt)),80,3);for(let oe of[Z,Z+Q])v(z,L,oe,fe,te,.016)}function w(z,L,Z,Q,fe){let te=(oe,xe)=>new Mt((.805+(Z-.805)*xe)*at(qt*oe),3.576+fe*xe**1.65,.06+(.79+(Q-.79)*xe)*Tt(qt*oe));In(z,L,te,80,12),Rt(z,L,.029,oe=>te(oe,1),80)}function E(z,L,Z,Q){let fe=Et(z,L,Z,Q);fe.rotation.y=.53;for(let te=0;te<7;te++){let oe=qt*te/7;Ue(fe,g,.109*at(oe),.109*Tt(oe),0,.064,.092,.046).rotation.z=-oe}Ue(fe,u,0,0,.045,.087,.087,.052)}function T(z){let L=Et(r);if(z===0){let Z=x(15545931),Q=x(12132920);y(L,Z),v(L,Q,3.56,.936,.916,.023),Ue(L,Q,0,3.529,.774,.885,.048,.606).rotation.x=.087,Ue(L,Z,0,3.552,.774,.89,.046,.61).rotation.x=.087,Ue(L,Z,0,4.261,.06,.096,.053,.096);for(let fe=0;fe<6;fe++)Rt(L,Q,.008,te=>new Mt(.938*at(te*1.528)*at(fe*ci/3+.52),3.545+.713*Tt(te*1.528),.06+.919*at(te*1.528)*Tt(fe*ci/3+.52)));li(L,l,0,3.835,.931,.153).rotation.x=-.52}else if(z===1){let Z=x(3768523),Q=x(6806486);y(L,Z),_(L,Q,3.524,.218,.96,.936);for(let te=0;te<48;te++){let oe=qt*te/48;Rt(L,Q,.023,xe=>new Mt(.957*at(oe),3.544+.175*xe,.06+.934*Tt(oe)),4)}for(let te of[3.536,3.744])v(L,Q,te,.957,.936,.034);let fe=Et(L,0,4.375,.06);Ue(fe,l,0,0,0,.218,.218,.218);for(let te=0;te<28;te++){let oe=(te+.5)/14-1,xe=t0(1-oe*oe);Ue(fe,l,.168*xe*at(te*2.4),.168*oe,.168*xe*Tt(te*2.4),.077,.077,.077)}}else if(z===2){let Z=Et(L,0,3.65,.06),Q=Ct(15677534,{roughness:.18}),fe=(te,oe)=>{let xe=qt*te,A=.826+.065*oe;return new Mt(A*at(xe),oe*(.34+.313*n0(lu(Tt(xe*3.5)),4)),A*Tt(xe))};In(Z,u,fe,168,12),Rt(Z,l,.054,te=>fe(te,0),112),Rt(Z,u,.023,te=>fe(te,1),168),v(Z,u,.096,.84,.84,.025,0);for(let te=0;te<7;te++){let oe=qt*te/7;Ue(Z,u,.891*at(oe),.66,.891*Tt(oe),.061,.061,.061);let xe=Et(Z,.859*at(oe),.257,.859*Tt(oe));xe.rotation.y=oe,Ue(xe,l,0,0,0,.121,.142,.053),Ue(xe,te%2?4377306:Q,0,0,.038,.089,.112,.06),Ue(xe,g,-.027,.051,.087,.017,.025,.011)}}else if(z===3){let Z=x(16759382),Q=x(2189451);y(L,Z,.653,.929,.899),w(L,Z,1.237,1.16,-.096),_(L,Q,3.588,.147,.93,.905),v(L,l,3.543,1.129,1.059,.008),E(L,.494,3.712,.857)}else if(z===4){let Z=x(16749230),Q=x(16760272);y(L,Q,.582),v(L,g,3.576,.938,.924,.064);for(let fe of[-1,1]){let te=Et(L,.365*fe,4.021,.117);te.rotation.z=-fe*(fe===1?.47:.29),Ue(te,Q,0,.296,0,.211,.493,.14),Ue(te,Z,0,.341,.088,.137,.359,.069),Ue(te,l,0,.334,.134,.089,.286,.029)}E(L,.558,3.719,.807)}else if(z===5){let Z=x(4797542),Q=x(14369656);w(L,Z,1.14,1.07,.033),Xn(L,new Ws(.897,.831,.797,80),Z,0,3.992,.06),v(L,Z,4.39,.894,.894,.026),_(L,Q,3.614,.247,.867,.867),li(L,u,0,3.75,.951,.169).rotation.x=.06}else{let Z=x(6733392),Q=x(3575632);y(L,Z,.603),v(L,Q,3.557,.94,.917,.04);for(let fe of[-1,1]){let te=Et(L,fe*.454,4.102,.476);Ue(te,Z,0,0,0,.289,.297,.22),Ue(te,g,0,0,.127,.227,.221,.128),Ue(te,p,-.014*fe,0,.227,.107,.118,.054),Ue(te,g,-.014*fe-.029,.052,.274,.033,.033,.014),Ue(L,16750980,.475*fe,3.771,.812,.104,.055,.052).rotation.y=fe*.49,Ue(L,Q,.078*fe,3.869,.859,.025,.036,.021)}Rt(L,p,.019,fe=>new Mt((fe-.5)*.655,3.769-.097*at(fe*ci),.976-.092*(fe*2-1)**2))}return L}for(let z=0;z<7;z++){a[0].push(T(z));let L=Et(r);a[1].push(L);let Z=Ct([1340636,15348585,16753428,5584512,2801800,12878905,16733792][z],{roughness:.25}),Q=z===2||z===3||z===6,fe=Ct(Q?[0,0,1321042,4399715,0,0,8066877][z]:11266558,{transparent:!0,opacity:Q?.7:.048,depthWrite:!1,roughness:.15});for(let oe of[-1,1]){let xe=Et(L,oe*.416,3.063,1.176);xe.rotation.y=oe*.202;let A=H=>{let le=H*qt,X=Tt(le),re=at(le);return z===1||z===6?new Mt(.38*at(le)**3,.022*(13*Tt(le)-5*Tt(2*le)-2*Tt(3*le)-Tt(4*le))+.021,0):z===3||z===4?new Mt(.361*Math.sign(X)*lu(X)**.54,.29*Math.sign(re)*lu(re)**.53,0):new Mt(.351*X,(z===2?.306:.345)*re,0)};Rt(xe,Z,z===5?.026:.039,A,76);let N=new xs(Array.from({length:92},(H,le)=>{let X=A(le/92);return new Re(X.x,X.y)}));Xn(xe,new Eo(N),fe,0,0,0),(z===5||Q)&&Rt(xe,z===5?u:Z,.012,H=>{let le=A(H).multiplyScalar(.921);return le.z=.015,le},76);let G=Ct(16776437,{transparent:!0,opacity:Q?.47:.28,depthWrite:!1});Rt(xe,G,.013,H=>new Mt(-.231+.108*H,.053+.119*H-.028*H*H,.018),12);let U=[new Mt(.741*oe,3.105,1.109),new Mt(.902*oe,3.135,.908),new Mt(1.011*oe,3.173,.574),new Mt(1.04*oe,3.179,.294),new Mt(1.044*oe,3.11,.058),new Mt(.96*oe,2.851,-.047)],j=new gs(U);Xn(L,new Xs(j,36,.027,10),Z),Ue(L,Z,.965*oe,2.871,-.042,.045,.072,.044),Ue(L,u,.765*oe,3.107,1.118,.047,.044,.037),z===4&&li(xe,u,.331*oe,.235,.053,.089),Q&&Rt(xe,Ct(16774625,{transparent:!0,opacity:.5}),.012,H=>new Mt(-.192+.109*H,.021+.144*H,.024))}let te=z===1||z===6;Rt(L,Z,.032,oe=>new Mt((oe-.5)*(te?.14:.196),(te?3.164:3.106)+.041*at(oe*ci),1.244+.015*at(oe*ci)))}for(let z=0;z<9;z++){let te=function(oe,xe,A=0){let N=.615+1.347*xe,G=(N-1.099)/1.113,U=oe*qt,j=t0(Math.max(.001,1-G*G)),H=.005*at(18*U+.9*xe)+.004*Tt(21*xe+U),le=.785*j*(1-.215*G+.054*at(4*G+.3))+.105+.046*(1-xe)**3+H+A,X=.746*j*(1-.22*G)+.114+.035*(1-xe)**3+H+A;return new Mt(le*at(U),N+.018*Tt(U*2),-.035+.105*(1-G*G)+X*Tt(U))},L=Et(o);a[2].push(L);let Z=x([2738088,15751046,3241686,16757805,7885245,14042424,4490178,12031722,15290955][z]),Q=x([755055,11741008,1589881,5779489,4728709,16770220,2244194,7356849,2178682][z]),fe=c[2][z]=[];for(let oe=0;oe<2;oe++){let xe=oe?"R":"L",A=f(h[oe],"Arm"+xe,"Elbow"+xe);fe.push(A);let N=z>=7;if(d(A,Z,.354,N?.283:.324,N?.96:.516),N){let G=f(h[2+oe],"Elbow"+xe,"Hand"+xe);fe.push(G),d(G,Z,.3,.244,.87),m(G,Q,.251,.864),v(A,Q,.78,.302,.302,.023,0),v(A,l,.718,.309,.309,.022,0)}else m(A,Q,.33,.502)}In(L,Z,te,90,36);for(let oe of[0,.045,.94,1])Rt(L,Q,.039,xe=>te(xe,oe,.005),80);if(z===8){for(let oe of[.26,.66])In(L,l,(xe,A)=>te(xe,oe+A*.145,.013),90,7);li(L,u,0,1.28,.953,.117).rotation.x=-.23}else if(z===2)for(let oe=1;oe<=5;oe++)In(L,l,(xe,A)=>te(xe,.14*oe+.063*A,.009),86,4);else if(z===3){for(let oe=0;oe<3;oe++)In(L,Q,(xe,A)=>te(xe,.12+.246*oe+.104*A,.012),88,4);for(let oe of[-1,1])Ue(L,l,.131*oe,1.433,.919,.091,.139,.027).rotation.z=-oe*.76}else if(z===4){for(let oe=0;oe<12;oe++){let xe=(oe%4-1.5)*.071+.008*at(oe),A=.196+.218*If(oe/4),N=te(xe,A,.05);li(L,oe%2?u:l,N.x,N.y,N.z,.056).rotation.set(-.51*(A-.16),xe*qt,0,"YXZ")}Rt(L,Q,.095,oe=>te(oe,.97,.037),68)}else if(z===5){for(let oe of[-1,1])Ue(L,l,oe*.146,1.65,.79,.198,.117,.068).rotation.z=.39*oe,Ue(L,Q,oe*.144,1.552,.851,.177,.102,.069).rotation.z=.32*oe;for(let oe=0;oe<3;oe++){let xe=te(0,.17+oe*.139,.018);Ue(L,l,0,xe.y,xe.z,.048,.048,.034)}Ue(L,u,0,1.575,.885,.076,.076,.064)}else if(z===6){for(let oe of[-1,1]){Rt(L,16772794,.024,A=>te(oe*.089,.09+.753*A,.016));let xe=te(oe*.089,.69,.047);Ue(L,u,xe.x,xe.y,xe.z,.065,.065,.048)}In(L,Q,(oe,xe)=>te((oe-.5)*.134,.272+.211*xe,.039),32,9),Rt(L,l,.014,oe=>te((oe-.5)*.134,.47,.046))}else if(Ue(L,l,0,1.224,.944,.232,.225,.036),z===0||z===7)li(L,z===7?Q:u,0,1.224,.984,.158);else{for(let oe of[-1,1])Ue(L,Q,.056*oe,1.256,.953,.071,.109,.031).rotation.z=-oe*.64;Ue(L,Q,0,1.181,.952,.077,.062,.037)}}let I=s("Base"),M=["ThighL","ThighR","KneeL","KneeR"].map(s);function b(z){let L=z===5,Z=z===1||L,Q=x([4618412,16287074,6572705,9554921,7836250,16775405][z]),fe=x([2508417,16766572,4469876,16380107,4741956,9166539][z]),te=Et(I),oe=[];function xe(A,N,G=0){let U=qt*A,j=Math.sqrt(1-(.99-N*.69)**2),H=.873*j+.023+G;return new Mt(H*at(U),.006+.663*N,.02+(.812*j+G)*Tt(U))}In(te,Q,xe,64,24),In(te,fe,(A,N)=>xe(A,.831+.17*N,.012),64,5),Rt(te,fe,.033,A=>xe(A,1,.011),72),Rt(te,fe,.019,A=>xe(A,.839,.017),72);for(let A of[-1,1]){let N=A===1?"R":"L",G=A===1?1:0,U=f(M[G],"Thigh"+N,"Knee"+N);oe.push(U);let j=Z?L?.324:.58:.71;if(d(U,Q,.349,.326,j),Z)m(U,fe,.331,j);else{let H=f(M[G+2],"Knee"+N,"Foot"+N);oe.push(H),d(H,Q,.336,.28,.553),m(H,fe,.285,.536),(z===2||z===3)&&Rt(H,l,.016,le=>new Mt(-A*(.337-.042*le),.43*le,0)),z===4&&(Ue(U,fe,-A*.301,.371,.04,.073,.201,.16),Ue(U,u,-A*.367,.33,.049,.025,.036,.036))}if(L){let H=Ue(te,fe,A*.474,.491,.625,.172,.068,.043);H.rotation.y=A*.68}else Rt(te,l,.012,H=>xe(A*(.086+.119*H),.85-.237*at(ci*.5*H),.02)),z===3&&(li(U,l,.011,.301,.343,.087).rotation.z=.25*A)}if(L)for(let A of[-1,1])Ue(te,fe,.049*A,.43,.791,.068,.117,.033).rotation.z=-A*.62;else Ue(te,u,0,.605,.809,.049,.049,.028);if(L)for(let A of[-1,1])Ue(te,k,.046*A,.315,.728,.061,.098,.038).rotation.z=-A*.6;return[te,oe]}for(let z=0;z<5;z++){let[L,Z]=b(z);a[3].push(L),c[3][z]=Z}let R=Et(r,0,2.302,1.307),k=Ct(16741779,{roughness:.28}),F=Ct(5885900,{roughness:.31}),O=Et(R);for(let z of[-1,1])Ue(O,g,z*.107,.014,-.026,.152,.145,.077).rotation.z=z*.23,Ue(O,k,z*.107,.014,.004,.133,.121,.068).rotation.z=z*.23,Ue(O,10957914,z*.179,.024,.067,.021,.026,.009);let B=Et(O,0,0,.112);Rt(B,F,.026,z=>new Mt(.123*at(qt*z),-.111+.108*Tt(qt*z),.033)),Ue(O,g,0,0,.099,.124,.124,.065),Ue(O,F,0,0,.127,.097,.097,.054),li(O,l,0,.004,.184,.055);let[V,J]=b(5),D=Et(o),Y=x(16744603),ee=x(16772048);function ae(z,L,Z=0){let Q=(z*2-1)*(.44+.086*at(L*ci)),fe=1.012+.817*L+.237*(2*z-1)**2,te=1.046-.405*(fe-1.14)**2-.57*Q*Q;return new Mt(Q,fe,te+Z)}In(D,ee,ae,48,24);for(let z of[0,1]){Rt(D,Y,.035,L=>ae(z,L)),Rt(D,Y,.035,L=>ae(L,z));for(let L of[0,1])Ue(D,Y,...ae(z,L).toArray(),.035,.035,.035);Rt(D,Y,.044,L=>new Mt((z*2-1)*(.43+.07*at(ci*L)),1.952+.138*at(ci*L),.536-.884*L))}Ue(D,16760123,0,1.352,1.035,.171,.137,.067),Ue(D,16764746,.092,1.487,1.017,.105,.105,.068),Ue(D,16217408,.188,1.461,1.06,.064,.033,.046),Ue(D,p,.123,1.511,1.079,.019,.023,.019),Ue(D,l,-.045,1.349,1.094,.083,.045,.018),a[4].push(R,V,D),c[4][1]=J;let ge=!1,_e=new Map;function ye(z){a.forEach((Z,Q)=>Z.forEach((fe,te)=>{fe.visible=Q===4?!!z[4+te]:te+1===z[Q],c[Q][te]?.forEach(oe=>oe.visible=fe.visible)})),ge=!!z[4];let L=t.uniforms;L.clothes.value=z[2]?z[2]>=8?2:1:0,L.pants.value=z[5]?.28:z[3]?z[3]===2?.53:1.24:0,L.hat.value=z[0]?1:0}return ye.step=(z,L)=>{if(R.visible=ge&&L,!R.visible)return 0;let Z=Math.max(0,at(z*6.53+.17*at(z*2.1)))**2;return O.position.set(0,-.012*Z,.012-.029*Z),O.rotation.x=-.09+.135*Z,B.rotation.x=-.26-.29*Z-.07*at(z*4.25),B.rotation.z=.102*at(z*3.1),.01+.99*Z},ye.preview=(z,L)=>{let Z=z*100+L;if(_e.has(Z))return _e.get(Z);let Q=new yr,fe=Et(Q);for(let S of[a[z][L],...c[z][L]||[]]){let K=S.clone();K.visible=!0,fe.add(K)}let te=new Hn().setFromObject(fe),oe=te.getCenter(new Mt);fe.position.sub(oe);let xe=new qs(16773592,2.16);xe.position.set(-2,4,4),Q.add(xe,new wr(16776434,16764588,2.04));let A=te.getSize(new Mt),N=_M(A.x,A.y)*.55,G=new Ii(-N,N,N,-N,.01,18);G.position.set(.84,z===2?1.21:2.28,8),G.lookAt(0,0,0);let U=t.uniforms.soil.value;t.uniforms.soil.value=0;let j=n.getViewport(new mt),H=n.shadowMap.enabled,le=document.createElement("canvas");le.width=le.height=184;let X=n.getPixelRatio(),re=n.domElement,me=Pf(184,re.width,re.height);try{n.shadowMap.enabled=!1,n.setViewport(0,0,me/X,me/X),n.render(Q,G),le.getContext("2d").drawImage(re,0,re.height-me,me,me,0,0,184,184)}finally{t.uniforms.soil.value=U,n.shadowMap.enabled=H,n.setViewport(j)}let C=le.toDataURL("image/png");return le.width=le.height=0,_e.set(Z,C),C},ye}function r0(i){let e=Et(i),t=Ct(3313553),n=Ct(16761704),s=Xn(e,new Ws(1.51,1.48,.32,80),t,0,-.182,0);s.castShadow=!1;for(let o of[-.06,-.303])Rt(e,n,.026,a=>new Mt(1.509*Tt(qt*a),o,1.509*at(qt*a)),80).castShadow=!1;let r=Ue(e,7722434,0,-.05,0,1.515,.076,1.515);return r.castShadow=!1,(o,a)=>{e.visible=o>.006,e.position.set(0,a-.021,-.126),e.scale.set(Pf(1,o*1.7),o,Pf(1,o*1.7))}}function o0(i){let e=Et(i),t=Ct(16770506),n=Ct(16032919),s=Ct(16773589),r=Et(e,-.38,2.709,-.776),o=Ue(r,t,0,0,0,1.515,1.109,.476);o.geometry=uu.clone();let a=o.geometry.attributes.position,c=h=>Math.sign(h)*n0(lu(h),.53);for(let h=0;h<a.count;h++)a.setXYZ(h,c(a.getX(h)),c(a.getY(h)),c(a.getZ(h)));o.geometry.computeVertexNormals(),Rt(r,n,.034,h=>new Mt(1.522*c(Tt(h*qt)),1.122*c(at(h*qt)),0),88),r.rotation.z=.187;let l=Et(e);function u(h,f,d=0){let m=h*2-1,x=.29*Math.sin(f*ci),g=.24*Math.exp(-((f-.32)**2)/.1),p=.21+1.56*Math.sqrt(1-.945*m**4)+.54*(1-f)+g+.085*Tt(19*m+f*3)+.052*Tt(9*f-m*4)+x;return new Mt(m*(1.912-.278*f)-.079*f,-.213+f*(1.937-.347*m*m+.106*Tt(6*m))-.106*m+.08*Tt(4*m)+d*.12,p+d)}In(l,Ct(5539275),u,84,48),In(l,Ct(8769520),(h,f)=>u(h,.846+.154*f,.018),78,9);for(let h of[.018,.841,1])Rt(l,s,h===1?.065:.024,f=>u(f,h,.025),96);for(let h=0;h<15;h++){let f=.143+h%5*.172+If(h/5)%2*.04,d=.167+If(h/5)*.255,m=.083+.019*at(h*31),x=new xs;for(let v=0;v<10;v++){let y=v*ci/5+h*1.08,_=v%2?.51:1;x[v?"lineTo":"moveTo"](at(y)*_*m,Tt(y)*_*m)}x.closePath();let g=new Eo(x),p=g.attributes.position;for(let v=0;v<p.count;v++){let y=u(f+p.getX(v)/3.5,d+p.getY(v)/2.02,.039);p.setXYZ(v,y.x,y.y,y.z)}g.computeVertexNormals(),Xn(l,g,h%3===0?s:16764009)}for(let h of[0,1])Rt(l,s,.026,f=>u(h,f,.021),72);for(let h=0;h<3;h++)Rt(l,6330070,.009,f=>u(f,.297+h*.252,.009),110);return(h,f)=>{e.visible=h>.004;let d=Math.max(0,Math.min(1,(h-.1)/.89)),m=d*d*(3-2*d);r.position.y=2.72-(1-h)*2.42,r.scale.setScalar(.001+.999*h),l.scale.set(1,.065+m*(1+.019*at(f*1.52)),1.01+.013*at(f*1.52)),l.position.y=-.49*(1-m)+.018*m*at(f*1.52),l.visible=m>.002,r.scale.y*=1-.028*m*at(f*1.52)}}function a0(i,e,t){e.shadowMap.enabled=!0,e.shadowMap.type=ul;let n=new qs(16773593,2.14);n.position.set(-3.25,6,3),n.castShadow=!0,n.shadow.mapSize.set(768,768),Object.assign(n.shadow.camera,{left:-4.2,right:4.2,top:4.8,bottom:-3.4,near:.15,far:19}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-9e-4,n.shadow.normalBias=.023,i.add(n),t.traverse(r=>{r.isMesh&&["Coat","Velour","Apricot","Palm"].includes(r.name)&&(r.castShadow=!0)});let s=new Lt(new pi(15,14),new Fa({color:4397320,opacity:.205,depthWrite:!1}));return s.rotation.x=-ci/2,s.receiveShadow=!0,i.add(s),{key:n,floor:s}}var at,Tt,ci,t0,lu,n0,If,_M,Pf,Mt,qt,zo,uu,Qa=en(()=>{Di();({sin:at,cos:Tt,PI:ci,sqrt:t0,abs:lu,pow:n0,floor:If,max:_M,min:Pf}=Math),Mt=q,qt=ci*2;zo=class extends Gt{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}};uu=new Ri(1,36,22)});function gi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ec.copy(e),ec[n]=0,ec.normalize();let l=.5*o/(o+a),u=1-ec.angleTo(i)/c;return Math.sign(ec[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ec,ko,Lf=en(()=>{Di();ec=new q;ko=class i extends Gs{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new q,l=new q,u=new q(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new q,g=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[v+0]=gi(x,l,"z","y",r,n),d[v+1]=1-gi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-gi(x,l,"z","y",r,n),d[v+1]=1-gi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-gi(x,l,"x","z",r,e),d[v+1]=gi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-gi(x,l,"x","z",r,e),d[v+1]=1-gi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-gi(x,l,"x","y",r,e),d[v+1]=1-gi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=gi(x,l,"x","y",r,e),d[v+1]=1-gi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function vM(i){let e=Ct(5162183,{roughness:.31}),t=Ct(16775921,{roughness:.23}),n=Ct(16758597,{metalness:.17,roughness:.35}),s=Ct(8894165,{metalness:.23,roughness:.23}),r=(f,d,m)=>new xi(sn(Df*f)*d*1.89,m,ui(Df*f)*d*2.041);In(i,e,(f,d)=>r(f,.628+.372*Math.pow(sn(d*1.56),.38),.115+d*1.135),88,27),In(i,t,(f,d)=>r(f,.94-.27*d,1.258-d),84,12);for(let[f,d,m,x]of[[1,1.26,.124,t],[.998,1.107,.03,n],[.751,.176,.067,t]])Rt(i,x,m,g=>r(g,f,d),90);for(let f of[-1,1]){Ue(i,t,f*1.04,.052,.83,.21,.17,.223);for(let d=0;d<3;d++)Ue(i,12317931,f*(.67+d*.26),.69+.118*sn(d*3.8),1.87-.245*d,.096,.095,.038)}Ue(i,t,0,.686,1.974,.326,.301,.062),li(i,n,0,.7,2.049,.192);let o=Et(i,-1.47,1.217,-.804);Rt(o,s,.071,f=>new xi(.552*(.5-.5*ui(f*l0)),.59*sn(f*2.41)+.069,.38*f)),Ue(o,n,.56,.474,.382,.132,.067,.14);for(let f of[-1,1])Ue(o,s,f*.157,.191,.018,.192,.063,.079);let a=Ue(i,Ct(4709359,{roughness:.14}),0,1.13,0,1.824,.094,1.94),c=Et(i,.57,1.419,1.746),l=Ct(16761632,{roughness:.4});Ue(c,l,0,0,0,.218,.167,.17),Ue(c,l,-.081,.155,.041,.14,.14,.139),Ue(c,15828258,-.187,.143,.146,.111,.043,.072),Ue(c,3481637,-.064,.196,.173,.026,.032,.02),Ue(c,t,-.06,.205,.189,.01,.012,.013),Ue(c,16768338,.093,.009,.12,.119,.062,.06).rotation.z=.4;let u=new ms(new Ri(1,13,9),Ct(14874879,{roughness:.36}),144);i.add(u),u.frustumCulled=!1;let h=new zt;for(let f=0;f<144;f++)u.setColorAt(f,new et([16776191,13234175,14483455][f%3]));return(f,d)=>{c.position.y=1.485+.041*sn(f*3),c.rotation.z=.117*sn(f*2.7),a.position.y=1.136+.016*sn(f*5.6);for(let m=0;m<144;m++){let x=Df*m/144,g=1.54+.187*ui(m*34.2+f*.54),p=.076+.046*(1+sn(m*23.18))+.05*d;h.position.set(g*ui(x),1.247+.044*sn(m*3+f*3.3)+d*.085,g*1.09*sn(x)),h.scale.setScalar(p),h.updateMatrix(),u.setMatrixAt(m,h.matrix)}u.instanceMatrix.needsUpdate=!0}}function MM(i){let e=Ct(13662170),t=Ct(16762092),n=Ct(16760147);Ue(i,e,0,-.426,0,.094,.348,.078),Ue(i,t,0,-.692,.023,.105,.108,.09),Ue(i,e,0,0,0,.258,.339,.152),Ue(i,t,0,0,.065,.243,.296,.129),li(i,n,0,0,.202,.116);for(let s=-2;s<=2;s++)for(let r=-3;r<=3;r++)s*s*.18+r*r*.081>1||Ue(i,n,s*.089,r*.078,-.155,.026,.026,.112)}function u0(i,e,t,n){let s,r,o,a,c,l,u=!1,h=new zt,f=[];function d(){s=Et(i),o=vM(s),a=Et(i),Xn(a,new ko(.612,.415,.266,4,.105),16761914);for(let V=0;V<18;V++)Ue(a,V%4?14651176:16768870,.213*sn(V*31.2),.129*ui(V*61),.132,.026,.022,.009);c=Et(i),Ue(c,7982318,.17,.219,0,.08,.359,.067).rotation.z=-.74,Ue(c,11920639,0,0,0,.29,.145,.164),Ue(c,5606069,0,-.05,.053,.267,.097,.15),l=new ms(new Ri(1,7,6),new Rn({color:15137791,transparent:!0,opacity:.72,depthWrite:!1}),148),l.frustumCulled=!1,i.add(l);for(let V=0;V<148;V++)l.setColorAt(V,new et(V<117&&Math.floor(V/9)%3===0?9558527:16777215));let F=new Ri(1,13,9),O=Ct(15990015,{roughness:.52});function B(V,J,D){let Y=Et(t[V]);Y.quaternion.copy(n[V].rot).invert(),Y.position.copy(n[V].pos).negate().applyQuaternion(Y.quaternion);let ee=new ms(F,O,J);Y.add(ee),ee.frustumCulled=!1;let ae=[];for(let ge=0;ge<J;ge++){let _e=ge*2.39996,ye=(ge+.5)/J;ee.setColorAt(ge,new et([15990783,14086911,16777215,14941183][ge%4])),ae.push({home:D(_e,ye),size:.062+.074*(.5+.5*ui(ge*22.3)),seed:ge*.618%1,alpha:0,wet:0,rinse:0})}f.push({anchor:Y,foam:ee,dots:ae})}B("Head",156,(V,J)=>{let D=.81*sn(V)*hu(J),Y=3.796+.207*ui(V)*hu(J)-.34*D*D;return new xi(D,Y,.165+.895*hu(Ts(.06,1-D*D-((Y-2.92)/1.12)**2)))});for(let V of[-1,1])B("Head",31,(J,D)=>new xi(V*(.799+.065*ui(J)),2.416+1.162*D,.617+.086*sn(J))),B(V<0?"ArmL":"ArmR",43,(J,D)=>new xi(V*(.618+.533*D+.134*sn(J)),1.857-.748*D+.115*ui(J),.345+.16*D)),B(V<0?"ElbowL":"ElbowR",32,(J,D)=>new xi(V*(1.164+.314*D+.129*sn(J)),1.068-.735*D+.093*ui(J),.415+.441*D));B("Spine",110,(V,J)=>{let D=.769*sn(V),Y=1.253+.715*J;return new xi(D,Y,.176+.812*hu(Ts(.08,1-(D/.893)**2-((Y-1.11)/1.16)**2)))})}let m=new xi,x=new xi(0,1,0),g=new xi,p=new xi,v=new xi,y=new it().makeTranslation(0,-100,0),_=0,w=0,E=0,T=0,I=0,M=0,b=0,R=0;function k(F,O,B,V){F.position.set(O,B+3*.147,3),F.rotation.z=V}return(F,O,B,V,J,D,Y)=>{let ee=F.mode==="bath",ae=F.mode==="brush";if(ee&&!s&&d(),ae&&!r&&(r=Et(i),MM(r)),r&&(r.visible=ae),s){s.visible=ee;for(let A of f)A.anchor.visible=ee}if(a&&(a.visible=ee&&F.phase===1,c.visible=l.visible=ee&&F.phase===2),!ee&&!ae){u=!1;return}let ge=((F.toolX??.64)-.5)*J/V,_e=(Y-D*(F.toolY??.48))/V;if(!u){I=ge,M=_e,b=0,R=_=T=0,w=2.5,E=1;for(let A of f)for(let N of A.dots)N.alpha=N.wet=N.rinse=0}u=!0,R+=B;let ye=1-fu(-B*16);if(I+=(ge-I)*ye,M+=(_e-M)*ye,b+=((F.dirX||0)*.44-b)*ye,ae){k(r,I+.054,M,-.49+b),r.rotation.y=-.63-.17*F.stroke,r.rotation.x=.12+yM(F.dirY||0)*.27;return}s.position.y=-1.62*(1-c0(R*2.8))**2,_+=(F.soap-_)*(1-fu(-B*7)),o(O,_);let z=Ts(-1.32,du(1.32,I)),L=Ts(1.33,du(3.87,M));k(a,z+.046,L,-.29+b);let Z=F.phase===2,Q=1e5,fe=0,te=0;for(let{anchor:A,foam:N,dots:G}of f){A.updateWorldMatrix(!0,!1);let U=0;for(let j=0;j<G.length;j++){let H=G[j];m.copy(H.home).applyMatrix4(A.matrixWorld);let le=m.y-.147*m.z,X=(m.x-z)**2+(le-L)**2;X<Q&&(Q=X,fe=le,te=m.z),F.stroke>.15&&X<.292&&(Z?H.rinse=Ts(H.rinse,1-X/.292):H.wet=Ts(H.wet,1-X/.292));let re=c0((_-H.seed*.74)*4),me=Z?re*(1-H.rinse):Ts(re,H.wet);if(H.alpha+=(me-H.alpha)*(1-fu(-B*(Z?6:9))),H.alpha<.002){N.setMatrixAt(j,y);continue}h.position.copy(H.home),h.position.y+=.006*sn(O*3+H.seed*24),h.scale.setScalar(H.size*H.alpha),h.updateMatrix(),N.setMatrixAt(j,h.matrix),U=j+1}N.count=U,N.instanceMatrix.needsUpdate=!0}w+=((Q<.32?fe:L)-w)*ye,E+=((Q<.32?te:1.04)-E)*ye;let oe=du(4.497,Ts(2.59,w+1.074)),xe=z+.192;if(k(c,xe,oe,-.132),Z){T+=((F.soap>.004?Math.sqrt(F.flow??1):0)-T)*(1-fu(-B*9));for(let A=0;A<13;A++){let N=A/12-.5;for(let G=0;G<9;G++){let U=(G+(O*10.28+A*.79)%1)/9;p.set(xe+.427*N,oe+.343,2.968+.071*sn(A*3.8)),v.set(z+N*.777,w+.147*E+.044,E+.077+.129*ui(A*1.37)),g.subVectors(v,p),h.position.lerpVectors(p,v,U),h.position.y+=.268*U*(1-U),g.y+=.268*(1-2*U);let j=.012+.003*ui(A*6.8);h.scale.set(j*T,g.length()*(.055+.012*ui(A*7+U*21-O*5.33))*T,j*T),h.quaternion.setFromUnitVectors(x,g.normalize()),h.updateMatrix(),l.setMatrixAt(A*9+G,h.matrix)}}h.quaternion.identity();for(let A=117;A<148;A++){let N=(O*(1.79+.39*sn(A))+A*.61)%1;h.position.set(z+(.237+.37*N)*sn(A*21),w+.147*E+.068+N*(.54-1.29*N),E+.154+.42*N),h.scale.setScalar((1-N)*.036*T),h.updateMatrix(),l.setMatrixAt(A,h.matrix)}l.instanceMatrix.needsUpdate=!0}}}var sn,ui,l0,hu,Ts,du,fu,yM,Df,xi,c0,h0=en(()=>{Di();Qa();Lf();({sin:sn,cos:ui,PI:l0,sqrt:hu,max:Ts,min:du,exp:fu,abs:yM}=Math),Df=l0*2,xi=q,c0=i=>Ts(0,du(1,i))});function Ho(i,e,t=!1){let n=t?Math.floor(Math.random()*4294967296):(Math.imul(i,2654435761)^e)>>>0;return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function pu(i){let e=Math.floor((i-1)/10),t=(i-1)%10;return{act:e,stage:t,finale:t===9}}function f0(i,e,t){let{act:n,stage:s,finale:r}=pu(i);if(t)return{waves:1/0,colors:5,depth:5,pattern:0,period:1/0};let o=1+ +(i>1)+ +(i>21)+Number(r&&i>=40),a=Math.min(6,3+Math.floor((i+2)/13)+ +(s===7));return{waves:o,colors:a,depth:[5,6,5,6,7,5,7,6,7,8][s]+Math.floor(n/2),pattern:(s+3*n+e*7)%10,period:Math.max(4,7-Math.floor(n/2)-Number(r))}}function d0(i){let{act:e,stage:t}=pu(i);return{order:[...[["44","444","5","45","55","4444","454","545","6","455"],["555","4455","64","5454","56","45454","655","66","4654","565"],["5565","6464","55555","665","454645","566","65455","64646","55565","666"],["5665","65555","646465","56565","6664","554665","6656","66555","65656","6666"],["65665","665655","66665","566565","656665","666655","66666","665665","666656","666666"]][e][t]].map(Number),bed:[0,2,1,3,0,4,2,1,4,3][t],act:e}}function p0(i){let{act:e,stage:t}=pu(i),n=[15,17,16,19,20,18,21,18,22,24][t]+e*2,s=Math.min(6,3+Math.floor((i+4)/13)+ +(t===7)),r=[6.1,6.6,6.35,6.9,7.3,6.4,7.1,6.3,7.45,7.75][t]+e*.45-(s-3)*1.24;return{moves:n,colors:s,goal:Math.round(r*n),pattern:(t+e*3)%10}}function m0(i){let{act:e,stage:t,finale:n}=pu(i);return{act:e,goal:16+e*10+[0,3,1,5,6,4,8,7,10,14][t],finale:n,route:(t+e*3)%10,half:.68-.047*e-.014*(t%4)}}var Vo,tc=en(()=>{Vo=(i,e)=>i!=="memory"&&e>50});function Yt(i,e,t,n,s,r,o=1){i.beginPath(),i.arc(e,t,mn(0,n),0,Of),s&&(i.fillStyle=s,i.fill()),r&&(i.strokeStyle=r,i.lineWidth=o,i.stroke())}function Pn(i,e,t,n,s=15,r="#fff9e4"){i.font="950 "+s+"px Nunito, sans-serif",i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function SM(i){if(Uf[i])return Uf[i];let e=document.createElement("canvas");e.width=e.height=142;let t=e.getContext("2d"),n=As[i],s=t.createRadialGradient(47,34,1,66,66,70);return s.addColorStop(0,n[0]),s.addColorStop(.48,n[1]),s.addColorStop(.86,n[2]),s.addColorStop(1,n[1]),Yt(t,71,70,66,s,n[0],3),t.save(),t.translate(46,31),t.rotate(-.55),t.scale(1,.51),Yt(t,0,0,23,"#ffffffe8"),t.restore(),Yt(t,25,56,5,"#fff"),Yt(t,112,93,4,"#fff9"),t.beginPath(),t.arc(71,68,54,.73,1.92),t.lineWidth=6,t.strokeStyle=n[0]+"86",t.lineCap="round",t.stroke(),Pn(t,bM[i],71,73,48,"#ffffffac"),Uf[i]=e,e}function qn(i,e,t,n,s,r=1){if(n<.2)return;let o=n*Fn(r,.35,1.55),a=n*Fn(2-r,.48,1.4);Yt(i,e,t+n*.105,n*.981,"#110f4a42"),i.drawImage(SM(s),e-a,t-o,a*2,o*2)}function g0(i,e){let t=i[0];for(let n of i.slice(1)){if(n.t>=e){let s=Fn((e-t.t)/mn(.001,n.t-t.t));return{x:t.x+s*(n.x-t.x),y:t.y+s*(n.y-t.y)}}t=n}return t}function wM({c:i,H:e,level:t,endless:n,score:s,sound:r,fx:o,finish:a,text:c}){let l=0,u=new xu(t,e,l,n),h=u.r,f=0,d=null,m=u.next(),x=u.next(),g=0,p=!1,v=0,y=0,_=!1,w=0,E=0,T=!1,I=0,M=()=>c(n?"\u041D\u0435 \u0434\u0430\u0439 \u0448\u0430\u0440\u0430\u043C \u0434\u043E\u0439\u0442\u0438 \u0434\u043E \u0447\u0435\u0440\u0442\u044B":(u.waves>1?"\u041F\u043E\u043B\u0435 "+(l+1)+" / "+u.waves+" \xB7 ":"")+"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+u.nodes.size);M();let b;function R({x:B,y:V}){let J=B-b,D=.78+.22*Fn((u.oy-V)/410);f=Fn(Math.atan2(b-200+J*D,mn(78,u.oy-V)),-1.16,1.16)}function k(B){if(!(d||v>0||E||T)){if(Ur(B.x-75,B.y-u.oy)<39){[m,x]=[x,m],r.play("pet",.91);return}p=!0,b=B.x,R(B)}}function F(B){!p||T||(p=!1,_=!0,R(B),d={...u.trace(f),travel:0},r.play("bounce",.77,1.21))}function O(B,V){if(v-=B,y*=Math.exp(-B*11),E)E=mn(0,E-B),E||(u=new xu(t,e,++l,n),m=u.next(),x=u.next(),y=-55,v=.31,M());else if(n&&_&&!T&&(w+=B,u.colors=w>90?6:5,I+=B*u.row*Sn(.23,.072+w*63e-5),!d)){let J=Sn(I,B*28);I-=J,u.advance(J)&&(T=!0,p=!1,a(!1,"\u0448\u0430\u0440\u0438\u043A\u0438 \u0434\u043E\u0448\u043B\u0438 \u0434\u043E \u0447\u0435\u0440\u0442\u044B.",.45))}if(d&&(d.travel+=B*1050,d.travel>=d.len)){let J=u.top,D=u.land(d.target,m);y=J-u.top,D.burst.length?(D.burst.forEach((ee,ae)=>o(ee.x,ee.y,ee.color,0,ae*.032,h)),D.fall.forEach((ee,ae)=>o(ee.x,ee.y,ee.color,1,.14+ae*.019,h)),g+=10*D.burst.length+25*D.fall.length,s(g),v=.27):r.play("pop",.85,.86),d=null,m=[...u.nodes.values()].some(ee=>ee.color===x)?x:u.next(),x=u.next(),M(),D.win?l+1<u.waves?(E=.87,I=0):(T=!0,a(!0,"\u0432\u0441\u0435 \u0448\u0430\u0440\u0438\u043A\u0438 \u043B\u043E\u043F\u043D\u0443\u043B\u0438! \u041E\u0447\u043A\u043E\u0432 "+g+".",.93)):D.loss&&(T=!0,a(!1,"\u0448\u0430\u0440\u0438\u043A\u0438 \u0434\u043E\u0448\u043B\u0438 \u0434\u043E \u0447\u0435\u0440\u0442\u044B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451?",.48))}if(i.save(),i.translate(0,y),i.fillStyle="#d0faff55",i.fillRect(15,(n?u.start:u.top)-h-3,370,4),n){let J=Fn((u.top-u.start)/u.row);i.save(),i.globalAlpha=J*J,u.incoming.forEach((D,Y)=>qn(i,14+h+(Y+.5*(1-u.phase))*u.step,u.start,h*J,D)),i.restore()}for(let J of u.nodes.values()){let D=J.wave;J.wave=mn(0,D-B),D>0&&!J.wave&&(J.bounce=.29),J.bounce=mn(0,(J.bounce||0)-B),qn(i,J.x,J.y,h,J.color,1+Es(J.bounce*22)*J.bounce*.65)}if(i.restore(),i.save(),i.setLineDash([5,7]),i.strokeStyle="#ffadbaaa",i.lineWidth=2,i.beginPath(),i.moveTo(14,u.deadline),i.lineTo(386,u.deadline),i.stroke(),i.restore(),E&&Pn(i,n?"\u041F\u043E\u043B\u0435 \u043E\u0447\u0438\u0449\u0435\u043D\u043E!":"\u041F\u043E\u043B\u0435 "+(l+2)+" \u0438\u0437 "+u.waves,200,e*.47,25),!d&&v<=0&&!E&&!T){let J=u.trace(f);for(let D=38+V*37%18;D<J.len;D+=18){let Y=g0(J.line,D);Yt(i,Y.x,Y.y,p?3:2,"#fff9ea")}J.target&&Yt(i,J.target.x,J.target.y,h-1,As[m][1]+"66",As[m][0],2)}if(Yt(i,200,u.oy,38,"#ffffff21","#bde5ff77",2),Yt(i,75,u.oy,29,"#07163566","#dbeaff44",1.5),qn(i,75,u.oy,h*.83,x),Pn(i,"\u0421\u043C\u0435\u043D\u0438\u0442\u044C",75,u.oy+43,13),d){let J=g0(d.line,d.travel);qn(i,J.x,J.y,h,m)}else qn(i,200,u.oy,h,m,1+.045*Es(V*4));if(n)Pn(i,"\u041E\u0447\u043A\u0438",321,u.oy-14,14),Pn(i,g,321,u.oy+9,20,"#ffe171");else{Pn(i,"\u0414\u043E \u0441\u043F\u0443\u0441\u043A\u0430",321,u.oy-17,13);for(let J=0;J<u.period;J++)Yt(i,321+(J-(u.period-1)*.5)*13,u.oy+5,4.6,J<u.period-u.misses?"#ffe171":"#657399")}Pn(i,"\u0426\u0435\u043B\u044C\u0441\u044F \u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0439 \xB7 \u0421\u043E\u0431\u0435\u0440\u0438 \u043E\u0442 \u0442\u0440\u0451\u0445",200,e-31,15)}return{step:O,down:k,move:B=>{p&&R(B)},up:F,cancel:()=>p=!1}}function TM({c:i,H:e,level:t,endless:n,score:s,sound:r,fx:o,finish:a,text:c}){let{order:l,bed:u,act:h}=d0(t),f=Ho(t,9067,n),d=[],m=[18,24,32,42,55,70,89],x=e-83,g=[];function p(){if(!g.length){g.push(0,0,0,1,1,1,2,2,...n?[0,1]:h>1?[1,2]:[0,2]);for(let D=g.length-1;D>0;D--){let Y=ei(f()*(D+1));[g[D],g[Y]]=[g[Y],g[D]]}}return g.pop()}let v=200,y=0,_=p(),w=p(),E=0,T=0,I=0,M=!1,b=!1,R=()=>c(n?"\u041E\u0447\u043A\u0438 "+I+" \xB7 \u041D\u0435 \u043F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0438 \u0447\u0430\u0448\u0443":"\u0421\u043E\u0431\u0440\u0430\u043D\u043E "+T+" / "+l.length+" \xB7 \u041E\u0447\u043A\u0438 "+I);R();let k=(D,Y,ee)=>d.push({x:D,y:Y,a:0,vx:0,vy:65,r:m[ee],color:ee,k:1});n||[[],[1,0,2,0,1],[0,2,1,2,0],[2,3,1,0,2],[3,0,2,1,3]][u].forEach((D,Y)=>k(57+71.5*Y,x-54,D));let O,B=D=>{M&&(v=Fn(O+(D.x-O)*.846,15+m[_],385-m[_]))};function V(D){!M||y>0||(B(D),M=!1,k(v,162,_),_=w,w=p(),v=Fn(v,15+m[_],385-m[_]),y=.42,r.play("bounce",.69,1.04))}function J(D,Y){y-=D;let ee=b?0:Math.ceil(D*180),ae=D/ee;for(let ge=0;ge<ee;ge++){for(let _e of d)_e.a+=ae,_e.vy+=ae*1120,_e.x+=_e.vx*ae,_e.y+=_e.vy*ae,_e.vx*=Math.exp(-ae*.9),_e.y>x-_e.r&&(_e.y=x-_e.r,_e.vy=-pn(_e.vy)*.25,_e.vx*=.965),(_e.x<14+_e.r||_e.x>386-_e.r)&&(_e.x=Fn(_e.x,14+_e.r,386-_e.r),_e.vx*=-.47),_e.k+=(1-_e.k)*ae*12;for(let _e=0;_e<d.length;_e++)for(let ye=_e+1;ye<d.length;ye++){let z=d[ye],L=d[_e],Z=z.x-L.x,Q=z.y-L.y,fe=Ur(Z,Q)||.001,te=z.r+L.r-fe;if(te<=0)continue;if(z.color===L.color&&z.color<6){L.x=(z.x+L.x)/2,L.y=(z.y+L.y)/2,L.vx=(z.vx+L.vx)*.42,L.vy=-109,L.r=m[++L.color],L.k=.7,L.a=0,d.splice(ye--,1),o(L.x,L.y,L.color,2),I+=2**L.color,s(I);let G=!n&&L.color===l[T];if(G&&T++,R(),G||!n&&L.color===6){o(L.x,L.y,L.color,0,0,L.r),d.splice(_e--,1),T===l.length&&(b=!0,a(!0,"\u0432\u0441\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0441\u043E\u0431\u0440\u0430\u043D\u0430!",.85));break}continue}let oe=Z/fe,xe=Q/fe,A=(z.vx-L.vx)*oe+(z.vy-L.vy)*xe,N=L.r*L.r/(z.r*z.r+L.r*L.r);z.x+=te*oe*N,z.y+=te*xe*N,L.x-=te*oe*(1-N),L.y-=te*xe*(1-N),A<0&&(z.vx-=1.2*oe*A*N,z.vy-=1.2*xe*A*N,L.vx+=1.2*oe*A*(1-N),L.vy+=1.2*xe*A*(1-N))}}E=d.some(ge=>ge.a>1.05&&ge.y-ge.r<202)?E+D:0,!b&&E>1.2&&(b=!0,a(!1,"\u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B \u0443\u0436\u0435 \u0443 \u043A\u0440\u0430\u044F! \u0421\u043C\u0435\u0448\u0430\u0435\u043C \u0438\u0445 \u0441\u043D\u043E\u0432\u0430?")),i.fillStyle="#17224f66",i.fillRect(14,202,372,x-202),i.strokeStyle="#b3e5ff9a",i.lineWidth=5,i.beginPath(),i.moveTo(12,195),i.lineTo(12,x+2),i.lineTo(388,x+2),i.lineTo(388,195),i.stroke(),i.fillStyle=E?"#ff5a6a":"#fff5",i.fillRect(12,201,376,2);for(let ge of d)qn(i,ge.x,ge.y,ge.r,ge.color,ge.k);if(y<=0&&(i.fillStyle="#fff3",i.fillRect(v,166,1.5,x-168),qn(i,v,152,m[_],_)),Pn(i,"\u0414\u0430\u043B\u044C\u0448\u0435",72,x+29,15),qn(i,133,x+29,16,w),n){Pn(i,"\u0414\u043E \u043A\u0440\u0430\u044F",250,x+29,15);let ge=Fn((Sn(x,...d.filter(_e=>_e.a>.8).map(_e=>_e.y-_e.r))-202)/(x-202));i.fillStyle="#11143c",i.fillRect(296,x+24,82,10),i.fillStyle=ge<.25?"#ff7584":"#69ecc3",i.fillRect(296,x+24,82*ge,10)}else{let ge=l.slice(T);Pn(i,"\u0426\u0435\u043B\u044C",198,x+29,14),ge.forEach((_e,ye)=>{let z=240+ye*25+(ye?9:0);ye||Yt(i,z,x+29,21,null,"#ffdf75",2),qn(i,z,x+29,ye?10:18,_e)})}Pn(i,n?"\u0421\u043E\u0435\u0434\u0438\u043D\u0438 \u043F\u0430\u0440\u044B \xB7 \u0411\u0435\u0440\u0435\u0433\u0438\u0441\u044C \u043A\u0440\u0430\u044F":"\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u0439 \u043F\u0430\u0440\u044B \xB7 \u0421\u043E\u0431\u0435\u0440\u0438 \u0446\u0435\u043B\u0438 \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443",200,e-19,14)}return{step:J,down:D=>{y<=0&&(M=!0,O=D.x,B(D))},move:B,up:V,cancel:()=>M=!1}}function Ff(i){for(let e of i)for(let t of e){if(t.c<0)continue;let n=0;for(let s=t.j-1;s<=t.j+1;s++)for(let r=t.i-1;r<=t.i+1;r++){let o=i[s]?.[r];if(o!==t&&o?.c===t.c&&++n===2)return!0}}return!1}function EM({c:i,H:e,level:t,endless:n,score:s,sound:r,fx:o,finish:a,text:c}){let u=Sn(9,ei((e-213)/59)),h=60,f=Sn(68,(e-210)/u),d=(e-u*f)/2+22,m=p0(t),x=Ho(t,15141,n),g=[],p=[],v=!1,y=null,_=0,w=m.moves,E=Nf(m.goal*(1.32+.065*(u-6)-.09*(m.colors-3))),T=0,I=0,M=()=>ei(x()*(n?Sn(7,4+ei(T/9)):m.colors));for(let D=0;D<u;D++){g[D]=[];for(let Y=0;Y<6;Y++){let ee=pn(Y-2.5),ae=pn(D-ei(u/2)),ge=!n&&[Y===D%6,ae===1,ee===.5,(Y+D)%4===0,ae+ee===2.5,D===u-1||!D,ee===2.5,(Y-D+6)%3===0,ee===.5||ae===0,(Y+D)%2===0][m.pattern];g[D].push({x:50+h*Y,y:d+D*f,c:M(),i:Y,j:D,off:0,bonus:ge})}}let b=()=>c(n?"\u041E\u0447\u043A\u0438 "+_+" \xB7 \u0426\u0435\u043F\u043E\u0447\u043A\u0438 "+T:_+" \u0438\u0437 "+E+" \xB7 \u0425\u043E\u0434\u043E\u0432 "+w),R=(D,Y)=>D!==Y&&D.c===Y.c&&mn(pn(D.i-Y.i),pn(D.j-Y.j))<=1;function k(){let D=ei(x()*(u-2)),Y=ei(x()*4);g[D][Y].c=g[D+2][Y+2].c=g[D+1][Y+1].c}Ff(g)||k(),b();function F(D){let Y=Nf((D.x-50)/h),ee=Nf((D.y-d)/f),ae=g[ee]?.[Y];if(!(!ae||ae.c<0||Ur(ae.x-D.x,ae.y-D.y)>29)){if(ae===p.at(-2)){p.pop(),y=p.at(-1);return}p.includes(ae)||y&&!R(ae,y)||(p.push(ae),y=ae,r.play("pop",.84,.94+Sn(9,p.length)*.035))}}let O;function B(D){if(!v)return;let Y=mn(1,Math.ceil(Ur(D.x-O.x,D.y-O.y)/14));for(let ee=1;ee<=Y;ee++)F({x:O.x+(D.x-O.x)*ee/Y,y:O.y+(D.y-O.y)*ee/Y});O=D}function V(D){if(D&&B(D),p.length>=3){r.play("blip",.81,1.09);for(let[ae,ge]of p.entries())o(ge.x,ge.y,ge.c,0,.038*ae,23);let Y=p.length;_+=Y+mn(0,Y-3)*2;for(let ae of p)ae.bonus&&(_+=2,ae.bonus=!1);T++,s(_),I=.22;let ee=n&&T>8&&Y<5?Sn(2,1+ei((T-9)/14)):0;for(let ae=0;ae<6;ae++){let ge=g.map(z=>z[ae]).filter(z=>z.c>=0&&!p.includes(z)),_e=p.filter(z=>z.i===ae).length,ye=Sn(_e,ee);ee-=ye,_e-=ye;for(let z=u-1;z>=0;z--){let L=ge.pop(),Z=g[z][ae];Z.off=L?(L.j-z)*f:-f*(z+1),Z.c=L?L.c:_e-- >0?M():-1}}n||w--,b(),n?Ff(g)||a(!1,"\u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0442 \u0446\u0435\u043F\u043E\u0447\u0435\u043A \u0438\u0437 \u0442\u0440\u0451\u0445.",.81):_>=E?a(!0,"\u0434\u043B\u0438\u043D\u043D\u0430\u044F \u0446\u0435\u043F\u043E\u0447\u043A\u0430 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0430\u0441\u044C!",.65):w?Ff(g)||k():a(!1,"\u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u0434\u043B\u0438\u043D\u043D\u044B\u0435 \u0446\u0435\u043F\u043E\u0447\u043A\u0438 \u0438 \u0437\u043E\u043B\u043E\u0442\u044B\u0435 \u043A\u043E\u043B\u044C\u0446\u0430.")}p=[],v=!1,y=null}function J(D){I=mn(0,I-D),i.lineWidth=12,i.lineJoin=i.lineCap="round",i.strokeStyle=y?As[y.c][0]:"#fff",i.beginPath(),p.forEach(Y=>i.lineTo(Y.x,Y.y)),i.stroke();for(let Y of g.flat()){if(Y.bonus&&Yt(i,Y.x,Y.y,26,"#ffce453a","#ffdf72",2.5),Y.c<0)continue;Y.off*=Math.exp(-D*12);let ee=p.includes(Y);ee&&Yt(i,Y.x,Y.y,26,"#fffefa"),qn(i,Y.x,Y.y+Y.off,ee?22:23,Y.c)}Pn(i,v&&p.length?"\u0426\u0435\u043F\u043E\u0447\u043A\u0430 \xD7 "+p.length:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438 3 \u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u043E\u0434\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430",200,e-70,17),Pn(i,n?"\u041E\u0442 5 \u0432 \u0446\u0435\u043F\u043E\u0447\u043A\u0435 \u2014 \u043F\u043E\u043B\u043D\u043E\u0435 \u043F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435":"\u041C\u043E\u0436\u043D\u043E \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438 \xB7 \u041A\u043E\u043B\u044C\u0446\u043E +2",200,e-43,14,"#beefff")}return{step:J,down:D=>{I>0||(v=!0,O=D,B(D))},move:B,up:V,cancel:()=>{v=!1,p=[],y=null}}}function AM({c:i,H:e,level:t,endless:n,score:s,sound:r,fx:o,finish:a,text:c}){let[l,...u]=n?x0[0]:x0[t-1],h=[],f=[],d=[],m=e-96,x=9,g=m-27,p=n?465:324+t*4.35,v=n?47:59-t*.354,y=Sn(33,(m-224)/u.length),_=y/2-2.3,w=["\u0420\u0430\u0437\u0434\u0432\u043E\u0435\u043D\u0438\u0435","\u0417\u0430\u043B\u043F +2","\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0440\u0430\u043A\u0435\u0442\u043A\u0430"],E=[3,4,2],T=3,I=200,M=200,b=v,R=0,k=!1,F=0,O=0,B=0,V="",J=0,D=0,Y=0,ee=0,ae=0,ge=()=>c((n?"\u041E\u0447\u043A\u0438 "+ae:l+" \xB7 \u25C7 "+h.length)+" \xB7 \u2665 "+T);function _e(N,G,U){for(let j=0;j<9;j++){if(N[j]!=="1"||n&&f.some(le=>pn(le.x-32-j*42)<19+x&&pn(le.y-G)<_+x))continue;let H=n?Y>65&&gu()<.13:t>=11&&(pn(j-4)+U*3+t)%mn(4,10-ei(t/7))===0;h.push({x:32+j*42,y:G,col:(U+pn(j-4)+t)%7,hp:H?2:1,appear:n&&f.length?0:1})}}for(let N=0;N<u.length;N++)_e(u[N],125+N*y,N);let ye=["110000011","001101100","010010010","101000101","011010110","110010011","001111100","100101001","101010101","011101110"];function z(){let N=ei(gu()*ye.length);_e(ye[N],125+D,++ee),h.length||_e("111111111",125+D,ee),ge()}function L(N){Y+=N;let G=y*Sn(.21,.061+77e-5*Y)*N;D+=G;for(let U of h)if(U.y+=G,U.appear=Sn(1,U.appear+N*2.5),U.y+_>=g){k=!0,a(!1,"\u043F\u043B\u0438\u0442\u043A\u0438 \u0434\u043E\u0431\u0440\u0430\u043B\u0438\u0441\u044C \u0434\u043E \u0440\u0430\u043A\u0435\u0442\u043A\u0438.");return}D>=y&&(D-=y,z())}ge();function Z(N,G,U){f.length>=7||f.push({x:N,y:G,vx:Es(U)*p,vy:-mu(U)*p,trail:[]})}function Q(N,G){let U=N.x-Fn(N.x,G.x-18.7,G.x+18.7),j=N.y-Fn(N.y,G.y-_,G.y+_);if(U*U+j*j>x*x)return!1;let H=Ur(U,j)||1,le=U/H,X=j/H,re=N.vx*le+N.vy*X;return re>=0?!1:(N.x+=le*(x-H+.05),N.y+=X*(x-H+.05),N.vx-=2*le*re,N.vy-=2*X*re,pn(N.vy)<p*.265&&(N.vy=(N.vy<0?-1:1)*p*.265,N.vx=Math.sign(N.vx)*Bf(p*p-N.vy*N.vy)),!0)}function fe(N){if(B=1,J=1.47,V=w[N.kind],r.play("blip",1,1.08),o(N.x,m,E[N.kind],2,0,15),N.kind===0)for(let G of f.slice())Z(G.x,G.y,Math.atan2(G.vx,-G.vy)+(G.vx<0?.58:-.58));else if(N.kind===1)for(let G of[-1,1])Z(I+G*b*.54,m-12,G*.452);else R=10}function te(N){if(!(n&&f.length&&(L(N),k))){R=mn(0,R-N),J=mn(0,J-N),B=mn(0,B-4*N),b+=((R?v+27:v)-b)*(1-Math.exp(-13*N)),I+=(Fn(M,b+9,391-b)-I)*(1-Math.exp(-31*N));for(let G=d.length-1;G>=0;G--){let U=d[G];U.y+=N*(139+Sn(50,t*3)),U.y>m-14&&U.y<m+15&&pn(U.x-I)<b+12?(fe(U),d.splice(G,1)):U.y>e+16&&d.splice(G,1)}for(let G=f.length-1;G>=0;G--){let U=f[G];if(U.x+=U.vx*N,U.y+=U.vy*N,(U.x<17||U.x>383)&&(U.x=Fn(U.x,17,383),U.vx*=-1),U.y<87&&(U.y=87,U.vy=pn(U.vy)),U.y>=m-x&&U.vy>0&&U.y<m+5&&pn(U.x-I)<b+8){let j=Fn((U.x-I)/b,-1,1)*1.14;pn(j)<.062&&(j=U.vx>0?.062:-.062),U.y=m-x,U.vy=-mu(j)*p,U.vx=Es(j)*p,B=.82,r.play("bounce",.97,1.09)}if(U.y>e-26){f.splice(G,1),f.length||(T--,ge(),d.length=0,R=0,T||(k=!0,a(!1,"\u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0442\u0431\u0438\u0442\u044C \u043C\u044F\u0447 \u043A\u0440\u0430\u0435\u043C \u0440\u0430\u043A\u0435\u0442\u043A\u0438.")));continue}for(let j=h.length-1;j>=0;j--){let H=h[j];if(!(H.appear<.5||pn(H.x-U.x)>29||pn(H.y-U.y)>_+x||!Q(U,H))){if(--H.hp>0){o(H.x,H.y,H.col,2,0,8);break}if(h.splice(j,1),o(H.x,H.y,H.col,2,0,14),O++,n&&(ae+=10,s(ae),h.length||(D=0,z())),(O-2)%4===0&&h.length>0&&d.push({kind:(F+++t-1)%3,x:H.x,y:H.y}),ge(),!h.length){k=!0,a(!0,"\u0432\u0441\u0435 \u043F\u043B\u0438\u0442\u043A\u0438 \u0440\u0430\u0437\u0431\u0438\u0442\u044B!",.74);return}break}}}}}function oe(N,G,U,j,H){let le=i.createLinearGradient(0,G,0,G+j);le.addColorStop(0,H[0]),le.addColorStop(.43,H[1]),le.addColorStop(1,H[2]),i.beginPath(),i.roundRect(N,G+2.6,U,j,7),i.fillStyle="#14144d94",i.fill(),i.beginPath(),i.roundRect(N,G,U,j,7),i.fillStyle=le,i.fill(),i.strokeStyle=H[0],i.lineWidth=1,i.stroke(),i.beginPath(),i.roundRect(N+4,G+2,U-8,3,2),i.fillStyle="#ffffff8c",i.fill()}function xe(N,G){let U=Math.ceil(N*165);for(let H=0;H<U&&!k;H++)te(N/U);n&&(i.save(),i.setLineDash([5,6]),i.strokeStyle="#ff818e",i.lineWidth=2,i.beginPath(),i.moveTo(9,g),i.lineTo(391,g),i.stroke(),i.restore());for(let H of h)H.appear<1&&(i.globalAlpha=H.appear),oe(H.x-18.7,H.y-_,37.4,_*2,As[H.col]),H.hp>1&&(Yt(i,H.x,H.y,7,"#36134fbb","#fff3b7",1.2),Pn(i,"2",H.x,H.y+.5,11)),i.globalAlpha=1;let j=!f.length&&!k;oe(I-b,m,b*2,16,As[R?3:2]),B>0&&Yt(i,I,m+7,8+22*B,null,"#fff9",1.5),j&&qn(i,I,m-12,x,2);for(let H of f)H.trail.unshift([H.x,H.y]),H.trail.length>7&&H.trail.pop(),H.trail.forEach(([le,X],re)=>Yt(i,le,X,x*(1-re*.127),"#ffec9951")),Yt(i,H.x,H.y,x+1,"#fff"),qn(i,H.x,H.y,x,2);for(let H of d){let le=15+Es(G*7)*.95;Yt(i,H.x,H.y,le+4,"#fff4"),Yt(i,H.x,H.y,le,As[E[H.kind]][2],"#fffbde",2),Pn(i,["\xD72","+2","\u2194"][H.kind],H.x,H.y,16)}Pn(i,j?n?"\u0417\u0430\u043F\u0443\u0441\u0442\u0438 \u043C\u044F\u0447 \xB7 \u041D\u0435 \u0434\u0430\u0439 \u043F\u043B\u0438\u0442\u043A\u0430\u043C \u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C\u0441\u044F":"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u043E\u043B\u044F, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043C\u044F\u0447":J?V:d.length?"\u041B\u043E\u0432\u0438 \u0431\u043E\u043D\u0443\u0441 \u0440\u0430\u043A\u0435\u0442\u043A\u043E\u0439!":"\u0412\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u043F\u0430\u043B\u044C\u0446\u0435\u043C",200,e-46,16),j||Pn(i,R?"\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0440\u0430\u043A\u0435\u0442\u043A\u0430 \xB7 "+Math.ceil(R)+" \u0441":"\xD72  \u0420\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u044C     +2  \u0417\u0430\u043B\u043F     \u2194  \u0420\u0430\u0441\u0448\u0438\u0440\u0438\u0442\u044C",200,e-21,13,"#bfe9ff")}let A=N=>{M=N.x};return{step:xe,move:A,down:N=>{!f.length&&!k&&Z(I,m-13,Fn((N.x-I)/214,-.9,.9)||.071),A(N)}}}function _0(i,{field:e,level:t,endless:n,score:s=()=>{},sound:r,text:o,finish:a,width:c,height:l}){let u=document.createElement("canvas");e.append(u);let h=mn(1.45,l/c),f=h*400,d=Sn(2,window.devicePixelRatio||1);u.width=400*d,u.height=f*d;let m,x;function g(M,b){c=M,m=Sn(M/400,b/f),x=(b-f*m)/2,u.style.cssText="display:block;position:absolute;left:50%;transform:translateX(-50%);top:"+x+"px;height:"+f*m+"px;width:"+400*m+"px"}g(c,l);let p=u.getContext("2d");p.scale(d,d);let v=[],y=!1,_=(M,b,R,k=0,F=0,O=24)=>v.push({x:M,y:b,color:R,kind:k,age:-F,r:O,spin:gu()*Of,played:!1}),w=(M,b,R)=>{y||(y=!0,a(M,b,R))},E=Zs[i]({c:p,H:f,fx:_,level:t,endless:n,score:s,sound:r,text:o,finish:w}),T=M=>({x:200+(M.x-c/2)/m,y:(M.y-x)/m});function I(M,b){p.clearRect(0,0,400,f);for(let R=1;R<43;R++)Yt(p,R*141.779%400,(R*R*93.13+f-7*b%f)%f,R%3+.48,"#fff1");E.step(M,b);for(let R of v){let{x:k,y:F,color:O,spin:B,r:V,kind:J}=R;R.age+=M;let D=R.age;if(D<0){J!==2&&qn(p,k,F,V,O);continue}if(R.played||(R.played=!0,r.play("pop",J===1?.62:.88,.94+.127*gu())),J===1){qn(p,k+Es(B)*D*126,F+935*D*D-80*D,V*mn(0,1-D*.82),O);continue}if(D<.082&&J===0&&qn(p,k,F,V*(1+D*2),O),!(D>.51)){p.save(),p.globalAlpha=1-D/.52,Yt(p,k,F,V*(.92+D*2),null,As[O][0],mn(.1,4-9*D));for(let Y=0;Y<9;Y++){let ee=B+Of*Y/9,ae=V*(.61+3.51*D*(1-.83*D));Yt(p,k+mu(ee)*ae,F+Es(ee)*ae+59*D*D,4.6*(1-D*1.65),Y%3?As[O][0]:"#fff")}p.restore()}}v=v.filter(R=>R.age<(R.kind===1?1.28:.56))}return{step:I,resize:g,dispose(){u.width=u.height=0,v.length=0},down:M=>E.down?.(T(M)),move:M=>E.move?.(T(M)),up:M=>E.up?.(T(M)),cancel:E.cancel}}var Of,Es,mu,Bf,Ur,Sn,mn,pn,gu,Nf,ei,Fn,As,bM,Uf,Nr,xu,bt,x0,Zs,y0=en(()=>{tc();Of=2*Math.PI,{sin:Es,cos:mu,sqrt:Bf,hypot:Ur,min:Sn,max:mn,abs:pn,random:gu,round:Nf,floor:ei}=Math,Fn=(i,e=0,t=1)=>mn(e,Sn(t,i)),As=[["#ffb9ce","#ff3a64","#a30039"],["#b6faff","#21b2ff","#2452b7"],["#fff8a6","#ffbe12","#cf5c06"],["#b9ff9c","#35d663","#007f6a"],["#f7c6ff","#ad62ff","#5925bd"],["#ffd294","#ff8233","#d0310b"],["#bdfff0","#1ed8cb","#1174a4"]],bM=["\u2665","\u25C6","\u2605","\u273F","\u263E","\u2726","\u271A"];Uf=[];Nr=(i,e)=>i*16+e,xu=class{constructor(e,t,n=0,s=!1){this.height=t,this.level=e,this.cols=e>=14?10:9,this.step=372/this.cols,this.r=this.step/2,this.row=this.step*Bf(.75),this.top=this.start=111+this.r,this.oy=t-101,this.deadline=this.oy-78,this.nodes=new Map,this.misses=0,this.phase=0,this.endless=s,this.rand=Ho(e,49157+n*7777,s);let{colors:r,depth:o,period:a,pattern:c,waves:l}=f0(e,n,s);this.colors=r,this.period=a,this.waves=l,this.rowCount=Sn(o,ei((this.deadline-this.top-this.r)/this.row)-1);let u=this.rowCount-1;for(let f=0;f<this.rowCount;f++){let d=this.cols-f%2;for(let m=0;m<d;m++){let x=pn(m-(d-1)*.5),g=f/u;if([f===u&&m%3===1,x>5-3.6*g,x<2.4&&g>.44,x<2.7*g&&g>.22,g>.22&&pn(m-4-2*Es(f))<1.05,g>.15&&pn(x-2)<.66,g>.24&&g<.81&&x<2.35,g>.39&&m%3===1,g>.18&&f%2===0&&m%3!==0,f>=u-2&&x>1.1&&x<2.9][c])continue;let v=this.nodes.get(Nr(f,m-1)),y=this.nodes.get(Nr(f-1,m)),_=v&&y?this.rand()<.6?v:y:v||y,w=_&&this.rand()<.47;this.add(f,m,w?_.color:ei(this.rand()*r))}}let h=this.cluster([...this.nodes.values()].filter(f=>!f.r));for(let[f,d]of this.nodes)h.has(d)||this.nodes.delete(f);s&&this.queueRow()}queueRow(){this.incoming=[];for(let e=0;e<this.cols-1+this.phase;e++)this.incoming.push(e&&this.rand()<.38?this.incoming[e-1]:ei(this.rand()*this.colors))}offset(e){return(e+this.phase)%2}pos(e,t){return{x:14+this.r+(t+.5*this.offset(e))*this.step,y:this.top+e*this.row}}advance(e){this.top+=e;for(let t of this.nodes.values())t.y+=e;if(this.top>=this.start+this.row){this.phase^=1,this.top-=this.row;let t=this.nodes;this.nodes=new Map;for(let n of t.values())n.id=Nr(++n.r,n.c),this.nodes.set(n.id,n);this.incoming.forEach((n,s)=>this.add(0,s,n)),this.queueRow()}return this.atBottom()}atBottom(){for(let e of this.nodes.values())if(e.y+this.r>=this.deadline)return!0;return!1}add(e,t,n){let s={r:e,c:t,...this.pos(e,t),color:n,id:Nr(e,t),wave:0};return this.nodes.set(s.id,s),s}cells(e){let{r:t,c:n}=e,s=this.offset(t)?1:-1;return[[t,n-1],[t,n+1],[t-1,n],[t-1,n+s],[t+1,n],[t+1,n+s]].filter(([r,o])=>r>=0&&o>=0&&o<this.cols-this.offset(r))}cluster(e,t){let n=new Set(e);for(let s of n)for(let[r,o]of this.cells(s)){let a=this.nodes.get(Nr(r,o));a&&(t===void 0||a.color===t)&&n.add(a)}return n}next(){let e=[...new Set([...this.nodes.values()].map(t=>t.color))];return e[ei(this.rand()*e.length)]??0}trace(e){let t=Es(e),n=-mu(e),s=200,r=this.oy,o=0,a=[{x:s,y:r,t:0}],c=null;for(let f=0;f<10;f++){let d=t>0?(386-this.r-s)/t:t<0?(14+this.r-s)/t:1e6,m=(this.top-r)/n,x=Sn(d,m);c=null;for(let g of this.nodes.values()){let p=g.x-s,v=g.y-r,y=p*t+v*n,_=y**2-(p*p+v*v-this.step**2*.98);if(_<0||y<=0)continue;let w=y-Bf(_);w>=-.01&&w<x&&(x=mn(0,w),c=g)}if(s+=t*x,r+=n*x,o+=x,a.push({x:s,y:r,t:o}),c||m<=d)break;t=-t}let l=c?this.cells(c):Array.from({length:this.cols-this.phase},(f,d)=>[0,d]),u=null,h=1/0;for(let[f,d]of l){if(this.nodes.has(Nr(f,d)))continue;let m=this.pos(f,d),x=Ur(s-m.x,r-m.y);x<h&&(u={r:f,c:d,...m},h=x)}return{line:a,target:u,len:o}}land(e,t){let n=[],s=[];if(!e||this.nodes.has(Nr(e.r,e.c)))return{burst:n,fall:s,loss:!0};let r=this.add(e.r,e.c,t),o=this.cluster([r],t);for(let a of this.nodes.values())a.wave=.001+Ur(r.x-a.x,r.y-a.y)/1020;if(o.size>=3){for(let c of o)this.nodes.delete(c.id),n.push(c);let a=this.cluster([...this.nodes.values()].filter(c=>c.r===0));for(let c of this.nodes.values())a.has(c)||(s.push(c),this.nodes.delete(c.id))}else if(++this.misses>=this.period){this.misses=0,this.top+=this.row;for(let a of this.nodes.values())a.y+=this.row}return{burst:n,fall:s,win:!this.nodes.size,loss:this.atBottom()}}};bt=(i,e)=>[i,...e.split(" ").map(t=>t+[...t.slice(0,4)].reverse().join(""))],x0=[["\u0410\u0440\u043A\u0430\u0434\u0430","111111111","110000011","110010011","110000011","111000111"],["\u0421\u043E\u0442\u044B","011000110","100101001","100010001","010101010","001000100","001101100"],["\u0421\u0435\u0440\u0434\u0446\u0435","011101110","110111011","100000001","010010010","001000100","000101000","000010000"],["\u0411\u0430\u0441\u0442\u0438\u043E\u043D\u044B","101000101","111010111","101010101","101111101","100000001","111000111","010000010"],["\u041F\u043E\u0440\u0442\u0430\u043B","111111111","100000001","101111101","101000101","101010101","100000001","111101111"],["\u041F\u0430\u0440\u0443\u0441\u0430","000010000","000111000","001111100","011010110","110010011","000010000","110000011","011111110"],["\u041B\u0430\u0431\u0438\u0440\u0438\u043D\u0442","111111111","100000001","101111111","100000001","111111101","100000001","111011111","000000001"],["\u0411\u0430\u0431\u043E\u0447\u043A\u0430","110000011","101010101","100111001","011111110","100111001","101010101","110000011"],["\u041E\u0440\u0431\u0438\u0442\u0430","001111100","010000010","100010001","100111001","100010001","010000010","001101100"],["\u041A\u043B\u044E\u0447\u0438","111000111","101000101","111000111","010000010","011101110","010000010","111010111","000111000"],["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","111111111","100000001","101111101","101000101","101110101","100000101","111111101","000000001"],["\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B","000010000","000101000","001010100","010111010","100010001","010101010","001000100","000101000"],["\u041E\u043A\u043D\u0430","111111111","100010001","101010101","100010001","101101101","100000001","111101111"],["\u0421\u0442\u0443\u043F\u0435\u043D\u0438","110000011","011000110","001101100","000111000","110010011","010000010","011101110","000101000"],["\u0417\u0430\u043C\u043E\u043A","101010101","111111111","100010001","101010101","100000001","111101111","100000001","101101101"],["\u0426\u0438\u0442\u0430\u0434\u0435\u043B\u044C","111101111","100000001","101111101","101000101","001010100","101000101","101111101","100000001","111101111"],bt("\u041C\u0430\u044F\u043A","00001 00011 01000 10111 00101 00111 01101 11000"),bt("\u0421\u0442\u0440\u0435\u043A\u043E\u0437\u0430","11001 10101 01111 00001 01111 10101 11001 00001"),bt("\u041A\u0443\u0432\u0448\u0438\u043D","00111 00010 01111 10000 10111 10101 01000 00111"),bt("\u041A\u043E\u0440\u043E\u043D\u0430","10001 11011 10101 10000 11111 10001 11111 01010"),bt("\u0424\u043E\u043D\u0442\u0430\u043D","01100 10011 10101 00101 00001 10001 11111 01110 00111"),bt("\u041B\u043E\u0442\u043E\u0441","00001 00011 10010 11101 10010 01001 00111 11000 01111"),bt("\u041A\u0440\u0430\u0431","10100 11110 01001 00111 11101 00111 01010 11011"),bt("\u041A\u043E\u043B\u043E\u043A\u043E\u043B","00001 00011 01111 01000 01010 11000 11111 00001 00011"),bt("\u041A\u0440\u044B\u043B\u044C\u044F","11100 10010 10101 10011 01111 01010 00101 00011"),bt("\u0421\u043E\u0432\u0430","10001 11111 10001 10101 01010 00111 01101 11000 00111"),bt("\u041A\u0430\u0441\u043A\u0430\u0434","10101 10101 00100 11101 00001 01111 01000 01011 11010"),bt("\u041C\u0435\u043B\u044C\u043D\u0438\u0446\u0430","00110 00111 11001 10111 11001 00111 00101 00101 01111"),bt("\u041E\u0430\u0437\u0438\u0441","01110 10001 11111 01010 10001 00100 00111 11100 10011"),bt("\u0417\u0430\u0442\u043C\u0435\u043D\u0438\u0435","00111 01000 10011 10100 10101 10011 01000 00111 11000"),bt("\u0420\u0430\u043A\u0435\u0442\u0430","00001 00011 00111 00101 00111 01111 10101 10010 10101 00111"),bt("\u0420\u0438\u0444","01010 01011 11010 10001 10111 00100 11101 10001 10111"),bt("\u041C\u0430\u0441\u043A\u0430","11111 10010 01101 10100 10011 01101 01010 00111 00001"),bt("\u041C\u043E\u0441\u0442\u044B","10101 11111 10100 10001 11101 00101 01111 11000 10011"),bt("\u0428\u0442\u0443\u0440\u0432\u0430\u043B","10001 01111 01001 11011 01101 11011 01001 01111 10001"),bt("\u0421\u0443\u043D\u0434\u0443\u043A","01111 10000 10111 11101 10011 11101 10000 10101 11111"),bt("\u0420\u0443\u0431\u0438\u043D","01111 10101 10010 11111 01010 01101 00111 00011 00001"),bt("\u0411\u0430\u0448\u043D\u0438","10101 11100 10111 10001 10101 11101 00111 11101 10100 10111"),bt("\u041C\u0435\u0434\u0443\u0437\u0430","00111 01000 10111 10101 10000 11111 01010 11011 01010 10001"),bt("\u041F\u0430\u0443\u0442\u0438\u043D\u043A\u0430","10101 01011 10101 01010 11111 01010 10101 01011 10101"),bt("\u0412\u043E\u0434\u043E\u043F\u0430\u0434","11111 10101 00101 01110 10001 10111 10101 10100 01111 11000"),bt("\u041A\u043E\u043C\u0435\u0442\u0430","01010 10101 10001 11011 00111 01000 10111 10101 10000 01111"),bt("\u0414\u0440\u0430\u043A\u043E\u043D","11010 10101 01111 10101 11011 01000 01111 10001 11101 00111"),bt("\u0412\u0440\u0430\u0442\u0430","11111 10001 10111 10100 10101 10111 10100 10101 10101 11101"),bt("\u0412\u0438\u0442\u0440\u0430\u0436","00111 01101 11010 10101 01011 11010 10101 11010 01101 00111"),bt("\u041F\u0435\u0449\u0435\u0440\u0430","11111 11000 10111 10101 10001 11101 01001 01011 11000 10111"),bt("\u041F\u0435\u0441\u043E\u0447\u043D\u044B\u0435 \u0447\u0430\u0441\u044B","11111 10100 01011 00101 00011 00001 00111 01010 10101 11111"),bt("\u0424\u0435\u043D\u0438\u043A\u0441","10001 11011 10101 11111 01101 10111 11010 00111 01101 10001"),bt("\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C","10101 11111 10100 10111 11101 10001 10111 10100 10101 11101"),bt("\u0414\u0432\u043E\u0440\u0435\u0446","00001 01011 11111 10101 11111 10000 10111 11101 10101 10101 11101")];Zs={bubbles:wM,merge:TM,link:EM,bricks:AM}});function PM(i){i.removeFromParent();let e=new Set,t=new Set;i.traverse(n=>{n.isMesh&&(e.add(n.material),n.geometry!==uu&&t.add(n.geometry))});for(let n of t)n.dispose();for(let n of e)n.dispose()}function w0(i,e){let{s:t,scene:n,metrics:s,width:r,height:o}=e,{unit:a,ground:c}=s(),l=Et(n),u=t.actor={x:0,y:0,size:1,roll:0,yaw:0,hop:0},h=r,f={...e,root:l,actor:u,W:r/a,H:o/a,top:(c-o*.16)/a,left:m=>(m.x/h-.5)*r/a};return{...LM(f),resize(m){h=m},dispose(){PM(l),t.actor=null,t.focus=!1}}}function LM({s:i,root:e,actor:t,level:n,sound:s,finish:r,text:o,tip:a,W:c,H:l,top:u,left:h,endless:f,score:d=()=>{}}){let m=m0(n),x=f?1/0:m.goal,g=Ho(n,7009,f),p=[],v=_u(1.2,l*.142),y=.044,_=0,w=0,E=0,T=0,I=0,M=0,b=!1,R=3,k=0,F=!1,O=b0[m.route],B=1,V=n%2?1:-1,J=0,D=()=>o((f?"\u041E\u0447\u043A\u0438 "+I*10:"\u0412\u044B\u0441\u043E\u0442\u0430 "+I+" / "+x)+" \xB7 \u0416\u0438\u0437\u043D\u0438 "+R);D(),a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0438 \u0432\u0435\u0434\u0438 \u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C\u0443 \u043E\u0431\u043B\u0430\u043A\u0443");function Y(ye,z){z&&B>=O.length&&(B=0,V*=-1,O=b0[f?M0(g()*10):(m.route+M0(z/6)+m.act)%10]);let L=f?_u(5,1+z/23):m.act,Z=z&&z!==x&&(n>2||f)&&z%5!==0;ye.i=z,ye.el.position.z=z?-.89:0,ye.amp=Z?_u(.27,.1+L*.041):0,ye.rate=1.12+g()*.64+L*.11,ye.lane=z?V*O[B++]*c*.151:0,ye.x=ye.lane,z&&(J+=v*(z%5===0?.88:.93+.097*g())),ye.y=J,ye.half=!z||z%5===0||z===x?.7:f?.61-.038*L:m.half,ye.el.children[0].material.color.set(z===x?16764493:z%5===0?7661780:11327999),ye.el.visible=!1,ye.el.children.at(-1).visible=!!z,p.push(ye)}let ee=S0(12,Math.ceil((u+.5*l)/(.87*v))+3);for(let ye=0;ye<ee&&ye<=x;ye++){let z=Et(e);IM(z,11327999,0,0,0,1.284,.217,.847,.098);for(let L=-2;L<=2;L++)Ue(z,16775669,L*.252,.026,-.048,.204,.155+.038*CM(L*3),.501);li(z,16622631,0,.471,-.272,.155);for(let L of z.children)L.material.transparent=!0,L.material.forceSinglePass=!0;Y({el:z},ye)}function ae(ye){w=nc(h(ye)*.86,-c*.421,c*.421)}function ge(ye){F||(b=!0,a(""),ae(ye),T||(T=6.92))}function _e(ye,z){let L=p.at(-1);if(L.i<x&&p[0].y-M<-l*.3){let Q=p.shift();e.remove(Q.el),e.add(Q.el),Y(Q,L.i+1)}for(let Q of p){let fe=Q.i>I,te=Q.y-M;fe&&(Q.x=Q.lane+Q.amp*RM(z*Q.rate+Q.i*2));let oe=Q.el.position.z+((fe?-.89:0)-Q.el.position.z)*(1-zf(-ye*11));Q.el.position.set(Q.x,y+te+.147*oe,oe);let xe=nc((te+l*.255)/(l*.164),0,1)*nc((u+.33-te)/.61,0,1);if(Q.el.visible=xe>.002,Q.el.visible){let A=xe*xe*(3-2*xe),N=.81+.19*A;for(let G of Q.el.children)G.material.opacity=A,G.castShadow=A>.72;Q.el.scale.set(N*Q.half/.6,N,N)}Q.el.children.at(-1).visible=fe}let Z=p.find(Q=>Q.i===I);if(b&&k<=0&&!F){let Q=p.find(te=>te.i===I+1);_+=(w-_)*(1-zf(-ye*7.85));let fe=E;E+=ye*(T-ye*7.3),T-=ye*14.6,T<0&&fe>=Q.y&&E<=Q.y&&v0(_-Q.x)<Q.half+.19?(I++,E=Q.y,s.play("pop",.93),i.joy=.84,d(I*10),D(),T=6.92,Q.el.children.at(-1).visible=!1,I===x&&(r(!0,"\u043C\u044B \u0432\u044B\u0448\u0435 \u043E\u0431\u043B\u0430\u043A\u043E\u0432!"),F=!0,T=0)):E<Z.y-.62&&(b=!1,--R===0?(r(!1,"\u043E\u0431\u043B\u0430\u0447\u043A\u043E \u0443\u0441\u043A\u043E\u043B\u044C\u0437\u043D\u0443\u043B\u043E. \u0414\u0430\u0432\u0430\u0439 \u0435\u0449\u0451!"),F=!0):(s.play("land",.74),k=.36,a("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u044B\u0436\u043A\u0430"),_=w=Z.x,E=Z.y,T=0),D())}k-=ye,M+=(Z.y-M)*(1-zf(-3.86*ye)),Object.assign(t,{x:_,y:y+E-M+.164,size:.283,hop:nc(v0(T)*.127,0,1),yaw:(w-_)*.21,roll:nc((_-w)*.13,-.25,.25)})}return{step:_e,down:ge,move:ae}}var RM,CM,v0,zf,_u,S0,Xw,qw,M0,nc,IM,b0,T0=en(()=>{tc();Lf();Qa();({sin:RM,cos:CM,abs:v0,exp:zf,min:_u,max:S0,PI:Xw,random:qw,floor:M0}=Math),nc=(i,e,t)=>_u(t,S0(e,i)),IM=(i,e,t,n,s,r,o,a,c=.05)=>Xn(i,new ko(r,o,a,2,c),e,t,n,s);b0=[[0,1,2,1,0,-1,-2,-1],[0,-1,1,-1,0,1,2,0,-2],[0,2,2,1,-1,-2,-2,0],[0,-1,0,1,0,2,0,-2],[0,1,2,0,1,-1,0,-2,-1],[0,2,0,-2,0,-1,1,2],[0,1,-1,-2,0,2,1,-1,0],[0,-2,-1,1,2,0,-1,1],[0,2,0,-2,-1,1,-1,0,2],[0,-1,1,0,-2,0,2,1,-1,0]]});function A0(i,{photo:e,scene:t,metrics:n,wardrobe:s,o:r,icon:o,sound:a,won:c,survived:l,care:u,play:h,say:f,close:d}){let m=sc("#stage"),x,g,p,v,y;function _(N){p&&!ee&&(v=N,r.records[b]=Math.max(y,v))}let w,E,T,I,M,b,R,k,F,O,B,V,J,D=!1,Y=!1,ee;function ae(){w=m.clientWidth,E=m.clientHeight,T=Math.min(w,E*.59)}function ge(N,G=""){let U=document.createElement("div");return U.className=N,U.innerHTML=G,k.append(U),U}function _e(N,G,U,j=0){N.style.transform="translate3d("+G+"px,"+U+"px,0) translate(-50%,-50%) rotate("+j+"deg)"}function ye(N,G,U=10){let j=ge("spark",o(U));j.style.left=N+"px",j.style.top=G+"px",j.animate([{scale:.6,opacity:0},{scale:1.1,opacity:1,offset:.2},{translate:(Math.random()-.5)*51+"px -86px",scale:.6,opacity:0}],{duration:790}).onfinish=()=>j.remove()}function z(){a.water?.(0),a.stop?.("suds"),a.stop?.("comb"),x?.dispose?.(),x=null,O=B=V=J=k=R=null,F=null}function L(){ee&&I&&b!=="memory"&&!Y&&Z(...g),z(),i.board=i.boardDone=!1,s?.(r.outfit),F=null,m.hidden=!0,m.replaceChildren(),b=i.mode="",i.focus=!1,i.pose=0,i.stroke=0,i.px=.5,i.py=.5,d()}function Z(N,G){if(Y)return;Y=!0,i.pose=0,i.focus=!1;let U=N&&b!=="memory"&&I===50,j=N?c(b):p?l(b,v):0;N&&(i.joy=1,Zs[b]||h("wave")),i.board&&(i.boardDone=!0,x?.dispose?.(),x=null,O=B=V=J=null),k.innerHTML="";let H=U?"\u0412\u0441\u0435 50 \u0443\u0440\u043E\u0432\u043D\u0435\u0439 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B!":p?v>y?"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":"\u0418\u0433\u0440\u0430 \u043E\u043A\u043E\u043D\u0447\u0435\u043D\u0430":N?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+I+" \u043F\u0440\u043E\u0439\u0434\u0435\u043D!":"\u0415\u0449\u0451 \u043F\u043E\u043F\u044B\u0442\u043A\u0430?",le=U?"\u0418\u0433\u0440\u0430\u0442\u044C \u0431\u0435\u0437 \u043A\u043E\u043D\u0446\u0430":N?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+(I+1):"\u0415\u0449\u0451 \u0440\u0430\u0437";U&&(G="\u0442\u0435\u043F\u0435\u0440\u044C \u0432 \u0438\u0433\u0440\u0435 \xAB"+E0[b]+"\xBB \u043C\u043E\u0436\u043D\u043E \u0438\u0433\u0440\u0430\u0442\u044C \u0434\u043E \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043F\u0440\u043E\u0438\u0433\u0440\u044B\u0448\u0430!");let X=p?'<p class="tally">\u041E\u0447\u043A\u0438 '+v+" \xB7 \u0420\u0435\u043A\u043E\u0440\u0434 "+(r.records[b]||0)+"</p>":"",re=j?"<strong>+"+j+' <i class="coin"></i> \xB7 +'+(N?15:j)+" \u043E\u043F\u044B\u0442\u0430</strong>":"",me=ge("result cream",o(N||v>y?14:13)+"<h2>"+H+"</h2><p>\u041B\u0438\u0437\u0430, "+G+"</p>"+X+re+'<button class="ok">'+le+'</button><button class="back">\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C</button>');me.querySelector(".ok").onclick=()=>Q(b),me.querySelector(".back").onclick=L}function Q(N){z(),i.boardDone=!1,i.board=!!Zs[N],i.toolX=.72,i.toolY=.511,i.flow=i.progress=i.stroke=i.phase=i.soap=0,i.px=.5,i.py=.48,i.dirX=i.dirY=0,D=!1,Y=!1,M=0,ee=0,g=[!0,"\u0432\u043E\u0442 \u044D\u0442\u043E \u043F\u0430\u043C\u044F\u0442\u044C!"],b=i.mode=N,I=r.scores[N]||0,p=Vo(N,I),v=0,y=r.records?.[N]||0,p&&(I=50);let G=p?" \xB7 \u221E":I?" \xB7 "+I+(N==="memory"?"":" / "+50):"";if(O=B=V=J=null,F=null,i.focus=!1,i.pose=0,m.hidden=!1,m.innerHTML='<div class="field"></div><div class="hud cream"><b>'+E0[N]+G+'</b><span></span></div><button class="cream circle stop" aria-label="\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C"><svg><use href="#close"/></svg></button>',m.dataset.mode=N,m.className=Zs[N]?"board":I&&N!=="memory"?"travel":"",k=sc(".field"),R=sc(".hud span"),ae(),sc(".stop").onclick=L,N==="memory"){oe();return}if(!I){if(N!=="toilet"&&e){let H=document.createElement("button");H.className="cream circle actionPhoto",H.setAttribute("aria-label","\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0444\u043E\u0442\u043E"),H.innerHTML='<svg><use href="#camera"/></svg>',H.onclick=e,m.append(H)}te();return}let U=ge("gameTip");U.hidden=!0;let j={s:i,scene:t,metrics:n,width:w,height:Zs[N]&&k.clientHeight||E,field:k,level:I,endless:p,score:_,sound:a,text:H=>R.textContent=H,tip:H=>{U.textContent=H,U.hidden=!H},finish:(H,le,X=.64)=>{ee||(ee=M+X,g=[H,le])}};x=i.board?_0(N,j):w0(N,j),B=x.down,O=x.move,V=x.up,J=H=>x.step(H,M)}function fe(N){let G=(Zs[b]?k:m).getBoundingClientRect(),U=ic(N.clientX-G.left,0,w),j=ic(N.clientY-G.top,0,E);return{x:U,y:j,t:N.timeStamp*.001}}m.onpointerdown=N=>{N.target.closest("button")||Y||ee||F!=null||N.button!==0||(F=N.pointerId,m.setPointerCapture(F),B?.(fe(N)))},m.onpointermove=N=>{F===N.pointerId&&!Y&&!ee&&O?.(fe(N))},m.onpointerup=m.onpointercancel=m.onlostpointercapture=N=>{F===N.pointerId&&(F=null,!Y&&!ee&&(N.type==="pointercancel"?(x?.cancel?.(),x||V?.(fe(N))):V?.(fe(N))))};function te(){let N=0,G,U=0,j=0,H=!1,le=0,X=-1;if(b==="toilet"){ge("curtain left"),ge("curtain right"),ge("privacy",o("pot")+"<b>\u041B\u0438\u0437\u0430, \u044F \u0441\u0430\u043C!</b>"),R.textContent="\u0417\u0430\u043A\u0440\u043E\u0435\u043C \u0448\u0442\u043E\u0440\u043A\u0443",J=()=>{M>2.55&&!ee&&(k.classList.add("opening"),a.play("suds",.65,.93),ee=M+.91)};return}let re=b==="bath",me=new Set;re&&s?.([0,0,0]);let C=ge("progress","<i></i>").firstChild;R.textContent=re?"\u0423\u0441\u0430\u0436\u0438\u0432\u0430\u0435\u043C\u0441\u044F \u0432 \u0432\u043E\u0434\u0443\u2026":"\u0420\u0430\u0441\u0447\u0435\u0448\u0438 \u043C\u0430\u043A\u0443\u0448\u043A\u0443, \u0449\u0451\u043A\u0438 \u0438 \u0436\u0438\u0432\u043E\u0442",re&&ge("bathSteps","<b>1 \xB7 \u041F\u0435\u043D\u0430</b><b>2 \xB7 \u0414\u0443\u0448</b>"),J=K=>{if(re&&M>.94&&!i.phase&&(i.phase=1,R.textContent="\u041D\u0430\u043C\u044B\u043B\u044C \u0433\u043E\u043B\u043E\u0432\u0443, \u043F\u043B\u0435\u0447\u0438 \u0438 \u0436\u0438\u0432\u043E\u0442",k.classList.add("foam")),re&&M>.65&&M-K<=.65&&a.play("suds",.82,.87),re&&i.phase===2){let ce=M-X;i.flow=ee||ce>2.2?0:ce>.47?.39:1,a.water?.(i.flow)}H&&i.stroke>.16&&(j+=K)};function S(K){if(ee||re&&!i.phase)return;let ce=K.x-G.x,ve=K.y-G.y,ue=Math.min(Math.hypot(ce,ve),w*.065);G=K,i.toolX=K.x/w,i.toolY=K.y/E;let{unit:Ge,ground:Ce}=n(),Ve=(K.x-w/2)/Ge,Fe=(Ce-K.y)/Ge;if(!(Math.hypot(Ve/1.1,(Fe-2.67)/1.18)<1||Fe>.39&&Fe<1.97&&Math.abs(Ve)<1.54)||ue<.37)return;i.stroke=1,i.px=K.x/w,i.py=K.y/E,i.dirX=ic(ce/ue,-1,1),i.dirY=ic(-ve/ue,-1,1),me.add(Fe>2.38?"head":"body"),N=ic(N+ue/T/(re?i.phase===1?8.75:6.2:4.5));let Se=Math.min(N,j/(re?i.phase===1?5.5:3.75:2.42),me.size===1?.91:1);i.progress=Se,re&&(i.soap=i.phase===1?Se:1-Se),C.style.width=Se*100+"%",re&&i.phase===2?X=M:M>=le&&(a.play(re?"suds":"comb",re?.88:.94),le=M+(re?.72+Math.random()*.36:.43+Math.random()*.16)),!re&&M-U>.137&&(U=M,ye(K.x,K.y,10)),Se>=.9&&me.size<2&&(R.textContent=me.has("head")?"\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0443":"\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u043C\u0430\u043A\u0443\u0448\u043A\u0435"),Se>=1&&(re&&i.phase===1?(i.phase=2,i.progress=N=j=0,me.clear(),k.classList.add("rinsing"),C.style.width="0%",R.textContent="\u0421\u043C\u043E\u0439 \u043F\u0435\u043D\u0443 \u0434\u0443\u0448\u0435\u043C \u0441 \u0433\u043E\u043B\u043E\u0432\u044B \u0438 \u0436\u0438\u0432\u043E\u0442\u0438\u043A\u0430",a.stop?.("suds"),X=M):(ee=M+(re?1.1:.59),R.textContent="\u0413\u043E\u0442\u043E\u0432\u043E!",i.joy=1))}B=K=>{G=K,H=!0,S(K)},O=S,V=()=>H=!1}function oe(){let N=Math.min(11,I+2),G=Array.from({length:N},()=>Math.floor(Math.random()*4)),U=ge("keys"),j=[],H=Math.max(.56,1-I*.033),le=!1,X=0,re=-1,me=0;for(let S=0;S<4;S++){let K=document.createElement("button");K.innerHTML=o(13,S*87)+"<b>"+(S+1)+"</b>",U.append(K),j.push(K),K.onclick=()=>{if(!(!le||Y||ee)){if(C(S),me=M+.33,G[X]!==S){Z(!1,"\u0434\u0430\u0432\u0430\u0439 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437! \u0412\u0435\u0440\u043D\u044B\u0445 \u043B\u0430\u043F\u043E\u043A \u0443 \u043D\u0430\u0441 "+X+" \u0438\u0437 "+N+".");return}X++,i.joy=.75,R.textContent="\u0412\u0435\u0440\u043D\u043E \xB7 "+X+" \u0438\u0437 "+N,X>=N&&(ee=M+.61)}}}function C(S){re=S,i.pose=S+1,j.forEach((K,ce)=>K.classList.toggle("lit",S===ce)),S>=0&&(a.play("blip",.9,.86+S*.114),j[S].animate([{scale:1},{scale:1.18},{scale:1.1}],{duration:240}))}R.textContent="\u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \xB7 "+N+" "+(N<5?"\u043A\u0430\u0441\u0430\u043D\u0438\u044F":"\u043A\u0430\u0441\u0430\u043D\u0438\u0439"),J=()=>{if(le){M>me&&re!==-1&&C(-1);return}let S=(M-.95)/H,K=Math.floor(S);if(K>=N){le=!0,C(-1),R.textContent="\u041B\u0438\u0437\u0430, \u0442\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u044F \u043E\u0447\u0435\u0440\u0435\u0434\u044C!";return}let ce=S>=0&&S-K<.68?G[K]:-1;ce!==re&&C(ce)}}function xe(){!b||Y||(D=!0,F=null,x?.cancel?.())}function A(N){if(!(!b||Y||!sc("#scrim").hidden)){if(D&&(D=!1,b==="memory")){Q(b);return}if(m.clientWidth!==w||m.clientHeight!==E)if(I&&b!=="memory")ae(),x?.resize?.(w,k.clientHeight||E);else{Q(b);return}if(M+=N,(!ee||Zs[b]||!I)&&J?.(N),ee&&M>=ee)if(I)Z(...g);else{let G=b;L(),u(G)}}}return window.addEventListener("keydown",N=>{N.key==="Escape"&&b&&L()}),{start:Q,step:A,pause:xe}}var ic,sc,yu,E0,R0=en(()=>{tc();y0();T0();ic=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),sc=i=>document.querySelector(i),yu={bubbles:"\u041F\u0443\u0437\u044B\u0440\u044C\u043A\u0438",merge:"\u0416\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u044B",clouds:"\u041E\u0431\u043B\u0430\u0447\u043A\u0430",link:"\u0426\u0435\u043F\u043E\u0447\u043A\u0438",bricks:"\u0420\u0438\u043A\u043E\u0448\u0435\u0442",memory:"\u041F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u0437\u0430 \u043C\u043D\u043E\u0439"},E0={...yu,bath:"\u041A\u0443\u043F\u0430\u043D\u0438\u0435",brush:"\u0420\u0430\u0441\u0447\u0451\u0441\u043A\u0430",toilet:"\u041C\u0438\u043D\u0443\u0442\u043E\u0447\u043A\u0443\u2026"}});function C0(i,e,t,n,s,r,o){let a=0,c="",l,u,h,f,d,m,x,g;function p(w){c=w,i.dataset.phase=w,i.classList.toggle("recording",!!w),i.setAttribute("aria-label",w==="in"?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":w?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C":"\u041F\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C")}function v(){clearTimeout(m),cancelAnimationFrame(x),h&&(h.onaudioprocess=null),h?.disconnect(),f?.disconnect(),u?.disconnect(),l?.getTracks().forEach(w=>w.stop()),l=h=u=f=null,_=null}function y(){c&&(a++,v(),d&&(d.onended=null,d.stop(),d.disconnect(),d=null),g?.disconnect(),g=null,e.voice=0,p(""),s.mute(!1),n())}let _;return i.onclick=async()=>{if(c==="in")return _();if(c)return y();if(r(),!o.sound||!o.volume)return t("\u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445, \u0438 \u044F \u043F\u043E\u0432\u0442\u043E\u0440\u044E \u0437\u0430 \u0442\u043E\u0431\u043E\u0439!");let w=s.unlock();if(!w||!navigator.mediaDevices?.getUserMedia||!isSecureContext)return t("\u0434\u043B\u044F \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0430 \u043D\u0443\u0436\u0435\u043D HTTPS \u0438\u043B\u0438 localhost.",5e3);let E=++a;s.mute(!0),p("asking"),t("\u0440\u0430\u0437\u0440\u0435\u0448\u0438 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D. \u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",12e3);try{let T=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(E!==a){T.getTracks().forEach(F=>F.stop());return}if(l=T,await w.resume(),E!==a)return;u=w.createMediaStreamSource(l),h=w.createScriptProcessor(2048,1,1),f=w.createGain(),f.gain.value=0,u.connect(h),h.connect(f),f.connect(w.destination);let I=[],M=[],b=w.sampleRate,R=-1,k=-1;p("in"),t("\u0433\u043E\u0432\u043E\u0440\u0438, \u044F \u0441\u043B\u0443\u0448\u0430\u044E!",6900),_=()=>{if(E!==a||c!=="in")return;if(v(),R<0){y(),t("\u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0440\u0430\u0441\u0441\u043B\u044B\u0448\u0430\u043B. \u0415\u0449\u0451 \u0440\u0430\u0437?");return}let F=Math.max(0,R-4),O=Math.min(I.length,k+6),B=w.createBuffer(1,(O-F)*2048,b);for(let Y=F;Y<O;Y++)B.copyToChannel(I[Y],0,(Y-F)*2048);I.length=0,d=w.createBufferSource(),d.buffer=B,d.playbackRate.value=1.39;let V=g=w.createGain();V.gain.value=Math.min(2.5,.056/Math.max(...M))*o.volume/100,d.connect(V),V.connect(s.output?.()||w.destination),p("out"),n(),d.onended=()=>{a===E&&(d.disconnect(),d=null,y(),t("\u043F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0442\u0435\u0431\u044F?"))},d.start();let J=w.currentTime;function D(){if(E!==a)return;let Y=M[F+Math.floor((w.currentTime-J)*b*1.39/2048)]||0;e.voice+=.6*(Math.min(1,Y*18)-e.voice),x=requestAnimationFrame(D)}D()},h.onaudioprocess=F=>{if(E!==a||c!=="in")return;let O=F.inputBuffer.getChannelData(0).slice(),B=0;for(let J of O)B+=J*J;let V=Math.sqrt(B/O.length);M.push(V),I.push(O),V>.009&&(k=I.length-1,R<0&&(R=k)),(k>=0&&I.length-k>b*.83/2048||I.length>b*6/2048)&&_()},m=setTimeout(_,6700)}catch{E===a&&(y(),t("\u043D\u0435 \u0441\u043B\u044B\u0448\u0443 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443.",4700))}},{cancel:y,get busy(){return!!c}}}var I0=en(()=>{});function Ks(i,e=0){return typeof i=="string"?'<i class="toy '+i+'"></i>':'<i class="ico" style="background-position:'+i%4*100/3+"% "+Math.floor(i/4)*100/3+"%;filter:hue-rotate("+e+'deg)"></i>'}function Su(i,e,t,n="",s=0,r=!1){return'<button data-act="'+i+'" class="card" aria-pressed="'+r+'">'+Ks(t,s)+"<span>"+e+"</span>"+n+"</button>"}function Vf(i,e=i.length){return'<div class="cards" style="--n:'+e+'">'+i.join("")+"</div>"}function L0(i){let e=Date.now();i.nameUpdate4||((!i.name||/^(стас|момо)$/i.test(i.name.trim()))&&(i.name="\u041C\u0430\u043A\u0430\u043A\u0430"),i.nameUpdate4=!0);for(let[t,n]of Object.entries({born:e,last:e,coins:40,volume:75,xp:0,bond:0,needs:{food:77,clean:80,joy:83,energy:85,wc:91},outfit:[0,0,0],owned:[],scores:{ball:1,catch:1,memory:1},wins:0,sleeping:!1}))i[t]??=n;i.records??={};for(let t of Object.keys(yu))i.scores[t]??=1;for(i.defaults5||(i.sound=!0,i.volume===0&&(i.volume=75),i.defaults5=!0),delete i.tilt,i.needs.brush??=i.needs.clean;i.outfit.length<7;)i.outfit.push(0);wu[i.theme]||(i.theme="loft")}function D0(i,e){let{app:t,store:n,play:s,panel:r,close:o,selectTheme:a,sound:c,wardrobe:l}=e,u=Jt("#talk"),h=Jt("#menu"),f=Jt("#items"),d=Jt("#mic"),m=Jt("#dream"),x={mode:"",stroke:0,px:.5,py:.5,joy:0,voice:0,pose:0,focus:!1,food:0,tired:0,affection:0},g,p="",v=0,y=-1,_=0,w=0,E={},T=-1,I=()=>1+Math.floor((Math.sqrt(1+i.xp/10)-1)*.5),M=X=>40*X*(X-1),b=()=>Math.max(1,oc(Date.now())-oc(i.born)+1),R=()=>Math.min(1,(I()-1)*.07+(b()-1)*.032),k=()=>!!x.mode||!Jt("#scrim").hidden||i.sleeping||!!H.busy,F=()=>i.needs.wc<24?"wc":Object.keys(Mu).sort((X,re)=>i.needs[X]-i.needs[re])[0],O=()=>i.sleeping?"\u0421\u043B\u0430\u0434\u043A\u043E \u0441\u043F\u043B\u044E":i.needs[F()]<24?"\u0425\u043E\u0447\u0443 \u0437\u0430\u0431\u043E\u0442\u044B":i.bond>60&&i.needs.joy>70?"\u0421\u0447\u0430\u0441\u0442\u044C\u0435!":i.needs.joy>70?"\u0420\u0430\u0434\u0443\u044E\u0441\u044C":"\u0412\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E";function B(X,re=3550){X&&(_=Date.now(),clearTimeout(g),u.textContent="\u041B\u0438\u0437\u0430, "+X,u.hidden=!1,t.classList.add("speaking"),matchMedia("(prefers-reduced-motion:reduce)").matches||u.animate([{opacity:0,transform:"translateY(7px) scale(.94)"},{opacity:1,transform:"none"}],{duration:225}),g=setTimeout(V,re))}function V(){u.hidden=!0,t.classList.remove("speaking"),clearTimeout(g)}u.onclick=V;function J(){if(!document.hidden&&!k()&&Date.now()-_>17e3&&!t.classList.contains("lifting")){let X=F();B(X==="wc"&&i.needs.wc<24?vu(["\u043C\u043D\u0435 \u043E\u0447\u0435\u043D\u044C \u043D\u0443\u0436\u043D\u043E \u0432 \u0442\u0443\u0430\u043B\u0435\u0442!","\u043E\u0442\u043A\u0440\u043E\u0435\u0448\u044C \xAB\u0423\u0445\u043E\u0434\xBB? \u042F \u0445\u043E\u0447\u0443 \u0432 \u0442\u0443\u0430\u043B\u0435\u0442.","\u0441\u043A\u043E\u0440\u0435\u0435 \u0432 \u0442\u0443\u0430\u043B\u0435\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430!"]):i.needs[X]<38?Mu[X][1]:vu(["\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0435\u0431\u0435 \u043A\u0443\u0432\u044B\u0440\u043E\u043A?","\u0430 \u0442\u044B \u0443\u043C\u0435\u0435\u0448\u044C \u0449\u0435\u043A\u043E\u0442\u0430\u0442\u044C\u0441\u044F?","\u0441\u044B\u0433\u0440\u0430\u0435\u043C \u0432 \u0448\u0430\u0440\u0438\u043A\u0438?","\u043F\u043E\u0433\u043B\u0430\u0434\u044C \u043C\u0435\u043D\u044F \u0437\u0430 \u0443\u0448\u043A\u043E\u043C!","\u043F\u043E\u0439\u0434\u0451\u043C \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 \u0437\u0432\u0451\u0437\u0434\u044B?","\u043A\u0430\u043A \u0445\u043E\u0440\u043E\u0448\u043E, \u0447\u0442\u043E \u0442\u044B \u0437\u0434\u0435\u0441\u044C!","\u0434\u0430\u0432\u0430\u0439 \u043F\u0440\u0438\u043C\u0435\u0440\u0438\u043C \u0447\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C?","\u0445\u043E\u0447\u0435\u0448\u044C, \u043F\u043E\u0432\u0442\u043E\u0440\u044E \u0437\u0430 \u0442\u043E\u0431\u043E\u0439?",...i.bond>25?["\u043B\u044E\u0431\u043B\u044E \u043D\u0430\u0448\u0438 \u043E\u0431\u043D\u0438\u043C\u0430\u0448\u043A\u0438!","\u0442\u044B \u043C\u043E\u0439 \u043B\u0443\u0447\u0448\u0438\u0439 \u0434\u0440\u0443\u0433!"]:[]]))}setTimeout(J,27e3+Math.random()*19e3)}function D(){Jt("#cash").textContent=i.coins,Jt("#lvl").textContent="\u0423\u0440. "+I(),Jt("#friend").title="\u0414\u0435\u043D\u044C "+b()+" \xB7 "+O(),Jt("#room span").textContent=wu[i.theme],Jt("#sleep span").textContent=i.sleeping?"\u0412\u0441\u0442\u0430\u0442\u044C":"\u0421\u043E\u043D";for(let[X,re]of Object.entries({feed:i.needs.food,care:Math.min(i.needs.clean,i.needs.wc,i.needs.brush),sleep:i.needs.energy,games:i.needs.joy})){let me=Jt("#"+X),C=Math.round(re);me.style.setProperty("--fill",C+"%"),me.style.setProperty("--water",C<28?"#ff6556":C<55?"#ffbd38":"#6dd663"),me.querySelector("em").textContent=C+"%",me.setAttribute("aria-label",me.querySelector("span").textContent+" \xB7 "+C+"%")}n()}function Y(){let X=Date.now(),re=Math.min(100,Math.max(0,(X-i.last)/36e5));i.last=X;let me=i.needs;for(let[C,S]of Object.entries({food:-6.7,joy:-4.7,brush:-4.2,clean:-3.4,wc:-5.2,energy:-5.9}))me[C]=Yn(me[C]+re*(i.sleeping?C==="energy"?360:S*.22:S));i.today!==oc(X)&&(i.today=oc(X),i.tasks=[],i.claimed=!1),i.bond=Yn(i.bond-re*.18),D()}function ee(X,re,me=0){let C=Date.now();if(oc(C)!==i.today&&Y(),!me&&E[X]&&C-E[X]<(X==="pet"?18e3:1e4))return;E[X]=C;let S=I();i.xp+=re,i.bond=Yn(i.bond+re*.24),i.coins+=me,me&&c.play("coin"),I()>S&&(i.coins+=15,setTimeout(()=>{k()||B("\u0443 \u043D\u0430\u0441 \u0443\u0436\u0435 "+I()+"-\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C! +15 \u043C\u043E\u043D\u0435\u0442")},2e3)),i.tasks.includes(X)||i.tasks.push(X),D()}function ae(X){let re=i.needs;X==="pet"&&(re.joy=Yn(re.joy+1),ee(X,2),Date.now()-w>14e3&&Date.now()-_>4800&&!k()&&(B(vu(["\u043E\u0439, \u0449\u0435\u043A\u043E\u0442\u043D\u043E!","\u0437\u0430 \u0443\u0448\u043A\u043E\u043C \u0442\u043E\u0436\u0435!","\u043E\u0431\u043D\u0438\u043C\u0438 \u043C\u0435\u043D\u044F!","\u043A\u0430\u043A\u0438\u0435 \u0443 \u0442\u0435\u0431\u044F \u0442\u0451\u043F\u043B\u044B\u0435 \u0440\u0443\u043A\u0438!"])),w=Date.now())),X==="feed"&&(i.coins=Math.max(0,i.coins-kf[x.food][2]),re.food=Yn(re.food+[24,26,20,16][x.food]),re.wc=Yn(re.wc-9),re.joy=Yn(re.joy+4+x.food*2),ee(X,8),B(["\u043E\u0431\u043E\u0436\u0430\u044E \u0431\u0430\u043D\u0430\u043D\u044B!","\u043A\u0430\u043A \u0445\u0440\u0443\u0441\u0442\u0438\u0442!","\u0441\u043B\u0430\u0434\u043A\u0430\u044F \u043A\u043B\u0443\u0431\u043D\u0438\u0447\u043A\u0430!","\u0435\u0449\u0451 \u043A\u0440\u043E\u0448\u043A\u0430 \u043D\u0430 \u043D\u043E\u0441\u0443!"][x.food])),(X==="hug"||X==="flip")&&(re.joy=Yn(re.joy+11),ee(X,6),B(X==="hug"?vu(["\u043E\u0431\u043D\u0438\u043C\u0430\u044E \u043A\u0440\u0435\u043F\u043A\u043E-\u043A\u0440\u0435\u043F\u043A\u043E!","\u0441 \u0442\u043E\u0431\u043E\u0439 \u0442\u0430\u043A \u0443\u044E\u0442\u043D\u043E!","\u0442\u044B \u043C\u043E\u0451 \u0441\u043E\u043B\u043D\u044B\u0448\u043A\u043E!"]):"\u0434\u0430\u0432\u0430\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437!")),(X==="brush"||X==="bath"||X==="toilet")&&(X==="bath"&&(re.clean=100),X==="toilet"&&(re.wc=100),X==="brush"&&(re.brush=100),re.joy=Yn(re.joy+9),c.play("blip",.76,1.04),ee(X,10),B({bath:"\u043F\u0430\u0445\u043D\u0443 \u043C\u044B\u043B\u044C\u043D\u044B\u043C\u0438 \u043F\u0443\u0437\u044B\u0440\u044F\u043C\u0438!",brush:"\u043A\u0430\u043A\u0430\u044F \u043C\u044F\u0433\u043A\u0430\u044F \u0448\u0451\u0440\u0441\u0442\u043A\u0430!",toilet:"\u0441\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0437\u0430\u0431\u043E\u0442\u0443!"}[X])),D()}function ge(X){Y(),i.sleeping=X,X?(i.beforeBed=i.theme,i.sleepStart=Date.now(),a("bedroom"),B("\u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438!",2400)):(Date.now()-i.sleepStart>15e3&&ee("nap",8),i.beforeBed&&wu[i.beforeBed]&&a(i.beforeBed),m.hidden=!0,B("\u044F \u0443\u0436\u0435 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u044E\u0441\u044C!",2100)),D()}function _e(){if(!i.sleeping||Date.now()-i.sleepStart<3100||document.hidden||!Jt("#scrim").hidden){m.hidden=!0;return}let X=Math.floor((Date.now()-i.sleepStart-3100)/4800)%6;(X!==T||m.hidden)&&(T=X,m.innerHTML=Ks(["banana",2,5,"heart",8,6][X]),m.hidden=!1)}function ye(X){i.sleeping&&e.wake(),i.theme!==X&&a(X),D()}function z(X,re){let me={bubbles:90,merge:45,link:15,bricks:40,clouds:50}[X],C=Math.min(24,Math.floor(re/me));return C?(i.needs.joy=Yn(i.needs.joy+Math.min(18,C+4)),ee("game",C,C),C):(n(),0)}function L(X){let re=i.needs;re.joy=Yn(re.joy+18),re.energy=Yn(re.energy-4),re.clean=Yn(re.clean-3);let me=6+Math.min(i.scores[X],12);return i.scores[X]++,i.wins++,ee("game",15,me),me}function Z(){H.cancel(),V(),x.mode!=="bath"&&l(i.outfit),t.classList.remove("fitting")}function Q(){x.mode!=="bath"&&l(i.outfit),t.classList.remove("fitting"),p=""}function fe(X){x.mode||(i.sleeping&&X!=="friend"&&e.wake(),Z(),Y(),p=X,y=-1,(X==="shop"||X==="style")&&(v=0),A(),r("menu"))}let te={feed:"\u0427\u0435\u043C \u0443\u0433\u043E\u0441\u0442\u0438\u0442\u044C?",care:"\u0417\u0430\u0431\u043E\u0442\u0430",style:"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431",games:"\u0418\u0433\u0440\u043E\u0442\u0435\u043A\u0430",room:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u043D",friend:"\u041D\u0430\u0448\u0430 \u0434\u0440\u0443\u0436\u0431\u0430",shop:"\u041C\u0430\u0433\u0430\u0437\u0438\u043D"},oe=()=>'<div class="tabs">'+["\u0428\u0430\u043F\u043A\u0438","\u041E\u0447\u043A\u0438","\u0412\u0435\u0440\u0445","\u0428\u0442\u0430\u043D\u044B","\u0414\u043B\u044F \u041B\u0438\u0437\u044B"].map((X,re)=>'<button data-act="tab'+re+'" aria-pressed="'+(re===v)+'">'+X+"</button>").join("")+"</div>",xe=()=>'<small class="balance"><i class="coin"></i>'+i.coins+"</small>";function A(){let X=p;h.dataset.page=X,h.querySelector("h2").innerHTML=te[X]+(["style","shop","feed"].includes(X)?xe():"");let re="";if(X==="room")re='<div class="roomlist">'+Object.entries(wu).map(([me,C])=>'<button data-act="@'+me+'" aria-pressed="'+(i.theme===me)+'"><img src="'+me+'.png" alt="">'+C+"</button>").join("")+"</div>";else if(X==="feed")re=Vf(kf.map(([me,C,S],K)=>Su("food"+K,me,C,S?P0(S):"<small>\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E</small>")))+N("food","\u0421\u044B\u0442\u043E\u0441\u0442\u044C",i.needs.food);else if(X==="care")re=Vf([["brush","\u0420\u0430\u0441\u0447\u0435\u0441\u0430\u0442\u044C",0,"brush"],["bath","\u0418\u0441\u043A\u0443\u043F\u0430\u0442\u044C","suds","clean"],["toilet","\u0422\u0443\u0430\u043B\u0435\u0442","pot","wc"]].map(([me,C,S,K])=>{let ce=Math.round(i.needs[K]);return Su(me,C,S,"<strong>"+ce+'%</strong><i class="track"><i style="width:'+ce+"%;background:"+(ce<28?"#ee795a":ce<55?"#f4b441":"#70bf52")+'"></i></i>')}));else if(X==="style"||X==="shop"){t.classList.add("fitting");let me=y>=0?y:i.outfit[v]-1,C=v===4;if(re=oe()+Vf([...C?[]:[Su("remove","\u0421\u043D\u044F\u0442\u044C","off","",0,me<0)],...bu[v].map(([S,K,ce],ve)=>{let ue=l.preview?.(v,ve);return Su("try"+ve,S,K,G(ve)?"":P0(ce),0,C?!!i.outfit[4+ve]:ve===me).replace(Ks(K),ue?'<img class="garment" src="'+ue+'" alt="">':Ks(K))})],C?3:4),y>=0){let S=bu[v][y][2];re+='<button class="ok" data-act="buy">'+(i.coins>=S?"\u041A\u0443\u043F\u0438\u0442\u044C \xB7 "+S+" \u2605":"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442 \xB7 \u0412 \u0438\u0433\u0440\u044B")+"</button>"}}else if(X==="games")re='<div class="arcadeMenu">'+Object.entries(yu).map(([me,C],S)=>'<button class="tile '+me+(Vo(me,i.scores[me])?" unlimited":"")+'" data-act="'+me+'"><div class="mini">'+(me==="memory"?Ks(13):me==="clouds"?Ks(11):"<i></i><i></i><i></i><i></i><i></i><i></i>")+"</div><b>"+C+"</b><small>"+(Vo(me,i.scores[me])?"\u0420\u0435\u043A\u043E\u0440\u0434 \xB7 "+(i.records[me]||0):DM[me])+"</small><em>"+(Vo(me,i.scores[me])?"\u221E":me==="memory"?"\u0423\u0440. "+i.scores[me]:i.scores[me]+" / "+50)+"</em></button>").join("")+"</div>";else if(X==="friend"){let me=I(),C=[["feed","\u041F\u043E\u043A\u043E\u0440\u043C\u0438\u0442\u044C"],["brush","\u0420\u0430\u0441\u0447\u0435\u0441\u0430\u0442\u044C"],["game","\u0412\u044B\u0438\u0433\u0440\u0430\u0442\u044C \u0440\u0430\u0443\u043D\u0434"]],S=C.every(([K])=>i.tasks.includes(K));re='<div class="summary">'+Ks(14)+"<div>\u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u041B\u0438\u0437\u043E\u0439 \xB7 \u0414\u0435\u043D\u044C "+b()+"<small>"+O()+" \xB7 \u041F\u043E\u0431\u0435\u0434 "+i.wins+"</small></div></div>"+N("size","\u0420\u043E\u0441\u0442",24+76*R(),R()>=1?"\u0412\u044B\u0440\u043E\u0441":R()>.45?"\u041F\u043E\u0434\u0440\u043E\u0441\u0442\u043E\u043A":"\u041C\u0430\u043B\u044B\u0448")+N("xp","\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+me,100*(i.xp-M(me))/(M(me+1)-M(me)),i.xp-M(me)+" / "+(M(me+1)-M(me)))+Object.entries(Mu).map(([K,[ce]])=>N(K,ce,i.needs[K])).join("")+N("bond","\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0441\u0442\u044C",i.bond)+'<h3>\u041D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F</h3><div class="daily">'+C.map(([K,ce])=>'<button data-act="goal'+K+'" class="'+(i.tasks.includes(K)?"done":"")+'">'+(i.tasks.includes(K)?"\u2713 ":"")+ce+"</button>").join("")+'</div><button data-act="claim" class="ok" '+(!S||i.claimed?"disabled":"")+">"+(i.claimed?"\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430":S?"\u0417\u0430\u0431\u0440\u0430\u0442\u044C 20 \u043C\u043E\u043D\u0435\u0442":"\u0417\u0430 \u0442\u0440\u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \xB7 20 \u043C\u043E\u043D\u0435\u0442")+"</button>"}f.innerHTML=re}function N(X,re,me,C=Math.round(me)+"%"){return'<div class="meter '+X+'"><span>'+re+'</span><div><i style="width:'+me+'%"></i></div><small>'+C+"</small></div>"}function G(X){return!bu[v][X][2]||i.owned.includes(v+":"+X)}let U=A0(x,{photo:e.photo,scene:e.scene,metrics:e.metrics,wardrobe:l,icon:Ks,play:s,sound:c,won:L,survived:z,care:ae,o:i,say:B,close:()=>{t.classList.remove("playing","boardOpen"),delete t.dataset.activity,e.tint?.(),D()}});function j(X){(X==="bath"||X==="toilet")&&ye("bath"),V(),t.classList.add("playing"),t.dataset.activity=X,e.tint?.(),U.start(X),t.classList.toggle("boardOpen",x.board)}f.onclick=X=>{let re=X.target.closest("[data-act]")?.dataset.act;if(!re)return;let me=Number(re.at(-1));if(re.startsWith("@")){o(),ye(re.slice(1));return}if(re.startsWith("goal")){fe({goalgame:"games",goalfeed:"feed",goalbrush:"care"}[re]);return}if(re==="claim"){if(i.claimed||!["feed","game","brush"].every(C=>i.tasks.includes(C)))return;i.claimed=!0,i.coins+=20,c.play("coin"),D(),A();return}if(re.startsWith("food")){let C=kf[me][2];if(i.coins<C){o(),B("\u0434\u0430\u0432\u0430\u0439 \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u043C \u043C\u043E\u043D\u0435\u0442\u043A\u0438 \u0432 \u0438\u0433\u0440\u0430\u0445!");return}if(!s("feed")){o(),B("\u043E\u0434\u043D\u0443 \u0441\u0435\u043A\u0443\u043D\u0434\u043E\u0447\u043A\u0443, \u044F \u0435\u0449\u0451 \u0437\u0430\u043D\u044F\u0442!");return}x.food=me,o(),ye("kitchen");return}if(re.startsWith("tab")||re.startsWith("try")||re==="buy"||re==="remove"){if(re.startsWith("tab")&&(v=me,y=-1,Jt("#sheet").scrollTop=0),re==="remove"&&(i.outfit[v]=0,y=-1),re.startsWith("try")&&(v===4?(i.outfit[4+me]=+!i.outfit[4+me],me===1&&i.outfit[5]&&(i.outfit[3]=0)):G(me)?(i.outfit[v]=me+1,y=-1):y=me),re==="buy"&&y>=0){let S=bu[v][y][2];if(S>i.coins){fe("games");return}i.owned.push(v+":"+y),i.coins-=S,c.play("coin",.9),i.outfit[v]=y+1,y=-1}v===3&&i.outfit[3]&&(i.outfit[5]=0);let C=i.outfit.slice();y>=0&&(C[v]=y+1,v===3&&(C[5]=0)),re!=="buy"&&c.play("blip",.72,1.03),l(C),D(),A();return}o(),re==="flip"?s("flip"):j(re)};for(let X of Object.keys(te))Jt("#"+X).onclick=()=>{X==="room"&&o(),fe(X)};Jt("#flip").onclick=()=>{H.cancel(),s("flip")},Jt("#home").onclick=()=>{if(H.cancel(),i.theme==="loft"&&!i.sleeping){s("wave"),B("\u043C\u044B \u0434\u043E\u043C\u0430!");return}ye("loft"),B("\u0434\u043E\u043C\u0430 \u0442\u0430\u043A \u0443\u044E\u0442\u043D\u043E!")},Jt("#sleep").onclick=()=>{H.cancel(),s("sleep")},Jt("#hug").onclick=()=>{H.cancel(),s("hug")};let H=C0(d,x,B,V,c,e.wake,i);Jt("#volume").value=i.volume,Jt("#volume").oninput=X=>{i.volume=+X.target.value,c.volume(),n()};function le(X){let re=Yn((33-i.needs.energy)*3)*.01,me=Yn(i.bond*.6+i.needs.joy*.4)*.01;x.tired+=(re-x.tired)*(1-Math.exp(-X*2)),x.affection+=(me-x.affection)*(1-Math.exp(-X*2)),x.joy*=Math.exp(-X*2.5),x.stroke*=Math.exp(-X*6),U.step(X)}return Y(),l(i.outfit),setInterval(()=>{document.hidden||Y()},3e4),setInterval(()=>{i.sleeping&&!document.hidden&&_e()},600),document.addEventListener("visibilitychange",()=>{Y(),document.hidden&&(H.cancel(),U.pause())}),window.addEventListener("pagehide",()=>{H.cancel(),Y()}),setTimeout(()=>{if(!k()){let X=F();B(i.needs[X]<27?Mu[X][1]:i.bond>8?"\u043A\u0430\u043A \u044F \u0440\u0430\u0434 \u0442\u0435\u0431\u044F \u0432\u0438\u0434\u0435\u0442\u044C!":"\u043F\u0440\u0438\u0432\u0435\u0442! \u0414\u0430\u0432\u0430\u0439 \u043E\u0431\u043D\u0438\u043C\u0435\u043C\u0441\u044F?")}},i.tutorial>=3?1400:5300),setTimeout(J,24500),{state:x,step:le,care:ae,sleep:ge,active:k,beforeOpen:Z,afterClose:Q,growth:R}}var Jt,Yn,vu,wu,Mu,bu,kf,DM,oc,P0,N0=en(()=>{tc();R0();I0();Jt=i=>document.querySelector(i),Yn=i=>Math.min(100,Math.max(0,i)),vu=i=>i[Math.floor(Math.random()*i.length)],wu={loft:"\u0414\u043E\u043C\u0438\u043A",kitchen:"\u041A\u0443\u0445\u043D\u044F",bath:"\u0412\u0430\u043D\u043D\u0430\u044F",bedroom:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",forest:"\u0414\u0436\u0443\u043D\u0433\u043B\u0438",garden:"\u0421\u0430\u043A\u0443\u0440\u0430",winter:"\u0421\u0438\u044F\u043D\u0438\u0435"},Mu={food:["\u0421\u044B\u0442\u043E\u0441\u0442\u044C","\u0443\u0433\u043E\u0441\u0442\u0438\u0448\u044C \u043C\u0435\u043D\u044F \u0447\u0435\u043C-\u043D\u0438\u0431\u0443\u0434\u044C?"],brush:["\u0428\u0451\u0440\u0441\u0442\u043A\u0430","\u043F\u043E\u043C\u043E\u0436\u0435\u0448\u044C \u0440\u0430\u0441\u0447\u0435\u0441\u0430\u0442\u044C \u0448\u0451\u0440\u0441\u0442\u043A\u0443?"],clean:["\u0427\u0438\u0441\u0442\u043E\u0442\u0430","\u043F\u0443\u0441\u0442\u0438\u043C \u0432 \u0432\u0430\u043D\u043D\u0435 \u043F\u0443\u0437\u044B\u0440\u0438?"],energy:["\u0411\u043E\u0434\u0440\u043E\u0441\u0442\u044C","\u0443\u0436\u0435 \u0437\u0435\u0432\u0430\u044E. \u0423\u043A\u0440\u043E\u0435\u0448\u044C \u043C\u0435\u043D\u044F?"],wc:["\u0422\u0443\u0430\u043B\u0435\u0442","\u043C\u043D\u0435 \u043E\u0447\u0435\u043D\u044C \u043D\u0443\u0436\u043D\u043E \u0432 \u0442\u0443\u0430\u043B\u0435\u0442!"],joy:["\u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435","\u0434\u0430\u0432\u0430\u0439 \u043F\u043E\u0438\u0433\u0440\u0430\u0435\u043C \u0432\u043C\u0435\u0441\u0442\u0435!"]},bu=[[["\u041A\u0435\u043F\u043A\u0430",8,0],["\u041F\u043E\u043C\u043F\u043E\u043D",8,25],["\u041A\u043E\u0440\u043E\u043D\u0430",10,85],["\u041F\u0430\u043D\u0430\u043C\u0430",8,0],["\u0417\u0430\u0439\u043A\u0430",8,46],["\u0426\u0438\u043B\u0438\u043D\u0434\u0440",8,62],["\u041B\u044F\u0433\u0443\u0448\u043A\u0430",8,72]],[["\u041E\u043A\u0435\u0430\u043D",9,0],["\u0421\u0435\u0440\u0434\u0435\u0447\u043A\u0438",9,22],["\u0421\u043E\u043B\u043D\u0446\u0435",9,38],["\u0421\u043B\u0438\u0432\u0430",9,28],["\u0417\u0432\u0451\u0437\u0434\u044B",9,45],["\u0420\u0435\u0442\u0440\u043E",9,0],["\u0412\u0438\u0448\u043D\u044F",9,67]],[["\u041C\u044F\u0442\u0430",1,0],["\u041C\u0430\u043B\u0438\u043D\u0430",1,35],["\u041C\u043E\u0440\u0435",1,55],["\u041F\u0447\u0451\u043B\u043A\u0430",1,30],["\u041A\u043E\u0441\u043C\u043E\u0441",1,68],["\u0411\u0430\u043D\u0442\u0438\u043A",1,0],["\u0414\u0435\u043D\u0438\u043C",1,85],["\u041B\u0430\u0432\u0430\u043D\u0434\u0430",1,0],["\u0420\u0435\u0433\u0431\u0438",1,45]],[["\u0414\u0436\u0438\u043D\u0441\u044B",1,0],["\u0428\u043E\u0440\u0442\u0438\u043A\u0438",1,20],["\u0414\u0436\u043E\u0433\u0433\u0435\u0440\u044B",1,36],["\u041F\u0438\u0436\u0430\u043C\u0430",1,0],["\u041A\u0430\u0440\u0433\u043E",1,55]],[["\u0421\u043E\u0441\u043A\u0430",1,0],["\u041F\u0430\u043C\u043F\u0435\u0440\u0441",1,0],["\u0421\u043B\u044E\u043D\u044F\u0432\u0447\u0438\u043A",1,0]]],kf=[["\u0411\u0430\u043D\u0430\u043D","banana",0],["\u042F\u0431\u043B\u043E\u043A\u043E",4,2],["\u041A\u043B\u0443\u0431\u043D\u0438\u043A\u0430",5,3],["\u041F\u0435\u0447\u0435\u043D\u044C\u0435",6,5]],DM={bubbles:"\u0426\u0435\u043B\u044C\u0441\u044F \u0438 \u043B\u043E\u043F\u0430\u0439",merge:"\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u0439 \u043F\u0430\u0440\u044B",clouds:"\u041F\u0440\u044B\u0433\u0430\u0439 \u0432\u044B\u0448\u0435",link:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438 \u043E\u0442 \u0442\u0440\u0451\u0445",bricks:"\u0420\u0430\u0437\u0431\u0435\u0439 \u043F\u043B\u0438\u0442\u043A\u0438",memory:"\u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u043B\u0430\u043F\u043A\u0438"},oc=i=>{let e=new Date(i);return Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5};P0=i=>i?'<small><i class="coin"></i>'+i+"</small>":""});function U0(i,e){let t=(e-2.441)/.492,n=i/.677/(1+.165*t),s=.016*Math.exp(-n*n*650),r=.044*Math.exp(-500*((Math.abs(n)-.704)**2+(t+.104)**2));return .878+.411*(Math.sqrt(Math.max(.001,1-n*n-t*t))-s-r-.036*t)}function F0(i,e){let t=new Gt,n=44,s=9;t.quaternion.copy(e.rot).invert(),t.position.copy(e.pos).multiplyScalar(-1).applyQuaternion(t.quaternion),i.add(t);function r(h){let f=new Wt,d=new wt(new Float32Array((n+1)*s*3),3),m=[];for(let g=0;g<n;g++)for(let p=0;p<s-1;p++){let v=g*s+p;m.push(v,v+1,v+s+1,v,v+s+1,v+s)}f.setAttribute("position",d),f.setIndex(m);let x=new Lt(f,new Rn({color:h,side:nn}));return x.frustumCulled=!1,t.add(x),d}let o=r(4858135),a=r(14846845),c,l,u;return(h,f,d)=>{if(c===h&&l===f&&u===d)return;c=h,l=f,u=d;let m=.46+.018*h-.301*d;for(let x=0;x<=n;x++){let g=2*x/n-1,p=g*m,v=Math.sqrt(Math.max(0,1-g*g)),y=2.28+.123*g*g+.012*Math.sin((g+1)*Math.PI)+h*(.075*g*g-.016)-.129*d*g*g,_=y+(.014+.063*f*v+.04*d)*Math.min(1,v*4),w=y-(.015+(.108*f+.018*d)*v)*Math.min(1,v*4),E=w+.47*(_-w)*Math.max(0,1-g*g*1.99)*f;for(let T=0;T<s;T++){let I=T/(s-1),M=w+(_-w)*I,b=w+.014,R=b+(Math.max(b,E)-b)*I;o.setXYZ(s*x+T,p,M,U0(p,M)+.009),a.setXYZ(s*x+T,p,R,U0(p,R)+.013)}}o.needsUpdate=a.needsUpdate=!0}}var O0=en(()=>{Di()});function B0(i,e){let t,n,s,r=!1,o=0,a=navigator.maxTouchPoints>0&&matchMedia("(pointer:coarse)").matches,c=new Map,l=new Map,u={},h={},f={},d=new Map([...new Set(Object.values(Tu).flatMap(([T])=>T))].map(T=>[T,fetch("foley/soft55/"+T+".wav").then(I=>I.ok?I.arrayBuffer():null).catch(()=>null)])),m=()=>e.sound&&e.volume>0&&!r&&!document.hidden;function x(){if(!t)return;let T=m()?Math.min(1,e.volume/100)*(a?1.44:1.08):0;n.gain.setTargetAtTime(T,t.currentTime,.029),T||_()}function g(){if(!t){let T=window.AudioContext||window.webkitAudioContext;if(!T)return;t=new T,n=t.createGain(),n.gain.value=0,s=t.createDynamicsCompressor(),s.threshold.value=-16,s.knee.value=7,s.ratio.value=10,s.attack.value=.003,s.release.value=.16,n.connect(s),s.connect(t.destination),x();for(let[I,M]of d)f[I]=M.then(b=>b?t.decodeAudioData(b):null).catch(()=>null);d.clear()}return t.state!=="running"&&t.resume().catch(()=>{}),t}function p(T,I){let M=h[T];if(!M?.length){M=h[T]=I.slice();for(let b=M.length-1;b>0;b--){let R=Math.floor(Math.random()*(b+1));[M[b],M[R]]=[M[R],M[b]]}M.length>1&&M.at(-1)===u[T]&&M.unshift(M.pop())}return u[T]=M.pop()}function v(T,I){let M=c.get(T);M&&(c.delete(T),M.vol.gain.setTargetAtTime(0,t.currentTime,I/4),M.src.stop(t.currentTime+I))}function y(T){let I=Tu[T][4];l.get(I)?.key===T&&l.delete(I),c.get(I)?.key===T&&v(I,T==="water"?.32:.12),T==="water"&&(o=0)}function _(){l.clear(),o=0;for(let T of c.keys())v(T,.09)}async function w(T,I=1,M=1){if(!t||!m()||!Tu[T])return;let[b,R,k,F,O]=Tu[T],B=t.currentTime,V=u["@"+O],J={key:T};if(V&&V.key===T&&B-V.time<k)return;if(u["@"+O]={key:T,time:B},l.set(O,J),t.state!=="running")try{await t.resume()}catch{l.get(O)===J&&l.delete(O);return}let D=await f[p(T,b)];if(l.get(O)!==J)return;l.delete(O);let Y=T==="water";if(!D||!m()||t.state!=="running"||!Y&&t.currentTime-B>.3){Y&&(o=0);return}v(O,.073);let ee=t.createBufferSource(),ae=t.createGain();ee.buffer=D,ee.loop=Y,ee.playbackRate.value=Math.min(1.33,Math.max(.79,M*(1+(Math.random()*2-1)*F)));let ge=NM(R)*Math.max(0,Math.min(1,I));ae.gain.value=Y?0:ge,Y&&ae.gain.setTargetAtTime(ge*o,t.currentTime,.11),ee.connect(ae),ae.connect(n),c.set(O,{key:T,src:ee,vol:ae,level:ge}),ee.onended=()=>{c.get(O)?.src===ee&&c.delete(O),ee.onended=null,ee.disconnect(),ae.disconnect()},ee.start()}function E(T){if(!T){o&&y("water");return}if(!t||!m())return;let I=Math.min(1,T);if(o===I)return;o=I;let M=c.get("water");M?M.vol.gain.setTargetAtTime(I*M.level,t.currentTime,.16):l.has("water")||w("water")}return i.addEventListener("pointerdown",g,!0),i.addEventListener("keydown",g,!0),document.addEventListener("visibilitychange",x),window.addEventListener("pagehide",_),{play:w,water:E,unlock:g,volume:x,stop:y,output:()=>s,mute(T){r=T,x()},toggle(){g(),x(),e.sound&&w("blip",.78,.95)}}}var hi,Tu,NM,z0=en(()=>{hi=(i,e)=>Array.from({length:e},(t,n)=>i+n),Tu={pet:[hi("pet",4),-17,.44,.052,"touch"],stroke:[hi("nest",3),-22,.89,.038,"touch"],nest:[hi("nest",3),-20,.65,.055,"touch"],coo:[hi("coo",4),-17,2.8,.041,"petVoice"],scritch:[hi("scritch",4),-19,2.5,.037,"petVoice"],roll:[hi("roll",2),-18,.95,.037,"petVoice"],land:[hi("land",4),-13,.46,.056,"landing"],doze:[hi("doze",2),-26,5.5,.026,"petVoice"],paci:[hi("paci",4),-21,.73,.045,"mouth"],bite:[["bite"],-15,.55,.045,"mouth"],chew:[["chew"],-15,.52,.055,"mouth"],comb:[hi("comb",4),-20,.41,.048,"comb"],suds:[hi("suds",7),-18,.55,.065,"bath"],water:[["water"],-24,0,0,"water"],coin:[["coin"],-17,.36,.035,"feedback"],blip:[hi("blip",3),-16,.156,.032,"feedback"],bounce:[["bounce"],-16,.13,.039,"bounce"],pop:[hi("pop",3),-16,.112,.044,"pop"]},NM=i=>10**(i/20)});function k0(i){let e=new zo,t=new Gt,n=q;i.add(e),e.add(t);let s=v=>new Ci({color:v,roughness:.61,side:nn}),r=s(16759566),o=s(16771493),a=s(8800021);function c(v,y,_,w,E=1){let T=[],I=[];for(let F=0;F<=18;F++){let O=F/18,B=_(O),V=_(O+1e-4).sub(_(O-1e-4)).normalize(),J=V.clone().cross(new n(0,0,1)).normalize(),D=J.clone().cross(V);for(let Y=0;Y<24;Y++){let ee=Y/24*Math.PI*2,ae=w(O)*(1+.021*Math.cos(5*ee));if(T.push(...B.clone().addScaledVector(J,ae*Math.cos(ee)*E).addScaledVector(D,ae*Math.sin(ee)).toArray()),F){let ge=F*24+Y,_e=F*24+(Y+1)%24;I.push(ge-24,ge,_e,_e,_e-24,ge-24)}}}let R=new Wt;R.setIndex(I),R.setAttribute("position",new wt(T,3)),R.computeVertexNormals();let k=new Lt(R,y);v.add(k)}c(e,r,v=>new n(.105*(v-1)**2,v*.43-.27,0),v=>.024+.079*Math.sin(v*1.96)),c(e,a,v=>new n(.107-.013*v,-.285+.034*v,0),v=>.034*Math.sin(1.8*v)),t.position.y=.145,c(t,o,v=>new n(.046*v*v,v*.31,0),v=>.087*Math.sqrt(Math.max(1e-4,1-v**4)));for(let[v,y]of[0,2.25,4.37].entries()){let _=new Gt;e.add(_),_.rotation.y=y,c(_,r,w=>new n(.072+.155*Math.sin(1.95*w),.125+.083*Math.sin(w*4.64)-.078*w,0),w=>.085*(1-w**4)+.001,.44)}i.add(new wr(16776434,16764588,2.04));let l=[e,...Array.from({length:3},()=>{let v=new zo;return i.add(v),v.visible=!1,v})],u=new Ri(1,24,18),h=new Map;function f(v,y,_,w,E,T,I,M){h.has(y)||h.set(y,s(y));let b=new Lt(u,h.get(y));return b.position.set(_,w,E),b.scale.set(T,I,M),v.add(b),b}let[,d,m,x]=l;for(let v of[-1,1])f(d,16202038,.056*v,.125,0,.178,.205,.214);f(d,6369303,0,.344,0,.016,.108,.016).rotation.z=-.26,f(d,8701465,.076,.373,0,.107,.047,.052).rotation.z=.56;let g=f(m,16131143,0,.118,0,.19,.243,.19);g.geometry=u.clone();let p=g.geometry.attributes.position;for(let v=0;v<p.count;v++){let y=1+.36*p.getY(v);p.setXYZ(v,p.getX(v)*y,p.getY(v),p.getZ(v)*y)}g.geometry.computeVertexNormals();for(let v=0;v<6;v++){let y=v*6.283/6;f(m,4630562,.066*Math.sin(y),.351,.066*Math.cos(y),.055,.036,.106).rotation.y=y}for(let v=0;v<4;v++)for(let y=0;y<10;y++){let _=y*.628+v*.357,w=v*.4-.64,E=.19*(1+.36*w)*Math.sqrt(1-w*w);f(m,16768637,E*Math.sin(_),.118+w*.243,E*Math.cos(_),.012,.019,.012)}f(x,16755784,0,.122,0,.231,.241,.072);for(let v=0;v<11;v++){let y=v*2.4,_=.188*Math.sqrt(v/11);f(x,7482642,_*Math.sin(y),.122+_*Math.cos(y),.071-_*_*.8,.029,.031,.016)}return e.visible=!1,(v,y,_,w,E=0)=>{if(l.forEach((I,M)=>I.visible=_>.02&&M===E),_<=.02)return;let T=l[E];T.position.copy(v),T.rotation.set(.06,0,y),T.scale.setScalar(_*(E?.26+.74*w:1)),t.scale.y=w}}var V0=en(()=>{Di();Qa()});function Hf(i,e){if(e===tf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===No||e===Ja){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===No)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var H0=en(()=>{Di()});function UM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function BM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ci({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Fr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function kM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function VM(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xf(t.attributes):e=i.indices+":"+Xf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xf(i.targets[n]);return e}function Xf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function HM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function WM(i,e,t){let n=e.attributes,s=new Hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new q(c[0],c[1],c[2]),new q(l[0],l[1],l[2])),a.normalized){let u=gd(Go[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new q,c=new q;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=gd(Go[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function q0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=md[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return yt.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),Ji(i,e),WM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?zM(i,e.targets,t):i})}var Eu,gt,qf,Yf,Zf,Kf,Jf,jf,$f,Qf,ed,td,nd,id,sd,rd,od,ad,cd,ld,Y0,ac,G0,ud,hd,fd,dd,Au,FM,pd,_i,Go,W0,X0,Gf,md,Js,OM,Wf,GM,xd,Z0=en(()=>{Di();H0();Eu=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ld(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ms.extractUrlBase(e);o=Ms.resolveURL(l,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ro(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Y0){try{o[gt.KHR_BINARY_GLTF]=new ud(e)}catch(h){s&&s(h);return}r=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case gt.KHR_MATERIALS_UNLIT:o[h]=new Yf;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[h]=new hd(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[h]=new fd;break;case gt.KHR_MESH_QUANTIZATION:o[h]=new dd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qf=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new et(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],An);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ha(u),l.distance=h;break;case"spot":l=new Va(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ji(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Yf=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){let s=[];e.color=new et(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ln))}return Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Kf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},$f=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new et(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],An)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ln)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new et().setRGB(a[0],a[1],a[2],An),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new et().setRGB(a[0],a[1],a[2],An),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ln)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},od=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ad=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},cd=class{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},ld=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let x=new it,g=new q,p=new bn,v=new q(1,1,1),y=new ms(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(g,p,v));for(let _ in c)if(_==="_COLOR_0"){let w=c[_];y.instanceColor=new Gi(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);zt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Y0="glTF",ac=12,G0={JSON:1313821514,BIN:5130562},ud=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ac),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Y0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ac,r=new DataView(e,ac),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===G0.JSON){let l=new Uint8Array(e,ac+o,a);this.content=n.decode(l)}else if(c===G0.BIN){let l=ac+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=md[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=md[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Go[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}h(d)},a,l,An,f)})})}},fd=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dd=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Au=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,v=1-g,y=p-f+h;for(let _=0;_!==a;_++){let w=o[x+_+a],E=o[x+_+c]*u,T=o[m+_+a],I=o[m+_]*u;r[_]=v*w+y*E+g*T+p*I}return r}},FM=new bn,pd=class extends Au{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return FM.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},W0={9728:un,9729:Vn,9984:vl,9985:Co,9986:Ar,9987:Pi},X0={33071:zi,33648:ho,10497:Hs},Gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OM={CUBICSPLINE:void 0,LINEAR:gr,STEP:mr},Wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};GM=new it,xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new UM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new za(this.options.manager):this.textureLoader=new Wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Fr(r,a,s),Ji(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Gf[s.type],a=Go[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Xt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Gf[s.type],l=Go[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new l(a,p*d,s.count*d/u),y=new _o(x,d/u),t.cache.add(v,y)),g=new yo(y,c,f%d/u,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new Xt(x,c,m);if(s.sparse!==void 0){let p=Gf.SCALAR,v=Go[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new v(o[1],y,s.sparse.count*p),E=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new Xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,I=w.length;T<I;T++){let M=w[T];if(g.setX(M,E[T*c]),c>=2&&g.setY(M,E[T*c+1]),c>=3&&g.setZ(M,E[T*c+2]),c>=4&&g.setW(M,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=W0[f.magFilter]||Vn,u.minFilter=W0[f.minFilter]||Pi,u.wrapS=X0[f.wrapS]||Hs,u.wrapT=X0[f.wrapT]||Hs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==un&&u.minFilter!==Vn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new hn(x);g.needsUpdate=!0,f(g)}),t.load(Ms.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ji(h,o),h.userData.mimeType=o.mimeType||HM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new So,Gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new bo,Gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ci}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[gt.KHR_MATERIALS_UNLIT]){let h=s[gt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new et(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],An),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ln)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=nn);let u=r.alphaMode||Wf.OPAQUE;if(u===Wf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rn){let h=r.emissiveFactor;a.emissive=new et().setRGB(h[0],h[1],h[2],An)}return r.emissiveTexture!==void 0&&o!==Rn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ln)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&Fr(s,h,r),h})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return q0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=VM(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=q0(new Wt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?BM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let x=u[d],g=o[d],p,v=l[d];if(g.mode===_i.TRIANGLES||g.mode===_i.TRIANGLE_STRIP||g.mode===_i.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new vr(x,v):new Lt(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===_i.TRIANGLE_STRIP?p.geometry=Hf(p.geometry,Ja):g.mode===_i.TRIANGLE_FAN&&(p.geometry=Hf(p.geometry,No));else if(g.mode===_i.LINES)p=new va(x,v);else if(g.mode===_i.LINE_STRIP)p=new Mr(x,v);else if(g.mode===_i.LINE_LOOP)p=new Ma(x,v);else if(g.mode===_i.POINTS)p=new ba(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&kM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ji(p,r),g.extensions&&Fr(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Fr(s,h[0],r),h[0];let f=new Gt;r.extensions&&Fr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(af.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ii(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new it;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ya(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let y=0,_=f.length;y<_;y++){let w=f[y],E=d[y],T=m[y],I=x[y],M=g[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,E,T,I,M);if(b)for(let R=0;R<b.length;R++)p.push(b[R])}let v=new Ba(r,void 0,p);return Ji(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,GM)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new vo:l.length>1?u=new Gt:l.length===1?u=l[0]:u=new zt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ji(u,r),r.extensions&&Fr(n,u,r),r.matrix!==void 0){let h=new it;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Gt;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&Fr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Gn||f instanceof hn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Js[r.path]===Js.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Js[r.path]){case Js.weights:l=Wi;break;case Js.rotation:l=Xi;break;case Js.translation:case Js.scale:l=qi;break;default:n.itemSize===1?l=Wi:l=qi;break}let u=s.interpolation!==void 0?OM[s.interpolation]:gr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Js[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xi?pd:Au;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function j0(i,e,t){return new Cn({defines:{[i]:1},side:i==="STRAND"?nn:si,uniforms:{...t,dye:{value:new et(e)}},vertexShader:XM,fragmentShader:qM})}function K0(i,e,t,n,s){let r=72819;function o(){return r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296}let a=i.geometry,c=a.index.array,{position:l,normal:u,cavity:h,skinIndex:f,skinWeight:d}=a.attributes,m=new Ga;m.setAttribute("position",new wt([-1,0,0,1,0,0,-.68,.54,0,.68,.54,0,0,1,0],3)),m.setIndex([0,1,2,1,3,2,2,3,4]);let x=0,g=new wn,p=new wn,v=new wn,y=new wn,_=new wn,w=new wn,E=new wn,T=Math.ceil((e?5:40)*t),I={};for(let[O,B]of Object.entries({torso:1,upperArm:1,coverage:2,tangles:4,root:3,normal:3,cavity:1,lay:3,gene:3,skinIndex:4,skinWeight:4})){let V=O==="skinIndex"||O==="torso"?Uint8Array:O==="tangles"?Int8Array:Float32Array;I[O]=new V(T*B),m.setAttribute(O,new Gi(I[O],B,O==="tangles"))}let{sin:M,cos:b}=Math,R=(O,B,V)=>{let J=Math.min(1,Math.max(0,(V-O)/(B-O)));return J*J*(3-2*J)},k=Array.from({length:c.length/3},(O,B)=>B*3);for(let O=k.length-1;O>0;O--){let B=Math.floor(o()*(O+1));[k[O],k[B]]=[k[B],k[O]]}for(let O of k){let B=c[O],V=c[O+1],J=c[O+2];g.fromBufferAttribute(l,B),p.fromBufferAttribute(l,V).sub(g),v.fromBufferAttribute(l,J).sub(g);let D=Math.floor(t*.5*w.crossVectors(p,v).length()+o());for(let Y=0;Y<D&&x<T;Y++){let ee=Math.sqrt(o()),ae=o()*ee;_.copy(g).addScaledVector(p,ee-ae).addScaledVector(v,ae);let{x:ge,y:_e,z:ye}=_,z=i.skeleton.bones[f.getX(B)].name,L=1-ee,Z=ee-ae,Q=ae,te=(re=>re.getX(B)*L+re.getX(V)*Z+re.getX(J)*Q)(h),oe=z==="Head",xe=Math.abs(ge),A=e?.039:.157;if(oe){let re=R(.42,.76,ye)*R(2.04,2.4,_e)*(1-R(3.32,3.77,_e))*(1-R(.57,.78,xe)),me=(xe-.94)**2+(_e-2.9)**2*.55+(ye-.32)**2;e?A*=1-.39*(1-R(.07,.104,(xe-.348)**2+(_e-3.045)**2)):(A*=1-.87*re,A*=.37+.63*R(.025,.113,me),A*=1+.13*R(3.59,3.94,_e))}/Hand|Elbow/.test(z)&&(A*=.46+.54*R(.07,.32,Math.hypot(xe-1.48,_e-.225,ye-.637))),/Knee|Foot/.test(z)&&(A*=.56+.44*R(.07,.32,Math.hypot(xe-.785,_e-.297,ye-1.468))),y.fromBufferAttribute(u,B).multiplyScalar(L).addScaledVector(w.fromBufferAttribute(u,V),Z).addScaledVector(w.fromBufferAttribute(u,J),Q).normalize();let N=M(36*ge+M(_e*14)*2+ye*9)*M(_e*24+ye*26+ge*4),G=.3*M(19*_e+ge*9+M(ye*19))+.24*N;E.set(.21*M(ge*13+ye*6)+G,-.71+.21*M(15*ge+ye*20),.28*b(16*ge+_e*15)+.24*N);let U=R(3.26,3.99,_e)*R(-.79,.33,ye);E.x+=U*.335+R(2.08,2.58,_e)*(1-R(2.62,3.02,_e))*.16*Math.sign(ge),E.y+=U*(1.01+.2*N),E.z-=.38*U,/Arm|Elbow|Hand/.test(z)&&(E.z+=.27),/Foot|Knee|Thigh/.test(z)&&(E.z+=.48),E.addScaledVector(y,-.95*E.dot(y)),E.x+=(o()-.5)*.58,E.z+=(o()-.5)*.56,E.y+=(o()-.5)*.38,_.toArray(I.root,3*x),y.toArray(I.normal,3*x),E.toArray(I.lay,3*x),I.torso[x]=z==="Spine"||z==="Base"?1:0;let j=M(ge*8+2.8*b(5*_e+ye))+b(_e*10+1.5*M(ye*7-ge*3))+.29*b(47*ge+51*_e+26*ye);I.tangles[4*x]=127*M(_e*17+b(ge*9)*3),I.tangles[4*x+1]=127*M(ye*17+b(_e*9)*3),I.tangles[4*x+2]=127*M(ge*17+b(ye*9)*3),I.tangles[4*x+3]=127*(.31+.69*R(.28,1.15,j)),I.coverage[2*x]=z.startsWith("Arm")?1:z.startsWith("Elbow")?1-R(.796,.914,(xe-1.168)*.33+(.985-_e)*.82+(ye-.165)*.51):0,I.coverage[2*x+1]=/Thigh|Knee|Foot/.test(z)?ye-.248:5,I.upperArm[x]=z.startsWith("Arm")?1-R(.49,.592,(xe-.645)*.551+(1.765-_e)*.82+ye*.173):0,I.cavity[x]=Math.max(.69,te),I.gene[3*x]=A*(.49+.68*o()+.145*N),I.gene[3*x+1]=(e?.0068:.0095)*(.53+.72*o()),I.gene[3*x+2]=.675+.72*o()+.107*N+.047*b(54*_e+14*ge);let H=f.getX(B),le=0,X=H;for(let re=0;re<3;re++){let me=re===0?B:re===1?V:J,C=re===0?L:re===1?Z:Q;for(let S=0;S<2;S++){let K=f.array[me*4+S],ce=d.array[me*4+S]*C;K===H?le+=ce:ce>0&&(X=K)}}s.add(H),s.add(X),I.skinWeight[4*x]=le,I.skinWeight[4*x+1]=1-le,I.skinIndex[4*x]=H,I.skinIndex[4*x+1]=X,x++}}for(let O of Object.values(m.attributes))O.isInstancedBufferAttribute&&(O.array=O.array.subarray(0,x*O.itemSize),O.count=x);m.instanceCount=x;let F=new vr(m,j0("STRAND",16777215,n));return F.bind(i.skeleton,i.bindMatrix),F.frustumCulled=!1,F.name=e?"Nap":"Fur",i.parent.add(F),F}function $0(i){let e=Array.from({length:36},()=>new wn),t=e.map(()=>new wn),n=new mt(0,0,0,0),s={soil:{value:0},knots:{value:0},pants:{value:0},strandScale:{value:1},styling:{value:0},strokes:{value:Array.from({length:6},()=>new mt(0,0,0,0))},clothes:{value:0},hat:{value:0},brush:{value:new Re},time:{value:0},accel:{value:e},whirl:{value:t},touch:{value:n}},r={},o=new Set,a=i.getObjectByName("Coat").skeleton;if(a.bones.length!==31)throw Error("Unexpected skeleton");a.boneTexture||a.computeBoneTexture(),s.joints={value:a.boneMatrices.subarray(0,496)};let c=new Ao({depthPacking:nu});c.onBeforeCompile=_=>{_.uniforms.joints=s.joints,_.vertexShader=_.vertexShader.replace("#include <skinning_pars_vertex>",J0)},i.traverse(_=>{if(!_.isSkinnedMesh)return;r[_.name]=_,_.frustumCulled=!1;let w=_.geometry,E=w.attributes,T=new Float32Array(E.position.count);for(let M=0;M<T.length;M++)if(T[M]=E.color?.getX(M)??1,_.name==="Velour"){let b=Math.abs(E.position.getX(M))-.348,R=E.position.getY(M)-3.045;b*b+R*R<.113&&E.position.getZ(M)>.59&&(T[M]=Math.max(.934,T[M]))}if(_.name==="Floss"){let M=w.index.array,b=[];for(let R=0;R<M.length;R+=3)E.position.getY(M[R])>2.58&&b.push(M[R],M[R+1],M[R+2]);w.setIndex(b)}w.setAttribute("cavity",new Xt(T,1));let I={Jet:"GLASS",Silk:"GLINT",Velour:"PILE",Coat:"PILE"}[_.name]||"FABRIC";_.material=j0(I,_.material.color,s),_.customDepthMaterial=c}),r.Fur=K0(r.Coat,!1,4820,s,o),r.Nap=K0(r.Velour,!0,7200,s,o);let l=_=>{for(let[w,E]of[["Coat","Fur"],["Velour","Nap"],["Palm"]].entries())for(let T of E)r[T].material.uniforms.dye.value.set(_d[_][w+1])},u=[...o].map(_=>{let w=a.bones[_];return{i:_,b:w,p:w.getWorldPosition(new wn),speed:new wn,v:new wn,q:w.getWorldQuaternion(new bn),av:new wn,last:new wn}}),h=new wn,f=new bn,d=new wn,m=new wn,x=new wn,g=new bn,p=!0;function v(_,w){s.time.value=_;let E=Math.ceil(w*125),T=w/E,I=Math.exp(-11.8*T),M=Math.exp(-10.4*T);for(let{i:b,b:R,p:k,v:F,speed:O,q:B,av:V,last:J}of u){let D=e[b],Y=t[b];R.matrixWorld.decompose(m,g,x);let ee=h.copy(m).sub(k).multiplyScalar(1/w).clampLength(0,15);f.copy(g).multiply(B.invert()),d.set(f.x,f.y,f.z).multiplyScalar((f.w<0?-2:2)/w).clampLength(0,18),B.copy(g),p?(d.setScalar(0),ee.setScalar(0)):(V.addScaledVector(d,-.84).addScaledVector(J,.84),F.addScaledVector(ee,-2.19).addScaledVector(O,2.19)),O.copy(ee),J.copy(d),k.copy(m);for(let ae=0;ae<E;ae++)F.addScaledVector(D,-205*T).multiplyScalar(I),D.addScaledVector(F,T).clampLength(0,.94),V.addScaledVector(Y,-133*T).multiplyScalar(M),Y.addScaledVector(V,T).clampLength(0,.64)}p=!1}let y=[r.Fur,r.Nap].map(_=>_.geometry.instanceCount);return{uniforms:s,step:v,setDye:l,touch:n,strands:y[0]+y[1]}}var wn,J0,XM,qM,_d,Q0=en(()=>{Di();wn=q,J0=`
uniform mat4 bindMatrix, bindMatrixInverse;
uniform mat4 joints[31];
mat4 getBoneMatrix(float i){return joints[int(i)];}
`,XM=`
#include <common>
${J0}
uniform vec3 dye,accel[36],whirl[36];
uniform float time,clothes,hat,pants,soil,knots,strandScale;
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
attribute vec2 coverage;
attribute vec4 tangles;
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
 #if defined(STRAND) || defined(PILE)
 if(soil>.001){
  #ifdef STRAND
  float mark=tangles.w;
  #else
  float n1=sin(tex.x*8.+2.8*cos(5.*tex.y+tex.z))+cos(tex.y*10.+1.5*sin(tex.z*7.-tex.x*3.))+.29*cos(dot(tex,vec3(47.,51.,26.)));
  float mark=.31+.69*smoothstep(.28,1.15,n1);
  #endif
  shade*=mix(vec3(1.),vec3(.32,.23,.146),soil*mark);
 }
 #endif
 #ifdef STRAND
 float h=position.y;
 vec3 flow=mat3(basis)*lay;
 if(knots>.001 && gene.x>.041){
   vec3 v=tangles.xyz;
   flow+=knots*(v-n*dot(v,n))*1.34;
 }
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
  under=torso*smoothstep(.43,.589,tex.y)*(1.-smoothstep(1.90,2.05,tex.y));
  under=max(under,clothes>1.5?coverage.x:upperArm);
 }
 if(pants>0.)under=max(under,max(torso*(1.-smoothstep(.75,.89,tex.y)),1.-smoothstep(pants,pants+.077,coverage.y)));
 if(hat>0.)under=max(under,hat*smoothstep(3.33,3.60,tex.y));
 p+=(d*gene.x*(1.+knots*.31)*(1.-under*.97)+side*position.x*gene.y)*strandScale;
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
}`,qM=`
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
}`,_d=[["\u0420\u044B\u0436\u0438\u0439","#a64c21","#a75226","#c68059"],["\u041A\u0430\u043A\u0430\u043E","#79412e","#94553b","#bb7857"],["\u041C\u0451\u0434","#e99943","#d8893a","#da9863"],["\u0420\u043E\u0437\u043E\u0432\u044B\u0439","#ec83a7","#dc7299","#d98d86"],["\u0421\u0438\u0440\u0435\u043D\u044C","#9883db","#9478d1","#c18799"],["\u041C\u044F\u0442\u0430","#44b9a5","#4db19b","#bb8868"]]});var KM=mg(()=>{Jm();$m();e0();h0();N0();Qa();O0();z0();V0();Di();Z0();Q0();var lt=i=>document.querySelector(i),rn=lt("#app"),gn=lt("#pet"),Ye=q,js=bn;"scrollRestoration"in history&&(history.scrollRestoration="manual");if(!gn.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))throw document.getElementById("load").textContent="\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u043D\u0443\u0436\u0435\u043D WebGL 2",Error("WebGL 2");var $s=new au({canvas:gn,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),yi=new yr,Br=new Ii(-2,2,4,-4,.01,100),Cu=new Gt,cc=new Gt,ji=new Gt;yi.matrixWorldAutoUpdate=!1;yi.add(Cu);Cu.add(cc);cc.add(ji);ji.position.y=-1.82;ji.position.z=-.26;var Vt,xn,Dt,Ni;function eg(){let i=rn.clientWidth,e=rn.clientHeight;if(!i||!e)return;let t=Math.min(2.6,Math.max(devicePixelRatio,1.75),1180/i);if(i===Vt&&e===xn&&t===$s.getPixelRatio())return;Vt=i,xn=e,Dt=Math.min(Vt/4.12,xn/8.46),Ni=xn*.695;let n=Vt/Dt/2,s=xn/Dt/2;Object.assign(Br,{left:-n,right:n,top:s,bottom:-s});let r=new Ye(0,(Ni-xn/2)/Dt,0);Br.position.copy(r).add(new Ye(0,2.36,16)),Br.lookAt(r),Br.updateProjectionMatrix(),t!==$s.getPixelRatio()&&$s.setPixelRatio(t),$s.setSize(Vt,xn,!1)}new ResizeObserver(eg).observe(rn);eg();function YM(){let i=new pi(2,2),e=new Cn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.55}},vertexShader:"varying vec2 f; void main(){f=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float opacity;varying vec2 f;void main(){float d=dot(f,f);gl_FragColor=vec4(.28,.073,.02,opacity*max(0.,exp(-d*3.55)-.029));}"}),t=new Lt(i,e);return t.rotation.x=-Math.atan2(16,2.36),yi.add(t),t}var Or=Array.from({length:6},YM);function Ru(i,e,t,n,s,r){let o=Or[i];o.position.set(e,t,-2),o.scale.set(n,s,1),o.material.uniforms.opacity.value=r}async function ZM(){let i=new Eu,t=(window.embedded?await i.parseAsync(Uint8Array.from(atob(window.embedded),W=>W.charCodeAt(0)).buffer,""):await i.loadAsync("./Momo.glb?v=2")).scene;t.updateMatrixWorld(!0);let n=$0(t),{sin:s,cos:r,abs:o,max:a,min:c,PI:l,exp:u,atan2:h,hypot:f}=Math,d=l*2,m=(W,se=0,be=1)=>a(se,c(be,W)),x=W=>(W=m(W),W*W*(3-2*W)),g=new ri,p=(W=0,se=0,be=0)=>new js().setFromEuler(g.set(W,se,be,"YXZ")),v=(W,se,be)=>W+(se-W)*be,y=(W,se,be,Te)=>v(W,se,1-u(-be*Te)),_=matchMedia("(prefers-reduced-motion: reduce)").matches,w={name:"\u041C\u0430\u043A\u0430\u043A\u0430",dye:0,spring:50,points:0,sound:!0,theme:"loft",tutorial:0},E=new URLSearchParams(globalThis.location?.search||""),T=E.get("test")==="1"&&["127.0.0.1","localhost","[::1]"].includes(location.hostname),I=E.get("preview")==="1"&&["127.0.0.1","localhost","[::1]"].includes(globalThis.location?.hostname),M=await Qm(w,rn,T||I);if(L0(w),T&&E.has("care")){let W=m(Number(E.get("care"))||0,0,100);Object.assign(w.needs,{brush:W,clean:W,wc:100}),w.last=Date.now(),w.sleeping=!1}let b=null,R=9;function k(){lt("#title").textContent=w.name,lt("#nickname").value=w.name,lt("#rename").style.fontSize=w.name.length<=5?"":"min("+c(11.2,67/w.name.length)+"cqw,6cqh)",document.title=w.name+" \xB7 \u041F\u043B\u044E\u0448\u0435\u0432\u044B\u0439 \u043E\u0440\u0430\u043D\u0433\u0443\u0442\u0430\u043D"}k();let F=B0(rn,w),O=lt("#sound");O.checked=w.sound,O.onchange=()=>{w.sound=O.checked,F.toggle(),M()};let B={loft:["#814b0c","#bd752c"],winter:["#5e6da2","#6f739b"],garden:["#e893af","#d98b9b"],kitchen:["#9e6f0c","#dbaa6e"],bath:["#91790e","#cdcaaa"],forest:["#63a473","#7e752c"],bedroom:["#674330","#905944"],night:["#271e49","#573556"],bubbles:["#23519e","#15173c"],merge:["#238aaf","#1a254f"],link:["#227e80","#102b48"],bricks:["#533bac","#1b1b4e"],clouds:["#58a9ca","#c7efde"]};function V(){let W=rn.dataset.activity,[se,be]=B[W]||B[w.sleeping?"night":w.theme]||B.loft;document.documentElement.style.setProperty("--sky",se),document.documentElement.style.setProperty("--ground",be),lt("#chromeTint").content=se}let J=[...document.querySelectorAll("[data-world]")];function D(W){b&&W!==w.theme&&!_&&(R=0,rn.classList.add("arrive"),clearTimeout(D.timer),D.timer=setTimeout(()=>rn.classList.remove("arrive"),790)),document.body.dataset.theme=w.theme=W,V(),document.body.style.setProperty("--scene","url("+W+".png)");let se=lt("#forest");if(se.getAttribute("src")!==W+".png"){let be=se.cloneNode(!1);if(be.removeAttribute("id"),be.className="transition-scene",!_&&se.complete&&se.naturalWidth){se.after(be);let Te=()=>be.animate([{opacity:1,filter:"blur(0)"},{opacity:.61,filter:"blur(9px)"},{opacity:0,filter:"blur(13px)"}],{duration:620,easing:"ease-in-out"}).onfinish=()=>be.remove();se.addEventListener("load",Te,{once:!0}),setTimeout(()=>be.remove(),2200)}se.src=W+".png"}for(let be of J)be.setAttribute("aria-pressed",be.dataset.world===W);M()}for(let W of J)W.onclick=()=>D(W.dataset.world);D(w.theme);function Y(W){w.dye=W,n.setDye(W),[...lt("#palette").children].forEach((se,be)=>se.setAttribute("aria-pressed",W===be)),M()}_d.forEach(([W,se],be)=>{let Te=document.createElement("button");Te.type="button",Te.className="swatch",Te.setAttribute("aria-label",W),Te.title=W,Te.style.setProperty("--dye",se),Te.onclick=()=>Y(be),lt("#palette").append(Te)}),Y(w.dye);let ee=lt("#spring");ee.value=w.spring,ee.oninput=()=>{w.spring=Number(ee.value),lt("#springVal").textContent=w.spring<33?"\u041C\u044F\u0433\u043A\u0430\u044F":w.spring<67?"\u0421\u0440\u0435\u0434\u043D\u044F\u044F":"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",M()},ee.oninput();let ae=lt("#scrim"),ge=lt("#sheet"),_e=null;function ye(W){W!=="menu"&&b?.beforeOpen(),ae.hidden&&(_e=document.activeElement);for(let be of["settings","picture","menu"])lt("#"+be).hidden=W!==be;let se=lt("#"+W+" h2");se.id||(se.id="heading-"+W),ge.setAttribute("aria-labelledby",se.id),ae.hidden=!1,ge.scrollTop=0,lt("#dismiss").focus({preventScroll:!0})}function z(){ae.hidden||(lt("#picture").hidden||(lt("#preview").removeAttribute("src"),lt("#save").removeAttribute("href")),lt("#settings").hidden||(w.name=lt("#nickname").value.trim()||"\u041C\u0430\u043A\u0430\u043A\u0430",k(),M()),b?.afterClose(),ae.hidden=!0,_e?.focus({preventScroll:!0}),rn.scrollTo(0,0),window.scrollTo(0,0))}lt("#config").onclick=()=>ye("settings"),lt("#rename").onclick=()=>{ye("settings"),lt("#nickname").focus({preventScroll:!0}),lt("#nickname").select()},lt("#settings").onsubmit=W=>{W.preventDefault(),z()},lt("#dismiss").onclick=z,ae.onclick=W=>{W.target===ae&&z()};let L;ge.onpointerdown=W=>{L=W.target.closest("input,button,a")?null:W.clientY},ge.onpointerup=W=>{L!==null&&W.clientY-L>58&&ge.scrollTop===0&&z(),L=null},window.addEventListener("keydown",W=>{if(W.key==="Escape"&&z(),W.key==="Tab"&&!ae.hidden){let se=[...ge.querySelectorAll("button,input,a")].filter(be=>be.offsetHeight>0);W.shiftKey&&document.activeElement===se[0]&&(W.preventDefault(),se.at(-1).focus()),!W.shiftKey&&document.activeElement===se.at(-1)&&(W.preventDefault(),se[0].focus())}}),window.visualViewport?.addEventListener("resize",()=>{ae.style.bottom=a(0,rn.getBoundingClientRect().bottom-visualViewport.height-visualViewport.offsetTop)+"px"});let Z=lt("#points");function Q(){Z.textContent=w.points<1e4?w.points:Math.floor(w.points/1e3)+"\u043A",Z.closest(".score").setAttribute("aria-label","\u0414\u0440\u0443\u0436\u0431\u0430 \u0438 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u043E\u0441\u0442\u0438. \u0421\u0435\u0440\u0434\u0435\u0447\u0435\u043A \u0441\u043E\u0431\u0440\u0430\u043D\u043E "+w.points)}Q();for(let W=0;W<14;W++){let se=document.createElement("i"),be=2+Math.random()*4;se.style.cssText="left:"+Math.random()*100+"%;top:"+(14+Math.random()*51)+"%;width:"+be+"px;height:"+be+"px;animation-delay:-"+Math.random()*8+"s",lt("#motes").append(se)}let fe=lt("#effects");function te(W,se,be=!1,Te=0){let je=document.createElement(be?"b":"i");be?je.textContent="z":je.className="toy bubble heart";let st=(be?1:(Math.random()-.5)*2)*Vt*.14;fe.append(je),je.style.left=W+"px",je.style.top=se+"px",je.animate([{opacity:0,transform:"translate(-50%,-50%) scale(.2)"},{offset:.28,opacity:1,transform:"translate(-50%,-105%) rotate(-14deg) scale(1.1)"},{opacity:0,transform:"translate(calc(-50% + "+st+"px),-350%) rotate(17deg) scale(.63)"}],{duration:_?450:be?2100:1160,delay:Te,easing:"ease-out",fill:"both"}).onfinish=()=>je.remove()}function oe(W=1,se=Vt*.5,be=xn*.39){w.points+=W,M(),Q(),lt(".score").animate([{scale:1},{scale:1.14},{scale:1}],{duration:400});for(let Te=0;Te<W;Te++)te(se+(Te-(W-1)/2)*Vt*.09,be+s(Te*4)*24,!1,Te*85)}let xe=lt("#hint");function A(W){W<w.tutorial||(xe.setAttribute("aria-hidden",W>=3?"true":"false"),w.tutorial=W,M(),xe.classList.toggle("gone",W>=3),W<3&&(xe.querySelector("span").textContent=["\u041F\u043E\u0442\u044F\u043D\u0438 \u0437\u0430 \u043B\u0430\u043F\u043A\u0443","\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u0437\u0430 \u0436\u0438\u0432\u043E\u0442","\u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438"][W]),clearTimeout(A.timer),W<2&&(A.timer=setTimeout(()=>xe.classList.add("gone"),5e3)),W===2&&setTimeout(()=>A(3),5e3))}A(w.tutorial===2?3:w.tutorial);function N(){yi.updateMatrixWorld(!0),$s.render(yi,Br);let W=document.createElement("canvas"),se=W.getContext("2d"),be=W.width=gn.width,Te=W.height=gn.height;se.drawImage(lt("#forest"),0,0,be,Te),Se&&(se.fillStyle="#292359a6",se.fillRect(0,0,be,Te)),se.drawImage(gn,0,0);let je=rn.querySelector(".groomTool");if(je){let st=je.getBoundingClientRect(),Nt=rn.getBoundingClientRect(),Ut=new Image;if(Ut.src="icon.png",Ut.complete&&Ut.naturalWidth){let Bn=Ut.naturalWidth/4,Ln=Ut.naturalHeight/4,Fi=be*.224;se.save(),se.translate((st.left+st.width/2-Nt.left)*be/Nt.width,(st.top+st.height/2-Nt.top)*Te/Nt.height),se.rotate(-.26),se.drawImage(Ut,3*Bn,Ln,Bn,Ln,-Fi*.5,-Fi*.5,Fi,Fi),se.restore()}}se.font="1000 "+be*.122+"px Nunito, sans-serif",se.textAlign="center",se.fillStyle=getComputedStyle(lt("#rename")).color,se.strokeStyle="#fffae8",se.lineWidth=be*.019,se.lineJoin="round",se.translate(be/2,Te*.15),se.rotate(-.064),se.strokeText(w.name,0,0,be*.8),se.fillText(w.name,0,0,be*.8),lt("#preview").src=lt("#save").href=W.toDataURL("image/png"),W.width=W.height=0,lt("#save").download=w.name+".png",ye("picture")}lt("#photo").onclick=N;let G={},U={};t.traverse(W=>{W.isBone&&(G[W.name]=W,U[W.name]={q:W.quaternion.clone(),local:W.position.clone(),rot:W.getWorldQuaternion(new js),pos:W.getWorldPosition(new Ye),parentInv:W.parent.getWorldQuaternion(new js).invert()})});function j(W,se){let be=U[W];G[W].quaternion.copy(be.parentInv).multiply(se).multiply(be.rot)}function H(W,se=new Ye){let be=U[W];return G[W].localToWorld(se.applyQuaternion(be.rot.clone().invert()))}function le(W){let se=W.clone().project(Br);return{x:Vt*.5*(1+se.x),y:xn*.5*(1-se.y)}}let X=[];for(let W of["L","R"]){let se=new Rn({color:3347468}),be=new gs(Array.from({length:9},(st,Nt)=>new Ye((Nt-4)*.044,-.018+.0049*(Nt-4)**2,.105-.0013*(Nt-4)**2))),Te=new Lt(new Xs(be,20,.021,8),se);X.push(Te);let je=new Gt;je.position.copy(U["Eye"+W].pos).sub(U.Head.pos).applyQuaternion(U.Head.rot.clone().invert()),je.quaternion.copy(U.Head.rot).invert().multiply(p(0,W==="L"?-.17:.17,0)),je.add(Te),G.Head.add(je)}ji.add(t),Cu.position.y=1.82;let re=r0(yi),me=s0(G,U,n,$s),C=o0(ji),S=u0(yi,ji,G,U),K=a0(yi,$s,t),ce=Km($s,yi,Br,K,Or),ve=[];for(let W of["L","R"])for(let se of[!0,!1]){let be=W==="L"?-1:1,[Te,je,st]=(se?["Arm","Elbow","Hand"]:["Thigh","Knee","Foot"]).map(Bn=>Bn+W),Nt=U[je].pos.clone().sub(U[Te].pos),Ut=U[st].pos.clone().sub(U[je].pos);ve.push({side:W,s:be,arm:se,a:Te,b:je,c:st,d1:Nt,d2:Ut,r1:Nt.length(),r2:Ut.length(),mix:0,v:new Ye,end:U[st].pos.clone(),offset:new Ye,goal:new Ye,id:null})}let ue=new Map,Ge=[],Ce=F0(G.Head,U.Head),Ve=k0(yi),Fe=null,he=0,Se=!1,Oe=0,Ze=0,Pe=2.77,tt=0,$=0,Ee=0,Ie=0,ze=0,we=0,Me=0,De=0,ke=0,rt=0,nt=0,jt=0,on=0,$i=0,Zn=0,Qi=0,Qs=0,er=0,es=0,Rs=0,vt="",zr=-10,kr=!1,ts=7.7,Iu=0,Wo=-10,Xo=-10,Vr=0,qo=-10,P=0,ne=0,de=0,pe=0,ie=0,Ae=0,Le=0,He=0,Be=0,Xe=0,$e=w.sleeping?1:0,Je={x:0,v:0},ct=0,St=0,dt=0,xt=0,It=0,Qe=d/1.52,kt=0,pt=.95;Se=w.sleeping,Oe=$e,rn.classList.toggle("asleep",Se);let $t=()=>performance.now()*.001,Tn=(W,se,be,Te=se)=>x(W/se)*x((be-W)/Te),En=["scratch","wave","peek"],tr={flip:1.69,feed:3.02,hug:2.86,scratch:2.96,wave:2.84,peek:2.89},Pt=W=>d*Math.round(W/d);function _n(){Se&&(Se=!1,F.stop("doze"),rn.classList.remove("asleep"),b?.sleep(!1),F.play("nest",.7,1.07),ts=he+8)}function On(W){if(!(vt==="flip"||ue.size)){if(W==="sleep"&&Se){_n(),ts=he+7;return}if(!(W===vt||!En.includes(vt)&&vt&&he-zr<.46&&W!=="sleep"))return _n(),F.stop("scritch"),F.stop("coo"),F.stop("paci"),vt=W,zr=he,kr=!1,ts=he+10,Xe=0,Be=0,W==="sleep"&&(vt="",Se=!0,rn.classList.add("asleep"),Ze=he+2,It=he,Qe=he+d/1.52,b.sleep(!0),F.play("nest",.66,.9)),W==="hug"&&F.play("nest",.89,.95),!0}}b=D0(w,{tint:V,photo:N,scene:yi,metrics:()=>({unit:Dt,ground:Ni}),app:rn,store:M,play:On,panel:ye,close:z,selectTheme:D,sound:F,wardrobe:me,wake:_n});let Ke=b.state;pt=.942+.073*b.growth();let Qt=null;function Hr(W){if(W.pointerId===-53)return W;let se=Qt||gn.getBoundingClientRect();return{x:W.clientX-se.left,y:W.clientY-se.top}}function ns(W,se){let be=1,Te=null;function je(st,Nt,Ut){let Bn=le(st),Ln=f(Bn.x-W,Bn.y-se)/(Nt*Dt);Ln<be&&(be=Ln,Te=Ut)}for(let st of ve){let Nt=H(st.c,st.arm?new Ye(st.s*.05,-.05,.22):new Ye(st.s*.08,.066,.146)),Ut=H(st.b);je(Nt,st.arm?.44:.46,st),je(Ut,st.arm?.39:.32,st),je(Ut.clone().lerp(Nt,.55),.38,st),st.arm&&je(H(st.a).lerp(Ut,.54),.36,st)}return je(H("Head",new Ye(0,1.04,.28)),1.18,"head"),je(H("Spine",new Ye(0,.39,.1)),.88,"body"),je(H("Base",new Ye(0,.11,.02)),.76,"body"),Te||"turn"}function tg(){let[W,se]=ue.values();!W||!se||W.l&&se.l&&W.l!==se.l||(W.l&&(W.l.id=null),se.l&&(se.l.id=null),Fe={angle:h(se.y-W.y,se.x-W.x),r:jt},W.cancelled=se.cancelled=!0)}gn.onpointerdown=W=>{if(W.button!==0||ue.size>=2||!ae.hidden||vt==="flip")return;W.pointerId!==-53&&(gn.setPointerCapture(W.pointerId),Qt=gn.getBoundingClientRect());let{x:se,y:be}=Hr(W),Te=ns(se,be);if(ts=he+8,Se){Qt=null,_n();return}er=0;let je=typeof Te=="object"?Te:null,st={x:se,y:be,x0:se,y0:be,type:Te,l:je,tm:$t(),xx:De,yy:ke,yaw:$i,pitch:on,dist:0,cancelled:!1};ue.set(W.pointerId,st),je&&(je.id=W.pointerId,je.offset.copy(H(je.c)),je.end.copy(je.offset),je.goal.copy(je.offset),je.v.set(0,0,0)),Te!=="turn"&&(n.touch.x=(se-Vt*.5)/Dt,n.touch.y=(Ni-be)/Dt,F.stop("scritch"),F.play("pet",.9),Xo=he),tg()},gn.onpointermove=W=>{let{x:se,y:be}=Hr(W);if(Se||Oe>.01){we=Me=0;return}we=m((se-Vt*.5)/Vt*2,-1,1),Me=m((xn*.365-be)/xn*2,-1,1);let Te=ue.get(W.pointerId);if(!Te)return;let je=se-Te.x,st=be-Te.y;if(Te.dist+=f(je,st),Te.x=se,Te.y=be,Te.dist>10&&vt!=="flip"&&(vt=""),Fe){let[Nt,Ut]=ue.values();if(!Ut)return;let Bn=h(Ut.y-Nt.y,Ut.x-Nt.x),Ln=Fe.r+Fe.angle-Bn;Qs=Ln+Pt(Qs-Ln),o(Ln-Fe.r)>.28&&w.tutorial===2&&A(3);return}Te.cancelled||(Te.type==="head"&&Te.dist>24&&Te.dist<Dt*1.45&&he-Xo>.68&&(F.play("stroke"),Xo=he),Te.l?(Te.l.goal.copy(Te.l.offset).add(new Ye((se-Te.x0)/Dt,(Te.y0-be)/Dt*1.012,0)),Te.l.goal.y-=(Te.l.arm?.19:.075)*x((Te.y0-be)/Dt),w.tutorial===0&&f(se-Te.x0,be-Te.y0)>Dt*.26&&A(1)):Te.type==="turn"?(Zn=Te.yaw+(se-Te.x0)*d/(Vt*.85),Qi=Te.pitch+(be-Te.y0)*d/(xn*.72),er=m(je/Vt*7,-.35,.35),w.tutorial===2&&Te.dist>45&&A(3)):Te.type==="head"?Te.dist>Vt*.45&&!Te.scored&&(Te.scored=!0,oe(2,se,be)):Te.type==="body"&&w.tutorial===1&&Te.y0-be>Dt*.42&&A(2))};function Pu(W){let se=ue.get(W.pointerId);if(se){if(ue.delete(W.pointerId),ts=he+6.9,se.l&&(se.l.id=null),!se.cancelled&&W.type==="pointerup"&&se.type!=="turn"&&(se.scored||oe(1,se.x,se.y),se.dist<16&&$t()-se.tm<.51&&(he-Wo>.23&&(Je.v+=a(0,1-Je.x)*3.9),Wo=he,ct=c(1,ct+.8),b.care("pet")),nt=m(nt,-5.5,4.1),rt=m(rt,-4.7,4.7)),Fe){Fe=null;for(let be of ue.values())be.cancelled=!0}ue.size||(Qs=Pt(jt),Qt=null)}}gn.onpointerup=gn.onpointercancel=gn.onlostpointercapture=Pu,gn.onpointerleave=()=>{we=Me=0},window.addEventListener("blur",()=>{for(let W of ue.keys())Pu({pointerId:W})}),gn.addEventListener("contextmenu",W=>W.preventDefault());for(let W of["gesturestart","gesturechange"])gn.addEventListener(W,se=>se.preventDefault(),{passive:!1});function yd(W,se){let be=W.s,Te=Math.min(1.74,Vt/Dt*.5-.275);if(W.arm){se.y=m(se.y,.224,3.45);let je=x((se.y-.23)/.6),st=x((1.54-be*se.x)/.83),Nt=ve.find(Is=>Is.s===be&&!Is.arm),Ut=Nt.mix>.1?ji.worldToLocal(Nt.end.clone()):U[Nt.c].pos,Bn=Math.min(1.41,Math.abs(Ut.x)+.584),Ln=a(.48+.52*x((se.y-1.74)/.76),Bn*(1-x((se.y-a(.38,Ut.y))/.68)));se.x=be*m(be*se.x,Ln,Te);let Fi=Math.sqrt(a(0,1.1**2-(se.x/.96)**2-((se.y-1.23)/1.54)**2)),Mi=Math.sqrt(a(0,1.32**2-(se.x*.95)**2-(se.y-2.89)**2)),Kn=1.33-.42*x((se.y-.37)/.94);se.z=a(.637+je*.345,Kn*st+.56,Mi+.52*x((se.y-1.72)/.78),Fi+.27),se.z=c(se.z,1.52)}else{se.y=m(se.y,.268,1.35);let je=x((se.y-.28)/1.08);se.x=be*m(be*se.x,.474+.23*je,1.42),se.z=1.46-.34*je}return se}function vi(W,se,be,Te,je){let{s:st,arm:Nt,a:Ut,b:Bn,c:Ln,d1:Fi,d2:Mi,r1:Kn,r2:Is}=W,Fu=U[Ut].pos,ti=se.clone().sub(Fu),yn=m(ti.length(),.48,Kn+Is-.008);ti.normalize();let Xr=Te.addScaledVector(ti,-Te.dot(ti));Xr.lengthSq()<.004&&Xr.set(st,0,0),Xr.normalize();let Yo=m((yn*yn+Kn*Kn-Is*Is)/(2*yn*Kn),-.98,.999),At=ti.clone().multiplyScalar(Yo*Kn).addScaledVector(Xr,Kn*Math.sqrt(1-Yo*Yo)),Ps=ti.multiplyScalar(yn).sub(At),Oi=new js().setFromUnitVectors(Fi.clone().normalize(),At.normalize()),qr=new js().setFromUnitVectors(Mi.clone().normalize(),Ps.normalize()),Ls=(Yr,Ou,Bu)=>{let Jn=U[Yr].parentInv.clone().multiply(Bu.clone().invert()).multiply(Ou).multiply(U[Yr].rot);G[Yr].quaternion.slerp(Jn,je)};Ls(Ut,Oi,new js),Ls(Bn,qr,Oi),Ls(Ln,be,qr)}function is(W,se,be){let Te=se.normalize(),je=new Ye().crossVectors(Te,be).normalize(),st=new Ye().crossVectors(je,Te).normalize();return new js().setFromRotationMatrix(new it().makeBasis(je,Te,st)).multiply(p(1.79,W*.115,0).invert())}let nr={theta:{x:0,v:0},arm:{x:0,v:0},leg:{x:0,v:0},neck:{x:0,v:0},down:{x:0,v:0}};function Gr(W,se,be,Te,je){return W.v+=(Te*(se-W.x)-je*W.v)*be,W.x+=W.v*be,W.x}for(let W of ve)W.old=[W.a,W.b,W.c].map(se=>G[se].quaternion.clone());let vd=0,Lu=0,Ui=0,Md=0,bd=0,Sd=!1,wd=T?jm(rn,gn,{down:gn.onpointerdown,move:gn.onpointermove,up:Pu,wake:_n}):null;window.addEventListener("resize",()=>{Qt=null});function Du(W){W<.81||he-qo<.164||(qo=he,P=m(W*.14),Rs-=c(2.38,W*.3),nr.neck.v+=W*.135,nr.arm.v+=W*.2,!Se&&!Ke.mode&&F.play("land",.54+.42*P,.98))}function ng(W){if(b.step(W),Ke.mode&&vt==="scratch"&&(vt="",F.stop("scritch")),Ke.board)return!1;he+=W,R+=W;let se=Ke.actor,be=se?.hop||0,Te=Ke.mode==="bath";R<.61&&R+W>=.61&&!se&&!Se&&Du(2.4);let je=R<.61?.786*(1-(R/.61)**2):0,st=Ke.mode==="brush",Nt=n.uniforms;Nt.styling.value=y(Nt.styling.value,st?1:0,st?6:1.5,W),st&&Ke.stroke>.45&&he>vd&&(Nt.strokes.value[Lu].set((Ke.px-.5)*Vt/Dt,(Ni-Ke.py*xn)/Dt,Ke.dirX||0,Ke.dirY||0),vd=he+.046,Lu=(Lu+1)%6),pt=y(pt,.942+.073*b.growth(),1.26,W);let Ut=(Ke.tired||0)*(1-Oe),Bn=Ke.affection||0,Ln=rn.classList.contains("fitting");xt=y(xt,Ln?1:0,9,W);let Fi=!Ke.mode&&!vt&&!Se&&Oe<.01&&!ue.size&&!Ln&&ke<.05&&o(nt)<.3;dt=y(dt,Fi?x((32-w.needs.wc)/19):0,5,W);let Mi=dt*(.62+.38*s(3.21*he))*s(13*he),Kn=n.uniforms,Is=Te&&Ke.phase===2&&Ke.progress||0,Fu=Ke.mode==="brush"&&Ke.progress||0;Kn.soil.value=y(Kn.soil.value,x((64-w.needs.clean)/64)*(1-Is),6,W),Kn.knots.value=y(Kn.knots.value,x((59-w.needs.brush)/59)*(1-Fu),6,W),St=y(St,Ke.joy,10,W);let ti=ue.size?Array.from(ue.values()).filter(ft=>!ft.cancelled):Ge,yn=ti.find(ft=>ft.type==="body"&&ft.dist>6||ft.type==="head"&&f(ft.x-ft.x0,ft.y-ft.y0)>Dt*.7);Sd=!!yn&&ti.length===1&&!Ke.mode&&!vt&&!Fe&&!Se&&Oe<.002&&ae.hidden&&o(on-Pt(on))<.025&&o($i-Pt($i))<.025&&o(jt-Pt(jt))<.025;let Xr=ti.some(ft=>ft.type==="turn"),Yo=ti.find(ft=>ft.type==="head");he>ts&&w.needs.wc>=24&&!Se&&!vt&&!ue.size&&!b.active()&&!_&&ke<.02&&(On(En[Iu++%En.length]),ts=he+9.8+Math.random()*4);let At=he-zr,Ps=_?.16:1;Xr||(Zn+=er*W*8,er*=u(-9*W),Zn=y(Zn,Pt(Zn),2.84,W),Qi=y(Qi,Pt(Qi),2.84,W)),$i=y($i,Zn,14,W),on=y(on,Qi,14,W),jt=y(jt,Qs,14,W);let Oi=w.spring/100;Ui=y(Ui,yn?1:0,10,W);let qr=Math.ceil(W*180),Ls=W/qr,Yr=a(.42,c(.885,Vt/Dt*.5-1.4)),Ou=yn?m(yn.xx+(yn.x-yn.x0)/Dt,-Yr,Yr):0,Bu=yn?m(yn.yy+(yn.y0-yn.y)/Dt,-.24,a(.65,Ni/Dt-4.3)):0;for(let ft=0;ft<qr;ft++){let qe=Ls,an=rt;ct*=u(-qe*4.1),Gr(Je,m(ct*2.38),qe,103,18.7),yn?(rt+=((Ou-De)*197-rt*22)*qe,nt+=((Bu-ke)*219-nt*23)*qe):(ke>.05?rt+=(-De*5.6-rt*2.65)*qe:rt+=(-De*35-rt*(10.8-2.6*Oi))*qe,(ke>0||nt>0)&&(nt-=qe*(16.1+.33*nt))),De+=rt*qe,ke+=nt*qe,!yn&&ke<0&&(Du(-nt),nt=nt<-.89?-nt*(.095+.24*Oi):0,ke=0),o(De)>.93&&(De=Math.sign(De)*.93,rt*=-.115),ke>Ni/Dt-4.07&&nt>0&&(nt*=.81);let bi=m((rt-an)/qe,-22,22),rr=m(.058*rt+.008*bi,-.34,.34);Vr=Gr(nr.theta,-rr*.7,qe,86,11.4),ne=Gr(nr.arm,-rr*.91,qe,62,8.2),de=Gr(nr.leg,-rr*.77,qe,43,7.8),pe=Gr(nr.neck,m(nt*.029,-.11,.15),qe,96,11);let or=m(a(0,ke)/1.32);ie=Gr(nr.down,or,qe,123,15.7),Rs+=(-es*(101+91*Oi)-Rs*(14.6-4.3*Oi))*qe,es=m(es+Rs*qe,-.155,.099)}let Jn=vt==="hug"?Tn(At,.88,2.86,.88):0,zn=vt==="feed"?Tn(At,.92,3.02,.89):0,sg=vt==="feed"?Tn(At-.78,.19,1.46,.2):0,Zo=vt==="feed"?a(Tn(At-.82,.16,.48,.25),Tn(At-1.46,.165,.54,.34)):0,ss=vt==="scratch"?Tn(At,.76,2.96,.85):0,sr=vt==="wave"?Tn(At,.82,2.84,.8):0,Ko=vt==="peek"?Tn(At,.85,2.89,.86):0,Zr=vt==="flip",lc=Zr?m((At-.24)/1.21):0,Zt=4*lc*(1-lc),rg=Zr?d*(lc-s(lc*d)*.119):0,og=Zr?Tn(At,.184,.371,.187):0;Zr&&At>.29&&Xe===0&&(F.play("roll",.87),Xe++),Zr&&At>=1.45&&Xe<2&&(Du(5.3),Xe=2),Jn&&At>.48&&Xe===0&&(F.play("coo",.9,.95),Xe++),zn&&At>=1.02&&!Xe&&(F.play("bite",.95,1.08),Xe++),zn&&At>=1.7&&Xe===1&&(F.play("chew",.95,1.06),Xe++),ss&&At>.87&&!Xe&&(F.play("scritch"),Xe++),!kr&&(zn&&At>1.025||Jn&&At>.84||Zr&&At>=1.42)&&(kr=!0,b.care(vt),oe(zn?2:Jn?4:3,Vt*.51,xn*.32)),At>tr[vt]&&(vt=""),$e=m($e+W*(Se?.304:-.48)),Oe=$e**3*(10+$e*(6*$e-15)),C(Oe,he-It),Se&&(we=Me=0,Oe>.97&&he>=Qe&&(F.play("doze",.91),Qe=he+(Math.random()<.62?2:3)*d/1.52)),Se&&Ze<he&&(te(Vt*.72,xn*.363,!0),Ze=he+1.16);let Jo=m(Je.x);$=y($,Yo&&!yn?1:0,9.1,W),tt=y(tt,a($,Jo),10,W),Ee=y(Ee,a($,Jo,Jn*.8,sr*.73,ss*.67,St),10,W);let uc=ti[0];if(n.uniforms.brush.value.set(Ke.dirX||0,Ke.dirY||0).multiplyScalar(Ke.mode==="brush"?Ke.stroke:0),Ke.stroke>.024)n.touch.set((Ke.px-.5)*Vt/Dt,(Ni-Ke.py*xn)/Dt,0,y(n.touch.w,Ke.stroke,18,W));else if(uc&&uc.type!=="turn"){let ft=(uc.x-Vt*.5)/Dt,qe=(Ni-uc.y)/Dt;n.touch.set(ft,qe,0,y(n.touch.w,1,13,W))}else n.touch.w=y(n.touch.w,Jo*.43,13,W);n.touch.w<1e-10&&(n.touch.w=0),rn.classList.toggle("lifting",ke>.24||Zt>.16||o(s(jt))>.3);let ag=m(ie,0,1),zu=1+es-.059*Jn-.039*Oe+c(0,ke)*.52-.073*Zt-.054*og-.026*Jo+.014*Mi,Td=.26*(o(s(jt))+o(s(on)))+.207*(1-r(on)*r(jt)),ku=se?se.size:pt*(Te?.943:1-.293*xt);Kn.strandScale.value=ku;let Ed=se?se.x:De-.097*Oe,Ad=se?se.y:a(0,ke)+Zt*(_?.47:1.12)+Td+je+(Te?.15:0)+xt*xn*.174/Dt;re(xt,Ad),K.floor.visible=xt<.055&&!se,Cu.position.set(Ed,1.82*zu*ku+Ad,0),cc.rotation.set(on+rg-.156*Oe,$i,jt+.106*Oe+.034*Mi+Vr*(.18+.82*x(ke/.53))+.057*Zt,"ZXY"),se&&cc.rotation.set(-be*.079,se.yaw,se.roll,"ZXY");let Vu=1-.06*Zt;cc.scale.set(Vu*(1-(zu-1)*.38),zu*Vu,Vu).multiplyScalar(ku);let Rd=s((he-It)*1.52),cg=.014*Ps*((1-Oe)*s(he*1.92)+Oe*2.3*Rd);G.Spine.scale.y=1+cg,j("Spine",p(.087*Oe+.076*dt+.029*zn+.012*Jo,.021*s(he*1.1)*Ps+.072*De*Ui,Vr*.17-.022*sr+.014*ss)),he>Pe+.31&&(Pe=he+2.52+Math.random()*3.03);let lg=ss*.86+x($e*1.84)+(Te&&Ke.phase===2?.97*Ke.stroke:0)+.275*Ut*(.68+.32*r(he*1.26)),Hu=a(.2*dt+.11*Mi,Tn(he-Pe,.112,.272,.134),lg,Jn,sg*.72+Be*.28,tt),ug=a(.012,1-Hu*1.16),Cd=m(a(ag,ke*.73)),Id=m(.86*De+rt*.25,-1,1),Gu=Ko*s((At-.42)*2.77),Pd=Ke.focus||Ke.stroke>.1,Ld=Pd?(Ke.px-.5)*2.2:we,Wu=Pd?(.37-Ke.py)*2:Me;Se||Oe>.01?Ld=Wu=0:Wu-=.48*dt,Ie=y(Ie,m(v(Ld,Id,Ui)+.26*Mi+Gu+.28*zn,-1,1),7.7,W),ze=y(ze,m(Wu*(1-Ui)-.97*Cd-.46*zn+.29*Ko,-1,1),8.1,W),Ae=y(Ae,.117*Oe+.08*dt+.11*Ut+.073*zn-.072*St+.088*Zo-.135*tt+.19*Cd+.16*Zt+.054*Ko,9,W),He=y(He,.258*Oe+.167*Jn-.043*Mi+.088*tt-.13*ss+.068*sr+.058*Gu,8.8,W),Le=y(Le,.156*Ie+.204*Id*Ui+.195*Gu+.078*zn,7,W);let hg=Ps*(1-.66*Oe)*(.049*s(he*.98+.511)+.037*s(he*1.54+.53));j("Head",p(-.087+.026*s(he*2.07)*Ps-.062*ze+Ae+pe,Le+.032*s(he*1.17)*Ps,hg+.024+He-.55*Vr)),Be=y(Be,Zo,15,W);let Xu=m(.62*Zt+.19*Ko+.49*x((-nt-1.54)/3.26)),hc=me.step(he,vt!=="feed"&&Ke.voice<.015);hc>.83&&he>kt&&!Se&&!Ke.mode&&!vt&&!ue.size&&(F.play("paci",.9,1.02),kt=he+(Math.random()<.25?.73:4.1));let fg=hc>0?.9+.1*hc:0;Ce(Ee+.21*Bn-.45*Oe-.3*Ut-2.55*dt,m(Ke.voice*.96+.23*hc+Be*.91+.42*Ee+.25*Xu+.35*Zt+.18*Ko+Oe*(.23+.13*Rd)),a(Xu,fg,.35*dt,.37*Oe)),X.forEach(ft=>ft.visible=Hu>.704);for(let ft of["L","R"]){let qe=ft==="R"?1:-1,an=G["Eye"+ft];an.scale.y=ug,an.position.copy(U[an.name].local).add(new Ye(0,0,-.26*x((Hu-.61)/.137)).applyQuaternion(U.Head.rot.clone().invert()));let bi=G["Look"+ft];bi.position.copy(U[bi.name].local).add(new Ye(.035*Ie,.024*ze+.009,0)),bi.scale.setScalar(1+.069*Xu-.036*Ee+.11*dt),j("Ear"+ft,p(.08*s(he*3)*tt,qe*(s(he*8)*.064*tt+.11*Rs),qe*m(nt*.042,-.24,.24)))}let Dd=new Ye;for(let[ft,qe]of ve.entries()){let{arm:an,a:bi,b:rr,c:or,side:Nd,s:We}=qe,fc=0,qu=Ps*(s(he*1.87+ft*1.61)+1)*.011,Ud=m(ke+c(nt,0)*.084,0,1.45),rs=c(m(ie,0,1.09),x(Ud/.68)*1.09),Kr=m(Ud*2.25),Yu=m(ne,-.34,.34);if(an){let _t=qu-.196*rs-.078*Zt+.013*tt+.48*be;j(bi,p(-.068*rs-.55*Zt,.082*We*Zt,We*_t+Yu*.58*Kr)),j(rr,p(.36*rs-.59*Zt,0,We*(-.155*rs-.113*Zt)+Yu*.29*Kr)),j(or,p(.77*rs-.34*Zt+.059*pe,.087*We*Ui,-We*.048*Ui+Yu*.19*Kr))}else{let _t=m(ie*1.44,0,1.43),Kt=m((ke+c(0,nt)*.041)/1.04),cn=c(_t,Kt*1.39),Ds=s(4.1*he+.29)*rs*We;j(bi,p(.73*cn-.38*Zt+.056*Ds-.21*be,We*.064*Ui,de*.59*Kr-We*.078*rs)),j(rr,p(.35*cn-.375*Zt+.046*Ds,.05*We*Zt,de*.37*Kr-We*.056*rs)),j(or,p(qu-.41*cn+.16*Zt,.055*We*Ui,-We*(qu+.16*Zt)+de*.21*Kr))}let Fd=ti.find(_t=>_t.l===qe),Od=Fd&&Fd.dist>5;if(Od){let _t=ji.worldToLocal(qe.goal.clone());yd(qe,_t);let Kt=ji.localToWorld(_t);for(let cn=0;cn<qr;cn++)qe.v.addScaledVector(Kt.clone().sub(qe.end),Ls*(312+105*Oi)),qe.v.multiplyScalar(u(-Ls*(30-5*Oi))),qe.end.addScaledVector(qe.v,Ls);qe.mix=y(qe.mix,1,13,W)}else qe.mix>.004&&(qe.end.addScaledVector(qe.v,W*.6),qe.v.multiplyScalar(u(-10.3*W)),qe.v.y-=W*5.2),qe.mix=y(qe.mix,0,4.65+1.2*Oi,W);let ar=Nd==="R",os=.021+tt*.083+.057*rs,Bd=s(At*9.1)*sr,Zu=ss*s(At*15.2);if(an&&Te){let _t=.14*Ke.stroke*s(he*7.2+We);vi(qe,new Ye(We*(1.349+.037*s(he*3.3)),1.819+.54*_t+.041*s(he*2.76+We),1.19),is(We,new Ye(We*.31,-.09,.886),new Ye(0,-1,-.212)),new Ye(We*1.25,-.34,.08),1),os+=.12}else if(Ke.pose===(an?We<0?1:4:We<0?2:3))an?vi(qe,new Ye(1.37*We,2.518,.69),is(We,new Ye(.23*We,1,.1),new Ye(0,0,1)),new Ye(We,-.34,.04),1):vi(qe,new Ye(.878*We,.955,1.29),p(-.18,.11*We,.19*We),new Ye(We,.74,-.2),1);else if(qe.mix>.004){let _t=yd(qe,ji.worldToLocal(qe.end.clone())),Kt=x((_t.y-.2)/.91),cn=an?is(We,new Ye(.16*We,.98,.08),new Ye(.28*We,0,1)):p(-.21,.12*We,.13*We);an&&cn.slerp(new js,1-Kt);let Ds=an?new Ye(We*.95,-.45,.28):new Ye(We*.82,.64,-.21);vi(qe,_t,cn,Ds,qe.mix),os+=.14*qe.mix}else if(dt>.005&&!Ke.mode&&!vt&&!Se)an?(vi(qe,new Ye(.213*We,.817+.059*Mi,1.192+.049*We),is(We,new Ye(-We*.33,-.88,.18),new Ye(-We,-.26,-.41)),new Ye(1.28*We,-.21,.27),dt),os+=.34*dt):vi(qe,new Ye(.722*We,.33+.055*a(0,We*Mi),1.48),p(-.06,-.25*We,.27*We),new Ye(.45*We,.73,-.2),dt);else if(an){if(Oe>.001){let _t=is(We,new Ye(-We,.38,-.12),new Ye(-We*.22,-.7,-.61));vi(qe,new Ye(.586*We,1.29,.974),_t,new Ye(1.08*We,-.42,.24),Oe),os+=.28*Oe}else if(Jn>1e-4){let _t=ar?-.15:.155,Kt=new Ye(.188*We,1.414+_t+.012*s(he*4),1.243+(ar?.08:0)),cn=is(We,new Ye(-We,.28+.06*We,-.21),new Ye(-.24*We,-.13,-1));vi(qe,Kt,cn,new Ye(1.08*We,-.53,.34),Jn),os+=.19*Jn}else if(zn>1e-4&&ar){let _t=new Ye(.528-.06*Zo,1.788+.095*Zo,1.685),Kt=is(We,new Ye(-.72,.691,.072),new Ye(-.36,-.33,-1));vi(qe,_t,Kt,new Ye(.95,-.71,.06),zn),os+=.72*zn}else if(ss>.001&&!ar){let _t=new Ye(-1.21-.024*Zu,2.65+.105*Zu,.64-.03*Zu),Kt=is(We,new Ye(.34,.91,-.099),new Ye(.75,-.14,-.81));vi(qe,_t,Kt,new Ye(-1,-.1,-.14),ss),os+=.65*ss}else if(sr>.001&&ar){let _t=new Ye(1.39+Bd*.075,2.494+.053*r(9.1*At),.68),Kt=is(We,new Ye(.34*Bd,1,.11),new Ye(-.12,0,1));vi(qe,_t,Kt,new Ye(.98,-.4,.07),sr),os+=sr*(.114+.11*r(At*9.1))}}let Ku=an?a(Jn,ar?zn:0):0;if(Ku>0){let _t=4*Ku*(1-Ku)*(Jn?.9:.58),Kt=U[bi].parentInv,cn=Kt.clone().multiply(p(-.39*_t,0,.174*We*_t)).multiply(Kt.clone().invert());G[bi].quaternion.premultiply(cn)}for(let[_t,Kt]of[bi,rr,or].entries()){let cn=G[Kt].quaternion,Ds=qe.old[_t],dg=1-u(-(Od?23:21)*W),pg=c(dg,W*(_t===2?7.2:5.7)/a(.001,Ds.angleTo(cn)));Ds.slerp(cn,pg),cn.copy(Ds)}if(an){qe.curl=y(qe.curl||0,os,14,W);for(let _t=0;_t<5;_t++){let Kt="Digit"+Nd+_t,cn=_t===4?qe.curl*.51:qe.curl*(.86+_t*.082);G[Kt].quaternion.copy(U[Kt].q).multiply(p(cn,0,_t===4?We*qe.curl*.45:0))}ar&&(Dd=H(or,new Ye(.057,-.31,.221)))}let Ju=H(or,an?new Ye(.05*We,-.13,.27):new Ye(.04*We,-.21,.14));fc=m(Ju.y,0,1.3),Ru(ft+2,Ju.x,-.301-.144*Ju.z,(an?.55:.76)+fc*.28,.155+fc*.19,.89*u(-3.8*fc))}if(Ve(Dd,-.015+.508*zn+.023*Zo,x(At/.51)*x((2.37-At)/.49)*+(zn>0),1-.38*x((At-1.06)/.16)-.51*x((At-1.68)/.2),Ke.food),Ru(0,De*.75,-.35,2.56+ke*.13,.54+ke*.08,.67*u(-.76*(ke+Zt))),Ru(1,De,-.306,1.48,.26,.93*u(-3.25*(ke+Zt+Td))),se){for(let ft=2;ft<6;ft++)Or[ft].visible=!1;Ru(0,Ed,-.306+se.y-.26*be,se.size*2.17,se.size*.448,.78*u(-be*1.5)),Or[1].visible=!1}else{for(let ft=1;ft<6;ft++)Or[ft].visible=!0;if(Or[0].material.uniforms.opacity.value*=u(-je*1.24),xt>.01)for(let ft of Or)ft.material.uniforms.opacity.value*=1-xt}S(Ke,he,W,Dt,Vt,xn,Ni),yi.updateMatrixWorld(!0),n.step(he,W)}let Cs=0,ir=0,Nu=0;function ig(){cancelAnimationFrame(Nu),!document.hidden&&(Cs=ir=0,Wr=$t(),Nu=requestAnimationFrame(Uu))}document.addEventListener("visibilitychange",ig);function Uu(W){if(document.hidden)return;if(Nu=requestAnimationFrame(Uu),Ke.boardDone){Cs=ir=0,Wr=$t();return}let se=W===void 0?$t():W*.001,Te=R<1.2||ue.size||Ke.mode||Ke.voice||vt||ke||o(rt)>.1||he<Md||he<2||he-Wo<1.14||he-qo<.75||$e>0&&$e<1||xt>.002&&xt<.998?1/60:1/30;if(ir!==Te&&(ir=Te,Cs=Wr+Te),se<Cs-.001&&bd||se<=Wr)return;let je=se-Wr;if(Wr=se,Cs+=ir,(Cs<=se+.001||Cs>se+ir+.001)&&(Cs=se+ir),wd?.advance(se,Vt,xn,Dt,Ni),ue.size&&(Md=he+1.15),ng(m(je,.001,.066))===!1)return;let st=ce(se,De,ke,Sd);wd?.sample(se,st),bd++||(rn.classList.remove("pending"),lt("#load").hidden=!0)}let Wr=$t();Uu()}ZM().catch(i=>{console.error(i),lt("#load").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u044C. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."})});KM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
