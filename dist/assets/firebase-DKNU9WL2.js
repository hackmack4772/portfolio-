import{b as lr,_ as cr,a as fr,g as lt,i as En,p as hr,f as dr,c as mr,F as pr,L as gr,h as Se,d as yr,e as _r,C as br,r as Ie,S as Er,j as Tr}from"./index.esm-B6QYNkUd.js";var Je=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Tn;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(c,a){function l(){}l.prototype=a.prototype,c.F=a.prototype,c.prototype=new l,c.prototype.constructor=c,c.D=function(d,f,m){for(var u=Array(arguments.length-2),ft=2;ft<arguments.length;ft++)u[ft-2]=arguments[ft];return a.prototype[f].apply(d,u)}}function e(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}t(r,e),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(c,a,l){l||(l=0);const d=Array(16);if(typeof a=="string")for(var f=0;f<16;++f)d[f]=a.charCodeAt(l++)|a.charCodeAt(l++)<<8|a.charCodeAt(l++)<<16|a.charCodeAt(l++)<<24;else for(f=0;f<16;++f)d[f]=a[l++]|a[l++]<<8|a[l++]<<16|a[l++]<<24;a=c.g[0],l=c.g[1],f=c.g[2];let m=c.g[3],u;u=a+(m^l&(f^m))+d[0]+3614090360&4294967295,a=l+(u<<7&4294967295|u>>>25),u=m+(f^a&(l^f))+d[1]+3905402710&4294967295,m=a+(u<<12&4294967295|u>>>20),u=f+(l^m&(a^l))+d[2]+606105819&4294967295,f=m+(u<<17&4294967295|u>>>15),u=l+(a^f&(m^a))+d[3]+3250441966&4294967295,l=f+(u<<22&4294967295|u>>>10),u=a+(m^l&(f^m))+d[4]+4118548399&4294967295,a=l+(u<<7&4294967295|u>>>25),u=m+(f^a&(l^f))+d[5]+1200080426&4294967295,m=a+(u<<12&4294967295|u>>>20),u=f+(l^m&(a^l))+d[6]+2821735955&4294967295,f=m+(u<<17&4294967295|u>>>15),u=l+(a^f&(m^a))+d[7]+4249261313&4294967295,l=f+(u<<22&4294967295|u>>>10),u=a+(m^l&(f^m))+d[8]+1770035416&4294967295,a=l+(u<<7&4294967295|u>>>25),u=m+(f^a&(l^f))+d[9]+2336552879&4294967295,m=a+(u<<12&4294967295|u>>>20),u=f+(l^m&(a^l))+d[10]+4294925233&4294967295,f=m+(u<<17&4294967295|u>>>15),u=l+(a^f&(m^a))+d[11]+2304563134&4294967295,l=f+(u<<22&4294967295|u>>>10),u=a+(m^l&(f^m))+d[12]+1804603682&4294967295,a=l+(u<<7&4294967295|u>>>25),u=m+(f^a&(l^f))+d[13]+4254626195&4294967295,m=a+(u<<12&4294967295|u>>>20),u=f+(l^m&(a^l))+d[14]+2792965006&4294967295,f=m+(u<<17&4294967295|u>>>15),u=l+(a^f&(m^a))+d[15]+1236535329&4294967295,l=f+(u<<22&4294967295|u>>>10),u=a+(f^m&(l^f))+d[1]+4129170786&4294967295,a=l+(u<<5&4294967295|u>>>27),u=m+(l^f&(a^l))+d[6]+3225465664&4294967295,m=a+(u<<9&4294967295|u>>>23),u=f+(a^l&(m^a))+d[11]+643717713&4294967295,f=m+(u<<14&4294967295|u>>>18),u=l+(m^a&(f^m))+d[0]+3921069994&4294967295,l=f+(u<<20&4294967295|u>>>12),u=a+(f^m&(l^f))+d[5]+3593408605&4294967295,a=l+(u<<5&4294967295|u>>>27),u=m+(l^f&(a^l))+d[10]+38016083&4294967295,m=a+(u<<9&4294967295|u>>>23),u=f+(a^l&(m^a))+d[15]+3634488961&4294967295,f=m+(u<<14&4294967295|u>>>18),u=l+(m^a&(f^m))+d[4]+3889429448&4294967295,l=f+(u<<20&4294967295|u>>>12),u=a+(f^m&(l^f))+d[9]+568446438&4294967295,a=l+(u<<5&4294967295|u>>>27),u=m+(l^f&(a^l))+d[14]+3275163606&4294967295,m=a+(u<<9&4294967295|u>>>23),u=f+(a^l&(m^a))+d[3]+4107603335&4294967295,f=m+(u<<14&4294967295|u>>>18),u=l+(m^a&(f^m))+d[8]+1163531501&4294967295,l=f+(u<<20&4294967295|u>>>12),u=a+(f^m&(l^f))+d[13]+2850285829&4294967295,a=l+(u<<5&4294967295|u>>>27),u=m+(l^f&(a^l))+d[2]+4243563512&4294967295,m=a+(u<<9&4294967295|u>>>23),u=f+(a^l&(m^a))+d[7]+1735328473&4294967295,f=m+(u<<14&4294967295|u>>>18),u=l+(m^a&(f^m))+d[12]+2368359562&4294967295,l=f+(u<<20&4294967295|u>>>12),u=a+(l^f^m)+d[5]+4294588738&4294967295,a=l+(u<<4&4294967295|u>>>28),u=m+(a^l^f)+d[8]+2272392833&4294967295,m=a+(u<<11&4294967295|u>>>21),u=f+(m^a^l)+d[11]+1839030562&4294967295,f=m+(u<<16&4294967295|u>>>16),u=l+(f^m^a)+d[14]+4259657740&4294967295,l=f+(u<<23&4294967295|u>>>9),u=a+(l^f^m)+d[1]+2763975236&4294967295,a=l+(u<<4&4294967295|u>>>28),u=m+(a^l^f)+d[4]+1272893353&4294967295,m=a+(u<<11&4294967295|u>>>21),u=f+(m^a^l)+d[7]+4139469664&4294967295,f=m+(u<<16&4294967295|u>>>16),u=l+(f^m^a)+d[10]+3200236656&4294967295,l=f+(u<<23&4294967295|u>>>9),u=a+(l^f^m)+d[13]+681279174&4294967295,a=l+(u<<4&4294967295|u>>>28),u=m+(a^l^f)+d[0]+3936430074&4294967295,m=a+(u<<11&4294967295|u>>>21),u=f+(m^a^l)+d[3]+3572445317&4294967295,f=m+(u<<16&4294967295|u>>>16),u=l+(f^m^a)+d[6]+76029189&4294967295,l=f+(u<<23&4294967295|u>>>9),u=a+(l^f^m)+d[9]+3654602809&4294967295,a=l+(u<<4&4294967295|u>>>28),u=m+(a^l^f)+d[12]+3873151461&4294967295,m=a+(u<<11&4294967295|u>>>21),u=f+(m^a^l)+d[15]+530742520&4294967295,f=m+(u<<16&4294967295|u>>>16),u=l+(f^m^a)+d[2]+3299628645&4294967295,l=f+(u<<23&4294967295|u>>>9),u=a+(f^(l|~m))+d[0]+4096336452&4294967295,a=l+(u<<6&4294967295|u>>>26),u=m+(l^(a|~f))+d[7]+1126891415&4294967295,m=a+(u<<10&4294967295|u>>>22),u=f+(a^(m|~l))+d[14]+2878612391&4294967295,f=m+(u<<15&4294967295|u>>>17),u=l+(m^(f|~a))+d[5]+4237533241&4294967295,l=f+(u<<21&4294967295|u>>>11),u=a+(f^(l|~m))+d[12]+1700485571&4294967295,a=l+(u<<6&4294967295|u>>>26),u=m+(l^(a|~f))+d[3]+2399980690&4294967295,m=a+(u<<10&4294967295|u>>>22),u=f+(a^(m|~l))+d[10]+4293915773&4294967295,f=m+(u<<15&4294967295|u>>>17),u=l+(m^(f|~a))+d[1]+2240044497&4294967295,l=f+(u<<21&4294967295|u>>>11),u=a+(f^(l|~m))+d[8]+1873313359&4294967295,a=l+(u<<6&4294967295|u>>>26),u=m+(l^(a|~f))+d[15]+4264355552&4294967295,m=a+(u<<10&4294967295|u>>>22),u=f+(a^(m|~l))+d[6]+2734768916&4294967295,f=m+(u<<15&4294967295|u>>>17),u=l+(m^(f|~a))+d[13]+1309151649&4294967295,l=f+(u<<21&4294967295|u>>>11),u=a+(f^(l|~m))+d[4]+4149444226&4294967295,a=l+(u<<6&4294967295|u>>>26),u=m+(l^(a|~f))+d[11]+3174756917&4294967295,m=a+(u<<10&4294967295|u>>>22),u=f+(a^(m|~l))+d[2]+718787259&4294967295,f=m+(u<<15&4294967295|u>>>17),u=l+(m^(f|~a))+d[9]+3951481745&4294967295,c.g[0]=c.g[0]+a&4294967295,c.g[1]=c.g[1]+(f+(u<<21&4294967295|u>>>11))&4294967295,c.g[2]=c.g[2]+f&4294967295,c.g[3]=c.g[3]+m&4294967295}r.prototype.v=function(c,a){a===void 0&&(a=c.length);const l=a-this.blockSize,d=this.C;let f=this.h,m=0;for(;m<a;){if(f==0)for(;m<=l;)i(this,c,m),m+=this.blockSize;if(typeof c=="string"){for(;m<a;)if(d[f++]=c.charCodeAt(m++),f==this.blockSize){i(this,d),f=0;break}}else for(;m<a;)if(d[f++]=c[m++],f==this.blockSize){i(this,d),f=0;break}}this.h=f,this.o+=a},r.prototype.A=function(){var c=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);c[0]=128;for(var a=1;a<c.length-8;++a)c[a]=0;a=this.o*8;for(var l=c.length-8;l<c.length;++l)c[l]=a&255,a/=256;for(this.v(c),c=Array(16),a=0,l=0;l<4;++l)for(let d=0;d<32;d+=8)c[a++]=this.g[l]>>>d&255;return c};function s(c,a){var l=h;return Object.prototype.hasOwnProperty.call(l,c)?l[c]:l[c]=a(c)}function o(c,a){this.h=a;const l=[];let d=!0;for(let f=c.length-1;f>=0;f--){const m=c[f]|0;d&&m==a||(l[f]=m,d=!1)}this.g=l}var h={};function p(c){return-128<=c&&c<128?s(c,function(a){return new o([a|0],a<0?-1:0)}):new o([c|0],c<0?-1:0)}function g(c){if(isNaN(c)||!isFinite(c))return b;if(c<0)return x(g(-c));const a=[];let l=1;for(let d=0;c>=l;d++)a[d]=c/l|0,l*=4294967296;return new o(a,0)}function y(c,a){if(c.length==0)throw Error("number format error: empty string");if(a=a||10,a<2||36<a)throw Error("radix out of range: "+a);if(c.charAt(0)=="-")return x(y(c.substring(1),a));if(c.indexOf("-")>=0)throw Error('number format error: interior "-" character');const l=g(Math.pow(a,8));let d=b;for(let m=0;m<c.length;m+=8){var f=Math.min(8,c.length-m);const u=parseInt(c.substring(m,m+f),a);f<8?(f=g(Math.pow(a,f)),d=d.j(f).add(g(u))):(d=d.j(l),d=d.add(g(u)))}return d}var b=p(0),T=p(1),A=p(16777216);n=o.prototype,n.m=function(){if(S(this))return-x(this).m();let c=0,a=1;for(let l=0;l<this.g.length;l++){const d=this.i(l);c+=(d>=0?d:4294967296+d)*a,a*=4294967296}return c},n.toString=function(c){if(c=c||10,c<2||36<c)throw Error("radix out of range: "+c);if(N(this))return"0";if(S(this))return"-"+x(this).toString(c);const a=g(Math.pow(c,6));var l=this;let d="";for(;;){const f=ct(l,a).g;l=J(l,f.j(a));let m=((l.g.length>0?l.g[0]:l.h)>>>0).toString(c);if(l=f,N(l))return m+d;for(;m.length<6;)m="0"+m;d=m+d}},n.i=function(c){return c<0?0:c<this.g.length?this.g[c]:this.h};function N(c){if(c.h!=0)return!1;for(let a=0;a<c.g.length;a++)if(c.g[a]!=0)return!1;return!0}function S(c){return c.h==-1}n.l=function(c){return c=J(this,c),S(c)?-1:N(c)?0:1};function x(c){const a=c.g.length,l=[];for(let d=0;d<a;d++)l[d]=~c.g[d];return new o(l,~c.h).add(T)}n.abs=function(){return S(this)?x(this):this},n.add=function(c){const a=Math.max(this.g.length,c.g.length),l=[];let d=0;for(let f=0;f<=a;f++){let m=d+(this.i(f)&65535)+(c.i(f)&65535),u=(m>>>16)+(this.i(f)>>>16)+(c.i(f)>>>16);d=u>>>16,m&=65535,u&=65535,l[f]=u<<16|m}return new o(l,l[l.length-1]&-2147483648?-1:0)};function J(c,a){return c.add(x(a))}n.j=function(c){if(N(this)||N(c))return b;if(S(this))return S(c)?x(this).j(x(c)):x(x(this).j(c));if(S(c))return x(this.j(x(c)));if(this.l(A)<0&&c.l(A)<0)return g(this.m()*c.m());const a=this.g.length+c.g.length,l=[];for(var d=0;d<2*a;d++)l[d]=0;for(d=0;d<this.g.length;d++)for(let f=0;f<c.g.length;f++){const m=this.i(d)>>>16,u=this.i(d)&65535,ft=c.i(f)>>>16,He=c.i(f)&65535;l[2*d+2*f]+=u*He,Y(l,2*d+2*f),l[2*d+2*f+1]+=m*He,Y(l,2*d+2*f+1),l[2*d+2*f+1]+=u*ft,Y(l,2*d+2*f+1),l[2*d+2*f+2]+=m*ft,Y(l,2*d+2*f+2)}for(c=0;c<a;c++)l[c]=l[2*c+1]<<16|l[2*c];for(c=a;c<2*a;c++)l[c]=0;return new o(l,0)};function Y(c,a){for(;(c[a]&65535)!=c[a];)c[a+1]+=c[a]>>>16,c[a]&=65535,a++}function st(c,a){this.g=c,this.h=a}function ct(c,a){if(N(a))throw Error("division by zero");if(N(c))return new st(b,b);if(S(c))return a=ct(x(c),a),new st(x(a.g),x(a.h));if(S(a))return a=ct(c,x(a)),new st(x(a.g),a.h);if(c.g.length>30){if(S(c)||S(a))throw Error("slowDivide_ only works with positive integers.");for(var l=T,d=a;d.l(c)<=0;)l=At(l),d=At(d);var f=et(l,1),m=et(d,1);for(d=et(d,2),l=et(l,2);!N(d);){var u=m.add(d);u.l(c)<=0&&(f=f.add(l),m=u),d=et(d,1),l=et(l,1)}return a=J(c,f.j(a)),new st(f,a)}for(f=b;c.l(a)>=0;){for(l=Math.max(1,Math.floor(c.m()/a.m())),d=Math.ceil(Math.log(l)/Math.LN2),d=d<=48?1:Math.pow(2,d-48),m=g(l),u=m.j(a);S(u)||u.l(c)>0;)l-=d,m=g(l),u=m.j(a);N(m)&&(m=T),f=f.add(m),c=J(c,u)}return new st(f,c)}n.B=function(c){return ct(this,c).h},n.and=function(c){const a=Math.max(this.g.length,c.g.length),l=[];for(let d=0;d<a;d++)l[d]=this.i(d)&c.i(d);return new o(l,this.h&c.h)},n.or=function(c){const a=Math.max(this.g.length,c.g.length),l=[];for(let d=0;d<a;d++)l[d]=this.i(d)|c.i(d);return new o(l,this.h|c.h)},n.xor=function(c){const a=Math.max(this.g.length,c.g.length),l=[];for(let d=0;d<a;d++)l[d]=this.i(d)^c.i(d);return new o(l,this.h^c.h)};function At(c){const a=c.g.length+1,l=[];for(let d=0;d<a;d++)l[d]=c.i(d)<<1|c.i(d-1)>>>31;return new o(l,c.h)}function et(c,a){const l=a>>5;a%=32;const d=c.g.length-l,f=[];for(let m=0;m<d;m++)f[m]=a>0?c.i(m+l)>>>a|c.i(m+l+1)<<32-a:c.i(m+l);return new o(f,c.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=g,o.fromString=y,Tn=o}).apply(typeof Je<"u"?Je:typeof self<"u"?self:typeof window<"u"?window:{});function C(n,t,e,r){if(e==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof t=="function"?n!==t||!r:!t.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return e==="m"?r:e==="a"?r.call(n):r?r.value:t.get(n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ${constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}$.UNAUTHENTICATED=new $(null),$.GOOGLE_CREDENTIALS=new $("google-credentials-uid"),$.FIRST_PARTY=new $("first-party-uid"),$.MOCK_USER=new $("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wt="13.5.0";function Ir(n){wt=n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tt=new gr("@firebase/firestore");function Jt(n,...t){if(Tt.logLevel<=Se.DEBUG){const e=t.map(Pe);Tt.debug(`Firestore (${wt}): ${n}`,...e)}}function Re(n,...t){if(Tt.logLevel<=Se.ERROR){const e=t.map(Pe);Tt.error(`Firestore (${wt}): ${n}`,...e)}}function In(n,...t){if(Tt.logLevel<=Se.WARN){const e=t.map(Pe);Tt.warn(`Firestore (${wt}): ${n}`,...e)}}function Pe(n){if(typeof n=="string")return n;try{return(function(e){return JSON.stringify(e)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D(n,t,e){let r="Unexpected state";typeof t=="string"?r=t:e=t,wn(n,r,e)}function wn(n,t,e){let r=`FIRESTORE (${wt}) INTERNAL ASSERTION FAILED: ${t} (ID: ${n.toString(16)})`;if(e!==void 0)try{r+=" CONTEXT: "+JSON.stringify(e)}catch{r+=" CONTEXT: "+e}throw Re(r),new Error(r)}function G(n,t,e,r){let i="Unexpected state";typeof e=="string"?i=e:r=e,n||wn(t,i,r)}function Lt(n,t){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable"};class w extends pr{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vn{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class wr{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e($.UNAUTHENTICATED))}shutdown(){}}class Vr{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}}class Ar{constructor(t){this.auth=null,t.onInit(e=>{this.auth=e})}getToken(){return this.auth?this.auth.getToken().then(t=>t?(G(typeof t.accessToken=="string",42297,{fe:t}),new Vn(t.accessToken,new $(this.auth.getUid()))):null):Promise.resolve(null)}invalidateToken(){}start(t,e){}shutdown(){}}class vr{constructor(t,e,r){this.he=t,this.de=e,this.me=r,this.type="FirstParty",this.user=$.FIRST_PARTY,this.Ee=new Map}Ve(){return this.me?this.me():null}get headers(){this.Ee.set("X-Goog-AuthUser",this.he);const t=this.Ve();return t&&this.Ee.set("Authorization",t),this.de&&this.Ee.set("X-Goog-Iam-Authorization-Token",this.de),this.Ee}}class Nr{constructor(t,e,r){this.he=t,this.de=e,this.me=r}getToken(){return Promise.resolve(new vr(this.he,this.de,this.me))}start(t,e){t.enqueueRetryable(()=>e($.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Ye{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class xr{constructor(t,e){this.Te=e,this.appCheck=null,this.Ie=null,yr(t)&&t.settings.appCheckToken&&(this.Ie=t.settings.appCheckToken),e.onInit(r=>{this.appCheck=r})}getToken(){return this.Ie?Promise.resolve(new Ye(this.Ie)):this.appCheck?this.appCheck.getToken().then(t=>t?(G(typeof t.token=="string",3470,{tokenResult:t}),new Ye(t.token)):null):Promise.resolve(null)}invalidateToken(){}start(t,e){}shutdown(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr{constructor(t,e,r,i,s,o,h,p,g,y,b,T,A){this.databaseId=t,this.appId=e,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=h,this.longPollingOptions=p,this.useFetchStreams=g,this.isUsingEmulator=y,this.apiKey=b,this._customHeaders=T,this.grpcFlowControlWindow=A}}const we="(default)";class Rt{constructor(t,e){this.projectId=t,this.database=e||we}static empty(){return new Rt("","")}get isDefaultDatabase(){return this.database===we}isEqual(t){return t instanceof Rt&&t.projectId===this.projectId&&t.database===this.database}}function Rr(n,t){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new w(_.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Rt(n.options.projectId,t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pr(n){const t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let r=0;r<n;r++)e[r]=Math.floor(256*Math.random());return e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dr{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=Pr(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<e&&(r+=t.charAt(i[s]%62))}return r}}function P(n,t){return n<t?-1:n>t?1:0}function Pt(n,t){const e=Math.min(n.length,t.length);for(let r=0;r<e;r++){const i=n.charAt(r),s=t.charAt(r);if(i!==s)return be(i)===be(s)?P(i,s):be(i)?1:-1}return P(n.length,t.length)}const kr=55296,Fr=57343;function be(n){const t=n.charCodeAt(0);return t>=kr&&t<=Fr}function An(n,t,e){return n.length===t.length&&n.every((r,i)=>e(r,t[i]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xe="__name__";class X{constructor(t,e,r){e===void 0?e=0:e>t.length&&D(637,{offset:e,range:t.length}),r===void 0?r=t.length-e:r>t.length-e&&D(1746,{length:r,range:t.length-e}),this.segments=t,this.offset=e,this.len=r}get length(){return this.len}isEqual(t){return X.comparator(this,t)===0}child(t){const e=this.segments.slice(this.offset,this.limit());return t instanceof X?t.forEach(r=>{e.push(r)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,r=this.limit();e<r;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){const r=Math.min(t.length,e.length);for(let i=0;i<r;i++){const s=X.compareSegments(t.get(i),e.get(i));if(s!==0)return s}return P(t.length,e.length)}static compareSegments(t,e){const r=X.isNumericId(t),i=X.isNumericId(e);return r&&!i?-1:!r&&i?1:r&&i?X.extractNumericId(t).compare(X.extractNumericId(e)):Pt(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return Tn.fromString(t.substring(4,t.length-2))}}class F extends X{construct(t,e,r){return new F(t,e,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const e=[];for(const r of t){if(r.indexOf("//")>=0)throw new w(_.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);e.push(...r.split("/").filter(i=>i.length>0))}return new F(e)}static emptyPath(){return new F([])}}const Or=/^[_a-zA-Z][_a-zA-Z0-9]*$/;let at=class _t extends X{construct(t,e,r){return new _t(t,e,r)}static isValidIdentifier(t){return Or.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),_t.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Xe}static keyField(){return new _t([Xe])}static fromServerFormat(t){const e=[];let r="",i=0;const s=()=>{if(r.length===0)throw new w(_.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(r),r=""};let o=!1;for(;i<t.length;){const h=t[i];if(h==="\\"){if(i+1===t.length)throw new w(_.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const p=t[i+1];if(p!=="\\"&&p!=="."&&p!=="`")throw new w(_.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=p,i+=2}else h==="`"?(o=!o,i++):h!=="."||o?(r+=h,i++):(s(),i++)}if(s(),o)throw new w(_.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new _t(e)}static emptyPath(){return new _t([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j{constructor(t){this.path=t}static fromPath(t){return new j(F.fromString(t))}static fromName(t){return new j(F.fromString(t).popFirst(5))}static empty(){return new j(F.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&F.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return F.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new j(new F(t.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vn(n,t,e){if(!e)throw new w(_.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${t}.`)}function Ze(n){if(!j.isDocumentKey(n))throw new w(_.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Qe(n){if(j.isDocumentKey(n))throw new w(_.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Nn(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function De(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const t=(function(r){return r.constructor?r.constructor.name:null})(n);return t?`a custom ${t} object`:"an object"}}return typeof n=="function"?"a function":D(12329,{type:typeof n})}function yt(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new w(_.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const e=De(n);throw new w(_.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xn(n){const t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let zt=null;function Cr(){return zt===null?zt=(function(){return 268435456+Math.round(2147483648*Math.random())})():zt++,"0x"+zt.toString(16)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ur(n){return n==null}function Yt(n){return n===0&&1/n==-1/0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ee="RestConnection",Lr={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class Mr{get Ae(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const e=t.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Re=e+"://"+t.host,this.Pe=`projects/${r}/databases/${i}`,this.ye=this.databaseId.database===we?`project_id=${r}`:`project_id=${r}&database_id=${i}`}be(t,e,r,i,s){const o=Cr(),h=this.we(t,e.toUriEncodedString());Jt(Ee,`Sending RPC '${t}' ${o}:`,h,r);const p={"google-cloud-resource-prefix":this.Pe,"x-goog-request-params":this.ye};this.ge(p,i,s);const{host:g}=new URL(h),y=En(g);return this.Fe(t,h,p,r,y).then(b=>(Jt(Ee,`Received RPC '${t}' ${o}: `,b),b),b=>{throw In(Ee,`RPC '${t}' ${o} failed with error: `,b,"url: ",h,"request:",r),b})}ve(t,e,r,i,s,o){return this.be(t,e,r,i,s)}ge(t,e,r){if(t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+wt})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach((i,s)=>t[s]=i),r&&r.headers.forEach((i,s)=>t[s]=i),this.databaseInfo._customHeaders)for(const i of Object.keys(this.databaseInfo._customHeaders))t[i]=this.databaseInfo._customHeaders[i]}we(t,e){const r=Lr[t];let i=`${this.Re}/v1/${e}:${r}`;return this.databaseInfo.apiKey&&(i=`${i}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),i}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tn,V,O,Et,Ve,Kt,Bt,vt;function en(n){if(n===void 0)return Re("RPC_ERROR","HTTP error has no status"),_.UNKNOWN;switch(n){case 200:return _.OK;case 400:return _.FAILED_PRECONDITION;case 401:return _.UNAUTHENTICATED;case 403:return _.PERMISSION_DENIED;case 404:return _.NOT_FOUND;case 409:return _.ABORTED;case 416:return _.OUT_OF_RANGE;case 429:return _.RESOURCE_EXHAUSTED;case 499:return _.CANCELLED;case 500:return _.UNKNOWN;case 501:return _.UNIMPLEMENTED;case 503:return _.UNAVAILABLE;case 504:return _.DEADLINE_EXCEEDED;default:return n>=200&&n<300?_.OK:n>=400&&n<500?_.FAILED_PRECONDITION:n>=500&&n<600?_.INTERNAL:_.UNKNOWN}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(V=tn||(tn={}))[V.OK=0]="OK",V[V.CANCELLED=1]="CANCELLED",V[V.UNKNOWN=2]="UNKNOWN",V[V.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",V[V.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",V[V.NOT_FOUND=5]="NOT_FOUND",V[V.ALREADY_EXISTS=6]="ALREADY_EXISTS",V[V.PERMISSION_DENIED=7]="PERMISSION_DENIED",V[V.UNAUTHENTICATED=16]="UNAUTHENTICATED",V[V.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",V[V.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",V[V.ABORTED=10]="ABORTED",V[V.OUT_OF_RANGE=11]="OUT_OF_RANGE",V[V.UNIMPLEMENTED=12]="UNIMPLEMENTED",V[V.INTERNAL=13]="INTERNAL",V[V.UNAVAILABLE=14]="UNAVAILABLE",V[V.DATA_LOSS=15]="DATA_LOSS";class jr extends Mr{xe(t,e){throw new Error("Not supported by FetchConnection")}async Fe(t,e,r,i,s){var p;const o=JSON.stringify(i);let h;try{const g={method:"POST",headers:r,body:o};s&&(g.credentials="include"),h=await fetch(e,g)}catch(g){const y=g,b=y==null?void 0:y.message,T=y!=null&&y.cause?String(y.cause):void 0,A=(b&&T?`${b} (${T})`:b??T)??(y==null?void 0:y.statusText)??String(g);throw new w(en(y==null?void 0:y.status),`Request failed with error: ${A}`)}if(!h.ok){let g=await h.json();Array.isArray(g)&&(g=g[0]);const y=(p=g==null?void 0:g.error)==null?void 0:p.message;throw new w(en(h.status),`Request failed with error: ${y??h.statusText}`)}return h.json()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $r extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W{constructor(t){this.binaryString=t}static fromBase64String(t){const e=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new $r("Invalid base64 string: "+s):s}})(t);return new W(e)}static fromUint8Array(t){const e=(function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s})(t);return new W(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(e){return btoa(e)})(this.binaryString)}toUint8Array(){return(function(e){const r=new Uint8Array(e.length);for(let i=0;i<e.length;i++)r[i]=e.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return P(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}function Dt(n){let t=0;for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function Mt(n,t){for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}W.EMPTY_BYTE_STRING=new W("");/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I{constructor(){this.exponent=0,this.De=0n,this.Ne=0n,this.Se=new Array(4).fill(0n),this.Ce=new Array(6).fill(0n),this.Be=new Array(6).fill(0n),this.Qe=new Array(6).fill(0n),this.Oe=new Array(12).fill(0n)}static Me(t,e){let r=new I;return r.parse(t,e),r}parse(t,e){e+=t.length-1,this.exponent=0,this.De=0n,this.Ne=0n;let r=this.Qe,i=this.qe(t,r);if(i==0&&this.isEmpty(r)||(e+=i)<I.Le)return;if(e>I.Ue)return void(this.exponent=Number(I.$e));let s=this.ke(e,r);this.je(e,s,r)}qe(t,e){for(let s=0;s<6;s++)e[s]=0n;let r=0;for(;r<t.length&&t[r]==0;)r+=1;if(r==t.length)return 0;let i=-r;if(t.length-r>I.Ke){let s=t[I.Ke]>=5,o=new Array(I.Ke).fill(0);for(let h=0;h<I.Ke;h++)o[h]=t[h+r];s&&(i+=this.ze(o)),t=o,r=0}for(let s=t.length-1;s>=r;s--)e[0]|=BigInt(t[s])<<32n,this.We(e);return i}We(t){let e=t.length;for(let r=0;r<e;r++){let i=t[r]%10n;t[r]=t[r]/10n,r+1<e&&(t[r+1]+=i<<32n)}}isEmpty(t){for(let e=0;e<t.length;e++)if(t[e]!=0n)return!1;return!0}ze(t){for(let e=t.length-1;e>=0;e--){if(t[e]!=9)return t[e]=t[e]+1,0;t[e]=0}return t[0]=1,1}ke(t,e){let r=e[0]<<31n|e[1]>>1n,i=Number(r)/I.Ge;return Math.floor(Number(t)*I.Je+this.log2(i))}log2(t){return I.He*Math.log(t)}je(t,e,r){let i=this.Se;this.Ye(-e,i);let s=this.Oe;this.Xe(r,i,s),this.Ze(s),BigInt(i[0])!=BigInt(-t)&&this.Ze(s),e+=this.et(s),(e+=I.tt)<=0||(e+=this.rt(s),BigInt(e)>=I.$e?this.exponent=Number(I.$e):(this.exponent=Number(e),this.De=(s[0]<<32n)+s[1]&0xffffffffffffffffn,this.Ne=(s[2]<<32n)+s[3]&0xffffffffffffffffn))}Ye(t,e){if(t==0)return void this.nt(I.it[0],e);let r=I.it;t<0&&(t=-t,r=I.st);let i=I.ot,s=32,o=!0;for(;t>0;)t>=i&&(o?(this.nt(r[s],e),o=!1):this.ut(e,r[s],e),t-=i),s-=1,i*=.5}nt(t,e){for(let r=0;r<e.length;r++)e[r]=t[r]}ut(t,e,r){this._t(t,e,this.Oe);let i=this.ct(this.Oe);this.lt(this.Oe,r),r[0]=t[0]+e[0]+BigInt(i)}_t(t,e,r){for(let i=0;i<r.length;i++)r[i]=0n;this.ft(t,this.Ce),this.ft(e,this.Be);for(let i=5;i>=0;i--)for(let s=5;s>=0;s--){let o=this.Ce[i]*this.Be[s];r[s+i+1]=r[s+i+1]+(o&I.ht)&0xffffffffffffffffn,r[s+i]=r[s+i]+(o>>32n)&0xffffffffffffffffn}for(let i=11;i>=1;i--)r[i-1]=r[i-1]+(r[i]>>32n)&0xffffffffffffffffn,r[i]&=I.ht}ct(t){let e=0;for(;this.dt(t);)this.Ze(t),e-=1;return e}dt(t){if(t[0]<0x19999999n)return!0;if(t[0]>0x19999999n)return!1;for(let e=1;e<t.length;e++){if(t[e]<0x99999999n)return!0;if(t[e]>0x99999999n)return!1}return!1}Xe(t,e,r){for(let o=0;o<r.length;o++)r[o]=0n;let i=this.Be;this.ft(e,i);let s=t.length;for(let o=s-1;o>=0;o--)for(let h=s-1;h>=0;h--){let p=t[o]*i[h];r[h+o+1]=r[h+o+1]+(p&I.ht)&0xffffffffffffffffn,r[h+o]=r[h+o]+(p>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)r[o-1]=r[o-1]+(r[o]>>32n)&0xffffffffffffffffn,r[o]&=I.ht}Ze(t){let e=t.length-1;t[0]&=I.ht,t[e]*=10n;for(let r=e-1;r>=0;r--)t[r]=10n*t[r]+(t[r+1]>>32n)&0xffffffffffffffffn,t[r+1]&=I.ht}et(t){let e=31-I.Et(t[0]);return e!=0&&this.Vt(t,e),e}rt(t){return this.Tt(t,5,100n),this.Tt(t,4,0x80000000n),(t[0]&I.It<<1n)!=0n?(this.Vt(t,1),1):0}lt(t,e){e[1]=(t[0]<<32n)+t[1],e[2]=(t[2]<<32n)+t[3],e[3]=(t[4]<<32n)+t[5]}ft(t,e){e[0]=t[1]>>32n,e[1]=t[1]&I.ht,e[2]=t[2]>>32n,e[3]=t[2]&I.ht,e[4]=t[3]>>32n,e[5]=t[3]&I.ht}Vt(t,e){let r=t.length-1,i=BigInt(32-Math.abs(e));if(e>0){let s=BigInt(e);for(let o=r+1-1;o>=1;o--)t[o]=t[o]>>s|t[o-1]<<i&I.ht;t[0]=t[0]>>s}else if(e<0){let s=BigInt(-e);t[0]=0xffffffffffffffffn&(t[0]<<s|t[1]>>i);for(let o=1;o<r;o++)t[o]=0xffffffffffffffffn&(t[o]<<s&I.ht|t[o+1]>>i);t[r]=t[r]<<s&I.ht}}Tt(t,e,r){let i=e;t[i]=t[i]+r&0xffffffffffffffffn;for(let s=i+1-1;s>=1&&(t[s]&I.It)!=0n;s--)t[s]&=I.ht,t[s-1]+=1n}static Et(t){let e=Number(t>>32n);return e==0?32+Math.clz32(Number(BigInt.asUintN(32,t))):Math.clz32(e)}}I.Ke=59,I.Ue=646456993,I.Le=-646457032,I.Ge=0xccccccccccccd00,I.At=0x8000000000000000n,I.ot=2147483648,I.ht=0x00000000ffffffffn,I.It=0xffffffff00000000n,I.Je=Math.log(10)/Math.log(2),I.He=1/Math.log(2),I.tt=2147483647,I.$e=0xffffffffn,I.it=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],I.st=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];class E{constructor(t,e,r,i){this.negative=t,this.Rt=e,this.De=r,this.Ne=i}exponent(){return this.Rt-I.tt}Pt(){return this.Rt===0&&this.De===0n&&this.Ne===0n}yt(){return this.Rt===C(E,O,"f",Et)&&this.De===0n&&this.Ne===0n}isNaN(){return this.Rt===C(E,O,"f",Et)&&!(this.De===0n&&this.Ne===0n)}compareTo(t){if(this.isNaN())return t.isNaN()?0:1;if(t.isNaN())return-1;let e,r;if(this.negative){if(!t.negative)return-1;e=1,r=-1}else{if(t.negative)return 1;e=-1,r=1}return this.Rt<t.Rt?e:this.Rt>t.Rt?r:this.De<t.De?e:this.De>t.De?r:this.Ne<t.Ne?e:this.Ne>t.Ne?r:0}debug(){return(this.negative?"+":"-")+C(E,O,"m",Ve).call(E,this.De)+C(E,O,"m",Ve).call(E,this.Ne)+"*2^"+this.exponent()}static fromNumber(t){if(isNaN(t))return E.NaN;if(!isFinite(t))return t<0?E.bt:E.wt;if(t===0)return Math.sign(1/t)>0?E.gt:E.Ft;const e=new DataView(new ArrayBuffer(8));e.setFloat64(0,t);const r=e.getBigUint64(0);let i=BigInt.asUintN(64,r<<12n),s=2047&Number(r>>52n);if(s===0){const o=I.Et(i);i=o<63?i<<BigInt(o+1):0n,s=-o}return new E(t<0,C(E,O,"m",vt).call(E,s-1023),i,0n)}static fromString(t){if(t==="NaN")return E.NaN;if(t==="-Infinity")return E.bt;if(t==="Infinity"||t==="+Infinity")return E.wt;const e=new Array(t.length).fill(0);let r=0,i=0,s=0,o=!1;for(t[r]==="-"?(o=!0,r++):t[r]==="+"&&r++;C(E,O,"m",Kt).call(E,t,r);)e[i++]=C(E,O,"m",Bt).call(E,t,r++);if(t[r]==="."){const p=++r;for(;C(E,O,"m",Kt).call(E,t,r);)e[i++]=C(E,O,"m",Bt).call(E,t,r++);s=p-r}if(t[r]==="e"||t[r]==="E"){let p=0;r++;let g=1;t[r]==="-"?(g=-1,r++):t[r]==="+"&&r++;const y=r;for(;C(E,O,"m",Kt).call(E,t,r);)if(p=10*p+C(E,O,"m",Bt).call(E,t,r++),r-y>9)throw new Error("Exponent too large "+t);if(r===y)throw new Error("Invalid number "+t);s+=p*g}if(i===0||r!==t.length)throw new Error("Invalid number "+t);const h=I.Me(e.slice(0,i),s);return new E(o,h.exponent,h.De,h.Ne)}}O=E,Ve=function(t){return t.toString(16).padStart(16,"0")},Kt=function(t,e){const r=t.codePointAt(e);return r!==void 0&&r>=48&&r<=57},Bt=function(t,e){return t.codePointAt(e)-48},vt=function(t){return t+I.tt},Et={value:Number(I.$e)},E.gt=new E(!1,0,0n,0n),E.Ft=new E(!0,0,0n,0n),E.NaN=new E(!1,C(E,O,"f",Et),1n<<63n,0n),E.bt=new E(!0,C(E,O,"f",Et),0n,0n),E.wt=new E(!1,C(E,O,"f",Et),0n,0n),new E(!0,C(E,O,"m",vt).call(E,63),0n,0n),new E(!1,C(E,O,"m",vt).call(E,0),0n,0n),new E(!0,C(E,O,"m",vt).call(E,0),0n,0n);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zr=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function dt(n){if(G(!!n,39018),typeof n=="string"){let t=0;const e=zr.exec(n);if(G(!!e,46558,{timestamp:n}),e[1]){let i=e[1];i=(i+"000000000").substr(0,9),t=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:M(n.seconds),nanos:M(n.nanos)}}function M(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Xt(n){return typeof n=="string"?W.fromBase64String(n):W.fromUint8Array(n)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K(n,t){const e={typeString:n};return t&&(e.value=t),e}function jt(n,t){if(!Nn(n))throw new w(_.INVALID_ARGUMENT,"JSON must be an object");let e;for(const r in t)if(t[r]){const i=t[r].typeString,s="value"in t[r]?{value:t[r].value}:void 0,o=t[r].optional;if(!(r in n)){if(o)continue;e=`JSON missing required field: '${r}'`;break}const h=n[r];if(i&&typeof h!==i){e=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&h!==s.value){e=`Expected '${r}' field to equal '${s.value}'`;break}}if(e)throw new w(_.INVALID_ARGUMENT,e);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nn=-62135596800,rn=1e6;class R{static now(){return R.fromMillis(Date.now())}static fromDate(t){return R.fromMillis(t.getTime())}static fromMillis(t){const e=Math.floor(t/1e3),r=Math.floor((t-1e3*e)*rn);return new R(e,r)}static fromInstant(t){if(!t||typeof t.vt!="bigint")throw new w(_.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return R._fromEpochNanoseconds(t.vt)}static _fromEpochNanoseconds(t){let e,r;if(t>=0n)e=Number(t/1000000000n),r=Number(t%1000000000n);else{const i=t%1000000000n;i===0n?(e=Number(t/1000000000n),r=0):(e=Number(t/1000000000n-1n),r=Number(i+1000000000n))}return new R(e,r)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new w(_.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new w(_.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<nn)throw new w(_.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new w(_.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/rn}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new w(_.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");const t=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(t)}_compareTo(t){return this.seconds===t.seconds?P(this.nanoseconds,t.nanoseconds):P(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:R._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if(jt(t,R._jsonSchema))return new R(t.seconds,t.nanoseconds)}valueOf(){const t=this.seconds-nn;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}R._jsonSchemaVersion="firestore/timestamp/1.0",R._jsonSchema={type:K("string",R._jsonSchemaVersion),seconds:K("number"),nanoseconds:K("number")};function qr(n){var e,r;return((r=(((e=n==null?void 0:n.mapValue)==null?void 0:e.fields)||{}).__type__)==null?void 0:r.stringValue)==="server_timestamp"}function Sn(n){const t=n.mapValue.fields.__previous_value__;return qr(t)?Sn(t):t}function kt(n){const t=dt(n.mapValue.fields.__local_write_time__.timestampValue);return new R(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rn="__type__",Pn="__vector__",Zt="value",Gr="server_timestamp",Dn="__min__",ke="__max__",ot="__regex__",Qt="pattern",te="options",Ft="__oid__",$t="__int__",It="__decimal128__",ht="__request_timestamp__",ee="seconds",ne="increment",ce="__binary__",qt={};var v,B;(B=v||(v={})).xt="regexValue",B.Dt="bsonObjectIdValue",B.Nt="int32Value",B.St="decimal128Value",B.Ct="bsonTimestampValue",B.Bt="bsonBinaryValue",B.Qt="minKeyValue",B.Ot="maxKeyValue",B.Mt="maxValue",B.qt="vectorValue",B.Lt="serverTimestampValue",B.Ut="regularMapValue";const sn={[Pn]:v.qt,[ke]:v.Mt,[Gr]:v.Lt},kn={[ot]:v.xt,[Ft]:v.Dt,[$t]:v.Nt,[It]:v.St,[ht]:v.Ct,[ce]:v.Bt,[Dn]:v.Qt,[ke]:v.Ot};function mt(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return D(28295,{value:n});switch((function(r){var o,h;if(!((o=r.mapValue)!=null&&o.fields))return v.Ut;const i=r.mapValue.fields,s=(h=i[Rn])==null?void 0:h.stringValue;if(s&&sn[s])return sn[s];if(Dt(i)===1){const p=Object.keys(i);return kn[p[0]]??v.Ut}return v.Ut})(n)){case v.Lt:return 6;case v.Mt:return 9007199254740991;case v.qt:return 14;case v.xt:return 12;case v.Dt:return 10;case v.Nt:case v.St:return 3;case v.Ct:return 5;case v.Bt:return 8;case v.Qt:return 1;case v.Ot:return 16;default:return 15}}function re(n,t,e){if(n===t)return!0;const r=mt(n);if(r!==mt(t))return!1;switch(r){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===t.booleanValue;case 6:return kt(n).isEqual(kt(t));case 4:return(function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;const h=dt(s.timestampValue),p=dt(o.timestampValue);return h.seconds===p.seconds&&h.nanos===p.nanos})(n,t);case 7:return n.stringValue===t.stringValue;case 8:return(function(s,o){return Un(s,o)===0})(n,t);case 9:return n.referenceValue===t.referenceValue;case 11:return(function(s,o){return M(s.geoPointValue.latitude)===M(o.geoPointValue.latitude)&&M(s.geoPointValue.longitude)===M(o.geoPointValue.longitude)})(n,t);case 3:return(function(s,o,h){if(pt(s)&&pt(o))return On(s,o)===0;if("integerValue"in s&&"integerValue"in o||se(s)&&se(o))return Ct(s)===Ct(o);let p,g;return!("doubleValue"in s)||!("doubleValue"in o)?!1:(p=M(s.doubleValue),g=M(o.doubleValue),p===g?Yt(p)===Yt(g):!!(h===void 0||h.kt)&&isNaN(p)&&isNaN(g))})(n,t,e);case 13:return An(n.arrayValue.values||[],t.arrayValue.values||[],(i,s)=>re(i,s,e));case 14:case 15:return(function(s,o,h){const p=s.mapValue.fields||{},g=o.mapValue.fields||{};if(Dt(p)!==Dt(g))return!1;for(const y in p)if(p.hasOwnProperty(y)&&(g[y]===void 0||!re(p[y],g[y],h)))return!1;return!0})(n,t,e);case 5:return Cn(n,t)===0;case 12:return Ln(n,t)===0;case 10:return Mn(n,t)===0;default:return D(52216,{left:n})}}function Ot(n,t){return(n.values||[]).find(e=>re(e,t))!==void 0}function ie(n,t){if(n===t)return 0;const e=mt(n),r=mt(t);if(e!==r)return P(e,r);switch(e){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return P(n.booleanValue,t.booleanValue);case 3:return Ae(n,t);case 4:return an(n.timestampValue,t.timestampValue);case 6:return an(kt(n),kt(t));case 7:return Pt(n.stringValue,t.stringValue);case 8:return Un(n,t);case 9:return(function(s,o){const h=s.split("/"),p=o.split("/");for(let g=0;g<h.length&&g<p.length;g++){const y=P(h[g],p[g]);if(y!==0)return y}return P(h.length,p.length)})(n.referenceValue,t.referenceValue);case 11:return(function(s,o){const h=P(M(s.latitude),M(o.latitude));return h!==0?h:P(M(s.longitude),M(o.longitude))})(n.geoPointValue,t.geoPointValue);case 13:return un(n.arrayValue,t.arrayValue);case 14:return(function(s,o){var T,A,N,S;const h=s.fields||{},p=o.fields||{},g=(T=h[Zt])==null?void 0:T.arrayValue,y=(A=p[Zt])==null?void 0:A.arrayValue,b=P(((N=g==null?void 0:g.values)==null?void 0:N.length)||0,((S=y==null?void 0:y.values)==null?void 0:S.length)||0);return b!==0?b:un(g,y)})(n.mapValue,t.mapValue);case 15:return(function(s,o){if(s===qt&&o===qt)return 0;if(s===qt)return 1;if(o===qt)return-1;const h=s.fields||{},p=Object.keys(h),g=o.fields||{},y=Object.keys(g);p.sort(),y.sort();for(let b=0;b<p.length&&b<y.length;++b){const T=Pt(p[b],y[b]);if(T!==0)return T;const A=ie(h[p[b]],g[y[b]]);if(A!==0)return A}return P(p.length,y.length)})(n.mapValue,t.mapValue);case 5:return Cn(n,t);case 12:return Ln(n,t);case 10:return Mn(n,t);default:throw D(23264,{jt:e})}}function Ct(n){let t;return t=se(n)?n.mapValue.fields[$t].integerValue:n.integerValue||n.doubleValue,M(t)}function Fn(n){return n.mapValue.fields[It].stringValue}function Ae(n,t){if(pt(n)||pt(t))return On(n,t);const e=Ct(n),r=Ct(t);return isNaN(e)?isNaN(r)?0:-1:isNaN(r)?1:P(e,r)}function On(n,t){const e=on(n),r=on(t);return e.Pt()&&r.Pt()?0:e.isNaN()?r.isNaN()?0:-1:r.isNaN()?1:e.compareTo(r)}function on(n){return pt(n)?E.fromString(Fn(n)):E.fromNumber(Ct(n))}function an(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return P(n,t);const e=dt(n),r=dt(t),i=P(e.seconds,r.seconds);return i!==0?i:P(e.nanos,r.nanos)}function un(n,t){const e=n.values||[],r=t.values||[];for(let i=0;i<e.length&&i<r.length;++i){const s=ie(e[i],r[i]);if(s!==void 0&&s!==0)return s}return P(e.length,r.length)}function Cn(n,t){var h,p,g,y,b,T,A,N,S,x,J,Y;const e=(g=(p=(h=n.mapValue.fields)==null?void 0:h[ht].mapValue)==null?void 0:p.fields)==null?void 0:g[ee],r=(T=(b=(y=t.mapValue.fields)==null?void 0:y[ht].mapValue)==null?void 0:b.fields)==null?void 0:T[ee],i=(S=(N=(A=n.mapValue.fields)==null?void 0:A[ht].mapValue)==null?void 0:N.fields)==null?void 0:S[ne],s=(Y=(J=(x=t.mapValue.fields)==null?void 0:x[ht].mapValue)==null?void 0:J.fields)==null?void 0:Y[ne],o=Ae(e,r);return o!==0?o:Ae(i,s)}function ln(n){var h;if("bytesValue"in n)return{subtype:0,bytes:Xt(n.bytesValue)};const t=(h=n.mapValue)==null?void 0:h.fields,e=t==null?void 0:t[ce],r=e==null?void 0:e.bytesValue;if(!r)throw new Error("Received incorrect value for BsonBinaryData");const i=Xt(r).toUint8Array();if(i.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");const s=i[0],o=i.slice(1);return{subtype:s,bytes:W.fromUint8Array(o)}}function Un(n,t){const e=ln(n),r=ln(t);return e.subtype!==r.subtype?e.subtype<r.subtype?-1:1:e.bytes.compareTo(r.bytes)}function Ln(n,t){var g,y,b,T,A,N,S,x,J,Y,st,ct,At,et,c,a;const e=n.mapValue.fields,r=((T=(b=(y=(g=e==null?void 0:e[ot])==null?void 0:g.mapValue)==null?void 0:y.fields)==null?void 0:b[Qt])==null?void 0:T.stringValue)??"",i=((x=(S=(N=(A=e==null?void 0:e[ot])==null?void 0:A.mapValue)==null?void 0:N.fields)==null?void 0:S[te])==null?void 0:x.stringValue)??"",s=t.mapValue.fields,o=((ct=(st=(Y=(J=s==null?void 0:s[ot])==null?void 0:J.mapValue)==null?void 0:Y.fields)==null?void 0:st[Qt])==null?void 0:ct.stringValue)??"",h=((a=(c=(et=(At=s==null?void 0:s[ot])==null?void 0:At.mapValue)==null?void 0:et.fields)==null?void 0:c[te])==null?void 0:a.stringValue)??"",p=Pt(r,o);return p!==0?p:P(i,h)}function Mn(n,t){var e,r,i,s;return Pt(((r=(e=n.mapValue.fields)==null?void 0:e[Ft])==null?void 0:r.stringValue)??"",((s=(i=t.mapValue.fields)==null?void 0:i[Ft])==null?void 0:s.stringValue)??"")}function pt(n){var e;if(!((e=n.mapValue)!=null&&e.fields))return!1;const t=n.mapValue.fields;return Dt(t)===1&&t[It]&&!!t[It].stringValue}function se(n){var e,r;if(!((e=n.mapValue)!=null&&e.fields))return!1;const t=n.mapValue.fields;return Dt(t)===1&&((r=t[$t])==null?void 0:r.integerValue)!==void 0}function jn(n){return!!n&&"arrayValue"in n}function cn(n){return!!n&&"nullValue"in n}function fn(n){return!(!(function(e){return!!e&&"doubleValue"in e})(n)||!isNaN(Number(n.doubleValue)))||!(!pt(n)||Fn(n)!=="NaN")}function Te(n){return!!n&&"mapValue"in n}function Nt(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){const t={mapValue:{fields:{}}};return Mt(n.mapValue.fields,(e,r)=>t.mapValue.fields[e]=Nt(r)),t}if(n.arrayValue){const t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=Nt(n.arrayValue.values[e]);return t}return{...n}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Set(Object.values(kn));class hn{constructor(t,e){this.position=t,this.inclusive=e}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $n{}class tt extends $n{constructor(t,e,r){super(),this.field=t,this.op=e,this.value=r}static create(t,e,r){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,r):new Kr(t,e,r):e==="array-contains"?new Hr(t,r):e==="in"?new Jr(t,r):e==="not-in"?new Yr(t,r):e==="array-contains-any"?new Xr(t,r):new tt(t,e,r)}static createKeyFieldInFilter(t,e,r){return e==="in"?new Br(t,r):new Wr(t,r)}matches(t){const e=t.data.field(this.field);return this.op==="!="?e!==null&&e.nullValue===void 0&&this.matchesComparison(ie(e,this.value)):e!==null&&mt(this.value)===mt(e)&&this.matchesComparison(ie(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return D(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class fe extends $n{constructor(t,e){super(),this.filters=t,this.op=e,this.Kt=null}static create(t,e){return new fe(t,e)}matches(t){return(function(r){return r.op==="and"})(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.Kt!==null||(this.Kt=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.Kt}getFilters(){return Object.assign([],this.filters)}}class Kr extends tt{constructor(t,e,r){super(t,e,r),this.key=j.fromName(r.referenceValue)}matches(t){const e=j.comparator(t.key,this.key);return this.matchesComparison(e)}}class Br extends tt{constructor(t,e){super(t,"in",e),this.keys=zn("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}}class Wr extends tt{constructor(t,e){super(t,"not-in",e),this.keys=zn("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}}function zn(n,t){var e;return(((e=t.arrayValue)==null?void 0:e.values)||[]).map(r=>j.fromName(r.referenceValue))}class Hr extends tt{constructor(t,e){super(t,"array-contains",e)}matches(t){const e=t.data.field(this.field);return jn(e)&&Ot(e.arrayValue,this.value)}}class Jr extends tt{constructor(t,e){super(t,"in",e)}matches(t){const e=t.data.field(this.field);return e!==null&&Ot(this.value.arrayValue,e)}}class Yr extends tt{constructor(t,e){super(t,"not-in",e)}matches(t){if(Ot(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const e=t.data.field(this.field);return e!==null&&e.nullValue===void 0&&!Ot(this.value.arrayValue,e)}}class Xr extends tt{constructor(t,e){super(t,"array-contains-any",e)}matches(t){const e=t.data.field(this.field);return!(!jn(e)||!e.arrayValue.values)&&e.arrayValue.values.some(r=>Ot(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ve{constructor(t,e="asc"){this.field=t,this.dir=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{static fromTimestamp(t){return new U(t)}static min(){return new U(new R(0,0))}static max(){return new U(new R(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe{constructor(t,e){this.comparator=t,this.root=e||L.EMPTY}insert(t,e){return new oe(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,L.BLACK,null,null))}remove(t){return new oe(this.comparator,this.root.remove(t,this.comparator).copy(null,null,L.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){const r=this.comparator(t,e.key);if(r===0)return e.value;r<0?e=e.left:r>0&&(e=e.right)}return null}indexOf(t){let e=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(t,r.key);if(i===0)return e+r.left.size;i<0?r=r.left:(e+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,r)=>(t(e,r),!1))}toString(){const t=[];return this.inorderTraversal((e,r)=>(t.push(`${e}:${r}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new Gt(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new Gt(this.root,t,this.comparator,!1)}getReverseIterator(){return new Gt(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new Gt(this.root,t,this.comparator,!0)}}class Gt{constructor(t,e,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!t.isEmpty();)if(s=e?r(t.key,e):1,e&&i&&(s*=-1),s<0)t=this.isReverse?t.left:t.right;else{if(s===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class L{constructor(t,e,r,i,s){this.key=t,this.value=e,this.color=r??L.RED,this.left=i??L.EMPTY,this.right=s??L.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,r,i,s){return new L(t??this.key,e??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,r){let i=this;const s=r(t,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(t,e,r),null):s===0?i.copy(null,e,null,null,null):i.copy(null,null,null,null,i.right.insert(t,e,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return L.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let r,i=this;if(e(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,e),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),e(t,i.key)===0){if(i.right.isEmpty())return L.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,e))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,L.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,L.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw D(43730,{key:this.key,value:this.value});if(this.right.isRed())throw D(14113,{key:this.key,value:this.value});const t=this.left.check();if(t!==this.right.check())throw D(27949);return t+(this.isRed()?0:1)}}L.EMPTY=null,L.RED=!0,L.BLACK=!1;L.EMPTY=new class{constructor(){this.size=0}get key(){throw D(57766)}get value(){throw D(16141)}get color(){throw D(16727)}get left(){throw D(29726)}get right(){throw D(36894)}copy(t,e,r,i,s){return this}insert(t,e,r){return new L(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ut{constructor(t){this.comparator=t,this.data=new oe(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,r)=>(t(e),!1))}forEachInRange(t,e){const r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,t[1])>=0)return;e(i.key)}}forEachWhile(t,e){let r;for(r=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){const e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new dn(this.data.getIterator())}getIteratorFrom(t){return new dn(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(r=>{e=e.add(r)}),e}isEqual(t){if(!(t instanceof Ut)||this.size!==t.size)return!1;const e=this.data.getIterator(),r=t.data.getIterator();for(;e.hasNext();){const i=e.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const t=[];return this.forEach(e=>{t.push(e)}),t}toString(){const t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){const e=new Ut(this.comparator);return e.data=t,e}}class dn{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gt{constructor(t){this.fields=t,t.sort(at.comparator)}static empty(){return new gt([])}unionWith(t){let e=new Ut(at.comparator);for(const r of this.fields)e=e.add(r);for(const r of t)e=e.add(r);return new gt(e.toArray())}covers(t){for(const e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return An(this.fields,t.fields,(e,r)=>e.isEqual(r))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z{constructor(t){this.value=t}static empty(){return new z({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let r=0;r<t.length-1;++r)if(e=(e.mapValue.fields||{})[t.get(r)],!Te(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=Nt(e)}setAll(t){let e=at.emptyPath(),r={},i=[];t.forEach((o,h)=>{if(!e.isImmediateParentOf(h)){const p=this.getFieldsMap(e);this.applyChanges(p,r,i),r={},i=[],e=h.popLast()}o?r[h.lastSegment()]=Nt(o):i.push(h.lastSegment())});const s=this.getFieldsMap(e);this.applyChanges(s,r,i)}delete(t){const e=this.field(t.popLast());Te(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return re(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let r=0;r<t.length;++r){let i=e.mapValue.fields[t.get(r)];Te(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},e.mapValue.fields[t.get(r)]=i),e=i}return e.mapValue.fields}applyChanges(t,e,r){Mt(e,(i,s)=>t[i]=s);for(const i of r)delete t[i]}clone(){return new z(Nt(this.value))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{constructor(t,e,r,i,s,o,h){this.key=t,this.documentType=e,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=h}static newInvalidDocument(t){return new Z(t,0,U.min(),U.min(),U.min(),z.empty(),0)}static newFoundDocument(t,e,r,i){return new Z(t,1,e,U.min(),r,i,0)}static newNoDocument(t,e){return new Z(t,2,e,U.min(),U.min(),z.empty(),0)}static newUnknownDocument(t,e){return new Z(t,3,e,U.min(),U.min(),z.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(U.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=z.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=z.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=U.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof Z&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new Z(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zr{constructor(t,e=null,r=[],i=[],s=null,o=null,h=null){this.path=t,this.collectionGroup=e,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=h,this.zt=null}}function mn(n,t=null,e=[],r=[],i=null,s=null,o=null){return new Zr(n,t,e,r,i,s,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qr{constructor(t,e=null,r=[],i=[],s=null,o="F",h=null,p=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=h,this.endAt=p,this.Wt=null,this.Gt=null,this.Jt=null,this.startAt,this.endAt}}function ti(n){const t=Lt(n);if(t.Wt===null){t.Wt=[];const e=new Set;for(const s of t.explicitOrderBy)t.Wt.push(s),e.add(s.field.canonicalString());const r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(o){let h=new Ut(at.comparator);return o.filters.forEach(p=>{p.getFlattenedFilters().forEach(g=>{g.isInequality()&&(h=h.add(g.field))})}),h})(t).forEach(s=>{e.has(s.canonicalString())||s.isKeyField()||t.Wt.push(new ve(s,r))}),e.has(at.keyField().canonicalString())||t.Wt.push(new ve(at.keyField(),r))}return t.Wt}function ei(n){const t=Lt(n);return t.Gt||(t.Gt=ni(t,ti(n))),t.Gt}function ni(n,t){if(n.limitType==="F")return mn(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map(i=>{const s=i.dir==="desc"?"asc":"desc";return new ve(i.field,s)});const e=n.endAt?new hn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new hn(n.startAt.position,n.startAt.inclusive):null;return mn(n.path,n.collectionGroup,t,n.filters,n.limit,e,r)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qn(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Yt(t)?"-0":t}}function Wt(n){return{integerValue:""+n}}function ri(n,t,e){return(function(i){return typeof i=="number"&&Number.isInteger(i)&&!Yt(i)&&i<=Number.MAX_SAFE_INTEGER&&i>=Number.MIN_SAFE_INTEGER})(t)?Wt(t):qn(n,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{constructor(){this._=void 0}}class ii extends he{}class si extends he{constructor(t){super(),this.elements=t}}class oi extends he{constructor(t){super(),this.elements=t}}class Fe extends he{constructor(t,e){super(),this.serializer=t,this.Ht=e}}class ai extends Fe{}class ui extends Fe{}class li extends Fe{}class ut{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new ut}static exists(t){return new ut(void 0,t)}static updateTime(t){return new ut(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}class de{}class Gn extends de{constructor(t,e,r,i=[]){super(),this.key=t,this.value=e,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Oe extends de{constructor(t,e,r,i,s=[]){super(),this.key=t,this.data=e,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}class Kn extends de{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class ci extends de{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fi={asc:"ASCENDING",desc:"DESCENDING"},hi={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},di={and:"AND",or:"OR"};class mi{constructor(t,e){this.databaseId=t,this.useProto3Json=e}}function Ht(n,t){return n.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function pn(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function pi(n,t){return Ht(n,t.toTimestamp())}function xt(n){return G(!!n,49232),U.fromTimestamp((function(e){const r=dt(e);return new R(r.seconds,r.nanos)})(n))}function Ce(n,t){return Ne(n,t).canonicalString()}function Ne(n,t){const e=(function(i){return new F(["projects",i.projectId,"databases",i.database])})(n).child("documents");return t===void 0?e:e.child(t)}function ae(n,t){return Ce(n.databaseId,t.path)}function xe(n,t){const e=(function(i){const s=F.fromString(i);return G(Wn(s),10190,{key:s.toString()}),s})(t);if(e.get(1)!==n.databaseId.projectId)throw new w(_.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+e.get(1)+" vs "+n.databaseId.projectId);if(e.get(3)!==n.databaseId.database)throw new w(_.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+e.get(3)+" vs "+n.databaseId.database);return new j((function(i){return G(i.length>4&&i.get(4)==="documents",29091,{key:i.toString()}),i.popFirst(5)})(e))}function gn(n,t,e){return{name:ae(n,t),fields:e.value.mapValue.fields}}function gi(n,t){return"found"in t?(function(r,i){G(!!i.found,43571),i.found.name,i.found.updateTime;const s=xe(r,i.found.name),o=xt(i.found.updateTime),h=i.found.createTime?xt(i.found.createTime):U.min(),p=new z({mapValue:{fields:i.found.fields}});return Z.newFoundDocument(s,o,h,p)})(n,t):"missing"in t?(function(r,i){G(!!i.missing,3894),G(!!i.readTime,22933);const s=xe(r,i.missing),o=xt(i.readTime);return Z.newNoDocument(s,o)})(n,t):D(7234,{result:t})}function yi(n,t){let e;if(t instanceof Gn)e={update:gn(n,t.key,t.value)};else if(t instanceof Kn)e={delete:ae(n,t.key)};else if(t instanceof Oe)e={update:gn(n,t.key,t.data),updateMask:Ii(t.fieldMask)};else{if(!(t instanceof ci))return D(16599,{Yt:t.type});e={verify:ae(n,t.key)}}return t.fieldTransforms.length>0&&(e.updateTransforms=t.fieldTransforms.map(r=>(function(s,o){const h=o.transform;if(h instanceof ii)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(h instanceof si)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:h.elements}};if(h instanceof oi)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:h.elements}};if(h instanceof ai)return{fieldPath:o.field.canonicalString(),increment:h.Ht};if(h instanceof ui)return{fieldPath:o.field.canonicalString(),minimum:h.Ht};if(h instanceof li)return{fieldPath:o.field.canonicalString(),maximum:h.Ht};throw D(20930,{transform:o.transform})})(0,r))),t.precondition.isNone||(e.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:pi(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:D(27497)})(n,t.precondition)),e}function _i(n,t){const e={structuredQuery:{}},r=t.path;let i;t.collectionGroup!==null?(i=r,e.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(i=r.popLast(),e.structuredQuery.from=[{collectionId:r.lastSegment()}]),e.parent=(function(g,y){return Ce(g.databaseId,y)})(n,i);const s=(function(g){if(g.length!==0)return Bn(fe.create(g,"and"))})(t.filters);s&&(e.structuredQuery.where=s);const o=(function(g){if(g.length!==0)return g.map(y=>(function(T){return{field:bt(T.field),direction:bi(T.dir)}})(y))})(t.orderBy);o&&(e.structuredQuery.orderBy=o);const h=(function(g,y){return g.useProto3Json||Ur(y)?y:{value:y}})(n,t.limit);return h!==null&&(e.structuredQuery.limit=h),t.startAt&&(e.structuredQuery.startAt=(function(g){return{before:g.inclusive,values:g.position}})(t.startAt)),t.endAt&&(e.structuredQuery.endAt=(function(g){return{before:!g.inclusive,values:g.position}})(t.endAt)),{Xt:e,parent:i}}function bi(n){return fi[n]}function Ei(n){return hi[n]}function Ti(n){return di[n]}function bt(n){return{fieldPath:n.canonicalString()}}function Bn(n){return n instanceof tt?(function(e){if(e.op==="=="){if(fn(e.value))return{unaryFilter:{field:bt(e.field),op:"IS_NAN"}};if(cn(e.value))return{unaryFilter:{field:bt(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(fn(e.value))return{unaryFilter:{field:bt(e.field),op:"IS_NOT_NAN"}};if(cn(e.value))return{unaryFilter:{field:bt(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:bt(e.field),op:Ei(e.op),value:e.value}}})(n):n instanceof fe?(function(e){const r=e.getFilters().map(i=>Bn(i));return r.length===1?r[0]:{compositeFilter:{op:Ti(e.op),filters:r}}})(n):D(54877,{filter:n})}function Ii(n){const t=[];return n.fields.forEach(e=>t.push(e.canonicalString())),{fieldPaths:t}}function Wn(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function Hn(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ue(n){return new mi(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wi{}class Vi extends wi{constructor(t,e,r,i){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=r,this.serializer=i,this.Zt=!1}er(){if(this.Zt)throw new w(_.FAILED_PRECONDITION,"The client has already been terminated.")}be(t,e,r,i){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.be(t,Ne(e,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===_.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new w(_.UNKNOWN,s.toString())})}ve(t,e,r,i,s){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,h])=>this.connection.ve(t,Ne(e,r),i,o,h,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===_.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new w(_.UNKNOWN,o.toString())})}terminate(){this.Zt=!0,this.connection.terminate()}}async function me(n,t){const e=Lt(n),r={writes:t.map(i=>yi(e.serializer,i))};await e.be("Commit",e.serializer.databaseId,F.emptyPath(),r)}async function Ai(n,t){const e=Lt(n),r={documents:t.map(h=>ae(e.serializer,h))},i=await e.ve("BatchGetDocuments",e.serializer.databaseId,F.emptyPath(),r,t.length),s=new Map;i.forEach(h=>{const p=gi(e.serializer,h);s.set(p.key.toString(),p)});const o=[];return t.forEach(h=>{const p=s.get(h.toString());G(!!p,55234,{key:h}),o.push(p)}),o}async function vi(n,t){const e=Lt(n),{Xt:r,parent:i}=_i(e.serializer,ei(t));return(await e.ve("RunQuery",e.serializer.databaseId,i,{structuredQuery:r.structuredQuery})).filter(s=>!!s.document).map(s=>(function(h,p,g){const y=xe(h,p.name),b=xt(p.updateTime),T=p.createTime?xt(p.createTime):U.min(),A=new z({mapValue:{fields:p.fields}}),N=Z.newFoundDocument(y,b,T,A);return g?N.setHasCommittedMutations():N})(e.serializer,s.document,void 0))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jn="ComponentProvider",St=new Map;function Vt(n){if(n._terminated)throw new w(_.FAILED_PRECONDITION,"The client has already been terminated.");if(!St.has(n)){Jt(Jn,"Initializing Datastore");const t=(function(s){return new jr(s)})((function(s,o,h,p,g){return new Sr(s,o,h,g.host,g.ssl,g.experimentalForceLongPolling,g.experimentalAutoDetectLongPolling,xn(g.experimentalLongPollingOptions),g.useFetchStreams,g.isUsingEmulator,p,g._customHeaders,g.grpcFlowControlWindow)})(n._databaseId,n.app.options.appId||"",n._persistenceKey,n.app.options.apiKey,n._freezeSettings())),e=Ue(n._databaseId),r=(function(s,o,h,p){return new Vi(s,o,h,p)})(n._authCredentials,n._appCheckCredentials,t,e);St.set(n,r)}return St.get(n)}const Ni=1048576,Yn="firestore.googleapis.com",yn=!0;class _n{constructor(t){if(t.host===void 0){if(t.ssl!==void 0)throw new w(_.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Yn,this.ssl=yn}else this.host=t.host,this.ssl=t.ssl??yn;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t._customHeaders&&(this._customHeaders={...t._customHeaders}),t.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<Ni)throw new w(_.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}if((function(r,i,s,o){if(i===!0&&o===!0)throw new w(_.INVALID_ARGUMENT,`${r} and ${s} cannot be used together.`)})("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=xn(t.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new w(_.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new w(_.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new w(_.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams,t.grpcFlowControlWindow!==void 0){if(typeof t.grpcFlowControlWindow!="number"||t.grpcFlowControlWindow<=0||t.grpcFlowControlWindow>2147483647||!Number.isInteger(t.grpcFlowControlWindow))throw new w(_.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=t.grpcFlowControlWindow}}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams&&this.grpcFlowControlWindow===t.grpcFlowControlWindow&&(function(r,i){if(r===i)return!0;if(!r||!i)return!1;const s=Object.keys(r),o=Object.keys(i);if(s.length!==o.length)return!1;for(const h of s)if(r[h]!==i[h])return!1;return!0})(this._customHeaders,t._customHeaders)}}class pe{constructor(t,e,r,i){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new _n({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new w(_.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new w(_.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new _n(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new wr;switch(r.type){case"firstParty":return new Nr(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new w(_.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const r=St.get(e);r&&(Jt(Jn,"Removing Datastore"),St.delete(e),r.terminate())})(this),Promise.resolve()}}function xi(n,t){const e=typeof n=="object"?n:lr(),r=typeof n=="string"?n:"(default)",i=cr(e,"firestore/lite").getImmediate({identifier:r});if(!i._initialized){const s=fr("firestore");s&&Si(i,...s)}return i}function Si(n,t,e,r={}){var g;n=yt(n,pe);const i=En(t),s=n._getSettings(),o={...s,emulatorOptions:n._getEmulatorOptions()},h=`${t}:${e}`;i&&hr(`https://${h}`),s.host!==Yn&&s.host!==h&&In("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const p={...s,host:h,ssl:i,emulatorOptions:r};if(!dr(p,o)&&(n._setSettings(p),r.mockUserToken)){let y,b;if(typeof r.mockUserToken=="string")y=r.mockUserToken,b=$.MOCK_USER;else{y=mr(r.mockUserToken,(g=n._app)==null?void 0:g.options.projectId);const T=r.mockUserToken.sub||r.mockUserToken.user_id;if(!T)throw new w(_.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");b=new $(T)}n._authCredentials=new Vr(new Vn(y,b))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ge{constructor(t,e,r){this.converter=e,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new ge(this.firestore,t,this._query)}}class k{constructor(t,e,r){this.converter=e,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new it(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new k(this.firestore,t,this._key)}toJSON(){return{type:k._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,e,r){if(jt(e,k._jsonSchema))return new k(t,r||null,new j(F.fromString(e.referencePath)))}}k._jsonSchemaVersion="firestore/documentReference/1.0",k._jsonSchema={type:K("string",k._jsonSchemaVersion),referencePath:K("string")};class it extends ge{constructor(t,e,r){super(t,e,(function(s){return new Qr(s)})(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new k(this.firestore,null,new j(t))}withConverter(t){return new it(this.firestore,t,this._path)}}function Ki(n,t,...e){if(n=lt(n),vn("collection","path",t),n instanceof pe){const r=F.fromString(t,...e);return Qe(r),new it(n,null,r)}{if(!(n instanceof k||n instanceof it))throw new w(_.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(F.fromString(t,...e));return Qe(r),new it(n.firestore,null,r)}}function Ri(n,t,...e){if(n=lt(n),arguments.length===1&&(t=Dr.newId()),vn("doc","path",t),n instanceof pe){const r=F.fromString(t,...e);return Ze(r),new k(n,null,new j(r))}{if(!(n instanceof k||n instanceof it))throw new w(_.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(F.fromString(t,...e));return Ze(r),new k(n.firestore,n instanceof it?n.converter:null,new j(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q{constructor(t,e=0){if(this.subtype=e,!Number.isInteger(e)||e<0||e>255)throw new w(_.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=t}static fromBase64String(t,e=0){try{return new q(W.fromBase64String(t),e)}catch(r){throw new w(_.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(t,e=0){return new q(W.fromUint8Array(t),e)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(t){return this.subtype===t.subtype&&this._byteString.isEqual(t._byteString)}toJSON(){const t={type:q._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(t.subtype=this.subtype),t}static fromJSON(t){if(jt(t,q._jsonSchema)){const e=t.subtype??0;return q.fromBase64String(t.bytes,e)}}}q._jsonSchemaVersion="firestore/bytes/1.0",q._jsonSchema={type:K("string",q._jsonSchemaVersion),bytes:K("string"),subtype:{...K("number"),optional:!0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Le{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new w(_.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new at(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Me{constructor(t){this.value=t}isEqual(t){return this.value===t.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class je{constructor(t,e){if(this.seconds=t,this.increment=e,!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(t){return this.seconds===t.seconds&&this.increment===t.increment}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $e{constructor(t){this.stringValue=t,this.value=E.fromString(t)}isEqual(t){return!(!this.value.Pt()||!t.value.Pt())||this.value.compareTo(t.value)===0}toJSON(){return{rr:{stringValue:this.stringValue}}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ze{constructor(t){this._methodName=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new w(_.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new w(_.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return P(this._lat,t._lat)||P(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Q._jsonSchemaVersion}}static fromJSON(t){if(jt(t,Q._jsonSchema))return new Q(t.latitude,t.longitude)}}Q._jsonSchemaVersion="firestore/geoPoint/1.0",Q._jsonSchema={type:K("string",Q._jsonSchemaVersion),latitude:K("number"),longitude:K("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qe{constructor(t){this.value=t}isEqual(t){return this.value===t.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(){this.type="MaxKey"}static instance(){return nt.MAX_KEY_VALUE_INSTANCE||(nt.MAX_KEY_VALUE_INSTANCE=new nt),nt.MAX_KEY_VALUE_INSTANCE}}nt.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(){this.type="MinKey"}static instance(){return rt.MIN_KEY_VALUE_INSTANCE||(rt.MIN_KEY_VALUE_INSTANCE=new rt),rt.MIN_KEY_VALUE_INSTANCE}}rt.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ge{constructor(t,e){this.pattern=t,this.options=e}isEqual(t){return this.pattern===t.pattern&&this.options===t.options}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,t._values)}toJSON(){return{type:H._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if(jt(t,H._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every(e=>typeof e=="number"))return new H(t.vectorValues);throw new w(_.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}H._jsonSchemaVersion="firestore/vectorValue/1.0",H._jsonSchema={type:K("string",H._jsonSchemaVersion),vectorValues:K("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pi=/^__.*__$/;class Di{constructor(t,e,r){this.data=t,this.fieldMask=e,this.fieldTransforms=r}toMutation(t,e){return this.fieldMask!==null?new Oe(t,this.data,this.fieldMask,e,this.fieldTransforms):new Gn(t,this.data,e,this.fieldTransforms)}}class Xn{constructor(t,e,r){this.data=t,this.fieldMask=e,this.fieldTransforms=r}toMutation(t,e){return new Oe(t,this.data,this.fieldMask,e,this.fieldTransforms)}}function Zn(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw D(40011,{dataSource:n})}}class Ke{constructor(t,e,r,i,s,o){this.settings=t,this.databaseId=e,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(t){return new Ke({...this.settings,...t},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(t){var i;const e=(i=this.path)==null?void 0:i.child(t),r=this.contextWith({path:e,arrayElement:!1});return r.validatePathSegment(t),r}childContextForFieldPath(t){var i;const e=(i=this.path)==null?void 0:i.child(t),r=this.contextWith({path:e,arrayElement:!1});return r.validatePath(),r}childContextForArray(t){return this.contextWith({path:void 0,arrayElement:!0})}createError(t){return le(t,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(t){return this.fieldMask.find(e=>t.isPrefixOf(e))!==void 0||this.fieldTransforms.find(e=>t.isPrefixOf(e.field))!==void 0}validatePath(){if(this.path)for(let t=0;t<this.path.length;t++)this.validatePathSegment(this.path.get(t))}validatePathSegment(t){if(t.length===0)throw this.createError("Document fields must not be empty");if(Zn(this.dataSource)&&Pi.test(t))throw this.createError('Document fields cannot begin and end with "__"')}}class ki{constructor(t,e,r){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=r||Ue(t)}createContext(t,e,r,i=!1){return new Ke({dataSource:t,methodName:e,targetDoc:r,path:at.emptyPath(),arrayElement:!1,hasConverter:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Be(n){const t=n._freezeSettings(),e=Ue(n._databaseId);return new ki(n._databaseId,!!t.ignoreUndefinedProperties,e)}function Qn(n,t,e,r,i,s={}){const o=n.createContext(s.merge||s.mergeFields?2:0,t,e,i);We("Data must be an object, but it was:",o,r);const h=tr(r,o);let p,g;if(s.merge)p=new gt(o.fieldMask),g=o.fieldTransforms;else if(s.mergeFields){const y=[];for(const b of s.mergeFields){const T=ue(t,b,e);if(!o.contains(T))throw new w(_.INVALID_ARGUMENT,`Field '${T}' is specified in your field mask but missing from your input data.`);ir(y,T)||y.push(T)}p=new gt(y),g=o.fieldTransforms.filter(b=>p.covers(b.field))}else p=null,g=o.fieldTransforms;return new Di(new z(h),p,g)}class ye extends ze{_toFieldTransform(t){if(t.dataSource!==2)throw t.dataSource===1?t.createError(`${this._methodName}() can only appear at the top level of your update data`):t.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return t.fieldMask.push(t.path),null}isEqual(t){return t instanceof ye}}function Fi(n,t,e,r){const i=n.createContext(1,t,e);We("Data must be an object, but it was:",i,r);const s=[],o=z.empty();Mt(r,(p,g)=>{const y=rr(t,p,e);g=lt(g);const b=i.childContextForFieldPath(y);if(g instanceof ye)s.push(y);else{const T=_e(g,b);T!=null&&(s.push(y),o.set(y,T))}});const h=new gt(s);return new Xn(o,h,i.fieldTransforms)}function Oi(n,t,e,r,i,s){const o=n.createContext(1,t,e),h=[ue(t,r,e)],p=[i];if(s.length%2!=0)throw new w(_.INVALID_ARGUMENT,`Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let T=0;T<s.length;T+=2)h.push(ue(t,s[T])),p.push(s[T+1]);const g=[],y=z.empty();for(let T=h.length-1;T>=0;--T)if(!ir(g,h[T])){const A=h[T];let N=p[T];N=lt(N);const S=o.childContextForFieldPath(A);if(N instanceof ye)g.push(A);else{const x=_e(N,S);x!=null&&(g.push(A),y.set(A,x))}}const b=new gt(g);return new Xn(y,b,o.fieldTransforms)}function _e(n,t,e){if(nr(n=lt(n)))return We("Unsupported field value:",t,n),tr(n,t);if(n instanceof ze)return(function(i,s){if(!Zn(s.dataSource))throw s.createError(`${i._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${i._methodName}() is not currently supported inside arrays`);const o=i._toFieldTransform(s);o&&s.fieldTransforms.push(o)})(n,t),null;if(n===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),n instanceof Array){if(t.settings.arrayElement&&t.dataSource!==4)throw t.createError("Nested arrays are not supported");return(function(i,s){const o=[];let h=0;for(const p of i){let g=_e(p,s.childContextForArray(h));g==null&&(g={nullValue:"NULL_VALUE"}),o.push(g),h++}return{arrayValue:{values:o}}})(n,t)}return(function(i,s,o){if((i=lt(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return ri(s.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){const h=R.fromDate(i);return{timestampValue:Ht(s.serializer,h)}}if(i instanceof R){const h=new R(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:Ht(s.serializer,h)}}if(er(i)){const h=R.fromInstant(i),p=new R(h.seconds,1e3*Math.floor(h.nanoseconds/1e3));return{timestampValue:Ht(s.serializer,p)}}if(i instanceof Q)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof q)return i.subtype===0?{bytesValue:pn(s.serializer,i._byteString)}:(function(p,g){const y=g.toUint8Array(),b=new Uint8Array(y.length+1);return b[0]=g.subtype,b.set(y,1),{mapValue:{fields:{[ce]:{bytesValue:pn(p,W.fromUint8Array(b))}}}}})(s.serializer,i);if(i instanceof k){const h=s.databaseId,p=i.firestore._databaseId;if(!p.isEqual(h))throw s.createError(`Document reference is for database ${p.projectId}/${p.database} but should be for database ${h.projectId}/${h.database}`);return{referenceValue:Ce(i.firestore._databaseId||s.databaseId,i._key.path)}}if(i instanceof H)return(function(p,g){const y=p instanceof H?p.toArray():p;return{mapValue:{fields:{[Rn]:{stringValue:Pn},[Zt]:{arrayValue:{values:y.map(T=>{if(typeof T!="number")throw g.createError("VectorValues must only contain numeric values.");return qn(g.serializer,T)})}}}}}})(i,s);if(i instanceof Ge)return(function(p){return{mapValue:{fields:{[ot]:{mapValue:{fields:{[Qt]:{stringValue:p.pattern},[te]:{stringValue:p.options}}}}}}}})(i);if(i instanceof Me)return(function(p){return{mapValue:{fields:{[Ft]:{stringValue:p.value}}}}})(i);if(i instanceof qe)return(function(p){return{mapValue:{fields:{[$t]:Wt(p.value)}}}})(i);if(i instanceof $e)return(function(p){return{mapValue:{fields:{[It]:{stringValue:p.stringValue}}}}})(i);if(i instanceof je)return(function(p){return{mapValue:{fields:{[ht]:{mapValue:{fields:{[ee]:Wt(p.seconds),[ne]:Wt(p.increment)}}}}}}})(i);if(i instanceof rt)return(function(){return{mapValue:{fields:{[Dn]:{nullValue:"NULL_VALUE"}}}}})();if(i instanceof nt)return(function(){return{mapValue:{fields:{[ke]:{nullValue:"NULL_VALUE"}}}}})();if(Hn(i))return i._toProto(s.serializer);throw s.createError(`Unsupported field value: ${De(i)}`)})(n,t)}function tr(n,t){const e={};return(function(i){for(const s in i)if(Object.prototype.hasOwnProperty.call(i,s))return!1;return!0})(n)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):Mt(n,(r,i)=>{const s=_e(i,t.childContextForField(r));s!=null&&(e[r]=s)}),{mapValue:{fields:e}}}function er(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;const t=n;return t[Symbol.toStringTag]==="Temporal.Instant"&&typeof t.vt=="bigint"}function nr(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof R||n instanceof Q||n instanceof q||n instanceof k||n instanceof ze||n instanceof H||n instanceof rt||n instanceof nt||n instanceof qe||n instanceof $e||n instanceof Ge||n instanceof Me||n instanceof je||er(n)||Hn(n))}function We(n,t,e){if(!nr(e)||!Nn(e)){const r=De(e);throw r==="an object"?t.createError(n+" a custom object"):t.createError(n+" "+r)}}function ue(n,t,e){if((t=lt(t))instanceof Le)return t._internalPath;if(typeof t=="string")return rr(n,t);throw le("Field path arguments must be of type string or ",n,!1,void 0,e)}const Ci=new RegExp("[~\\*/\\[\\]]");function rr(n,t,e){if(t.search(Ci)>=0)throw le(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,e);try{return new Le(...t.split("."))._internalPath}catch{throw le(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,e)}}function le(n,t,e,r,i){const s=r&&!r.isEmpty(),o=i!==void 0;let h=`Function ${t}() called with invalid data`;e&&(h+=" (via `toFirestore()`)"),h+=". ";let p="";return(s||o)&&(p+=" (found",s&&(p+=` in field ${r}`),o&&(p+=` in document ${i}`),p+=")"),new w(_.INVALID_ARGUMENT,h+n+p)}function ir(n,t){return n.some(e=>e.isEqual(t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sr{constructor(t,e,r,i,s){this._firestore=t,this._userDataWriter=e,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new k(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const t=new or(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){var t;return((t=this._document)==null?void 0:t.data.clone().value.mapValue.fields)??void 0}get(t){if(this._document){const e=this._document.data.field(ue("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}}class or extends sr{data(){return super.data()}}class Ui{constructor(t,e){this._docs=e,this.query=t}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(t,e){this._docs.forEach(t,e)}}class Li{convertValue(t,e="none"){switch(mt(t)){case 0:return null;case 2:return t.booleanValue;case 3:if("mapValue"in t){if(se(t))return this.convertToInt32Value(t.mapValue);if(pt(t))return this.convertToDecimal128Value(t.mapValue)}return M(t.integerValue||t.doubleValue);case 4:return this.convertTimestamp(t.timestampValue);case 6:return this.convertServerTimestamp(t,e);case 7:return t.stringValue;case 8:return"bytesValue"in t?this.convertBytes(Xt(t.bytesValue)):this.convertToBytesWithSubtype(t.mapValue);case 9:return this.convertReference(t.referenceValue);case 11:return this.convertGeoPoint(t.geoPointValue);case 13:return this.convertArray(t.arrayValue,e);case 15:return this.convertObject(t.mapValue,e);case 14:return this.convertVectorValue(t.mapValue);case 12:return this.convertToRegexValue(t.mapValue);case 10:return this.convertToBsonObjectId(t.mapValue);case 5:return this.convertToBsonTimestamp(t.mapValue);case 16:return nt.instance();case 1:return rt.instance();default:throw D(62114,{value:t})}}convertObject(t,e){return this.convertObjectMap(t.fields,e)}convertObjectMap(t,e="none"){const r={};return Mt(t,(i,s)=>{r[i]=this.convertValue(s,e)}),r}convertVectorValue(t){var r,i,s;const e=(s=(i=(r=t.fields)==null?void 0:r[Zt].arrayValue)==null?void 0:i.values)==null?void 0:s.map(o=>M(o.doubleValue));return new H(e)}convertToBsonObjectId(t){var r,i;const e=((i=(r=t.fields)==null?void 0:r[Ft])==null?void 0:i.stringValue)??"";return new Me(e)}convertToBytesWithSubtype(t){var h;const e=(h=t.fields)==null?void 0:h[ce],r=e==null?void 0:e.bytesValue;if(!r)throw new Error("Received incorrect bytesValue for Bytes with subtype");const i=Xt(r).toUint8Array();if(i.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");const s=i[0],o=i.slice(1);return new q(W.fromUint8Array(o),s)}convertToBsonTimestamp(t){var s,o,h,p,g,y,b;const e=(s=t.fields)==null?void 0:s[ht],r=Number((p=(h=(o=e==null?void 0:e.mapValue)==null?void 0:o.fields)==null?void 0:h[ee])==null?void 0:p.integerValue),i=Number((b=(y=(g=e==null?void 0:e.mapValue)==null?void 0:g.fields)==null?void 0:y[ne])==null?void 0:b.integerValue);return new je(r,i)}convertToRegexValue(t){var i,s,o,h,p,g,y,b,T,A;const e=((p=(h=(o=(s=(i=t.fields)==null?void 0:i[ot])==null?void 0:s.mapValue)==null?void 0:o.fields)==null?void 0:h[Qt])==null?void 0:p.stringValue)??"",r=((A=(T=(b=(y=(g=t.fields)==null?void 0:g[ot])==null?void 0:y.mapValue)==null?void 0:b.fields)==null?void 0:T[te])==null?void 0:A.stringValue)??"";return new Ge(e,r)}convertToInt32Value(t){var r,i;const e=Number((i=(r=t.fields)==null?void 0:r[$t])==null?void 0:i.integerValue);return new qe(e)}convertToDecimal128Value(t){var r,i;const e=((i=(r=t.fields)==null?void 0:r[It])==null?void 0:i.stringValue)??"";return new $e(e)}convertGeoPoint(t){return new Q(M(t.latitude),M(t.longitude))}convertArray(t,e){return(t.values||[]).map(r=>this.convertValue(r,e))}convertServerTimestamp(t,e){switch(e){case"previous":const r=Sn(t);return r==null?null:this.convertValue(r,e);case"estimate":return this.convertTimestamp(kt(t));default:return null}}convertTimestamp(t){const e=dt(t);return new R(e.seconds,e.nanos)}convertDocumentKey(t,e){const r=F.fromString(t);G(Wn(r),9688,{name:t});const i=new Rt(r.get(1),r.get(3)),s=new j(r.popFirst(5));return i.isEqual(e)||Re(`A document reference to ${s} refers to a different database (${i.projectId}/${i.database}), which is not supported. It will be treated as a reference in the current database (${e.projectId}/${e.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ar(n,t,e){let r;return r=n?e&&(e.merge||e.mergeFields)?n.toFirestore(t,e):n.toFirestore(t):t,r}class ur extends Li{constructor(t){super(),this.firestore=t}convertBytes(t){return new q(t)}convertReference(t){const e=this.convertDocumentKey(t,this.firestore._databaseId);return new k(this.firestore,null,e)}}function Bi(n){const t=Vt((n=yt(n,k)).firestore),e=new ur(n.firestore);return Ai(t,[n._key]).then(r=>{G(r.length===1,15618);const i=r[0];return new sr(n.firestore,e,n._key,i.isFoundDocument()?i:null,n.converter)})}function Wi(n){(function(i){if(i.limitType==="L"&&i.explicitOrderBy.length===0)throw new w(_.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")})((n=yt(n,ge))._query);const t=Vt(n.firestore),e=new ur(n.firestore);return vi(t,n._query).then(r=>{const i=r.map(s=>new or(n.firestore,e,s.key,s,n.converter));return n._query.limitType==="L"&&i.reverse(),new Ui(n,i)})}function Hi(n,t,e){const r=ar((n=yt(n,k)).converter,t,e),i=Qn(Be(n.firestore),"setDoc",n._key,r,n.converter!==null,e);return me(Vt(n.firestore),[i.toMutation(n._key,ut.none())])}function Ji(n,t,e,...r){const i=Be((n=yt(n,k)).firestore);let s;return s=typeof(t=lt(t))=="string"||t instanceof Le?Oi(i,"updateDoc",n._key,t,e,r):Fi(i,"updateDoc",n._key,t),me(Vt(n.firestore),[s.toMutation(n._key,ut.exists(!0))])}function Yi(n){return me(Vt((n=yt(n,k)).firestore),[new Kn(n._key,ut.none())])}function Xi(n,t){const e=Ri(n=yt(n,it)),r=ar(n.converter,t),i=Qn(Be(n.firestore),"addDoc",e._key,r,e.converter!==null,{});return me(Vt(n.firestore),[i.toMutation(e._key,ut.exists(!1))]).then(()=>e)}const bn="4.21.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(function(){Ir(`${Er}_lite`),_r(new br("firestore/lite",(t,{instanceIdentifier:e,options:r})=>{const i=t.getProvider("app").getImmediate(),s=new pe(new Ar(t.getProvider("auth-internal")),new xr(i,t.getProvider("app-check-internal")),Rr(i,e),i);return r&&s._setSettings(r),s},"PUBLIC").setMultipleInstances(!0)),Ie("firestore-lite",bn,""),Ie("firestore-lite",bn,"esm2020")})();var Mi="firebase",ji="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ie(Mi,ji,"app");const $i={apiKey:"AIzaSyBtm9WpPn-WT0IFVKOW6Xs-dcX474oW16o",authDomain:"hackmack4772.firebaseapp.com",projectId:"hackmack4772",storageBucket:"hackmack4772.firebasestorage.app",messagingSenderId:"38931846023",appId:"1:38931846023:web:2ed96aa0b1912c0fa6b922"},zi=Tr($i),Zi=xi(zi);export{Bi as a,zi as b,Ki as c,Zi as d,xi as e,Hi as f,Wi as g,Xi as h,Yi as i,Ri as s,Ji as u};
