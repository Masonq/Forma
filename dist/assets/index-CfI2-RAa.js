(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();function Ti(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Gd(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var An={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ua={duration:.5,overwrite:!1,delay:0},nh,Xe,we,zn=1e8,de=1/zn,Yl=Math.PI*2,jp=Yl/4,Kp=0,Wd=Math.sqrt,Zp=Math.cos,Jp=Math.sin,qe=function(t){return typeof t=="string"},Ce=function(t){return typeof t=="function"},Di=function(t){return typeof t=="number"},ih=function(t){return typeof t>"u"},ci=function(t){return typeof t=="object"},hn=function(t){return t!==!1},sh=function(){return typeof window<"u"},Pa=function(t){return Ce(t)||qe(t)},$d=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Je=Array.isArray,Qp=/random\([^)]+\)/g,tm=/,\s*/g,Xh=/(?:-?\.?\d|\.)+/gi,qd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,hr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Zo=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Xd=/[+-]=-?[.\d]+/,em=/[^,'"\[\]\s]+/gi,nm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Te,ni,jl,rh,Pn={},yo={},Yd,jd=function(t){return(yo=yr(t,Pn))&&mn},ah=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},da=function(t,e){return!e&&console.warn(t)},Kd=function(t,e){return t&&(Pn[t]=e)&&yo&&(yo[t]=e)||Pn},fa=function(){return 0},im={suppressEvents:!0,isStart:!0,kill:!1},ho={suppressEvents:!0,kill:!1},sm={suppressEvents:!0},oh={},ji=[],Kl={},Zd,Mn={},Jo={},Yh=30,uo=[],lh="",ch=function(t){var e=t[0],n,i;if(ci(e)||Ce(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=uo.length;i--&&!uo[i].targetTest(e););n=uo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new yf(t[i],n)))||t.splice(i,1);return t},As=function(t){return t._gsap||ch(Bn(t))[0]._gsap},Jd=function(t,e,n){return(n=t[e])&&Ce(n)?t[e]():ih(n)&&t.getAttribute&&t.getAttribute(e)||n},un=function(t,e){return(t=t.split(",")).forEach(e)||t},Re=function(t){return Math.round(t*1e5)/1e5||0},Ee=function(t){return Math.round(t*1e7)/1e7||0},pr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},rm=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Mo=function(){var t=ji.length,e=ji.slice(0),n,i;for(Kl={},ji.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},hh=function(t){return!!(t._initted||t._startAt||t.add)},Qd=function(t,e,n,i){ji.length&&!Xe&&Mo(),t.render(e,n,!!(Xe&&e<0&&hh(t))),ji.length&&!Xe&&Mo()},tf=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(em).length<2?e:qe(t)?t.trim():t},ef=function(t){return t},Ln=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},am=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},yr=function(t,e){for(var n in e)t[n]=e[n];return t},jh=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ci(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},bo=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},oa=function(t){var e=t.parent||Te,n=t.keyframes?am(Je(t.keyframes)):Ln;if(hn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},om=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},nf=function(t,e,n,i,s){var a=t[i],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},zo=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,a=e._next;s?s._next=a:t[n]===e&&(t[n]=a),a?a._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},es=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Cs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},lm=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Zl=function(t,e,n,i){return t._startAt&&(Xe?t._startAt.revert(ho):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},cm=function r(t){return!t||t._ts&&r(t.parent)},Kh=function(t){return t._repeat?Mr(t._tTime,t=t.duration()+t._rDelay)*t:0},Mr=function(t,e){var n=Math.floor(t=Ee(t/e));return t&&n===t?n-1:n},So=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Bo=function(t){return t._end=Ee(t._start+(t._tDur/Math.abs(t._ts||t._rts||de)||0))},ko=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ee(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Bo(t),n._dirty||Cs(n,t)),t},sf=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=So(t.rawTime(),e),(!e._dur||Sa(0,e.totalDuration(),n)-e._tTime>de)&&e.render(n,!0)),Cs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-de}},si=function(t,e,n,i){return e.parent&&es(e),e._start=Ee((Di(n)?n:!n&&wo(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Te?Fn(t,n,e):t._time)+e._delay),e._end=Ee(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),nf(t,e,"_first","_last",t._sort?"_start":0),wo(e)||(t._recent=e),i||sf(t,e),t._ts<0&&ko(t,t._tTime),t},rf=function(t,e){return(Pn.ScrollTrigger||ah("scrollTrigger",e))&&Pn.ScrollTrigger.create(e,t)},af=function(t,e,n,i,s){if(dh(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Xe&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Zd!==wn.frame)return ji.push(t),t._lazy=[s,i],1},hm=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},wo=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},um=function(t,e,n,i){var s=t.ratio,a=e<0||!e&&(!t._start&&hm(t)&&!(!t._initted&&wo(t))||(t._ts<0||t._dp._ts<0)&&!wo(t))?0:1,o=t._rDelay,l=0,c,h,d;if(o&&t._repeat&&(l=Sa(0,t._tDur,e),h=Mr(l,o),t._yoyo&&h&1&&(a=1-a),h!==Mr(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||Xe||i||t._zTime===de||!e&&t._zTime){if(!t._initted&&af(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?de:0),n||(n=e&&!d),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Zl(t,e,n,!0),t._onUpdate&&!n&&En(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&En(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&es(t,1),!n&&!Xe&&(En(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},dm=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},br=function(t,e,n,i){var s=t._repeat,a=Ee(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:Ee(a*(s+1)+t._rDelay*s):a,o>0&&!i&&ko(t,t._tTime=t._tDur*o),t.parent&&Bo(t),n||Cs(t.parent,t),t},Zh=function(t){return t instanceof cn?Cs(t):br(t,t._dur)},fm={_start:0,endTime:fa,totalDuration:fa},Fn=function r(t,e,n){var i=t.labels,s=t._recent||fm,a=t.duration()>=zn?s.endTime(!1):t._dur,o,l,c;return qe(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Je(n)?n[0]:n).totalDuration()),o>1?r(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},la=function(t,e,n){var i=Di(e[1]),s=(i?2:1)+(t<2?0:1),a=e[s],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=hn(l.vars.inherit)&&l.parent;a.immediateRender=hn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new Ie(e[0],a,e[s+1])},os=function(t,e){return t||t===0?e(t):e},Sa=function(t,e,n){return n<t?t:n>e?e:n},Ze=function(t,e){return!qe(t)||!(e=nm.exec(t))?"":e[1]},pm=function(t,e,n){return os(n,function(i){return Sa(t,e,i)})},Jl=[].slice,of=function(t,e){return t&&ci(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ci(t[0]))&&!t.nodeType&&t!==ni},mm=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return qe(i)&&!e||of(i,1)?(s=n).push.apply(s,Bn(i)):n.push(i)})||n},Bn=function(t,e,n){return we&&!e&&we.selector?we.selector(t):qe(t)&&!n&&(jl||!Sr())?Jl.call((e||rh).querySelectorAll(t),0):Je(t)?mm(t,n):of(t)?Jl.call(t,0):t?[t]:[]},Ql=function(t){return t=Bn(t)[0]||da("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Bn(e,n.querySelectorAll?n:n===t?da("Invalid scope")||rh.createElement("div"):t)}},lf=function(t){return t.sort(function(){return .5-Math.random()})},cf=function(t){if(Ce(t))return t;var e=ci(t)?t:{each:t},n=Rs(e.ease),i=e.from||0,s=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,d=i;return qe(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],d=i[1]),function(u,f,_){var g=(_||e).length,m=a[g],p,v,y,x,T,A,w,R,b;if(!m){if(b=e.grid==="auto"?0:(e.grid||[1,zn])[1],!b){for(w=-zn;w<(w=_[b++].getBoundingClientRect().left)&&b<g;);b<g&&b--}for(m=a[g]=[],p=l?Math.min(b,g)*h-.5:i%b,v=b===zn?0:l?g*d/b-.5:i/b|0,w=0,R=zn,A=0;A<g;A++)y=A%b-p,x=v-(A/b|0),m[A]=T=c?Math.abs(c==="y"?x:y):Wd(y*y+x*x),T>w&&(w=T),T<R&&(R=T);i==="random"&&lf(m),m.max=w-R,m.min=R,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(b>g?g-1:c?c==="y"?g/b:b:Math.max(b,g/b))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Ze(e.amount||e.each)||0,n=n&&g<0?Cm(n):n}return g=(m[u]-m.min)/m.max||0,Ee(m.b+(n?n(g):g)*m.v)+m.u}},tc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ee(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Di(n)?0:Ze(n))}},hf=function(t,e){var n=Je(t),i,s;return!n&&ci(t)&&(i=n=t.radius||zn,t.values?(t=Bn(t.values),(s=!Di(t[0]))&&(i*=i)):t=tc(t.increment)),os(e,n?Ce(t)?function(a){return s=t(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=zn,h=0,d=t.length,u,f;d--;)s?(u=t[d].x-o,f=t[d].y-l,u=u*u+f*f):u=Math.abs(t[d]-o),u<c&&(c=u,h=d);return h=!i||c<=i?t[h]:a,s||h===a||Di(a)?h:h+Ze(a)}:tc(t))},uf=function(t,e,n,i){return os(Je(t)?!e:n===!0?!!(n=0):!i,function(){return Je(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},_m=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,a){return a(s)},i)}},gm=function(t,e){return function(n){return t(parseFloat(n))+(e||Ze(n))}},vm=function(t,e,n){return ff(t,e,0,1,n)},df=function(t,e,n){return os(n,function(i){return t[~~e(i)]})},xm=function r(t,e,n){var i=e-t;return Je(t)?df(t,r(0,t.length),e):os(n,function(s){return(i+(s-t)%i)%i+t})},ym=function r(t,e,n){var i=e-t,s=i*2;return Je(t)?df(t,r(0,t.length-1),e):os(n,function(a){return a=(s+(a-t)%s)%s||0,t+(a>i?s-a:a)})},pa=function(t){return t.replace(Qp,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(tm);return uf(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},ff=function(t,e,n,i,s){var a=e-t,o=i-n;return os(s,function(l){return n+((l-t)/a*o||0)})},Mm=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var a=qe(t),o={},l,c,h,d,u;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(Je(t)&&!Je(e)){for(h=[],d=t.length,u=d-2,c=1;c<d;c++)h.push(r(t[c-1],t[c]));d--,s=function(_){_*=d;var g=Math.min(u,~~_);return h[g](_-g)},n=e}else i||(t=yr(Je(t)?[]:{},t));if(!h){for(l in e)uh.call(o,t,l,"get",e[l]);s=function(_){return mh(_,o)||(a?t.p:t)}}}return os(n,s)},Jh=function(t,e,n){var i=t.labels,s=zn,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},En=function(t,e,n){var i=t.vars,s=i[e],a=we,o=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&ji.length&&Mo(),o&&(we=o),h=l?s.apply(c,l):s.call(c),we=a,h},na=function(t){return es(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Xe),t.progress()<1&&En(t,"onInterrupt"),t},ur,pf=[],mf=function(t){if(t)if(t=!t.name&&t.default||t,sh()||t.headless){var e=t.name,n=Ce(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:fa,render:mh,add:uh,kill:zm,modifier:Om,rawVars:0},a={targetTest:0,get:0,getSetter:ph,aliases:{},register:0};if(Sr(),t!==i){if(Mn[e])return;Ln(i,Ln(bo(t,s),a)),yr(i.prototype,yr(s,bo(t,a))),Mn[i.prop=e]=i,t.targetTest&&(uo.push(i),oh[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Kd(e,i),t.register&&t.register(mn,i,dn)}else pf.push(t)},me=255,ia={aqua:[0,me,me],lime:[0,me,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,me],navy:[0,0,128],white:[me,me,me],olive:[128,128,0],yellow:[me,me,0],orange:[me,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[me,0,0],pink:[me,192,203],cyan:[0,me,me],transparent:[me,me,me,0]},Qo=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*me+.5|0},_f=function(t,e,n){var i=t?Di(t)?[t>>16,t>>8&me,t&me]:0:ia.black,s,a,o,l,c,h,d,u,f,_;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ia[t])i=ia[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&me,i&me,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&me,t&me]}else if(t.substr(0,3)==="hsl"){if(i=_=t.match(Xh),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,s=h*2-a,i.length>3&&(i[3]*=1),i[0]=Qo(l+1/3,s,a),i[1]=Qo(l,s,a),i[2]=Qo(l-1/3,s,a);else if(~t.indexOf("="))return i=t.match(qd),n&&i.length<4&&(i[3]=1),i}else i=t.match(Xh)||ia.transparent;i=i.map(Number)}return e&&!_&&(s=i[0]/me,a=i[1]/me,o=i[2]/me,d=Math.max(s,a,o),u=Math.min(s,a,o),h=(d+u)/2,d===u?l=c=0:(f=d-u,c=h>.5?f/(2-d-u):f/(d+u),l=d===s?(a-o)/f+(a<o?6:0):d===a?(o-s)/f+2:(s-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},gf=function(t){var e=[],n=[],i=-1;return t.split(Ki).forEach(function(s){var a=s.match(hr)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},Qh=function(t,e,n){var i="",s=(t+i).match(Ki),a=e?"hsla(":"rgba(",o=0,l,c,h,d;if(!s)return t;if(s=s.map(function(u){return(u=_f(u,e,1))&&a+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=gf(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Ki,"1").split(hr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(Ki),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Ki=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ia)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),bm=/hsl[a]?\(/,vf=function(t){var e=t.join(" "),n;if(Ki.lastIndex=0,Ki.test(e))return n=bm.test(e),t[1]=Qh(t[1],n),t[0]=Qh(t[0],n,gf(t[1])),!0},ma,wn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,h,d,u,f,_=function g(m){var p=r()-i,v=m===!0,y,x,T,A;if((p>t||p<0)&&(n+=p-e),i+=p,T=i-n,y=T-a,(y>0||v)&&(A=++d.frame,u=T-d.time*1e3,d.time=T=T/1e3,a+=y+(y>=s?0:s-y),x=1),v||(l=c(g)),x)for(f=0;f<o.length;f++)o[f](T,u,A,m)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return u/(1e3/(m||60))},wake:function(){Yd&&(!jl&&sh()&&(ni=jl=window,rh=ni.document||{},Pn.gsap=mn,(ni.gsapVersions||(ni.gsapVersions=[])).push(mn.version),jd(yo||ni.GreenSockGlobals||!ni.gsap&&ni||{}),pf.forEach(mf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,a-d.time*1e3+1|0)},ma=1,_(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),ma=0,c=fa},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),a=d.time*1e3+s},add:function(m,p,v){var y=p?function(x,T,A,w){m(x,T,A,w),d.remove(y)}:m;return d.remove(m),o[v?"unshift":"push"](y),Sr(),y},remove:function(m,p){~(p=o.indexOf(m))&&o.splice(p,1)&&f>=p&&f--},_listeners:o},d})(),Sr=function(){return!ma&&wn.wake()},ee={},Sm=/^[\d.\-M][\d.\-,\s]/,wm=/["']/g,Em=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(wm,"").trim():+c,i=l.substr(o+1).trim();return e},Tm=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Am=function(t){var e=(t+"").split("("),n=ee[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Em(e[1])]:Tm(t).split(",").map(tf)):ee._CE&&Sm.test(t)?ee._CE("",t):n},Cm=function(t){return function(e){return 1-t(1-e)}},Rs=function(t,e){return t&&(Ce(t)?t:ee[t]||Am(t))||e},Fs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},a;return un(t,function(o){ee[o]=Pn[o]=s,ee[a=o.toLowerCase()]=n;for(var l in s)ee[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ee[o+"."+l]=s[l]}),s},xf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},tl=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),a=s/Yl*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*Jp((h-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:xf(o);return s=Yl/s,l.config=function(c,h){return r(t,c,h)},l},el=function r(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:xf(n);return i.config=function(s){return r(t,s)},i};un("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Fs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ee.Linear.easeNone=ee.none=ee.Linear.easeIn;Fs("Elastic",tl("in"),tl("out"),tl());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?r*o*o:o<n?r*Math.pow(o-1.5/t,2)+.75:o<i?r*(o-=2.25/t)*o+.9375:r*Math.pow(o-2.625/t,2)+.984375};Fs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Fs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Fs("Circ",function(r){return-(Wd(1-r*r)-1)});Fs("Sine",function(r){return r===1?1:-Zp(r*jp)+1});Fs("Back",el("in"),el("out"),el());ee.SteppedEase=ee.steps=Pn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,a=1-de;return function(o){return((i*Sa(0,a,o)|0)+s)*n}}};ua.ease=ee["quad.out"];un("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return lh+=r+","+r+"Params,"});var yf=function(t,e){this.id=Kp++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Jd,this.set=e?e.getSetter:ph},_a=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,br(this,+e.duration,1,1),this.data=e.data,we&&(this._ctx=we,we.data.push(this)),ma||wn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,br(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Sr(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ko(this,n),!s._dp||s.parent||sf(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&si(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===de||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Qd(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Kh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Kh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Mr(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-de?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?So(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-de?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Sa(-Math.abs(this._delay),o,s),i!==!1),Bo(this),lm(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Sr(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==de,a;if(s)for(this._tTime-=de,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+de){s=!1;break}a=a._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Ee(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&si(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(hn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?So(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=sm);var i=Xe;return Xe=n,hh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Xe=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Zh(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Zh(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Fn(this,n),hn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,hn(i)),this._dur||(this._zTime=-de),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-de:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-de,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-de)},t.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Ce(n)?n:ef,l=function(){var h=i.then;i.then=null,s&&s(),Ce(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){na(this)},r})();Ln(_a.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-de,_prom:0,_ps:!1,_rts:1});var cn=(function(r){Gd(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=hn(n.sortChildren),Te&&si(n.parent||Te,Ti(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&rf(Ti(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,a){return la(0,arguments,this),this},e.from=function(i,s,a){return la(1,arguments,this),this},e.fromTo=function(i,s,a,o){return la(2,arguments,this),this},e.set=function(i,s,a){return s.duration=0,s.parent=this,oa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Ie(i,s,Fn(this,a),1),this},e.call=function(i,s,a){return si(this,Ie.delayedCall(0,i,s),a)},e.staggerTo=function(i,s,a,o,l,c,h){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Ie(i,a,Fn(this,l)),this},e.staggerFrom=function(i,s,a,o,l,c,h){return a.runBackwards=1,oa(a).immediateRender=hn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,h)},e.staggerFromTo=function(i,s,a,o,l,c,h,d){return o.startAt=a,oa(o).immediateRender=hn(o.immediateRender),this.staggerTo(i,s,o,l,c,h,d)},e.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Ee(i),d=this._zTime<0!=i<0&&(this._initted||!c),u,f,_,g,m,p,v,y,x,T,A,w;if(this!==Te&&h>l&&i>=0&&(h=l),h!==this._tTime||a||d){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),u=h,x=this._start,y=this._ts,p=!y,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,a);if(u=Ee(h%m),h===l?(g=this._repeat,u=c):(T=Ee(h/m),g=~~T,g&&g===T&&(u=c,g--),u>c&&(u=c)),T=Mr(this._tTime,m),!o&&this._tTime&&T!==g&&this._tTime-T*m-this._dur<=0&&(T=g),A&&g&1&&(u=c-u,w=1),g!==T&&!this._lock){var R=A&&T&1,b=R===(A&&g&1);if(g<T&&(R=!R),o=R?0:h%c?c:h,this._lock=1,this.render(o||(w?0:Ee(g*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&En(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,T=g),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,o=R?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=dm(this,Ee(o),Ee(u)),v&&(h-=u-(u=v._start))),this._tTime=h,this._time=u,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!T&&(En(this,"onStart"),this._tTime!==h))return this;if(u>=o&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||u>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(u-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(u-f._start)*f._ts,s,a),u!==this._time||!this._ts&&!p){v=0,_&&(h+=this._zTime=-de);break}}f=_}else{f=this._last;for(var M=i<0?i:u;f;){if(_=f._prev,(f._act||M<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(M-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(M-f._start)*f._ts,s,a||Xe&&hh(f)),u!==this._time||!this._ts&&!p){v=0,_&&(h+=this._zTime=M?-de:de);break}}f=_}}if(v&&!s&&(this.pause(),v.render(u>=o?0:-de)._zTime=u>=o?1:-1,this._ts))return this._start=x,Bo(this),this.render(i,s,a);this._onUpdate&&!s&&En(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&es(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(En(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var a=this;if(Di(s)||(s=Fn(this,s,i)),!(i instanceof _a)){if(Je(i))return i.forEach(function(o){return a.add(o,s)}),this;if(qe(i))return this.addLabel(i,s);if(Ce(i))i=Ie.delayedCall(0,i);else return this}return this!==i?si(this,i,s):this},e.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-zn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Ie?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},e.remove=function(i){return qe(i)?this.removeLabel(i):Ce(i)?this.killTweensOf(i):(i.parent===this&&zo(this,i),i===this._recent&&(this._recent=this._last),Cs(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ee(wn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Fn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,a){var o=Ie.delayedCall(0,s||fa,a);return o.data="isPause",this._hasPause=1,si(this,o,Fn(this,i))},e.removePause=function(i){var s=this._first;for(i=Fn(this,i);s;)s._start===i&&s.data==="isPause"&&es(s),s=s._next},e.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)qi!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var a=[],o=Bn(i),l=this._first,c=Di(s),h;l;)l instanceof Ie?rm(l._targets,o)&&(c?(!qi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(h=l.getTweensOf(o,s)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,s){s=s||{};var a=this,o=Fn(a,i),l=s,c=l.startAt,h=l.onStart,d=l.onStartParams,u=l.immediateRender,f,_=Ie.to(a,Ln({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||de,onStart:function(){if(a.pause(),!f){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());_._dur!==m&&br(_,m,0,1).render(_._time,!0,!0),f=1}h&&h.apply(_,d||[])}},s));return u?_.render(0):_},e.tweenFromTo=function(i,s,a){return this.tweenTo(s,Ln({startAt:{time:Fn(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Jh(this,Fn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Jh(this,Fn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+de)},e.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Ee(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return Cs(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Cs(this)},e.totalDuration=function(i){var s=0,a=this,o=a._last,l=zn,c,h,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,si(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Ee(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;br(a,a===Te&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(Te._ts&&(Qd(Te,So(i,Te)),Zd=wn.frame),wn.frame>=Yh){Yh+=An.autoSleep||120;var s=Te._first;if((!s||!s._ts)&&An.autoSleep&&wn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||wn.sleep()}}},t})(_a);Ln(cn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Rm=function(t,e,n,i,s,a,o){var l=new dn(this._pt,t,e,0,1,Ef,null,s),c=0,h=0,d,u,f,_,g,m,p,v;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=pa(i)),a&&(v=[n,i],a(v,t,e),n=v[0],i=v[1]),u=n.match(Zo)||[];d=Zo.exec(i);)_=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==u[h++]&&(m=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:_.charAt(1)==="="?pr(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=Zo.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Xd.test(i)||p)&&(l.e=0),this._pt=l,l},uh=function(t,e,n,i,s,a,o,l,c,h){Ce(i)&&(i=i(s||0,t,a));var d=t[e],u=n!=="get"?n:Ce(d)?c?t[e.indexOf("set")||!Ce(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=Ce(d)?c?Nm:Sf:fh,_;if(qe(i)&&(~i.indexOf("random(")&&(i=pa(i)),i.charAt(1)==="="&&(_=pr(u,i)+(Ze(u)||0),(_||_===0)&&(i=_))),!h||u!==i||ec)return!isNaN(u*i)&&i!==""?(_=new dn(this._pt,t,e,+u||0,i-(u||0),typeof d=="boolean"?Fm:wf,0,f),c&&(_.fp=c),o&&_.modifier(o,this,t),this._pt=_):(!d&&!(e in t)&&ah(e,i),Rm.call(this,t,e,u,i,f,l||An.stringFilter,c))},Pm=function(t,e,n,i,s){if(Ce(t)&&(t=ca(t,s,e,n,i)),!ci(t)||t.style&&t.nodeType||Je(t)||$d(t))return qe(t)?ca(t,s,e,n,i):t;var a={},o;for(o in t)a[o]=ca(t[o],s,e,n,i);return a},Mf=function(t,e,n,i,s,a){var o,l,c,h;if(Mn[t]&&(o=new Mn[t]).init(s,o.rawVars?e[t]:Pm(e[t],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new dn(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==ur))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},qi,ec,dh=function r(t,e,n){var i=t.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,u=i.keyframes,f=i.autoRevert,_=t._dur,g=t._startAt,m=t._targets,p=t.parent,v=p&&p.data==="nested"?p.vars.targets:m,y=t._overwrite==="auto"&&!nh,x=t.timeline,T=i.easeReverse||d,A,w,R,b,M,L,O,D,U,F,N,Y,z;if(x&&(!u||!s)&&(s="none"),t._ease=Rs(s,ua.ease),t._rEase=T&&(Rs(T)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||u&&!i.stagger){if(D=m[0]?As(m[0]).harness:0,Y=D&&i[D.prop],A=bo(i,oh),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!f?g.render(-1,!0):g.revert(h&&_?ho:im),g._lazy=0),a){if(es(t._startAt=Ie.set(m,Ln({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&hn(l),startAt:null,delay:0,onUpdate:c&&function(){return En(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Xe||!o&&!f)&&t._startAt.revert(ho),o&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&_&&!g){if(e&&(o=!1),R=Ln({overwrite:!1,data:"isFromStart",lazy:o&&!g&&hn(l),immediateRender:o,stagger:0,parent:p},A),Y&&(R[D.prop]=Y),es(t._startAt=Ie.set(m,R)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Xe?t._startAt.revert(ho):t._startAt.render(-1,!0)),t._zTime=e,!o)r(t._startAt,de,de);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&hn(l)||l&&!_,w=0;w<m.length;w++){if(M=m[w],O=M._gsap||ch(m)[w]._gsap,t._ptLookup[w]=F={},Kl[O.id]&&ji.length&&Mo(),N=v===m?w:v.indexOf(M),D&&(U=new D).init(M,Y||A,t,N,v)!==!1&&(t._pt=b=new dn(t._pt,M,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(Q){F[Q]=b}),U.priority&&(L=1)),!D||Y)for(R in A)Mn[R]&&(U=Mf(R,A,t,N,M,v))?U.priority&&(L=1):F[R]=b=uh.call(t,M,R,"get",A[R],N,v,0,i.stringFilter);t._op&&t._op[w]&&t.kill(M,t._op[w]),y&&t._pt&&(qi=t,Te.killTweensOf(M,F,t.globalTime(e)),z=!t.parent,qi=0),t._pt&&l&&(Kl[O.id]=1)}L&&Tf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!z,u&&e<=0&&x.render(zn,!0,!0)},Lm=function(t,e,n,i,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,u,f;if(!c)for(c=t._ptCache[e]=[],u=t._ptLookup,f=t._targets.length;f--;){if(h=u[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return ec=1,t.vars[e]="+=0",dh(t,o),ec=0,l?da(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)d=c[f],h=d._pt||d,h.s=(i||i===0)&&!s?i:h.s+(i||0)+a*h.c,h.c=n-h.s,d.e&&(d.e=Re(n)+Ze(d.e)),d.b&&(d.b=h.s+Ze(d.b))},Dm=function(t,e){var n=t[0]?As(t[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return e;s=yr({},e);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},Im=function(t,e,n,i){var s=e.ease||i||"power1.inOut",a,o;if(Je(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},ca=function(t,e,n,i,s){return Ce(t)?t.call(e,n,i,s):qe(t)&&~t.indexOf("random(")?pa(t):t},Eo=lh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",bf={};un(Eo+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return bf[r]=1});Eo=Eo.split(",");var Ie=(function(r){Gd(t,r);function t(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:oa(i))||this;var l=o.vars,c=l.duration,h=l.delay,d=l.immediateRender,u=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=i.parent||Te,v=(Je(n)||$d(n)?Di(n[0]):"length"in i)?[n]:Bn(n),y,x,T,A,w,R,b,M;if(o._targets=v.length?ch(v):da("GSAP target "+n+" not found. https://gsap.com",!An.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,_||u||Pa(c)||Pa(h)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(y=o.timeline=new cn({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:v}),y.kill(),y.parent=y._dp=Ti(o),y._start=0,u||Pa(c)||Pa(h)){if(A=v.length,b=u&&cf(u),ci(u))for(w in u)~Eo.indexOf(w)&&(M||(M={}),M[w]=u[w]);for(x=0;x<A;x++)T=bo(i,bf),T.stagger=0,L&&(T.easeReverse=L),M&&yr(T,M),R=v[x],T.duration=+ca(c,Ti(o),x,R,v),T.delay=(+ca(h,Ti(o),x,R,v)||0)-o._delay,!u&&A===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),y.to(R,T,b?b(x,R,v):0),y._ease=ee.none;y.duration()?c=h=0:o.timeline=0}else if(_){oa(Ln(y.vars.defaults,{ease:"none"})),y._ease=Rs(_.ease||i.ease||"none");var O=0,D,U,F;if(Je(_))_.forEach(function(N){return y.to(v,N,">")}),y.duration();else{T={};for(w in _)w==="ease"||w==="easeEach"||Im(w,_[w],T,_.easeEach);for(w in T)for(D=T[w].sort(function(N,Y){return N.t-Y.t}),O=0,x=0;x<D.length;x++)U=D[x],F={ease:U.e,duration:(U.t-(x?D[x-1].t:0))/100*c},F[w]=U.v,y.to(v,F,O),O+=F.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return f===!0&&!nh&&(qi=Ti(o),Te.killTweensOf(v),qi=0),si(p,Ti(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!_&&o._start===Ee(p._time)&&hn(d)&&cm(Ti(o))&&p.data!=="nested")&&(o._tTime=-de,o.render(Math.max(0,-h)||0)),m&&rf(Ti(o),m),o}var e=t.prototype;return e.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-de&&!h?l:i<de?0:i,u,f,_,g,m,p,v,y;if(!c)um(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=d,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,s,a);if(u=Ee(d%g),d===l?(_=this._repeat,u=c):(m=Ee(d/g),_=~~m,_&&_===m?(u=c,_--):u>c&&(u=c)),p=this._yoyo&&_&1,p&&(u=c-u),m=Mr(this._tTime,g),u===o&&!a&&this._initted&&_===m)return this._tTime=d,this;_!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&u!==g&&this._initted&&(this._lock=a=1,this.render(Ee(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(af(this,h?i:u,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var x=u<o;if(x!==this._inv){var T=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(x?-1:1)/T:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(u/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!m&&(En(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(u/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&Zl(this,i,s,a),En(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&En(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&Zl(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&es(this,1),!s&&!(h&&!o)&&(d||o||p)&&(En(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,a,o,l){ma||wn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||dh(this,c),h=this._ease(c/this._dur),Lm(this,i,s,a,o,h,c,l)?this.resetTo(i,s,a,o,1):(ko(this,0),this.parent||nf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?na(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Xe),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,qi&&qi.vars.overwrite!==!0)._first||na(this),this.parent&&a!==this.timeline.totalDuration()&&br(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Bn(i):o,c=this._ptLookup,h=this._pt,d,u,f,_,g,m,p;if((!s||s==="all")&&om(o,l))return s==="all"&&(this._pt=0),na(this);for(d=this._op=this._op||[],s!=="all"&&(qe(s)&&(g={},un(s,function(v){return g[v]=1}),s=g),s=Dm(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){u=c[p],s==="all"?(d[p]=s,_=u,f={}):(f=d[p]=d[p]||{},_=s);for(g in _)m=u&&u[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&zo(this,m,"_pt"),delete u[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&na(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return la(1,arguments)},t.delayedCall=function(i,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,s,a){return la(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,a){return Te.killTweensOf(i,s,a)},t})(_a);Ln(Ie.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});un("staggerTo,staggerFrom,staggerFromTo",function(r){Ie[r]=function(){var t=new cn,e=Jl.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var fh=function(t,e,n){return t[e]=n},Sf=function(t,e,n){return t[e](n)},Nm=function(t,e,n,i){return t[e](i.fp,n)},Um=function(t,e,n){return t.setAttribute(e,n)},ph=function(t,e){return Ce(t[e])?Sf:ih(t[e])&&t.setAttribute?Um:fh},wf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Fm=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Ef=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},mh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Om=function(t,e,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(t,e,n),s=a},zm=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?zo(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Bm=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Tf=function(t){for(var e=t._pt,n,i,s,a;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=s},dn=(function(){function r(e,n,i,s,a,o,l,c,h){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||wf,this.d=l||this,this.set=c||fh,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Bm,this.m=n,this.mt=s,this.tween=i},r})();un(lh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return oh[r]=1});Pn.TweenMax=Pn.TweenLite=Ie;Pn.TimelineLite=Pn.TimelineMax=cn;Te=new cn({sortChildren:!1,defaults:ua,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});An.stringFilter=vf;var Ps=[],fo={},km=[],tu=0,Vm=0,nl=function(t){return(fo[t]||km).map(function(e){return e()})},ga=function(){var t=Date.now(),e=[];t-tu>2&&(nl("matchMediaInit"),Ps.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=ni.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),nl("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),tu=t,nl("matchMedia"))},Af=(function(){function r(e,n){this.selector=n&&Ql(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Vm++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ce(n)&&(s=i,i=n,n=Ce);var a=this,o=function(){var c=we,h=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=Ql(s)),we=a,d=i.apply(a,arguments),Ce(d)&&a._r.push(d),we=c,a.selector=h,a.isReverted=!1,d};return a.last=o,n===Ce?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=we;we=null,n(this),we=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Ie&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof cn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ie)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Ps.length;a--;)Ps[a].id===this.id&&Ps.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(ga):o.removeEventListener("change",ga)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),Hm=(function(){function r(e){this.contexts=[],this.scope=e,we&&we.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){ci(n)||(n={matches:n});var a=new Af(0,s||this.scope),o=a.conditions={},l,c,h;we&&!a.selector&&(a.selector=we.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=ni.matchMedia(n[c]),l&&(Ps.indexOf(a)<0&&Ps.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(ga):l.addEventListener("change",ga),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(d){return a.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),To={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return mf(i)})},timeline:function(t){return new cn(t)},getTweensOf:function(t,e){return Te.getTweensOf(t,e)},getProperty:function(t,e,n,i){qe(t)&&(t=Bn(t)[0]);var s=As(t||{}).get,a=n?ef:tf;return n==="native"&&(n=""),t&&(e?a((Mn[e]&&Mn[e].get||s)(t,e,n,i)):function(o,l,c){return a((Mn[o]&&Mn[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Bn(t),t.length>1){var i=t.map(function(h){return mn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var d=s;d--;)i[d](h)}}t=t[0]||{};var a=Mn[e],o=As(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var d=new a;ur._pt=0,d.init(t,n?h+n:h,ur,0,[t]),d.render(1,d),ur._pt&&mh(1,ur)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=mn.to(t,Ln((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return s.resetTo(e,l,c,h)};return a.tween=s,a},isTweening:function(t){return Te.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Rs(t.ease,ua.ease)),jh(ua,t||{})},config:function(t){return jh(An,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Mn[o]&&!Pn[o]&&da(e+" effect requires "+o+" plugin.")}),Jo[e]=function(o,l,c){return n(Bn(o),Ln(l||{},s),c)},a&&(cn.prototype[e]=function(o,l,c){return this.add(Jo[e](o,ci(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ee[t]=Rs(e)},parseEase:function(t,e){return arguments.length?Rs(t,e):ee},getById:function(t){return Te.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new cn(t),i,s;for(n.smoothChildTiming=hn(t.smoothChildTiming),Te.remove(n),n._dp=0,n._time=n._tTime=Te._time,i=Te._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Ie&&i.vars.onComplete===i._targets[0]))&&si(n,i,i._start-i._delay),i=s;return si(Te,n,0),n},context:function(t,e){return t?new Af(t,e):we},matchMedia:function(t){return new Hm(t)},matchMediaRefresh:function(){return Ps.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||ga()},addEventListener:function(t,e){var n=fo[t]||(fo[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=fo[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:xm,wrapYoyo:ym,distribute:cf,random:uf,snap:hf,normalize:vm,getUnit:Ze,clamp:pm,splitColor:_f,toArray:Bn,selector:Ql,mapRange:ff,pipe:_m,unitize:gm,interpolate:Mm,shuffle:lf},install:jd,effects:Jo,ticker:wn,updateRoot:cn.updateRoot,plugins:Mn,globalTimeline:Te,core:{PropTween:dn,globals:Kd,Tween:Ie,Timeline:cn,Animation:_a,getCache:As,_removeLinkedListItem:zo,reverting:function(){return Xe},context:function(t){return t&&we&&(we.data.push(t),t._ctx=we),we},suppressOverwrites:function(t){return nh=t}}};un("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return To[r]=Ie[r]});wn.add(cn.updateRoot);ur=To.to({},{duration:0});var Gm=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Wm=function(t,e){var n=t._targets,i,s,a;for(i in e)for(s=n.length;s--;)a=t._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=Gm(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[s],i))},il=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(qe(s)&&(l={},un(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Wm(o,s)}}}},mn=To.registerPlugin({name:"attr",init:function(t,e,n,i,s){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)Xe?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},il("roundProps",tc),il("modifiers"),il("snap",hf))||To;Ie.version=cn.version=mn.version="3.15.1";Yd=1;sh()&&Sr();ee.Power0;ee.Power1;ee.Power2;ee.Power3;ee.Power4;ee.Linear;ee.Quad;ee.Cubic;ee.Quart;ee.Quint;ee.Strong;ee.Elastic;ee.Back;ee.SteppedEase;ee.Bounce;ee.Sine;ee.Expo;ee.Circ;var eu,Xi,mr,_h,ws,nu,gh,$m=function(){return typeof window<"u"},Ii={},xs=180/Math.PI,_r=Math.PI/180,ks=Math.atan2,iu=1e8,vh=/([A-Z])/g,qm=/(left|right|width|margin|padding|x)/i,Xm=/[\s,\(]\S/,oi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},nc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Ym=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},jm=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Km=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Zm=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Cf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Rf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Jm=function(t,e,n){return t.style[e]=n},Qm=function(t,e,n){return t.style.setProperty(e,n)},t_=function(t,e,n){return t._gsap[e]=n},e_=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},n_=function(t,e,n,i,s){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},i_=function(t,e,n,i,s){var a=t._gsap;a[e]=n,a.renderTransform(s,a)},Ae="transform",fn=Ae+"Origin",s_=function r(t,e){var n=this,i=this.target,s=i.style,a=i._gsap;if(t in Ii&&s){if(this.tfm=this.tfm||{},t!=="transform")t=oi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Ai(i,o)}):this.tfm[t]=a.x?a[t]:Ai(i,t),t===fn&&(this.tfm.zOrigin=a.zOrigin);else return oi.transform.split(",").forEach(function(o){return r.call(n,o,e)});if(this.props.indexOf(Ae)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(fn,e,"")),t=Ae}(s||e)&&this.props.push(t,e,s[t])},Pf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},r_=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(vh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=gh(),(!s||!s.isStart)&&!n[Ae]&&(Pf(n),i.zOrigin&&n[fn]&&(n[fn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Lf=function(t,e){var n={target:t,props:[],revert:r_,save:s_};return t._gsap||mn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Df,ic=function(t,e){var n=Xi.createElementNS?Xi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Xi.createElement(t);return n&&n.style?n:Xi.createElement(t)},Tn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(vh,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,wr(e)||e,1)||""},su="O,Moz,ms,Ms,Webkit".split(","),wr=function(t,e,n){var i=e||ws,s=i.style,a=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(su[a]+t in s););return a<0?null:(a===3?"ms":a>=0?su[a]:"")+t},sc=function(){$m()&&window.document&&(eu=window,Xi=eu.document,mr=Xi.documentElement,ws=ic("div")||{style:{}},ic("div"),Ae=wr(Ae),fn=Ae+"Origin",ws.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Df=!!wr("perspective"),gh=mn.core.reverting,_h=1)},ru=function(t){var e=t.ownerSVGElement,n=ic("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),mr.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),mr.removeChild(n),s},au=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},If=function(t){var e,n;try{e=t.getBBox()}catch{e=ru(t),n=1}return e&&(e.width||e.height)||n||(e=ru(t)),e&&!e.width&&!e.x&&!e.y?{x:+au(t,["x","cx","x1"])||0,y:+au(t,["y","cy","y1"])||0,width:0,height:0}:e},Nf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&If(t))},ns=function(t,e){if(e){var n=t.style,i;e in Ii&&e!==fn&&(e=Ae),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(vh,"-$1").toLowerCase())):n.removeAttribute(e)}},Yi=function(t,e,n,i,s,a){var o=new dn(t._pt,e,n,0,1,a?Rf:Cf);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},ou={deg:1,rad:1,turn:1},a_={grid:1,flex:1},is=function r(t,e,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=ws.style,l=qm.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,u=i==="px",f=i==="%",_,g,m,p;if(i===a||!s||ou[i]||ou[a])return s;if(a!=="px"&&!u&&(s=r(t,e,n,"px")),p=t.getCTM&&Nf(t),(f||a==="%")&&(Ii[e]||~e.indexOf("adius")))return _=p?t.getBBox()[l?"width":"height"]:t[h],Re(f?s/_*d:s/100*_);if(o[l?"width":"height"]=d+(u?a:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Xi||!g.appendChild)&&(g=Xi.body),m=g._gsap,m&&f&&m.width&&l&&m.time===wn.time&&!m.uncache)return Re(s/m.width*d);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+i,_=t[h],v?t.style[e]=v:ns(t,e)}else(f||a==="%")&&!a_[Tn(g,"display")]&&(o.position=Tn(t,"position")),g===t&&(o.position="static"),g.appendChild(ws),_=ws[h],g.removeChild(ws),o.position="absolute";return l&&f&&(m=As(g),m.time=wn.time,m.width=g[h]),Re(u?_*s/d:_&&s?d/_*s:0)},Ai=function(t,e,n,i){var s;return _h||sc(),e in oi&&e!=="transform"&&(e=oi[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ii[e]&&e!=="transform"?(s=xa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Co(Tn(t,fn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Ao[e]&&Ao[e](t,e,n)||Tn(t,e)||Jd(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?is(t,e,s,n)+n:s},o_=function(t,e,n,i){if(!n||n==="none"){var s=wr(e,t,1),a=s&&Tn(t,s,1);a&&a!==n?(e=s,n=a):e==="borderColor"&&(n=Tn(t,"borderTopColor"))}var o=new dn(this._pt,t.style,e,0,1,Ef),l=0,c=0,h,d,u,f,_,g,m,p,v,y,x,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Tn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=Tn(t,e)||i,g?t.style[e]=g:ns(t,e)),h=[n,i],vf(h),n=h[0],i=h[1],u=n.match(hr)||[],T=i.match(hr)||[],T.length){for(;d=hr.exec(i);)m=d[0],v=i.substring(l,d.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),m!==(g=u[c++]||"")&&(f=parseFloat(g)||0,x=g.substr((f+"").length),m.charAt(1)==="="&&(m=pr(f,m)+x),p=parseFloat(m),y=m.substr((p+"").length),l=hr.lastIndex-y.length,y||(y=y||An.units[e]||x,l===i.length&&(i+=y,o.e+=y)),x!==y&&(f=is(t,e,g,y)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:f,c:p-f,m:_&&_<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?Rf:Cf;return Xd.test(i)&&(o.e=0),this._pt=o,o},lu={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},l_=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=lu[n]||n,e[1]=lu[i]||i,e.join(" ")},c_=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Ii[o]&&(l=1,o=o==="transformOrigin"?fn:Ae),ns(n,o);l&&(ns(n,Ae),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",xa(n,1),a.uncache=1,Pf(i)))}},Ao={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var a=t._pt=new dn(t._pt,e,n,0,0,c_);return a.u=i,a.pr=-10,a.tween=s,t._props.push(n),1}}},va=[1,0,0,1,0,0],Uf={},Ff=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},cu=function(t){var e=Tn(t,Ae);return Ff(e)?va:e.substr(7).match(qd).map(Re)},xh=function(t,e){var n=t._gsap||As(t),i=t.style,s=cu(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?va:s):(s===va&&!t.offsetParent&&t!==mr&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,mr.appendChild(t)),s=cu(t),l?i.display=l:ns(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):mr.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},rc=function(t,e,n,i,s,a){var o=t._gsap,l=s||xh(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,d=o.xOffset||0,u=o.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],v=l[5],y=e.split(" "),x=parseFloat(y[0])||0,T=parseFloat(y[1])||0,A,w,R,b;n?l!==va&&(w=f*m-_*g)&&(R=x*(m/w)+T*(-g/w)+(g*v-m*p)/w,b=x*(-_/w)+T*(f/w)-(f*v-_*p)/w,x=R,T=b):(A=If(t),x=A.x+(~y[0].indexOf("%")?x/100*A.width:x),T=A.y+(~(y[1]||y[0]).indexOf("%")?T/100*A.height:T)),i||i!==!1&&o.smooth?(p=x-c,v=T-h,o.xOffset=d+(p*f+v*g)-p,o.yOffset=u+(p*_+v*m)-v):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=T,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[fn]="0px 0px",a&&(Yi(a,o,"xOrigin",c,x),Yi(a,o,"yOrigin",h,T),Yi(a,o,"xOffset",d,o.xOffset),Yi(a,o,"yOffset",u,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+T)},xa=function(t,e){var n=t._gsap||new yf(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Tn(t,fn)||"0",h,d,u,f,_,g,m,p,v,y,x,T,A,w,R,b,M,L,O,D,U,F,N,Y,z,Q,ot,ut,at,Ot,Z,st;return h=d=u=g=m=p=v=y=x=0,f=_=1,n.svg=!!(t.getCTM&&Nf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ae]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ae]!=="none"?l[Ae]:"")),i.scale=i.rotate=i.translate="none"),w=xh(t,n.svg),n.svg&&(n.uncache?(z=t.getBBox(),c=n.xOrigin-z.x+"px "+(n.yOrigin-z.y)+"px",Y=""):Y=!e&&t.getAttribute("data-svg-origin"),rc(t,Y||c,!!Y||n.originIsAbsolute,n.smooth!==!1,w)),T=n.xOrigin||0,A=n.yOrigin||0,w!==va&&(L=w[0],O=w[1],D=w[2],U=w[3],h=F=w[4],d=N=w[5],w.length===6?(f=Math.sqrt(L*L+O*O),_=Math.sqrt(U*U+D*D),g=L||O?ks(O,L)*xs:0,v=D||U?ks(D,U)*xs+g:0,v&&(_*=Math.abs(Math.cos(v*_r))),n.svg&&(h-=T-(T*L+A*D),d-=A-(T*O+A*U))):(st=w[6],Ot=w[7],ot=w[8],ut=w[9],at=w[10],Z=w[11],h=w[12],d=w[13],u=w[14],R=ks(st,at),m=R*xs,R&&(b=Math.cos(-R),M=Math.sin(-R),Y=F*b+ot*M,z=N*b+ut*M,Q=st*b+at*M,ot=F*-M+ot*b,ut=N*-M+ut*b,at=st*-M+at*b,Z=Ot*-M+Z*b,F=Y,N=z,st=Q),R=ks(-D,at),p=R*xs,R&&(b=Math.cos(-R),M=Math.sin(-R),Y=L*b-ot*M,z=O*b-ut*M,Q=D*b-at*M,Z=U*M+Z*b,L=Y,O=z,D=Q),R=ks(O,L),g=R*xs,R&&(b=Math.cos(R),M=Math.sin(R),Y=L*b+O*M,z=F*b+N*M,O=O*b-L*M,N=N*b-F*M,L=Y,F=z),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=Re(Math.sqrt(L*L+O*O+D*D)),_=Re(Math.sqrt(N*N+st*st)),R=ks(F,N),v=Math.abs(R)>2e-4?R*xs:0,x=Z?1/(Z<0?-Z:Z):0),n.svg&&(Y=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Ff(Tn(t,Ae)),Y&&t.setAttribute("transform",Y))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=u+a,n.scaleX=Re(f),n.scaleY=Re(_),n.rotation=Re(g)+o,n.rotationX=Re(m)+o,n.rotationY=Re(p)+o,n.skewX=v+o,n.skewY=y+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[fn]=Co(c)),n.xOffset=n.yOffset=0,n.force3D=An.force3D,n.renderTransform=n.svg?u_:Df?Of:h_,n.uncache=0,n},Co=function(t){return(t=t.split(" "))[0]+" "+t[1]},sl=function(t,e,n){var i=Ze(e);return Re(parseFloat(e)+parseFloat(is(t,"x",n+"px",i)))+i},h_=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Of(t,e)},cs="0deg",kr="0px",hs=") ",Of=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,u=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,v=n.target,y=n.zOrigin,x="",T=p==="auto"&&t&&t!==1||p===!0;if(y&&(d!==cs||h!==cs)){var A=parseFloat(h)*_r,w=Math.sin(A),R=Math.cos(A),b;A=parseFloat(d)*_r,b=Math.cos(A),a=sl(v,a,w*b*-y),o=sl(v,o,-Math.sin(A)*-y),l=sl(v,l,R*b*-y+y)}m!==kr&&(x+="perspective("+m+hs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(T||a!==kr||o!==kr||l!==kr)&&(x+=l!==kr||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+hs),c!==cs&&(x+="rotate("+c+hs),h!==cs&&(x+="rotateY("+h+hs),d!==cs&&(x+="rotateX("+d+hs),(u!==cs||f!==cs)&&(x+="skew("+u+", "+f+hs),(_!==1||g!==1)&&(x+="scale("+_+", "+g+hs),v.style[Ae]=x||"translate(0, 0)"},u_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,u=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,v=n.forceCSS,y=parseFloat(a),x=parseFloat(o),T,A,w,R,b;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=_r,c*=_r,T=Math.cos(l)*d,A=Math.sin(l)*d,w=Math.sin(l-c)*-u,R=Math.cos(l-c)*u,c&&(h*=_r,b=Math.tan(c-h),b=Math.sqrt(1+b*b),w*=b,R*=b,h&&(b=Math.tan(h),b=Math.sqrt(1+b*b),T*=b,A*=b)),T=Re(T),A=Re(A),w=Re(w),R=Re(R)):(T=d,R=u,A=w=0),(y&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(y=is(f,"x",a,"px"),x=is(f,"y",o,"px")),(_||g||m||p)&&(y=Re(y+_-(_*T+g*w)+m),x=Re(x+g-(_*A+g*R)+p)),(i||s)&&(b=f.getBBox(),y=Re(y+i/100*b.width),x=Re(x+s/100*b.height)),b="matrix("+T+","+A+","+w+","+R+","+y+","+x+")",f.setAttribute("transform",b),v&&(f.style[Ae]=b)},d_=function(t,e,n,i,s){var a=360,o=qe(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?xs:1),c=l-i,h=i+c+"deg",d,u;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*iu)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*iu)%a-~~(c/a)*a)),t._pt=u=new dn(t._pt,e,n,i,c,Ym),u.e=h,u.u="deg",t._props.push(n),u},hu=function(t,e){for(var n in e)t[n]=e[n];return t},f_=function(t,e,n){var i=hu({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,d,u,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ae]=e,o=xa(n,1),ns(n,Ae),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ae],a[Ae]=e,o=xa(n,1),a[Ae]=c);for(l in Ii)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(f=Ze(c),_=Ze(h),d=f!==_?is(n,l,c,_):parseFloat(c),u=parseFloat(h),t._pt=new dn(t._pt,o,l,d,u-d,nc),t._pt.u=_||0,t._props.push(l));hu(o,i)};un("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",a=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?r+o:"border"+o+r});Ao[t>1?"border"+r:r]=function(o,l,c,h,d){var u,f;if(arguments.length<4)return u=a.map(function(_){return Ai(o,_,c)}),f=u.join(" "),f.split(u[0]).length===5?u[0]:f;u=(h+"").split(" "),f={},a.forEach(function(_,g){return f[_]=u[g]=u[g]||u[(g-1)/2|0]}),o.init(l,f,d)}});var zf={name:"css",register:sc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var a=this._props,o=t.style,l=n.vars.startAt,c,h,d,u,f,_,g,m,p,v,y,x,T,A,w,R,b;_h||sc(),this.styles=this.styles||Lf(t),R=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(Mn[g]&&Mf(g,e,n,i,t,s)))){if(f=typeof h,_=Ao[g],f==="function"&&(h=h.call(n,i,t,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=pa(h)),_)_(this,t,g,h,n)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Ki.lastIndex=0,Ki.test(c)||(m=Ze(c),p=Ze(h),p?m!==p&&(c=is(t,g,c,p)+p):m&&(h+=m)),this.add(o,"setProperty",c,h,i,s,0,0,g),a.push(g),R.push(g,0,o[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],qe(c)&&~c.indexOf("random(")&&(c=pa(c)),Ze(c+"")||c==="auto"||(c+=An.units[g]||Ze(Ai(t,g))||""),(c+"").charAt(1)==="="&&(c=Ai(t,g))):c=Ai(t,g),u=parseFloat(c),v=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),d=parseFloat(h),g in oi&&(g==="autoAlpha"&&(u===1&&Ai(t,"visibility")==="hidden"&&d&&(u=0),R.push("visibility",0,o.visibility),Yi(this,o,"visibility",u?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=oi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in Ii,y){if(this.styles.save(g),b=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=Tn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var M=t.style.perspective;t.style.perspective=h,h=Tn(t,"perspective"),M?t.style.perspective=M:ns(t,"perspective")}d=parseFloat(h)}if(x||(T=t._gsap,T.renderTransform&&!e.parseTransform||xa(t,e.parseTransform),A=e.smoothOrigin!==!1&&T.smooth,x=this._pt=new dn(this._pt,o,Ae,0,1,T.renderTransform,T,0,-1),x.dep=1),g==="scale")this._pt=new dn(this._pt,T,"scaleY",T.scaleY,(v?pr(T.scaleY,v+d):d)-T.scaleY||0,nc),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){R.push(fn,0,o[fn]),h=l_(h),T.svg?rc(t,h,0,A,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==T.zOrigin&&Yi(this,T,"zOrigin",T.zOrigin,p),Yi(this,o,g,Co(c),Co(h)));continue}else if(g==="svgOrigin"){rc(t,h,1,A,0,this);continue}else if(g in Uf){d_(this,T,g,u,v?pr(u,v+h):h);continue}else if(g==="smoothOrigin"){Yi(this,T,"smooth",T.smooth,h);continue}else if(g==="force3D"){T[g]=h;continue}else if(g==="transform"){f_(this,h,t);continue}}else g in o||(g=wr(g)||g);if(y||(d||d===0)&&(u||u===0)&&!Xm.test(h)&&g in o)m=(c+"").substr((u+"").length),d||(d=0),p=Ze(h)||(g in An.units?An.units[g]:m),m!==p&&(u=is(t,g,c,p)),this._pt=new dn(this._pt,y?T:o,g,u,(v?pr(u,v+d):d)-u,!y&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?Zm:nc),this._pt.u=p||0,y&&b!==h?(this._pt.b=c,this._pt.e=b,this._pt.r=Km):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=jm);else if(g in o)o_.call(this,t,g,c,v?v+h:h);else if(g in t)this.add(t,g,c||t[g],v?v+h:h,i,s);else if(g!=="parseTransform"){ah(g,h);continue}y||(g in o?R.push(g,0,o[g]):typeof t[g]=="function"?R.push(g,2,t[g]()):R.push(g,1,c||t[g])),a.push(g)}}w&&Tf(this)},render:function(t,e){if(e.tween._time||!gh())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ai,aliases:oi,getSetter:function(t,e,n){var i=oi[e];return i&&i.indexOf(",")<0&&(e=i),e in Ii&&e!==fn&&(t._gsap.x||Ai(t,"x"))?n&&nu===n?e==="scale"?e_:t_:(nu=n||{})&&(e==="scale"?n_:i_):t.style&&!ih(t.style[e])?Jm:~e.indexOf("-")?Qm:ph(t,e)},core:{_removeProperty:ns,_getMatrix:xh}};mn.utils.checkPrefix=wr;mn.core.getStyleSaver=Lf;(function(r,t,e,n){var i=un(r+","+t+","+e,function(s){Ii[s]=1});un(t,function(s){An.units[s]="deg",Uf[s]=1}),oi[i[13]]=r+","+t,un(n,function(s){var a=s.split(":");oi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");un("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){An.units[r]="px"});mn.registerPlugin(zf);var _e=mn.registerPlugin(zf)||mn;_e.core.Tween;const p_={profile:"Профиль",progress_c:"Прогресс коллекции",tagline:"Кости · Карты · Судьба",resume_hint:"Бой ещё идёт",play_hint:"Нажмите, чтобы начать матч",daily_d:"Заберите бонус судьбы",daily_done:"Возвращайтесь завтра",collection_t:"Коллекция карт",collected:"собрано",search_ph:"Поиск карты…",suits:"Масти",make_deck:"Создать колоду",pack_open:"Открытие пака",take_all:"Забрать все",cards_added:"Карт добавлено в коллекцию: {n}",tap_next:"нажмите, чтобы продолжить",chance:"шанс",got_c:"Простая карта",got_r:"Редкая карта!",got_e:"Эпическая карта!",got_l:"Легендарная карта!",tag_hit:"Хит",tag_epic:"Выгодно",tag_best:"Новинка",refresh_in:"Обновление через",season_name:"FATE",days_left:"Осталось: {n} дн.",pass_level:"Уровень пропуска",prem_active:"Премиум-пропуск активен",prem_title:"Премиум-пропуск",prem_d:"Все награды премиум-ряда, 30 уровней",activate:"Активировать",xp:"опыта",match_over:"Матч завершён",win_sub:"Соперник повержен",lose_sub:"Судьба отвернулась",win_rewards:"Награды за победу",streak:"Серия побед",new_card:"Новая карта!",again:"Ещё раз",to_menu:"В меню",your_hand:"Твоя рука",help:"Помощь",pts:"очков рейтинга",to_rank:"До ранга «{r}» осталось {n}",title:"Dreadroll",play:"В бой",play_card:"Разыграть",waiting_host:"Ждём, когда создатель начнёт бой",home:"Главная",cards:"Карты",shop:"Магазин",pass:"Пропуск",top:"Рейтинг",quick:"Quick Battle",quick_d:"случайный бой",duel:"Duel",duel_d:"1 на 1 · рейтинг",team:"2 vs 2",team_d:"с другом",boss_left:"попытки: {n} из 3",boss_dead_s:"новый босс завтра",boss:"Daily Boss",boss_d:"Награды ×2",maze:"Dark Labyrinth",maze_d:"6 залов, одна жизнь",event:"Событие",energy:"Энергия",gold:"Золото",gems:"Кристаллы",lvl:"Ур.",rank:"Ранг",rating:"Рейтинг",season:"Сезон",no_energy:"Не хватает энергии",no_money:"Не хватает средств",next_energy:"Следующая через",attack:"Атака",defense:"Защита",resource:"Ресурс",mana:"Мана",armor:"Броня",hp:"Здоровье",throw_hint:"Потряси и брось кости",tap_throw:"Бросить",reroll:"Перебросить",reroll_sel:"Перебросить ({n})",commit:"Применить",end_turn:"Конец хода",your_turn:"Твой ход",enemy_turn:"Ход противника",ally_turn:"Ход союзника",swap_hint:"Нажми на две кости, чтобы поменять их местами",cards_hint:"Разыгрывай карты за ману",not_enough_mana:"Не хватает маны",pick_target:"Цель",fate:"Судьба! ×1.5",victory:"Победа",defeat:"Поражение",rewards:"Награды",continue:"Продолжить",surrender:"Сдаться",surrender_q:"Сдаться и покинуть бой?",yes:"Да",no:"Нет",close:"Закрыть",back:"Назад",ok:"Понятно",collection:"Коллекция",deck:"Колода",all:"Все",progress:"Собрано",copies:"Копии",level:"Уровень",upgrade:"Улучшить",max_lv:"Максимальный уровень",in_deck:"В колоде",add_deck:"В колоду",remove_deck:"Убрать",deck_full:"В колоде уже 12 карт",deck_need:"Нужно ровно 12 карт",save_deck:"Сохранить колоду",make_ava:"Сделать аватаром",locked:"Не найдена",new:"Новая",r_C:"Простая",r_R:"Редкая",r_E:"Эпическая",r_L:"Легендарная",s_k:"Bones",s_b:"Blood",s_r:"Runes",s_s:"Shadows",packs:"Наборы карт",p_small:"Small Pack",p_big:"Big Pack",p_epic:"Epic Pack",p_legend:"Legendary Pack",p_small_d:"3 карты",p_big_d:"10 карт, эпическая гарантирована",p_epic_d:"5 карт, эпическая гарантирована",p_legend_d:"10 карт, легендарная гарантирована",open:"Открыть",tap_open:"Нажми, чтобы открыть",daily_offers:"Предложения дня",buy:"Купить",bought:"Куплено",free:"Бесплатно",take:"Забрать",gems_for_stars:"Кристаллы",best:"Выгодно",energy_pack:"Энергия",pass_title:"Battle Pass",pass_free:"Бесплатно",pass_prem:"Премиум",pass_buy:"Открыть премиум",pass_xp:"Опыт пропуска",claim:"Забрать",claimed:"Получено",daily:"Ежедневная награда",day:"День",mail:"Почта",mail_empty:"Писем пока нет",settings:"Настройки",language:"Язык",sound:"Звук",on:"Вкл",off:"Выкл",promo:"Промокод",apply:"Применить",friends:"Друзья",invite:"Позвать друга",invite_d:"Вам обоим — 30 кристаллов и набор",copy:"Скопировать",copied:"Скопировано",world:"Мир",you:"Ты",place:"место",online:"в сети",no_friends:"Позови друзей — сражайтесь вместе 2 vs 2",searching:"Ищем соперника",searching_d:"Если живой игрок не найдётся, сразишься с тенью игрока",cancel:"Отмена",found:"Соперник найден",room:"Комната",room_d:"Отправь другу ссылку — когда он зайдёт, начинайте бой",waiting_friend:"Ждём друга…",start:"Начать",share:"Отправить другу",join_room:"Войти в комнату",code:"Код",host:"Создатель",guest:"Друг",vs_pair:"Против вас — пара сильных теней",boss_tries:"Ежедневный рейд · {n}/3",boss_dead:"Босс повержен — новый завтра",boss_hp:"Здоровье босса",maze_step:"Зал {n} из 6",maze_pick:"Выбери дар",maze_go:"В следующий зал",maze_quit:"Покинуть лабиринт",maze_start:"Войти в лабиринт",g_heal:"Исцеление +{n}",g_max:"Здоровье макс. +{n}",g_gold:"Золото +{n}",g_arm:"Броня в начале боя +{n}",g_dice:"Кости +{n} в начале боя",intent_atk:"Атакует",intent_def:"Защищается",intent_heal:"Лечится",intent_buff:"Усиливается",intent_poison:"Отравляет",intent_weak:"Ослабляет",intent_aoe:"Бьёт всех",st_poison:"Яд",st_weak:"Слабость",st_boost:"Ярость",st_atkplus:"Сила",st_dice:"Удача",st_buff:"Мощь",e_dmg:"Урон {n}",e_pierce:"Урон {n} сквозь броню",e_aoe:"Урон {n} всем врагам",e_arm:"Броня {n}",e_heal:"Лечение {n}",e_mana:"Мана +{n}",e_draw:"Взять карт: {n}",e_poison:"Яд {n}",e_poisonall:"Яд {n} всем",e_weak:"Слабость {n} х.",e_boost:"Атака ×2 в этот ход",e_atkplus:"Атака +{n}",e_dice:"Кости +{n}",e_reroll:"Переброс +{n}",e_self:"Потеря {n} здоровья",e_life:"Вампиризм",e_teamarm:"Броня {n} союзникам",e_fate:"Урон: сумма костей ×{n}",e_exec:"Урон {n}, ×2 по раненым",e_cleanse:"Снять яд и слабость",tut1:"Брось кости: потряси их пальцем и отпусти.",tut2:"Кость в Атаке — урон, в Защите — броня, в Ресурсе — мана для карт. Нажми две кости, чтобы поменять местами.",tut3:"Нажми «Применить», затем разыгрывай карты за ману.",tut4:"Когда закончишь — «Конец хода». Противник покажет намерение заранее.",guest_buy:"Покупки доступны в Telegram",err:"Ошибка, попробуй ещё раз",turn_timer:"с",rank_up:"Новый ранг",lvl_up:"Новый уровень",vs:"против",ghost:"тень",live:"вживую",round:"Раунд",deck_cards:"в колоде",disc:"сброс",opp_played:"разыгрывает"},uu={profile:"Profile",progress_c:"Collection progress",tagline:"Dice · Cards · Fate",resume_hint:"Your battle is still on",play_hint:"Tap to start a match",daily_d:"Claim your bonus of fate",daily_done:"Come back tomorrow",collection_t:"Card Collection",collected:"collected",search_ph:"Search cards…",suits:"Suits",make_deck:"Build deck",pack_open:"Pack Opening",take_all:"Take all",cards_added:"{n} cards added to collection",tap_next:"tap to continue",chance:"chance",got_c:"Common card",got_r:"Rare card!",got_e:"Epic card!",got_l:"Legendary card!",tag_hit:"Hit",tag_epic:"Value",tag_best:"New",refresh_in:"Refresh in",season_name:"FATE",days_left:"{n} days left",pass_level:"Pass level",prem_active:"Premium pass active",prem_title:"Premium Pass",prem_d:"All premium rewards, 30 levels",activate:"Activate",xp:"XP",match_over:"Match over",win_sub:"Your foe has fallen",lose_sub:"Fate turned away",win_rewards:"Victory rewards",streak:"Win streak",new_card:"New card!",again:"Play again",to_menu:"Menu",your_hand:"Your hand",help:"Help",pts:"rating points",to_rank:"{n} to {r}",title:"Dreadroll",play:"Battle",play_card:"Play",waiting_host:"Waiting for the host to start",home:"Home",cards:"Cards",shop:"Shop",pass:"Pass",top:"Ranking",quick:"Quick Battle",quick_d:"random match",duel:"Duel",duel_d:"1 vs 1 · ranked",team:"2 vs 2",team_d:"with a friend",boss_left:"tries: {n} of 3",boss_dead_s:"new boss tomorrow",boss:"Daily Boss",boss_d:"Rewards ×2",maze:"Dark Labyrinth",maze_d:"6 halls, one life",event:"Event",energy:"Energy",gold:"Gold",gems:"Gems",lvl:"Lv.",rank:"Rank",rating:"Rating",season:"Season",no_energy:"Not enough energy",no_money:"Not enough funds",next_energy:"Next in",attack:"Attack",defense:"Defense",resource:"Resource",mana:"Mana",armor:"Armor",hp:"Health",throw_hint:"Shake and throw the dice",tap_throw:"Throw",reroll:"Reroll",reroll_sel:"Reroll ({n})",commit:"Apply",end_turn:"End turn",your_turn:"Your turn",enemy_turn:"Enemy turn",ally_turn:"Ally turn",swap_hint:"Tap two dice to swap them",cards_hint:"Play cards with mana",not_enough_mana:"Not enough mana",pick_target:"Target",fate:"Fate! ×1.5",victory:"Victory",defeat:"Defeat",rewards:"Rewards",continue:"Continue",surrender:"Surrender",surrender_q:"Surrender and leave the battle?",yes:"Yes",no:"No",close:"Close",back:"Back",ok:"Got it",collection:"Collection",deck:"Deck",all:"All",progress:"Collected",copies:"Copies",level:"Level",upgrade:"Upgrade",max_lv:"Max level",in_deck:"In deck",add_deck:"Add to deck",remove_deck:"Remove",deck_full:"Deck already has 12 cards",deck_need:"Deck needs exactly 12 cards",save_deck:"Save deck",make_ava:"Set as avatar",locked:"Not found",new:"New",r_C:"Common",r_R:"Rare",r_E:"Epic",r_L:"Legendary",s_k:"Bones",s_b:"Blood",s_r:"Runes",s_s:"Shadows",packs:"Card packs",p_small:"Small Pack",p_big:"Big Pack",p_epic:"Epic Pack",p_legend:"Legendary Pack",p_small_d:"3 cards",p_big_d:"10 cards, epic guaranteed",p_epic_d:"5 cards, epic guaranteed",p_legend_d:"10 cards, legendary guaranteed",open:"Open",tap_open:"Tap to open",daily_offers:"Daily offers",buy:"Buy",bought:"Bought",free:"Free",take:"Take",gems_for_stars:"Gems",best:"Best value",energy_pack:"Energy",pass_title:"Battle Pass",pass_free:"Free",pass_prem:"Premium",pass_buy:"Unlock premium",pass_xp:"Pass XP",claim:"Claim",claimed:"Claimed",daily:"Daily reward",day:"Day",mail:"Mail",mail_empty:"No mail yet",settings:"Settings",language:"Language",sound:"Sound",on:"On",off:"Off",promo:"Promo code",apply:"Apply",friends:"Friends",invite:"Invite a friend",invite_d:"You both get 30 gems and a pack",copy:"Copy",copied:"Copied",world:"World",you:"You",place:"place",online:"online",no_friends:"Invite friends and fight together 2 vs 2",searching:"Searching for an opponent",searching_d:"If no live player is found, you will fight a player’s shadow",cancel:"Cancel",found:"Opponent found",room:"Room",room_d:"Send the link to a friend — start once they join",waiting_friend:"Waiting for your friend…",start:"Start",share:"Send to a friend",join_room:"Join room",code:"Code",host:"Host",guest:"Friend",vs_pair:"You face a pair of strong shadows",boss_tries:"Daily raid · {n}/3",boss_dead:"Boss defeated — a new one tomorrow",boss_hp:"Boss health",maze_step:"Hall {n} of 6",maze_pick:"Choose a gift",maze_go:"Next hall",maze_quit:"Leave the labyrinth",maze_start:"Enter the labyrinth",g_heal:"Heal +{n}",g_max:"Max health +{n}",g_gold:"Gold +{n}",g_arm:"Armor at battle start +{n}",g_dice:"Dice +{n} at battle start",intent_atk:"Attacks",intent_def:"Defends",intent_heal:"Heals",intent_buff:"Grows stronger",intent_poison:"Poisons",intent_weak:"Weakens",intent_aoe:"Hits everyone",st_poison:"Poison",st_weak:"Weak",st_boost:"Fury",st_atkplus:"Power",st_dice:"Luck",st_buff:"Might",e_dmg:"Deal {n}",e_pierce:"Deal {n}, ignores armor",e_aoe:"Deal {n} to all foes",e_arm:"Armor {n}",e_heal:"Heal {n}",e_mana:"Mana +{n}",e_draw:"Draw {n}",e_poison:"Poison {n}",e_poisonall:"Poison {n} to all",e_weak:"Weak {n} turns",e_boost:"Attack ×2 this turn",e_atkplus:"Attack +{n}",e_dice:"Dice +{n}",e_reroll:"Reroll +{n}",e_self:"Lose {n} health",e_life:"Lifesteal",e_teamarm:"Armor {n} to allies",e_fate:"Deal sum of dice ×{n}",e_exec:"Deal {n}, ×2 vs wounded",e_cleanse:"Remove poison and weak",tut1:"Throw the dice: shake them with your finger and let go.",tut2:"A die in Attack deals damage, in Defense gives armor, in Resource gives mana for cards. Tap two dice to swap them.",tut3:"Tap “Apply”, then play cards with your mana.",tut4:"When you are done — “End turn”. The enemy shows its intent in advance.",guest_buy:"Purchases are available in Telegram",err:"Error, try again",turn_timer:"s",rank_up:"New rank",lvl_up:"Level up",vs:"vs",ghost:"shadow",live:"live",round:"Round",deck_cards:"in deck",disc:"discard",opp_played:"plays"},m_=["ru","uk","be","kk","ky","uz","tg","hy","az","ka"];let Vo="en";function __(r){const t=window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code||navigator.language||"en";return Vo=m_.includes(t.slice(0,2))?"ru":"en"}const Bf=r=>Vo=r,Cn=()=>Vo;function V(r,t){let e=(Vo==="ru"?p_:uu)[r]??uu[r]??r;if(t)for(const n in t)e=e.replace("{"+n+"}",t[n]);return e}const ne={cards:{},enemies:{}},g_=new Set(["dmg","pierce","aoe","arm","heal","poison","poisonall","teamarm","exec","atkplus"]),kf=window.__AV||"1",ui=r=>`/art/${r}?v=${kf}`,v_={k:'<path fill-rule="evenodd" d="M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z"/>'};function yh(r,t=1){const e=ne.cards[r];return e?e.eff.map(([n,i])=>[n,g_.has(n)?Math.round(i*(1+.12*(t-1))):i]):[]}const Mh=r=>{const t=ne.cards[r];return t?Cn()==="ru"&&t.ru||t.en:r},x_=r=>{const t=ne.enemies[r];return t?t.en:r},y_=(r,t)=>yh(r,t).map(([e,n])=>V("e_"+e,{n})).join(". "),M_=r=>ui("ui2/"+r),rl=r=>`/art/r/${r}?v=${kf}`,b_={sw:'<path d="M20 3l1 1-9.5 9.5 1.5 1.5-1.5 1.5-1.8-1.8L6 18.4V20H4v-2h1.6l3.7-3.7-1.8-1.8L9 11l1.5 1.5L20 3z"/>',sh:'<path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/>',he:'<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',sk:v_.k,ma:'<path d="M12 2l6 9-6 11-6-11z"/>',ca:'<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm5 5l-3 4 3 4 3-4z"/>',di:'<path fill-rule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM8 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',st:'<path d="M12 2l2.2 6.8H21l-5.5 4 2.1 6.7L12 15.4l-5.6 4.1 2.1-6.7-5.5-4h6.8z"/>'},S_={dmg:"sw",pierce:"sw",aoe:"sw",exec:"sw",fate:"sw",atkplus:"sw",boost:"sw",arm:"sh",teamarm:"sh",heal:"he",life:"he",poison:"sk",poisonall:"sk",weak:"sk",self:"sk",mana:"ma",draw:"ca",dice:"di",reroll:"di",cleanse:"st"},w_=r=>`<svg viewBox="0 0 24 24"><g fill="currentColor">${b_[r]}</g></svg>`;function Pi(r,t={}){const e=ne.cards[r];if(!e)return"";const n=t.lv||1,i=t.locked?"":yh(r,n).slice(0,3).map(([s,a])=>`<span title="${V("e_"+s,{n:a})}">${w_(S_[s]||"st")}<b>${typeof a=="number"&&s!=="life"&&s!=="cleanse"&&s!=="boost"?(s==="mana"||s==="draw"||s==="dice"||s==="reroll"||s==="atkplus"?"+":"")+a:""}</b></span>`).join("");return`<div class="card rc r-${e.r} s-${e.suit}${t.locked?" locked":""}" data-c="${r}">
    <div class="rc-art"><img src="${ui("cards/"+r+".webp")}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="rc-name"><b>${Mh(r)}</b></div>
    <img class="rc-frame" src="${rl("card_"+e.r+".webp")}" alt="">
    <img class="rc-suit" src="${rl("suit_"+e.suit+".webp")}" alt="">
    <b class="rc-cost">${e.cost}</b>
    <b class="rc-rar">${V("r_"+e.r)}</b>
    ${t.n!=null&&!t.locked?`<b class="rc-n">x${t.n}</b>`:""}
    <div class="rc-st">${i}</div>
    ${n>1&&!t.locked?`<b class="rc-lv">${n}</b>`:""}
    ${t.isNew?Cn()==="ru"?`<img class="rc-new" src="${rl("tag_new.webp")}" alt="">`:`<b class="rc-newt">${V("new")}</b>`:""}
    ${t.locked?'<div class="c-lock"></div>':""}
    ${t.inDeck?'<div class="c-deck"></div>':""}
    ${t.up?'<div class="c-up"></div>':""}
  </div>`}function E_(r,t={}){const e=ne.cards[r];if(!e)return"";const n=t.lv||1;return`<div class="card ca r-${e.r} s-${e.suit}" data-c="${r}">
    <div class="ca-art"><img src="${ui("cards/"+r+".webp")}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="ca-name">${Mh(r)}</div>
    <div class="ca-eff">${y_(r,n)}</div>
    <img class="ca-frame" src="${M_("cardA.png")}" alt="">
    <div class="ca-cost"><b>${e.cost}</b></div>
    <div class="ca-rar">${V("r_"+e.r)}</div>
    ${n>1?`<div class="ca-lv">${n}</div>`:""}
  </div>`}function T_(r){return ui("enemies/"+r+".webp")}function Zi(r){return ui("cards/"+r+".webp")}let Vr,Ho=(()=>{try{return localStorage.getItem("kd_snd")!=="0"}catch{return!0}})();const du=()=>Ho;function A_(r){Ho=r;try{localStorage.setItem("kd_snd",r?"1":"0")}catch{}}function Vf(){if(!Vr)try{Vr=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return Vr.state==="suspended"&&Vr.resume(),Vr}function vn(r,t=.12,e="sine",n=.15,i=0,s=0){const a=Ho&&Vf();if(!a)return;const o=a.currentTime+i,l=a.createOscillator(),c=a.createGain();l.type=e,l.frequency.setValueAtTime(r,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,r+s),o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+.01),c.gain.exponentialRampToValueAtTime(5e-4,o+t),l.connect(c).connect(a.destination),l.start(o),l.stop(o+t+.02)}function al(r=.08,t=.12,e=0,n=1500){const i=Ho&&Vf();if(!i)return;const s=i.currentTime+e,a=i.createBuffer(1,i.sampleRate*r,i.sampleRate),o=a.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=(Math.random()*2-1)*(1-d/o.length);const l=i.createBufferSource(),c=i.createBiquadFilter(),h=i.createGain();c.type="highpass",c.frequency.value=n,h.gain.value=t,l.buffer=a,l.connect(c).connect(h).connect(i.destination),l.start(s)}const zt={tap:()=>vn(660,.05,"triangle",.06),dice:()=>{for(let r=0;r<7;r++)al(.04,.1,r*.07+Math.random()*.03,2500)},hop:()=>vn(520+Math.random()*60,.07,"triangle",.07),coin:()=>{vn(1320,.08,"square",.05),vn(1760,.14,"square",.05,.06)},big:()=>[523,659,784,1047].forEach((r,t)=>vn(r,.25,"triangle",.09,t*.08)),boom:()=>{al(.35,.25,0,200),vn(90,.4,"sawtooth",.12,0,-50)},shield:()=>vn(300,.3,"sine",.12,0,500),safe:()=>{vn(200,.06,"square",.06),vn(160,.08,"square",.05,.05)},build:()=>{vn(392,.1,"triangle",.08),vn(587,.18,"triangle",.08,.08)},clack:(r=.5)=>{al(.03,.05+.12*r,0,1800+Math.random()*1500),vn(900+Math.random()*500,.03,"square",.02+.03*r)},fail:()=>vn(220,.25,"sawtooth",.07,0,-90)};const bh="170",C_=0,fu=1,R_=2,Hf=1,Gf=2,Ei=3,ss=0,nn=1,ri=2,Ji=0,gr=1,Ro=2,pu=3,mu=4,P_=5,Ms=100,L_=101,D_=102,I_=103,N_=104,U_=200,F_=201,O_=202,z_=203,ac=204,oc=205,B_=206,k_=207,V_=208,H_=209,G_=210,W_=211,$_=212,q_=213,X_=214,lc=0,cc=1,hc=2,Er=3,uc=4,dc=5,fc=6,pc=7,Wf=0,Y_=1,j_=2,Qi=0,K_=1,Z_=2,J_=3,$f=4,Q_=5,tg=6,eg=7,qf=300,Tr=301,Ar=302,mc=303,_c=304,Go=306,gc=1e3,Es=1001,vc=1002,jn=1003,ng=1004,La=1005,li=1006,ol=1007,Ts=1008,Ni=1009,Xf=1010,Yf=1011,ya=1012,Sh=1013,Ds=1014,Ci=1015,wa=1016,wh=1017,Eh=1018,Cr=1020,jf=35902,Kf=1021,Zf=1022,qn=1023,Jf=1024,Qf=1025,vr=1026,Rr=1027,tp=1028,Th=1029,ep=1030,Ah=1031,Ch=1033,po=33776,mo=33777,_o=33778,go=33779,xc=35840,yc=35841,Mc=35842,bc=35843,Sc=36196,wc=37492,Ec=37496,Tc=37808,Ac=37809,Cc=37810,Rc=37811,Pc=37812,Lc=37813,Dc=37814,Ic=37815,Nc=37816,Uc=37817,Fc=37818,Oc=37819,zc=37820,Bc=37821,vo=36492,kc=36494,Vc=36495,np=36283,Hc=36284,Gc=36285,Wc=36286,ig=3200,sg=3201,ip=0,rg=1,$i="",ln="srgb",Ur="srgb-linear",Wo="linear",he="srgb",Vs=7680,_u=519,ag=512,og=513,lg=514,sp=515,cg=516,hg=517,ug=518,dg=519,$c=35044,gu="300 es",Ri=2e3,Po=2001;class Fr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ll=Math.PI/180,qc=180/Math.PI;function ts(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[r&255]+Ye[r>>8&255]+Ye[r>>16&255]+Ye[r>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function en(r,t,e){return Math.max(t,Math.min(e,r))}function fg(r,t){return(r%t+t)%t}function cl(r,t,e){return(1-e)*r+e*t}function ai(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ue(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,i,s,a,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],v=i[1],y=i[4],x=i[7],T=i[2],A=i[5],w=i[8];return s[0]=a*g+o*v+l*T,s[3]=a*m+o*y+l*A,s[6]=a*p+o*x+l*w,s[1]=c*g+h*v+d*T,s[4]=c*m+h*y+d*A,s[7]=c*p+h*x+d*w,s[2]=u*g+f*v+_*T,s[5]=u*m+f*y+_*A,s[8]=u*p+f*x+_*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,_=e*d+n*u+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=u*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(hl.makeScale(t,e)),this}rotate(t){return this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hl=new $t;function rp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Lo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pg(){const r=Lo("canvas");return r.style.display="block",r}const vu={};function sa(r){r in vu||(vu[r]=!0,console.warn(r))}function mg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function _g(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gg(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?Wo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Li(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const xu=[.64,.33,.3,.6,.15,.06],yu=[.2126,.7152,.0722],Mu=[.3127,.329],bu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Ur]:{primaries:xu,whitePoint:Mu,transfer:Wo,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:yu,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:xu,whitePoint:Mu,transfer:he,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:yu,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});let Hs;class vg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hs===void 0&&(Hs=Lo("canvas")),Hs.width=t.width,Hs.height=t.height;const n=Hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Li(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xg=0;class ap{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ul(i[a].image)):s.push(ul(i[a]))}else s=ul(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ul(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vg.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yg=0;class sn extends Fr{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Es,i=Es,s=li,a=Ts,o=qn,l=Ni,c=sn.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ts(),this.name="",this.source=new ap(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gc:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gc:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=qf;sn.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+u)/4,w=(d+g)/4,R=(_+m)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=w/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=R/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=w/s,i=R/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(d-g)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mg extends Fr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ap(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Is extends Mg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class op extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=jn,this.minFilter=jn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bg extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=jn,this.minFilter=jn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let Ns=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],_=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=_,t[e+3]=g;return}if(d!==g||l!==u||c!==f||h!==_){let m=1-o;const p=l*u+c*f+h*_+d*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,p*v);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const x=o*v;if(l=l*m+u*x,c=c*m+f*x,h=h*m+_*x,d=d*m+g*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],_=s[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),_=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dl=new W,wu=new Ns;class Ea{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(s,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Ia.subVectors(this.max,Hr),Gs.subVectors(t.a,Hr),Ws.subVectors(t.b,Hr),$s.subVectors(t.c,Hr),Oi.subVectors(Ws,Gs),zi.subVectors($s,Ws),us.subVectors(Gs,$s);let e=[0,-Oi.z,Oi.y,0,-zi.z,zi.y,0,-us.z,us.y,Oi.z,0,-Oi.x,zi.z,0,-zi.x,us.z,0,-us.x,-Oi.y,Oi.x,0,-zi.y,zi.x,0,-us.y,us.x,0];return!fl(e,Gs,Ws,$s,Ia)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,Gs,Ws,$s,Ia))?!1:(Na.crossVectors(Oi,zi),e=[Na.x,Na.y,Na.z],fl(e,Gs,Ws,$s,Ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mi=[new W,new W,new W,new W,new W,new W,new W,new W],Hn=new W,Da=new Ea,Gs=new W,Ws=new W,$s=new W,Oi=new W,zi=new W,us=new W,Hr=new W,Ia=new W,Na=new W,ds=new W;function fl(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ds.fromArray(r,s);const o=i.x*Math.abs(ds.x)+i.y*Math.abs(ds.y)+i.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Sg=new Ea,Gr=new W,pl=new W;class Rh{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);const e=Gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(pl)),this.expandByPoint(Gr.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new W,ml=new W,Ua=new W,Bi=new W,_l=new W,Fa=new W,gl=new W;let lp=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ml.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(ml);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Bi.dot(this.direction),l=-Bi.dot(Ua),c=Bi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=s*h,d>=0)if(u>=-_)if(u<=_){const g=1/h;d*=g,u*=g,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ml).addScaledVector(Ua,u),f}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),i=_i.dot(_i)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,s){_l.subVectors(e,t),Fa.subVectors(n,t),gl.crossVectors(_l,Fa);let a=this.direction.dot(gl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);const l=o*this.direction.dot(Fa.crossVectors(Bi,Fa));if(l<0)return null;const c=o*this.direction.dot(_l.cross(Bi));if(c<0||l+c>a)return null;const h=-o*Bi.dot(gl);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class Se{constructor(t,e,n,i,s,a,o,l,c,h,d,u,f,_,g,m){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,d,u,f,_,g,m)}set(t,e,n,i,s,a,o,l,c,h,d,u,f,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/qs.setFromMatrixColumn(t,0).length(),s=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,f=a*d,_=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,_=c*h,g=c*d;e[0]=u+g*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,_=c*h,g=c*d;e[0]=u-g*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,_=o*h,g=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=g-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-g*d}else if(t.order==="XZY"){const u=a*l,f=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wg,t,Eg)}lookAt(t,e,n){const i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),ki.crossVectors(n,xn),ki.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),ki.crossVectors(n,xn)),ki.normalize(),Oa.crossVectors(xn,ki),i[0]=ki.x,i[4]=Oa.x,i[8]=xn.x,i[1]=ki.y,i[5]=Oa.y,i[9]=xn.y,i[2]=ki.z,i[6]=Oa.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],T=n[15],A=i[0],w=i[4],R=i[8],b=i[12],M=i[1],L=i[5],O=i[9],D=i[13],U=i[2],F=i[6],N=i[10],Y=i[14],z=i[3],Q=i[7],ot=i[11],ut=i[15];return s[0]=a*A+o*M+l*U+c*z,s[4]=a*w+o*L+l*F+c*Q,s[8]=a*R+o*O+l*N+c*ot,s[12]=a*b+o*D+l*Y+c*ut,s[1]=h*A+d*M+u*U+f*z,s[5]=h*w+d*L+u*F+f*Q,s[9]=h*R+d*O+u*N+f*ot,s[13]=h*b+d*D+u*Y+f*ut,s[2]=_*A+g*M+m*U+p*z,s[6]=_*w+g*L+m*F+p*Q,s[10]=_*R+g*O+m*N+p*ot,s[14]=_*b+g*D+m*Y+p*ut,s[3]=v*A+y*M+x*U+T*z,s[7]=v*w+y*L+x*F+T*Q,s[11]=v*R+y*O+x*N+T*ot,s[15]=v*b+y*D+x*Y+T*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*f-n*l*f)+g*(+e*l*f-e*c*u+s*a*u-i*a*f+i*c*h-s*l*h)+m*(+e*c*d-e*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],v=d*m*c-g*u*c+g*l*f-o*m*f-d*l*p+o*u*p,y=_*u*c-h*m*c-_*l*f+a*m*f+h*l*p-a*u*p,x=h*g*c-_*d*c+_*o*f-a*g*f-h*o*p+a*d*p,T=_*d*l-h*g*l-_*o*u+a*g*u+h*o*m-a*d*m,A=e*v+n*y+i*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=v*w,t[1]=(g*u*s-d*m*s-g*i*f+n*m*f+d*i*p-n*u*p)*w,t[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*p+n*l*p)*w,t[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*f-n*l*f)*w,t[4]=y*w,t[5]=(h*m*s-_*u*s+_*i*f-e*m*f-h*i*p+e*u*p)*w,t[6]=(_*l*s-a*m*s-_*i*c+e*m*c+a*i*p-e*l*p)*w,t[7]=(a*u*s-h*l*s+h*i*c-e*u*c-a*i*f+e*l*f)*w,t[8]=x*w,t[9]=(_*d*s-h*g*s-_*n*f+e*g*f+h*n*p-e*d*p)*w,t[10]=(a*g*s-_*o*s+_*n*c-e*g*c-a*n*p+e*o*p)*w,t[11]=(h*o*s-a*d*s-h*n*c+e*d*c+a*n*f-e*o*f)*w,t[12]=T*w,t[13]=(h*g*i-_*d*i+_*n*u-e*g*u-h*n*m+e*d*m)*w,t[14]=(_*o*i-a*g*i-_*n*l+e*g*l+a*n*m-e*o*m)*w,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,_=s*d,g=a*h,m=a*d,p=o*d,v=l*c,y=l*h,x=l*d,T=n.x,A=n.y,w=n.z;return i[0]=(1-(g+p))*T,i[1]=(f+x)*T,i[2]=(_-y)*T,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(u+p))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(_+y)*w,i[9]=(m-v)*w,i[10]=(1-(u+g))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=qs.set(i[0],i[1],i[2]).length();const a=qs.set(i[4],i[5],i[6]).length(),o=qs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Gn.copy(this);const c=1/s,h=1/a,d=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Ri){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,_;if(o===Ri)f=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Po)f=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Ri){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-s),u=(e+t)*c,f=(n+i)*h;let _,g;if(o===Ri)_=(a+s)*d,g=-2*d;else if(o===Po)_=s*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qs=new W,Gn=new Se,wg=new W(0,0,0),Eg=new W(1,1,1),ki=new W,Oa=new W,xn=new W,Eu=new Se,Tu=new Ns;class hi{constructor(t=0,e=0,n=0,i=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-en(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tg=0;const Au=new W,Xs=new Ns,gi=new Se,za=new W,Wr=new W,Ag=new W,Cg=new Ns,Cu=new W(1,0,0),Ru=new W(0,1,0),Pu=new W(0,0,1),Lu={type:"added"},Rg={type:"removed"},Ys={type:"childadded",child:null},vl={type:"childremoved",child:null};class $e extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new W,e=new hi,n=new Ns,i=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new $t}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Wr,za,this.up):gi.lookAt(za,Wr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(gi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Ag),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}$e.DEFAULT_UP=new W(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new W,vi=new W,xl=new W,xi=new W,js=new W,Ks=new W,Du=new W,yl=new W,Ml=new W,bl=new W,Sl=new fe,wl=new fe,El=new fe;class On{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wn.subVectors(t,e),i.cross(Wn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Wn.subVectors(i,e),vi.subVectors(n,e),xl.subVectors(t,e);const a=Wn.dot(Wn),o=Wn.dot(vi),l=Wn.dot(xl),c=vi.dot(vi),h=vi.dot(xl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Sl.setScalar(0),wl.setScalar(0),El.setScalar(0),Sl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,n),El.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Sl,s.x),a.addScaledVector(wl,s.y),a.addScaledVector(El,s.z),a}static isFrontFacing(t,e,n,i){return Wn.subVectors(n,e),vi.subVectors(t,e),Wn.cross(vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Wn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return On.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;js.subVectors(i,n),Ks.subVectors(s,n),yl.subVectors(t,n);const l=js.dot(yl),c=Ks.dot(yl);if(l<=0&&c<=0)return e.copy(n);Ml.subVectors(t,i);const h=js.dot(Ml),d=Ks.dot(Ml);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(js,a);bl.subVectors(t,s);const f=js.dot(bl),_=Ks.dot(bl);if(_>=0&&f<=_)return e.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ks,o);const m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return Du.subVectors(s,i),o=(d-h)/(d-h+(f-_)),e.copy(i).addScaledVector(Du,o);const p=1/(m+g+u);return a=g*p,o=u*p,e.copy(n).addScaledVector(js,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Tl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=fg(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Tl(a,s,t+1/3),this.g=Tl(a,s,t),this.b=Tl(a,s,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=ln){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return se.fromWorkingColorSpace(je.copy(this),t),Math.round(en(je.r*255,0,255))*65536+Math.round(en(je.g*255,0,255))*256+Math.round(en(je.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(je.copy(this),e);const n=je.r,i=je.g,s=je.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ln){se.fromWorkingColorSpace(je.copy(this),t);const e=je.r,n=je.g,i=je.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Ba);const n=cl(Vi.h,Ba.h,e),i=cl(Vi.s,Ba.s,e),s=cl(Vi.l,Ba.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Zt;Zt.NAMES=cp;let Pg=0,Os=class extends Fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ts(),this.name="",this.blending=gr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==oc&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class Ma extends Os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new W,ka=new Gt;class Kn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}}class hp extends Kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class up extends Kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Rn extends Kn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lg=0;const Nn=new Se,Al=new $e,Zs=new W,yn=new Ea,$r=new Ea,Ge=new W;class di extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?up:hp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rh);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(yn.min,$r.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,$r.max),yn.expandByPoint(Ge)):(yn.expandByPoint($r.min),yn.expandByPoint($r.max))}yn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),Ge.add(Zs)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new W,l[R]=new W;const c=new W,h=new W,d=new W,u=new Gt,f=new Gt,_=new Gt,g=new W,m=new W;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),_.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),_.sub(u);const L=1/(f.x*_.y-_.x*f.y);isFinite(L)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(L),o[R].add(g),o[b].add(g),o[M].add(g),l[R].add(m),l[b].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){const M=v[R],L=M.start,O=M.count;for(let D=L,U=L+O;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new W,x=new W,T=new W,A=new W;function w(R){T.fromBufferAttribute(i,R),A.copy(T);const b=o[R];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(A,b);const L=x.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,b=v.length;R<b;++R){const M=v[R],L=M.start,O=M.count;for(let D=L,U=L+O;D<U;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new W,s=new W,a=new W,o=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){const _=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)u[_++]=c[f++]}return new Kn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new di,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Iu=new Se,fs=new lp,Va=new Rh,Nu=new W,Ha=new W,Ga=new W,Wa=new W,Cl=new W,$a=new W,Uu=new W,qa=new W;class ge extends $e{constructor(t=new di,e=new Ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){$a.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Cl.fromBufferAttribute(d,t),a?$a.addScaledVector(Cl,h):$a.addScaledVector(Cl.sub(e),h))}e.add($a)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),fs.copy(t.ray).recast(t.near),!(Va.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Va,Nu)===null||fs.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Iu.copy(s).invert(),fs.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=u.length;_<g;_++){const m=u[_],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const A=o.getX(x),w=o.getX(x+1),R=o.getX(x+2);i=Xa(this,p,t,n,c,h,d,A,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=Xa(this,a,t,n,c,h,d,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=u.length;_<g;_++){const m=u[_],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const A=x,w=x+1,R=x+2;i=Xa(this,p,t,n,c,h,d,A,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=m,y=m+1,x=m+2;i=Xa(this,a,t,n,c,h,d,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Dg(r,t,e,n,i,s,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===ss,o),l===null)return null;qa.copy(o),qa.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:r}}function Xa(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Ha),r.getVertexPosition(l,Ga),r.getVertexPosition(c,Wa);const h=Dg(r,t,e,n,Ha,Ga,Wa,Uu);if(h){const d=new W;On.getBarycoord(Uu,Ha,Ga,Wa,d),i&&(h.uv=On.getInterpolatedAttribute(i,o,l,c,d,new Gt)),s&&(h.uv1=On.getInterpolatedAttribute(s,o,l,c,d,new Gt)),a&&(h.normal=On.getInterpolatedAttribute(a,o,l,c,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new W,materialIndex:0};On.getNormal(Ha,Ga,Wa,u.normal),h.face=u,h.barycoord=d}return h}class zs extends di{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(h,3)),this.setAttribute("uv",new Rn(d,2));function _(g,m,p,v,y,x,T,A,w,R,b){const M=x/w,L=T/R,O=x/2,D=T/2,U=A/2,F=w+1,N=R+1;let Y=0,z=0;const Q=new W;for(let ot=0;ot<N;ot++){const ut=ot*L-D;for(let at=0;at<F;at++){const Ot=at*M-O;Q[g]=Ot*v,Q[m]=ut*y,Q[p]=U,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(at/w),d.push(1-ot/R),Y+=1}}for(let ot=0;ot<R;ot++)for(let ut=0;ut<w;ut++){const at=u+ut+F*ot,Ot=u+ut+F*(ot+1),Z=u+(ut+1)+F*(ot+1),st=u+(ut+1)+F*ot;l.push(at,Ot,st),l.push(Ot,Z,st),z+=6}o.addGroup(f,z,b),f+=z,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function tn(r){const t={};for(let e=0;e<r.length;e++){const n=Pr(r[e]);for(const i in n)t[i]=n[i]}return t}function Ig(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function dp(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Ng={clone:Pr,merge:tn};var Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rs extends Os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=Ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fp extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new W,Fu=new Gt,Ou=new Gt;class bn extends fp{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qc*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ll*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Js=-90,Qs=1;class Og extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new bn(Js,Qs,t,e);i.layers=this.layers,this.add(i);const s=new bn(Js,Qs,t,e);s.layers=this.layers,this.add(s);const a=new bn(Js,Qs,t,e);a.layers=this.layers,this.add(a);const o=new bn(Js,Qs,t,e);o.layers=this.layers,this.add(o);const l=new bn(Js,Qs,t,e);l.layers=this.layers,this.add(l);const c=new bn(Js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class pp extends sn{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Tr,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zg extends Is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pp(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zs(5,5,5),s=new rs({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ji});s.uniforms.tEquirect.value=e;const a=new ge(i,s),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=li),new Og(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Rl=new W,Bg=new W,kg=new $t;let Wi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Rl.subVectors(n,e).cross(Bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Rl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kg.getNormalMatrix(t),i=this.coplanarPoint(Rl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const ps=new Rh,Ya=new W;class Lh{constructor(t=new Wi,e=new Wi,n=new Wi,i=new Wi,s=new Wi,a=new Wi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,m-f,x-p).normalize(),n[1].setComponents(l+s,u+c,m+f,x+p).normalize(),n[2].setComponents(l+a,u+h,m+_,x+v).normalize(),n[3].setComponents(l-a,u-h,m-_,x-v).normalize(),n[4].setComponents(l-o,u-d,m-g,x-y).normalize(),e===Ri)n[5].setComponents(l+o,u+d,m+g,x+y).normalize();else if(e===Po)n[5].setComponents(o,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ya.x=i.normal.x>0?t.max.x:t.min.x,Ya.y=i.normal.y>0?t.max.y:t.min.y,Ya.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mp(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Vg(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){const _=d[u],g=d[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){const g=d[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}class Lr extends di{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){const v=p*u-a;for(let y=0;y<c;y++){const x=y*d-s;_.push(x,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const y=v+c*p,x=v+c*(p+1),T=v+1+c*(p+1),A=v+1+c*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new Rn(_,3)),this.setAttribute("normal",new Rn(g,3)),this.setAttribute("uv",new Rn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,k0=`struct PhysicalMaterial {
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
}`,V0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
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
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hv=`#ifdef USE_NORMALMAP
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
#endif`,uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`uniform sampler2D t2D;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,Yv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jv=`#define DISTANCE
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
}`,Kv=`#define DISTANCE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,dx=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,vx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Hg,alphahash_pars_fragment:Gg,alphamap_fragment:Wg,alphamap_pars_fragment:$g,alphatest_fragment:qg,alphatest_pars_fragment:Xg,aomap_fragment:Yg,aomap_pars_fragment:jg,batching_pars_vertex:Kg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:Qg,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:a0,color_fragment:o0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:_0,emissivemap_pars_fragment:g0,colorspace_fragment:v0,colorspace_pars_fragment:x0,envmap_fragment:y0,envmap_common_pars_fragment:M0,envmap_pars_fragment:b0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:N0,envmap_vertex:w0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:P0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:D0,lights_pars_begin:I0,lights_toon_fragment:U0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:z0,lights_physical_fragment:B0,lights_physical_pars_fragment:k0,lights_fragment_begin:V0,lights_fragment_maps:H0,lights_fragment_end:G0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:X0,map_fragment:Y0,map_pars_fragment:j0,map_particle_fragment:K0,map_particle_pars_fragment:Z0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tv,morphcolor_vertex:ev,morphnormal_vertex:nv,morphtarget_pars_vertex:iv,morphtarget_vertex:sv,normal_fragment_begin:rv,normal_fragment_maps:av,normal_pars_fragment:ov,normal_pars_vertex:lv,normal_vertex:cv,normalmap_pars_fragment:hv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:_v,premultiplied_alpha_fragment:gv,project_vertex:vv,dithering_fragment:xv,dithering_pars_fragment:yv,roughnessmap_fragment:Mv,roughnessmap_pars_fragment:bv,shadowmap_pars_fragment:Sv,shadowmap_pars_vertex:wv,shadowmap_vertex:Ev,shadowmask_pars_fragment:Tv,skinbase_vertex:Av,skinning_pars_vertex:Cv,skinning_vertex:Rv,skinnormal_vertex:Pv,specularmap_fragment:Lv,specularmap_pars_fragment:Dv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Nv,transmission_fragment:Uv,transmission_pars_fragment:Fv,uv_pars_fragment:Ov,uv_pars_vertex:zv,uv_vertex:Bv,worldpos_vertex:kv,background_vert:Vv,background_frag:Hv,backgroundCube_vert:Gv,backgroundCube_frag:Wv,cube_vert:$v,cube_frag:qv,depth_vert:Xv,depth_frag:Yv,distanceRGBA_vert:jv,distanceRGBA_frag:Kv,equirect_vert:Zv,equirect_frag:Jv,linedashed_vert:Qv,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ax,meshnormal_vert:ox,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:dx,meshtoon_vert:fx,meshtoon_frag:px,points_vert:mx,points_frag:_x,shadow_vert:gx,shadow_frag:vx,sprite_vert:xx,sprite_frag:yx},ft={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ii={basic:{uniforms:tn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:tn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:tn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:tn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:tn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:tn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:tn([ft.points,ft.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:tn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:tn([ft.common,ft.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:tn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:tn([ft.sprite,ft.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:tn([ft.common,ft.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:tn([ft.lights,ft.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ii.physical={uniforms:tn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const ja={r:0,b:0,g:0},ms=new hi,Mx=new Se;function bx(r,t,e,n,i,s,a){const o=new Zt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1;const x=_(v);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,y){const x=_(y);x&&(x.isCubeTexture||x.mapping===Go)?(h===void 0&&(h=new ge(new zs(1,1,1),new rs({name:"BackgroundCubeMaterial",uniforms:Pr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ms.copy(y.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(ms)),h.material.toneMapped=se.getTransfer(x.colorSpace)!==he,(d!==x||u!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ge(new Lr(2,2),new rs({name:"BackgroundMaterial",uniforms:Pr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=se.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(ja,dp(r)),n.buffers.color.setClear(ja.r,ja.g,ja.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:g,addToRenderList:m}}function Sx(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(M,L,O,D,U){let F=!1;const N=d(D,O,L);s!==N&&(s=N,c(s.object)),F=f(M,D,O,U),F&&_(M,D,O,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(M,L,O,D),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,L,O){const D=O.wireframe===!0;let U=n[M.id];U===void 0&&(U={},n[M.id]=U);let F=U[L.id];F===void 0&&(F={},U[L.id]=F);let N=F[D];return N===void 0&&(N=u(l()),F[D]=N),N}function u(M){const L=[],O=[],D=[];for(let U=0;U<e;U++)L[U]=0,O[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,L,O,D){const U=s.attributes,F=L.attributes;let N=0;const Y=O.getAttributes();for(const z in Y)if(Y[z].location>=0){const ot=U[z];let ut=F[z];if(ut===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function _(M,L,O,D){const U={},F=L.attributes;let N=0;const Y=O.getAttributes();for(const z in Y)if(Y[z].location>=0){let ot=F[z];ot===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),U[z]=ut,N++}s.attributes=U,s.attributesNum=N,s.index=D}function g(){const M=s.newAttributes;for(let L=0,O=M.length;L<O;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const O=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;O[M]=1,D[M]===0&&(r.enableVertexAttribArray(M),D[M]=1),U[M]!==L&&(r.vertexAttribDivisor(M,L),U[M]=L)}function v(){const M=s.newAttributes,L=s.enabledAttributes;for(let O=0,D=L.length;O<D;O++)L[O]!==M[O]&&(r.disableVertexAttribArray(O),L[O]=0)}function y(M,L,O,D,U,F,N){N===!0?r.vertexAttribIPointer(M,L,O,U,F):r.vertexAttribPointer(M,L,O,D,U,F)}function x(M,L,O,D){g();const U=D.attributes,F=O.getAttributes(),N=L.defaultAttributeValues;for(const Y in F){const z=F[Y];if(z.location>=0){let Q=U[Y];if(Q===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const ot=Q.normalized,ut=Q.itemSize,at=t.get(Q);if(at===void 0)continue;const Ot=at.buffer,Z=at.type,st=at.bytesPerElement,Et=Z===r.INT||Z===r.UNSIGNED_INT||Q.gpuType===Sh;if(Q.isInterleavedBufferAttribute){const ht=Q.data,Ut=ht.stride,Bt=Q.offset;if(ht.isInstancedInterleavedBuffer){for(let Lt=0;Lt<z.locationSize;Lt++)p(z.location+Lt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)m(z.location+Lt);r.bindBuffer(r.ARRAY_BUFFER,Ot);for(let Lt=0;Lt<z.locationSize;Lt++)y(z.location+Lt,ut/z.locationSize,Z,ot,Ut*st,(Bt+ut/z.locationSize*Lt)*st,Et)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<z.locationSize;ht++)p(z.location+ht,Q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<z.locationSize;ht++)m(z.location+ht);r.bindBuffer(r.ARRAY_BUFFER,Ot);for(let ht=0;ht<z.locationSize;ht++)y(z.location+ht,ut/z.locationSize,Z,ot,ut*st,ut/z.locationSize*ht*st,Et)}}else if(N!==void 0){const ot=N[Y];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(z.location,ot);break;case 3:r.vertexAttrib3fv(z.location,ot);break;case 4:r.vertexAttrib4fv(z.location,ot);break;default:r.vertexAttrib1fv(z.location,ot)}}}}v()}function T(){R();for(const M in n){const L=n[M];for(const O in L){const D=L[O];for(const U in D)h(D[U].object),delete D[U];delete L[O]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const O in L){const D=L[O];for(const U in D)h(D[U].object),delete D[U];delete L[O]}delete n[M.id]}function w(M){for(const L in n){const O=n[L];if(O[M.id]===void 0)continue;const D=O[M.id];for(const U in D)h(D[U].object),delete D[U];delete O[M.id]}}function R(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function wx(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let _=0;_<d;_++)f+=h[_];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],h[_],u[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g]*u[g];e.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ex(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==qn&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const R=w===wa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ni&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ci&&!R)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Tx(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Wi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||_===null||_.length===0||s&&!m)s?h(null):c();else{const v=s?0:n,y=v*4;let x=p.clippingState||null;l.value=x,x=h(_,u,y,f);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==g;++y,x+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ax(r){let t=new WeakMap;function e(a,o){return o===mc?a.mapping=Tr:o===_c&&(a.mapping=Ar),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mc||o===_c)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new zg(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class _p extends fp{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const dr=4,zu=[.125,.215,.35,.446,.526,.582],bs=20,Pl=new _p,Bu=new Zt;let Ll=null,Dl=0,Il=0,Nl=!1;const ys=(1+Math.sqrt(5))/2,tr=1/ys,ku=[new W(-ys,tr,0),new W(ys,tr,0),new W(-tr,0,ys),new W(tr,0,ys),new W(0,ys,-tr),new W(0,ys,tr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class Xc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ll,Dl,Il),this._renderer.xr.enabled=Nl,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:wa,format:qn,colorSpace:Ur,depthBuffer:!1},i=Vu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cx(s)),this._blurMaterial=Rx(s,t,e)}return i}_compileMaterial(t){const e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Pl)}_sceneToCubeUV(t,e,n,i){const o=new bn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Bu),h.toneMapping=Qi,h.autoClear=!1;const f=new Ma({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),_=new ge(new zs,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(Bu),g=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;Ka(i,v*y,p>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Tr||t.mapping===Ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ka(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Pl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ku[(i-s-1)%ku.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ge(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bs-1),g=s/_,m=isFinite(s)?1+Math.floor(h*g):bs;m>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);const p=[];let v=0;for(let w=0;w<bs;++w){const R=w/g,b=Math.exp(-R*R/2);p.push(b),w===0?v+=b:w<m&&(v+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=_,u.mipInt.value=y-n;const x=this._sizeLods[i],T=3*x*(i>y-dr?i-y+dr:0),A=4*(this._cubeSize-x);Ka(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(d,Pl)}}function Cx(r){const t=[],e=[],n=[];let i=r;const s=r-dr+1+zu.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-dr?l=zu[a-r+dr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,_=6,g=3,m=2,p=1,v=new Float32Array(g*_*f),y=new Float32Array(m*_*f),x=new Float32Array(p*_*f);for(let A=0;A<f;A++){const w=A%3*2/3-1,R=A>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(b,g*_*A),y.set(u,m*_*A);const M=[A,A,A,A,A,A];x.set(M,p*_*A)}const T=new di;T.setAttribute("position",new Kn(v,g)),T.setAttribute("uv",new Kn(y,m)),T.setAttribute("faceIndex",new Kn(x,p)),t.push(T),i>dr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vu(r,t,e){const n=new Is(r,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ka(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Rx(r,t,e){const n=new Float32Array(bs),i=new W(0,1,0);return new rs({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Hu(){return new rs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Gu(){return new rs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function Px(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===mc||l===_c,h=l===Tr||l===Ar;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Xc(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Xc(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Lx(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&sa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Dx(r,t,e,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);for(const _ in u.morphAttributes){const g=u.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const _ in u)t.update(u[_],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const _ in f){const g=f[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],r.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,_=d.attributes.position;let g=0;if(f!==null){const v=f.array;g=f.version;for(let y=0,x=v.length;y<x;y+=3){const T=v[y+0],A=v[y+1],w=v[y+2];u.push(T,A,A,w,w,T)}}else if(_!==void 0){const v=_.array;g=_.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const T=y+0,A=y+1,w=y+2;u.push(T,A,A,w,w,T)}}else return;const m=new(rp(u)?up:hp)(u,1);m.version=g;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Ix(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*a),e.update(f,n,1)}function c(u,f,_){_!==0&&(r.drawElementsInstanced(n,f,s,u*a,_),e.update(f,n,_))}function h(u,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];e.update(m,n,1)}function d(u,f,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,g,0,_);let p=0;for(let v=0;v<_;v++)p+=f[v]*g[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Nx(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ux(r,t,e){const n=new WeakMap,i=new fe;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let T=o.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const w=new Float32Array(T*A*4*d),R=new op(w,T,A,d);R.type=Ci,R.needsUpdate=!0;const b=x*4;for(let L=0;L<d;L++){const O=p[L],D=v[L],U=y[L],F=T*A*4*L;for(let N=0;N<O.count;N++){const Y=N*b;_===!0&&(i.fromBufferAttribute(O,N),w[F+Y+0]=i.x,w[F+Y+1]=i.y,w[F+Y+2]=i.z,w[F+Y+3]=0),g===!0&&(i.fromBufferAttribute(D,N),w[F+Y+4]=i.x,w[F+Y+5]=i.y,w[F+Y+6]=i.z,w[F+Y+7]=0),m===!0&&(i.fromBufferAttribute(U,N),w[F+Y+8]=i.x,w[F+Y+9]=i.y,w[F+Y+10]=i.z,w[F+Y+11]=U.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new Gt(T,A)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Fx(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class gp extends sn{constructor(t,e,n,i,s,a,o,l,c,h=vr){if(h!==vr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=Ds),n===void 0&&h===Rr&&(n=Cr),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:jn,this.minFilter=l!==void 0?l:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const vp=new sn,Wu=new gp(1,1),xp=new op,yp=new bg,Mp=new pp,$u=[],qu=[],Xu=new Float32Array(16),Yu=new Float32Array(9),ju=new Float32Array(4);function Or(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=$u[i];if(s===void 0&&(s=new Float32Array(i),$u[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ve(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function $o(r,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ox(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function zx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function Bx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function kx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function Vx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;ju.set(n),r.uniformMatrix2fv(this.addr,!1,ju),He(e,n)}}function Hx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Yu.set(n),r.uniformMatrix3fv(this.addr,!1,Yu),He(e,n)}}function Gx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Xu.set(n),r.uniformMatrix4fv(this.addr,!1,Xu),He(e,n)}}function Wx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $x(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function qx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function Xx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function Yx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function jx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function Kx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function Zx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function Jx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Wu.compareFunction=sp,s=Wu):s=vp,e.setTexture2D(t||s,i)}function Qx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yp,i)}function ty(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mp,i)}function ey(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xp,i)}function ny(r){switch(r){case 5126:return Ox;case 35664:return zx;case 35665:return Bx;case 35666:return kx;case 35674:return Vx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return $x;case 35668:case 35672:return qx;case 35669:case 35673:return Xx;case 5125:return Yx;case 36294:return jx;case 36295:return Kx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(r,t){r.uniform1fv(this.addr,t)}function sy(r,t){const e=Or(t,this.size,2);r.uniform2fv(this.addr,e)}function ry(r,t){const e=Or(t,this.size,3);r.uniform3fv(this.addr,e)}function ay(r,t){const e=Or(t,this.size,4);r.uniform4fv(this.addr,e)}function oy(r,t){const e=Or(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ly(r,t){const e=Or(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function cy(r,t){const e=Or(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function hy(r,t){r.uniform1iv(this.addr,t)}function uy(r,t){r.uniform2iv(this.addr,t)}function dy(r,t){r.uniform3iv(this.addr,t)}function fy(r,t){r.uniform4iv(this.addr,t)}function py(r,t){r.uniform1uiv(this.addr,t)}function my(r,t){r.uniform2uiv(this.addr,t)}function _y(r,t){r.uniform3uiv(this.addr,t)}function gy(r,t){r.uniform4uiv(this.addr,t)}function vy(r,t,e){const n=this.cache,i=t.length,s=$o(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||vp,s[a])}function xy(r,t,e){const n=this.cache,i=t.length,s=$o(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||yp,s[a])}function yy(r,t,e){const n=this.cache,i=t.length,s=$o(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Mp,s[a])}function My(r,t,e){const n=this.cache,i=t.length,s=$o(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||xp,s[a])}function by(r){switch(r){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return _y;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return My}}class Sy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}}class wy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}}class Ey{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Ul=/(\w+)(\])?(\[|\.)?/g;function Ku(r,t){r.seq.push(t),r.map[t.id]=t}function Ty(r,t,e){const n=r.name,i=n.length;for(Ul.lastIndex=0;;){const s=Ul.exec(n),a=Ul.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ku(e,c===void 0?new Sy(o,r,t):new wy(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Ey(o),Ku(e,d)),e=d}}}class xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Ty(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Zu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Ay=37297;let Cy=0;function Ry(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ju=new $t;function Py(r){se._getMatrix(Ju,se.workingColorSpace,r);const t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(r)){case Wo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Qu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Ry(r.getShaderSource(t),a)}else return i}function Ly(r,t){const e=Py(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dy(r,t){let e;switch(t){case K_:e="Linear";break;case Z_:e="Reinhard";break;case J_:e="Cineon";break;case $f:e="ACESFilmic";break;case tg:e="AgX";break;case eg:e="Neutral";break;case Q_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Za=new W;function Iy(){se.getLuminanceCoefficients(Za);const r=Za.x.toFixed(4),t=Za.y.toFixed(4),e=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Uy(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fy(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ra(r){return r!==""}function td(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(r){return r.replace(Oy,By)}const zy=new Map;function By(r,t){let e=Xt[t];if(e===void 0){const n=zy.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}const ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(r){return r.replace(ky,Vy)}function Vy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function id(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hy(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Gy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wy(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ar&&(t="ENVMAP_MODE_REFRACTION"),t}function $y(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Wf:t="ENVMAP_BLENDING_MULTIPLY";break;case Y_:t="ENVMAP_BLENDING_MIX";break;case j_:t="ENVMAP_BLENDING_ADD";break}return t}function qy(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xy(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Hy(e),c=Gy(e),h=Wy(e),d=$y(e),u=qy(e),f=Ny(e),_=Uy(s),g=i.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ra).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(m=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Qi?Dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=Yc(a),a=td(a,e),a=ed(a,e),o=Yc(o),o=td(o,e),o=ed(o,e),a=nd(a),o=nd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+a,x=v+p+o,T=Zu(i,i.VERTEX_SHADER,y),A=Zu(i,i.FRAGMENT_SHADER,x);i.attachShader(g,T),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(L){if(r.debug.checkShaderErrors){const O=i.getProgramInfoLog(g).trim(),D=i.getShaderInfoLog(T).trim(),U=i.getShaderInfoLog(A).trim();let F=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,T,A);else{const Y=Qu(i,T,"vertex"),z=Qu(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+Y+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||U==="")&&(N=!1);N&&(L.diagnostics={runnable:F,programLog:O,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(T),i.deleteShader(A),R=new xo(i,g),b=Fy(i,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,Ay)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}let Yy=0;class jy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ky(t),e.set(t,n)),n}}class Ky{constructor(t){this.id=Yy++,this.code=t,this.usedTimes=0}}function Zy(r,t,e,n,i,s,a){const o=new Ph,l=new jy,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,O,D){const U=O.fog,F=D.geometry,N=b.isMeshStandardMaterial?O.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),z=Y&&Y.mapping===Go?Y.image.height:null,Q=_[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=ot!==void 0?ot.length:0;let at=0;F.morphAttributes.position!==void 0&&(at=1),F.morphAttributes.normal!==void 0&&(at=2),F.morphAttributes.color!==void 0&&(at=3);let Ot,Z,st,Et;if(Q){const gt=ii[Q];Ot=gt.vertexShader,Z=gt.fragmentShader}else Ot=b.vertexShader,Z=b.fragmentShader,l.update(b),st=l.getVertexShaderID(b),Et=l.getFragmentShaderID(b);const ht=r.getRenderTarget(),Ut=r.state.buffers.depth.getReversed(),Bt=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,ae=!!b.map,Yt=!!b.matcap,xe=!!Y,k=!!b.aoMap,Pe=!!b.lightMap,jt=!!b.bumpMap,Kt=!!b.normalMap,Dt=!!b.displacementMap,pe=!!b.emissiveMap,Rt=!!b.metalnessMap,P=!!b.roughnessMap,E=b.anisotropy>0,q=b.clearcoat>0,tt=b.dispersion>0,it=b.iridescence>0,J=b.sheen>0,St=b.transmission>0,pt=E&&!!b.anisotropyMap,xt=q&&!!b.clearcoatMap,Jt=q&&!!b.clearcoatNormalMap,lt=q&&!!b.clearcoatRoughnessMap,yt=it&&!!b.iridescenceMap,Nt=it&&!!b.iridescenceThicknessMap,Ft=J&&!!b.sheenColorMap,Mt=J&&!!b.sheenRoughnessMap,Qt=!!b.specularMap,Vt=!!b.specularColorMap,rt=!!b.specularIntensityMap,I=St&&!!b.transmissionMap,$=St&&!!b.thicknessMap,B=!!b.gradientMap,X=!!b.alphaMap,et=b.alphaTest>0,nt=!!b.alphaHash,dt=!!b.extensions;let It=Qi;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(It=r.toneMapping);const ie={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Ot,fragmentShader:Z,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&D.instanceColor!==null,instancingMorph:Bt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?r.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ur,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:Yt,envMap:xe,envMapMode:xe&&Y.mapping,envMapCubeUVHeight:z,aoMap:k,lightMap:Pe,bumpMap:jt,normalMap:Kt,displacementMap:u&&Dt,emissiveMap:pe,normalMapObjectSpace:Kt&&b.normalMapType===rg,normalMapTangentSpace:Kt&&b.normalMapType===ip,metalnessMap:Rt,roughnessMap:P,anisotropy:E,anisotropyMap:pt,clearcoat:q,clearcoatMap:xt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:it,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:Mt,specularMap:Qt,specularColorMap:Vt,specularIntensityMap:rt,transmission:St,transmissionMap:I,thicknessMap:$,gradientMap:B,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:X,alphaTest:et,alphaHash:nt,combine:b.combine,mapUv:ae&&g(b.map.channel),aoMapUv:k&&g(b.aoMap.channel),lightMapUv:Pe&&g(b.lightMap.channel),bumpMapUv:jt&&g(b.bumpMap.channel),normalMapUv:Kt&&g(b.normalMap.channel),displacementMapUv:Dt&&g(b.displacementMap.channel),emissiveMapUv:pe&&g(b.emissiveMap.channel),metalnessMapUv:Rt&&g(b.metalnessMap.channel),roughnessMapUv:P&&g(b.roughnessMap.channel),anisotropyMapUv:pt&&g(b.anisotropyMap.channel),clearcoatMapUv:xt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(b.sheenRoughnessMap.channel),specularMapUv:Qt&&g(b.specularMap.channel),specularColorMapUv:Vt&&g(b.specularColorMap.channel),specularIntensityMapUv:rt&&g(b.specularIntensityMap.channel),transmissionMapUv:I&&g(b.transmissionMap.channel),thicknessMapUv:$&&g(b.thicknessMap.channel),alphaMapUv:X&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Kt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(ae||X),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:at,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:It,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ri,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:dt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const M=_[b.type];let L;if(M){const O=ii[M];L=Ng.clone(O.uniforms)}else L=b.uniforms;return L}function T(b,M){let L;for(let O=0,D=h.length;O<D;O++){const U=h[O];if(U.cacheKey===M){L=U,++L.usedTimes;break}}return L===void 0&&(L=new Xy(r,M,b,s),h.push(L)),L}function A(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:R}}function Jy(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Qy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function sd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function rd(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,_,g,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=m),t++,p}function o(d,u,f,_,g,m){const p=a(d,u,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,_,g,m){const p=a(d,u,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Qy),n.length>1&&n.sort(u||sd),i.length>1&&i.sort(u||sd)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function tM(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new rd,r.set(n,[a])):i>=s.length?(a=new rd,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function eM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Zt};break;case"SpotLight":e={position:new W,direction:new W,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new W,halfWidth:new W,halfHeight:new W};break}return r[t.id]=e,e}}}function nM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let iM=0;function sM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function rM(r){const t=new eM,e=nM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const i=new W,s=new Se,a=new Se;function o(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,v=0,y=0,x=0,T=0,A=0,w=0;c.sort(sM);for(let b=0,M=c.length;b<M;b++){const L=c[b],O=L.color,D=L.intensity,U=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*D,d+=O.g*D,u+=O.b*D;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],D);w++}else if(L.isDirectionalLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,z=e.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=N,f++}else if(L.isSpotLight){const N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(O).multiplyScalar(D),N.distance=U,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[g]=N;const Y=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,Y.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[g]=Y.matrix,L.castShadow){const z=e.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=F,x++}g++}else if(L.isRectAreaLight){const N=t.get(L);N.color.copy(O).multiplyScalar(D),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=N,m++}else if(L.isPointLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const Y=L.shadow,z=e.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[_]=z,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=L.shadow.matrix,y++}n.point[_]=N,_++}else if(L.isHemisphereLight){const N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(D),N.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[p]=N,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==f||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,R.directionalLength=f,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=w,n.version=iM++)}function l(c,h){let d=0,u=0,f=0,_=0,g=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ad(r){const t=new rM(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function aM(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new ad(r),t.set(i,[o])):s>=a.length?(o=new ad(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class oM extends Os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lM extends Os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hM=`uniform sampler2D shadow_pass;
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
}`;function uM(r,t,e){let n=new Lh;const i=new Gt,s=new Gt,a=new fe,o=new oM({depthPacking:sg}),l=new lM,c={},h=e.maxTextureSize,d={[ss]:nn,[nn]:ss,[ri]:ri},u=new rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:cM,fragmentShader:hM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new di;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ge(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let p=this.type;this.render=function(A,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=r.getRenderTarget(),M=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Ji),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=p!==Ei&&this.type===Ei,U=p===Ei&&this.type!==Ei;for(let F=0,N=A.length;F<N;F++){const Y=A[F],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Q=z.getFrameExtents();if(i.multiply(Q),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,z.mapSize.y=s.y)),z.map===null||D===!0||U===!0){const ut=this.type!==Ei?{minFilter:jn,magFilter:jn}:{};z.map!==null&&z.map.dispose(),z.map=new Is(i.x,i.y,ut),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const ot=z.getViewportCount();for(let ut=0;ut<ot;ut++){const at=z.getViewport(ut);a.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),O.viewport(a),z.updateMatrices(Y,ut),n=z.getFrustum(),x(w,R,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Ei&&v(z,R),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,M,L)};function v(A,w){const R=t.update(g);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Is(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(w,null,R,u,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(w,null,R,f,g,null)}function y(A,w,R,b){let M=null;const L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const O=M.uuid,D=w.uuid;let U=c[O];U===void 0&&(U={},c[O]=U);let F=U[D];F===void 0&&(F=M.clone(),U[D]=F,w.addEventListener("dispose",T)),M=F}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Ei?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:d[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=r.properties.get(M);O.light=R}return M}function x(A,w,R,b,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Ei)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const D=t.update(A),U=A.material;if(Array.isArray(U)){const F=D.groups;for(let N=0,Y=F.length;N<Y;N++){const z=F[N],Q=U[z.materialIndex];if(Q&&Q.visible){const ot=y(A,Q,b,M);A.onBeforeShadow(r,A,w,R,D,ot,z),r.renderBufferDirect(R,null,D,ot,A,z),A.onAfterShadow(r,A,w,R,D,ot,z)}}}else if(U.visible){const F=y(A,U,b,M);A.onBeforeShadow(r,A,w,R,D,F,null),r.renderBufferDirect(R,null,D,F,A,null),A.onAfterShadow(r,A,w,R,D,F,null)}}const O=A.children;for(let D=0,U=O.length;D<U;D++)x(O[D],w,R,b,M)}function T(A){A.target.removeEventListener("dispose",T);for(const R in c){const b=c[R],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const dM={[lc]:cc,[hc]:fc,[uc]:pc,[Er]:dc,[cc]:lc,[fc]:hc,[pc]:uc,[dc]:Er};function fM(r,t){function e(){let I=!1;const $=new fe;let B=null;const X=new fe(0,0,0,0);return{setMask:function(et){B!==et&&!I&&(r.colorMask(et,et,et,et),B=et)},setLocked:function(et){I=et},setClear:function(et,nt,dt,It,ie){ie===!0&&(et*=It,nt*=It,dt*=It),$.set(et,nt,dt,It),X.equals($)===!1&&(r.clearColor(et,nt,dt,It),X.copy($))},reset:function(){I=!1,B=null,X.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,B=null,X=null,et=null;return{setReversed:function(nt){if($!==nt){const dt=t.get("EXT_clip_control");$?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const It=et;et=null,this.setClear(It)}$=nt},getReversed:function(){return $},setTest:function(nt){nt?ht(r.DEPTH_TEST):Ut(r.DEPTH_TEST)},setMask:function(nt){B!==nt&&!I&&(r.depthMask(nt),B=nt)},setFunc:function(nt){if($&&(nt=dM[nt]),X!==nt){switch(nt){case lc:r.depthFunc(r.NEVER);break;case cc:r.depthFunc(r.ALWAYS);break;case hc:r.depthFunc(r.LESS);break;case Er:r.depthFunc(r.LEQUAL);break;case uc:r.depthFunc(r.EQUAL);break;case dc:r.depthFunc(r.GEQUAL);break;case fc:r.depthFunc(r.GREATER);break;case pc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}X=nt}},setLocked:function(nt){I=nt},setClear:function(nt){et!==nt&&($&&(nt=1-nt),r.clearDepth(nt),et=nt)},reset:function(){I=!1,B=null,X=null,et=null,$=!1}}}function i(){let I=!1,$=null,B=null,X=null,et=null,nt=null,dt=null,It=null,ie=null;return{setTest:function(gt){I||(gt?ht(r.STENCIL_TEST):Ut(r.STENCIL_TEST))},setMask:function(gt){$!==gt&&!I&&(r.stencilMask(gt),$=gt)},setFunc:function(gt,qt,Ue){(B!==gt||X!==qt||et!==Ue)&&(r.stencilFunc(gt,qt,Ue),B=gt,X=qt,et=Ue)},setOp:function(gt,qt,Ue){(nt!==gt||dt!==qt||It!==Ue)&&(r.stencilOp(gt,qt,Ue),nt=gt,dt=qt,It=Ue)},setLocked:function(gt){I=gt},setClear:function(gt){ie!==gt&&(r.clearStencil(gt),ie=gt)},reset:function(){I=!1,$=null,B=null,X=null,et=null,nt=null,dt=null,It=null,ie=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,y=null,x=null,T=null,A=null,w=new Zt(0,0,0),R=0,b=!1,M=null,L=null,O=null,D=null,U=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,Y=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=Y>=2);let Q=null,ot={};const ut=r.getParameter(r.SCISSOR_BOX),at=r.getParameter(r.VIEWPORT),Ot=new fe().fromArray(ut),Z=new fe().fromArray(at);function st(I,$,B,X){const et=new Uint8Array(4),nt=r.createTexture();r.bindTexture(I,nt),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let dt=0;dt<B;dt++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D($,0,r.RGBA,1,1,X,0,r.RGBA,r.UNSIGNED_BYTE,et):r.texImage2D($+dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,et);return nt}const Et={};Et[r.TEXTURE_2D]=st(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=st(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=st(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=st(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(r.DEPTH_TEST),a.setFunc(Er),jt(!1),Kt(fu),ht(r.CULL_FACE),k(Ji);function ht(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function Bt(I,$){return d[I]!==$?(r.bindFramebuffer(I,$),d[I]=$,I===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=$),I===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=$),!0):!1}function Lt(I,$){let B=f,X=!1;if(I){B=u.get($),B===void 0&&(B=[],u.set($,B));const et=I.textures;if(B.length!==et.length||B[0]!==r.COLOR_ATTACHMENT0){for(let nt=0,dt=et.length;nt<dt;nt++)B[nt]=r.COLOR_ATTACHMENT0+nt;B.length=et.length,X=!0}}else B[0]!==r.BACK&&(B[0]=r.BACK,X=!0);X&&r.drawBuffers(B)}function ae(I){return _!==I?(r.useProgram(I),_=I,!0):!1}const Yt={[Ms]:r.FUNC_ADD,[L_]:r.FUNC_SUBTRACT,[D_]:r.FUNC_REVERSE_SUBTRACT};Yt[I_]=r.MIN,Yt[N_]=r.MAX;const xe={[U_]:r.ZERO,[F_]:r.ONE,[O_]:r.SRC_COLOR,[ac]:r.SRC_ALPHA,[G_]:r.SRC_ALPHA_SATURATE,[V_]:r.DST_COLOR,[B_]:r.DST_ALPHA,[z_]:r.ONE_MINUS_SRC_COLOR,[oc]:r.ONE_MINUS_SRC_ALPHA,[H_]:r.ONE_MINUS_DST_COLOR,[k_]:r.ONE_MINUS_DST_ALPHA,[W_]:r.CONSTANT_COLOR,[$_]:r.ONE_MINUS_CONSTANT_COLOR,[q_]:r.CONSTANT_ALPHA,[X_]:r.ONE_MINUS_CONSTANT_ALPHA};function k(I,$,B,X,et,nt,dt,It,ie,gt){if(I===Ji){g===!0&&(Ut(r.BLEND),g=!1);return}if(g===!1&&(ht(r.BLEND),g=!0),I!==P_){if(I!==m||gt!==b){if((p!==Ms||x!==Ms)&&(r.blendEquation(r.FUNC_ADD),p=Ms,x=Ms),gt)switch(I){case gr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ro:r.blendFunc(r.ONE,r.ONE);break;case pu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case mu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case gr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ro:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case pu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case mu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,y=null,T=null,A=null,w.set(0,0,0),R=0,m=I,b=gt}return}et=et||$,nt=nt||B,dt=dt||X,($!==p||et!==x)&&(r.blendEquationSeparate(Yt[$],Yt[et]),p=$,x=et),(B!==v||X!==y||nt!==T||dt!==A)&&(r.blendFuncSeparate(xe[B],xe[X],xe[nt],xe[dt]),v=B,y=X,T=nt,A=dt),(It.equals(w)===!1||ie!==R)&&(r.blendColor(It.r,It.g,It.b,ie),w.copy(It),R=ie),m=I,b=!1}function Pe(I,$){I.side===ri?Ut(r.CULL_FACE):ht(r.CULL_FACE);let B=I.side===nn;$&&(B=!B),jt(B),I.blending===gr&&I.transparent===!1?k(Ji):k(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const X=I.stencilWrite;o.setTest(X),X&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),pe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ht(r.SAMPLE_ALPHA_TO_COVERAGE):Ut(r.SAMPLE_ALPHA_TO_COVERAGE)}function jt(I){M!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),M=I)}function Kt(I){I!==C_?(ht(r.CULL_FACE),I!==L&&(I===fu?r.cullFace(r.BACK):I===R_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ut(r.CULL_FACE),L=I}function Dt(I){I!==O&&(N&&r.lineWidth(I),O=I)}function pe(I,$,B){I?(ht(r.POLYGON_OFFSET_FILL),(D!==$||U!==B)&&(r.polygonOffset($,B),D=$,U=B)):Ut(r.POLYGON_OFFSET_FILL)}function Rt(I){I?ht(r.SCISSOR_TEST):Ut(r.SCISSOR_TEST)}function P(I){I===void 0&&(I=r.TEXTURE0+F-1),Q!==I&&(r.activeTexture(I),Q=I)}function E(I,$,B){B===void 0&&(Q===null?B=r.TEXTURE0+F-1:B=Q);let X=ot[B];X===void 0&&(X={type:void 0,texture:void 0},ot[B]=X),(X.type!==I||X.texture!==$)&&(Q!==B&&(r.activeTexture(B),Q=B),r.bindTexture(I,$||Et[I]),X.type=I,X.texture=$)}function q(){const I=ot[Q];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{r.compressedTexImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{r.texSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{r.texSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Jt(){try{r.texStorage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{r.texStorage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{r.texImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(){try{r.texImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ft(I){Ot.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Ot.copy(I))}function Mt(I){Z.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function Qt(I,$){let B=c.get($);B===void 0&&(B=new WeakMap,c.set($,B));let X=B.get(I);X===void 0&&(X=r.getUniformBlockIndex($,I.name),B.set(I,X))}function Vt(I,$){const X=c.get($).get(I);l.get($)!==X&&(r.uniformBlockBinding($,X,I.__bindingPointIndex),l.set($,X))}function rt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Q=null,ot={},d={},u=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,y=null,x=null,T=null,A=null,w=new Zt(0,0,0),R=0,b=!1,M=null,L=null,O=null,D=null,U=null,Ot.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ht,disable:Ut,bindFramebuffer:Bt,drawBuffers:Lt,useProgram:ae,setBlending:k,setMaterial:Pe,setFlipSided:jt,setCullFace:Kt,setLineWidth:Dt,setPolygonOffset:pe,setScissorTest:Rt,activeTexture:P,bindTexture:E,unbindTexture:q,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:yt,texImage3D:Nt,updateUBOMapping:Qt,uniformBlockBinding:Vt,texStorage2D:Jt,texStorage3D:lt,texSubImage2D:J,texSubImage3D:St,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:Ft,viewport:Mt,reset:rt}}function od(r,t,e,n){const i=pM(n);switch(e){case Kf:return r*t;case Jf:return r*t;case Qf:return r*t*2;case tp:return r*t/i.components*i.byteLength;case Th:return r*t/i.components*i.byteLength;case ep:return r*t*2/i.components*i.byteLength;case Ah:return r*t*2/i.components*i.byteLength;case Zf:return r*t*3/i.components*i.byteLength;case qn:return r*t*4/i.components*i.byteLength;case Ch:return r*t*4/i.components*i.byteLength;case po:case mo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _o:case go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(r,16)*Math.max(t,8)/4;case xc:case Mc:return Math.max(r,8)*Math.max(t,8)/2;case Sc:case wc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case vo:case kc:case Vc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case np:case Hc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Gc:case Wc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pM(r){switch(r){case Ni:case Xf:return{byteLength:1,components:1};case ya:case Yf:case wa:return{byteLength:2,components:1};case wh:case Eh:return{byteLength:2,components:4};case Ds:case Sh:case Ci:return{byteLength:4,components:1};case jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function mM(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return f?new OffscreenCanvas(P,E):Lo("canvas")}function g(P,E,q){let tt=1;const it=Rt(P);if((it.width>q||it.height>q)&&(tt=q/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(tt*it.width),St=Math.floor(tt*it.height);d===void 0&&(d=_(J,St));const pt=E?_(J,St):d;return pt.width=J,pt.height=St,pt.getContext("2d").drawImage(P,0,0,J,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+St+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,E,q,tt,it=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=E;if(E===r.RED&&(q===r.FLOAT&&(J=r.R32F),q===r.HALF_FLOAT&&(J=r.R16F),q===r.UNSIGNED_BYTE&&(J=r.R8)),E===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(J=r.R8UI),q===r.UNSIGNED_SHORT&&(J=r.R16UI),q===r.UNSIGNED_INT&&(J=r.R32UI),q===r.BYTE&&(J=r.R8I),q===r.SHORT&&(J=r.R16I),q===r.INT&&(J=r.R32I)),E===r.RG&&(q===r.FLOAT&&(J=r.RG32F),q===r.HALF_FLOAT&&(J=r.RG16F),q===r.UNSIGNED_BYTE&&(J=r.RG8)),E===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(J=r.RG8UI),q===r.UNSIGNED_SHORT&&(J=r.RG16UI),q===r.UNSIGNED_INT&&(J=r.RG32UI),q===r.BYTE&&(J=r.RG8I),q===r.SHORT&&(J=r.RG16I),q===r.INT&&(J=r.RG32I)),E===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(J=r.RGB8UI),q===r.UNSIGNED_SHORT&&(J=r.RGB16UI),q===r.UNSIGNED_INT&&(J=r.RGB32UI),q===r.BYTE&&(J=r.RGB8I),q===r.SHORT&&(J=r.RGB16I),q===r.INT&&(J=r.RGB32I)),E===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),q===r.UNSIGNED_INT&&(J=r.RGBA32UI),q===r.BYTE&&(J=r.RGBA8I),q===r.SHORT&&(J=r.RGBA16I),q===r.INT&&(J=r.RGBA32I)),E===r.RGB&&q===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),E===r.RGBA){const St=it?Wo:se.getTransfer(tt);q===r.FLOAT&&(J=r.RGBA32F),q===r.HALF_FLOAT&&(J=r.RGBA16F),q===r.UNSIGNED_BYTE&&(J=St===he?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(P,E){let q;return P?E===null||E===Ds||E===Cr?q=r.DEPTH24_STENCIL8:E===Ci?q=r.DEPTH32F_STENCIL8:E===ya&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ds||E===Cr?q=r.DEPTH_COMPONENT24:E===Ci?q=r.DEPTH_COMPONENT32F:E===ya&&(q=r.DEPTH_COMPONENT16),q}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==jn&&P.minFilter!==li?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&h.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),M(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const q=P.source,tt=u.get(q);if(tt){const it=tt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(P),Object.keys(tt).length===0&&u.delete(q)}n.remove(P)}function b(P){const E=n.get(P);r.deleteTexture(E.__webglTexture);const q=P.source,tt=u.get(q);delete tt[E.__cacheKey],a.memory.textures--}function M(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let it=0;it<E.__webglFramebuffer[tt].length;it++)r.deleteFramebuffer(E.__webglFramebuffer[tt][it]);else r.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)r.deleteFramebuffer(E.__webglFramebuffer[tt]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=P.textures;for(let tt=0,it=q.length;tt<it;tt++){const J=n.get(q[tt]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(q[tt])}n.remove(P)}let L=0;function O(){L=0}function D(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function U(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function F(P,E){const q=n.get(P);if(P.isVideoTexture&&Dt(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,P,E);return}}e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+E)}function N(P,E){const q=n.get(P);if(P.version>0&&q.__version!==P.version){Z(q,P,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+E)}function Y(P,E){const q=n.get(P);if(P.version>0&&q.__version!==P.version){Z(q,P,E);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+E)}function z(P,E){const q=n.get(P);if(P.version>0&&q.__version!==P.version){st(q,P,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+E)}const Q={[gc]:r.REPEAT,[Es]:r.CLAMP_TO_EDGE,[vc]:r.MIRRORED_REPEAT},ot={[jn]:r.NEAREST,[ng]:r.NEAREST_MIPMAP_NEAREST,[La]:r.NEAREST_MIPMAP_LINEAR,[li]:r.LINEAR,[ol]:r.LINEAR_MIPMAP_NEAREST,[Ts]:r.LINEAR_MIPMAP_LINEAR},ut={[ag]:r.NEVER,[dg]:r.ALWAYS,[og]:r.LESS,[sp]:r.LEQUAL,[lg]:r.EQUAL,[ug]:r.GEQUAL,[cg]:r.GREATER,[hg]:r.NOTEQUAL};function at(P,E){if(E.type===Ci&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===li||E.magFilter===ol||E.magFilter===La||E.magFilter===Ts||E.minFilter===li||E.minFilter===ol||E.minFilter===La||E.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Q[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Q[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Q[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ot[E.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ot[E.minFilter]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jn||E.minFilter!==La&&E.minFilter!==Ts||E.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ot(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const tt=E.source;let it=u.get(tt);it===void 0&&(it={},u.set(tt,it));const J=U(E);if(J!==P.__cacheKey){it[J]===void 0&&(it[J]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),it[J].usedTimes++;const St=it[P.__cacheKey];St!==void 0&&(it[P.__cacheKey].usedTimes--,St.usedTimes===0&&b(E)),P.__cacheKey=J,P.__webglTexture=it[J].texture}return q}function Z(P,E,q){let tt=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=r.TEXTURE_3D);const it=Ot(P,E),J=E.source;e.bindTexture(tt,P.__webglTexture,r.TEXTURE0+q);const St=n.get(J);if(J.version!==St.__version||it===!0){e.activeTexture(r.TEXTURE0+q);const pt=se.getPrimaries(se.workingColorSpace),xt=E.colorSpace===$i?null:se.getPrimaries(E.colorSpace),Jt=E.colorSpace===$i||pt===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let lt=g(E.image,!1,i.maxTextureSize);lt=pe(E,lt);const yt=s.convert(E.format,E.colorSpace),Nt=s.convert(E.type);let Ft=y(E.internalFormat,yt,Nt,E.colorSpace,E.isVideoTexture);at(tt,E);let Mt;const Qt=E.mipmaps,Vt=E.isVideoTexture!==!0,rt=St.__version===void 0||it===!0,I=J.dataReady,$=T(E,lt);if(E.isDepthTexture)Ft=x(E.format===Rr,E.type),rt&&(Vt?e.texStorage2D(r.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Ft,lt.width,lt.height,0,yt,Nt,null));else if(E.isDataTexture)if(Qt.length>0){Vt&&rt&&e.texStorage2D(r.TEXTURE_2D,$,Ft,Qt[0].width,Qt[0].height);for(let B=0,X=Qt.length;B<X;B++)Mt=Qt[B],Vt?I&&e.texSubImage2D(r.TEXTURE_2D,B,0,0,Mt.width,Mt.height,yt,Nt,Mt.data):e.texImage2D(r.TEXTURE_2D,B,Ft,Mt.width,Mt.height,0,yt,Nt,Mt.data);E.generateMipmaps=!1}else Vt?(rt&&e.texStorage2D(r.TEXTURE_2D,$,Ft,lt.width,lt.height),I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,yt,Nt,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Ft,lt.width,lt.height,0,yt,Nt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Vt&&rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$,Ft,Qt[0].width,Qt[0].height,lt.depth);for(let B=0,X=Qt.length;B<X;B++)if(Mt=Qt[B],E.format!==qn)if(yt!==null)if(Vt){if(I)if(E.layerUpdates.size>0){const et=od(Mt.width,Mt.height,E.format,E.type);for(const nt of E.layerUpdates){const dt=Mt.data.subarray(nt*et/Mt.data.BYTES_PER_ELEMENT,(nt+1)*et/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,B,0,0,nt,Mt.width,Mt.height,1,yt,dt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,B,0,0,0,Mt.width,Mt.height,lt.depth,yt,Mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,B,Ft,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?I&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,B,0,0,0,Mt.width,Mt.height,lt.depth,yt,Nt,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,B,Ft,Mt.width,Mt.height,lt.depth,0,yt,Nt,Mt.data)}else{Vt&&rt&&e.texStorage2D(r.TEXTURE_2D,$,Ft,Qt[0].width,Qt[0].height);for(let B=0,X=Qt.length;B<X;B++)Mt=Qt[B],E.format!==qn?yt!==null?Vt?I&&e.compressedTexSubImage2D(r.TEXTURE_2D,B,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,B,Ft,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?I&&e.texSubImage2D(r.TEXTURE_2D,B,0,0,Mt.width,Mt.height,yt,Nt,Mt.data):e.texImage2D(r.TEXTURE_2D,B,Ft,Mt.width,Mt.height,0,yt,Nt,Mt.data)}else if(E.isDataArrayTexture)if(Vt){if(rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$,Ft,lt.width,lt.height,lt.depth),I)if(E.layerUpdates.size>0){const B=od(lt.width,lt.height,E.format,E.type);for(const X of E.layerUpdates){const et=lt.data.subarray(X*B/lt.data.BYTES_PER_ELEMENT,(X+1)*B/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,X,lt.width,lt.height,1,yt,Nt,et)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,Nt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,yt,Nt,lt.data);else if(E.isData3DTexture)Vt?(rt&&e.texStorage3D(r.TEXTURE_3D,$,Ft,lt.width,lt.height,lt.depth),I&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,Nt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,yt,Nt,lt.data);else if(E.isFramebufferTexture){if(rt)if(Vt)e.texStorage2D(r.TEXTURE_2D,$,Ft,lt.width,lt.height);else{let B=lt.width,X=lt.height;for(let et=0;et<$;et++)e.texImage2D(r.TEXTURE_2D,et,Ft,B,X,0,yt,Nt,null),B>>=1,X>>=1}}else if(Qt.length>0){if(Vt&&rt){const B=Rt(Qt[0]);e.texStorage2D(r.TEXTURE_2D,$,Ft,B.width,B.height)}for(let B=0,X=Qt.length;B<X;B++)Mt=Qt[B],Vt?I&&e.texSubImage2D(r.TEXTURE_2D,B,0,0,yt,Nt,Mt):e.texImage2D(r.TEXTURE_2D,B,Ft,yt,Nt,Mt);E.generateMipmaps=!1}else if(Vt){if(rt){const B=Rt(lt);e.texStorage2D(r.TEXTURE_2D,$,Ft,B.width,B.height)}I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Nt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Ft,yt,Nt,lt);m(E)&&p(tt),St.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function st(P,E,q){if(E.image.length!==6)return;const tt=Ot(P,E),it=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+q);const J=n.get(it);if(it.version!==J.__version||tt===!0){e.activeTexture(r.TEXTURE0+q);const St=se.getPrimaries(se.workingColorSpace),pt=E.colorSpace===$i?null:se.getPrimaries(E.colorSpace),xt=E.colorSpace===$i||St===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Jt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let X=0;X<6;X++)!Jt&&!lt?yt[X]=g(E.image[X],!0,i.maxCubemapSize):yt[X]=lt?E.image[X].image:E.image[X],yt[X]=pe(E,yt[X]);const Nt=yt[0],Ft=s.convert(E.format,E.colorSpace),Mt=s.convert(E.type),Qt=y(E.internalFormat,Ft,Mt,E.colorSpace),Vt=E.isVideoTexture!==!0,rt=J.__version===void 0||tt===!0,I=it.dataReady;let $=T(E,Nt);at(r.TEXTURE_CUBE_MAP,E);let B;if(Jt){Vt&&rt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,$,Qt,Nt.width,Nt.height);for(let X=0;X<6;X++){B=yt[X].mipmaps;for(let et=0;et<B.length;et++){const nt=B[et];E.format!==qn?Ft!==null?Vt?I&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et,0,0,nt.width,nt.height,Ft,nt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et,Qt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et,0,0,nt.width,nt.height,Ft,Mt,nt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et,Qt,nt.width,nt.height,0,Ft,Mt,nt.data)}}}else{if(B=E.mipmaps,Vt&&rt){B.length>0&&$++;const X=Rt(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,$,Qt,X.width,X.height)}for(let X=0;X<6;X++)if(lt){Vt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,yt[X].width,yt[X].height,Ft,Mt,yt[X].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Qt,yt[X].width,yt[X].height,0,Ft,Mt,yt[X].data);for(let et=0;et<B.length;et++){const dt=B[et].image[X].image;Vt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et+1,0,0,dt.width,dt.height,Ft,Mt,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et+1,Qt,dt.width,dt.height,0,Ft,Mt,dt.data)}}else{Vt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ft,Mt,yt[X]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Qt,Ft,Mt,yt[X]);for(let et=0;et<B.length;et++){const nt=B[et];Vt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et+1,0,0,Ft,Mt,nt.image[X]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,et+1,Qt,Ft,Mt,nt.image[X])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),J.__version=it.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Et(P,E,q,tt,it,J){const St=s.convert(q.format,q.colorSpace),pt=s.convert(q.type),xt=y(q.internalFormat,St,pt,q.colorSpace),Jt=n.get(E),lt=n.get(q);if(lt.__renderTarget=E,!Jt.__hasExternalTextures){const yt=Math.max(1,E.width>>J),Nt=Math.max(1,E.height>>J);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,J,xt,yt,Nt,E.depth,0,St,pt,null):e.texImage2D(it,J,xt,yt,Nt,0,St,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Kt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,it,lt.__webglTexture,0,jt(E)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,it,lt.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ht(P,E,q){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){const tt=E.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,J=x(E.stencilBuffer,it),St=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=jt(E);Kt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,J,E.width,E.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,J,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,J,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,P)}else{const tt=E.textures;for(let it=0;it<tt.length;it++){const J=tt[it],St=s.convert(J.format,J.colorSpace),pt=s.convert(J.type),xt=y(J.internalFormat,St,pt,J.colorSpace),Jt=jt(E);q&&Kt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt,xt,E.width,E.height):Kt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Jt,xt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,xt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const it=tt.__webglTexture,J=jt(E);if(E.depthTexture.format===vr)Kt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0);else if(E.depthTexture.format===Rr)Kt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Bt(P){const E=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=tt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Ut(E.__webglFramebuffer,P)}else if(q){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=r.createRenderbuffer(),ht(E.__webglDepthbuffer[tt],P,!1);else{const it=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ht(E.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,it)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(P,E,q){const tt=n.get(P);E!==void 0&&Et(tt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&Bt(P)}function ae(P){const E=P.texture,q=n.get(P),tt=n.get(E);P.addEventListener("dispose",w);const it=P.textures,J=P.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=E.version,a.memory.textures++),J){q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[pt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)q.__webglFramebuffer[pt][xt]=r.createFramebuffer()}else q.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)q.__webglFramebuffer[pt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(St)for(let pt=0,xt=it.length;pt<xt;pt++){const Jt=n.get(it[pt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&Kt(P)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){const xt=it[pt];q.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[pt]);const Jt=s.convert(xt.format,xt.colorSpace),lt=s.convert(xt.type),yt=y(xt.internalFormat,Jt,lt,xt.colorSpace,P.isXRRenderTarget===!0),Nt=jt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,yt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,q.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),ht(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),at(r.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)Et(q.__webglFramebuffer[pt][xt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else Et(q.__webglFramebuffer[pt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let pt=0,xt=it.length;pt<xt;pt++){const Jt=it[pt],lt=n.get(Jt);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),at(r.TEXTURE_2D,Jt),Et(q.__webglFramebuffer,P,Jt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),m(Jt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),at(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)Et(q.__webglFramebuffer[xt],P,E,r.COLOR_ATTACHMENT0,pt,xt);else Et(q.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,pt,0);m(E)&&p(pt),e.unbindTexture()}P.depthBuffer&&Bt(P)}function Yt(P){const E=P.textures;for(let q=0,tt=E.length;q<tt;q++){const it=E[q];if(m(it)){const J=v(P),St=n.get(it).__webglTexture;e.bindTexture(J,St),p(J),e.unbindTexture()}}}const xe=[],k=[];function Pe(P){if(P.samples>0){if(Kt(P)===!1){const E=P.textures,q=P.width,tt=P.height;let it=r.COLOR_BUFFER_BIT;const J=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(P),pt=E.length>1;if(pt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Jt=n.get(E[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Jt,0)}r.blitFramebuffer(0,0,q,tt,0,0,q,tt,it,r.NEAREST),l===!0&&(xe.length=0,k.length=0,xe.push(r.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xe.push(J),k.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,k)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Jt=n.get(E[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function jt(P){return Math.min(i.maxSamples,P.samples)}function Kt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function pe(P,E){const q=P.colorSpace,tt=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ur&&q!==$i&&(se.getTransfer(q)===he?(tt!==qn||it!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=Lt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Kt}function _M(r,t){function e(n,i=$i){let s;const a=se.getTransfer(i);if(n===Ni)return r.UNSIGNED_BYTE;if(n===wh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Eh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===jf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Xf)return r.BYTE;if(n===Yf)return r.SHORT;if(n===ya)return r.UNSIGNED_SHORT;if(n===Sh)return r.INT;if(n===Ds)return r.UNSIGNED_INT;if(n===Ci)return r.FLOAT;if(n===wa)return r.HALF_FLOAT;if(n===Kf)return r.ALPHA;if(n===Zf)return r.RGB;if(n===qn)return r.RGBA;if(n===Jf)return r.LUMINANCE;if(n===Qf)return r.LUMINANCE_ALPHA;if(n===vr)return r.DEPTH_COMPONENT;if(n===Rr)return r.DEPTH_STENCIL;if(n===tp)return r.RED;if(n===Th)return r.RED_INTEGER;if(n===ep)return r.RG;if(n===Ah)return r.RG_INTEGER;if(n===Ch)return r.RGBA_INTEGER;if(n===po||n===mo||n===_o||n===go)if(a===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===yc||n===Mc||n===bc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===wc||n===Ec)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Sc||n===wc)return a===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ec)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Lc||n===Dc||n===Ic||n===Nc||n===Uc||n===Fc||n===Oc||n===zc||n===Bc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===kc||n===Vc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===vo)return a===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===np||n===Hc||n===Gc||n===Wc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class gM extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ja extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vM={type:"move"};class Fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ja,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ja,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ja,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vM)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ja;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const xM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`;class MM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new sn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rs({vertexShader:xM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bM extends Fr{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null;const g=new MM,m=e.getContextAttributes();let p=null,v=null;const y=[],x=[],T=new Gt;let A=null;const w=new bn;w.viewport=new fe;const R=new bn;R.viewport=new fe;const b=[w,R],M=new gM;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=y[Z];return st===void 0&&(st=new Fl,y[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=y[Z];return st===void 0&&(st=new Fl,y[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=y[Z];return st===void 0&&(st=new Fl,y[Z]=st),st.getHandSpace()};function D(Z){const st=x.indexOf(Z.inputSource);if(st===-1)return;const Et=y[st];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||a),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",F);for(let Z=0;Z<y.length;Z++){const st=x[Z];st!==null&&(x[Z]=null,y[Z].disconnect(st))}L=null,O=null,g.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,v=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",U),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Is(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Et=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Rr:vr,Et=m.stencil?Cr:Ds);const Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Ut),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Is(u.textureWidth,u.textureHeight,{format:qn,type:Ni,depthTexture:new gp(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ot.setContext(i),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(Z){for(let st=0;st<Z.removed.length;st++){const Et=Z.removed[st],ht=x.indexOf(Et);ht>=0&&(x[ht]=null,y[ht].disconnect(Et))}for(let st=0;st<Z.added.length;st++){const Et=Z.added[st];let ht=x.indexOf(Et);if(ht===-1){for(let Bt=0;Bt<y.length;Bt++)if(Bt>=x.length){x.push(Et),ht=Bt;break}else if(x[Bt]===null){x[Bt]=Et,ht=Bt;break}if(ht===-1)break}const Ut=y[ht];Ut&&Ut.connect(Et)}}const N=new W,Y=new W;function z(Z,st,Et){N.setFromMatrixPosition(st.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);const ht=N.distanceTo(Y),Ut=st.projectionMatrix.elements,Bt=Et.projectionMatrix.elements,Lt=Ut[14]/(Ut[10]-1),ae=Ut[14]/(Ut[10]+1),Yt=(Ut[9]+1)/Ut[5],xe=(Ut[9]-1)/Ut[5],k=(Ut[8]-1)/Ut[0],Pe=(Bt[8]+1)/Bt[0],jt=Lt*k,Kt=Lt*Pe,Dt=ht/(-k+Pe),pe=Dt*-k;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(pe),Z.translateZ(Dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ut[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Rt=Lt+Dt,P=ae+Dt,E=jt-pe,q=Kt+(ht-pe),tt=Yt*ae/P*Rt,it=xe*ae/P*Rt;Z.projectionMatrix.makePerspective(E,q,tt,it,Rt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,Et=Z.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),M.near=R.near=w.near=st,M.far=R.far=w.far=Et,(L!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,O=M.far),w.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=w.layers.mask|R.layers.mask;const ht=Z.parent,Ut=M.cameras;Q(M,ht);for(let Bt=0;Bt<Ut.length;Bt++)Q(Ut[Bt],ht);Ut.length===2?z(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),ot(Z,M,ht)};function ot(Z,st,Et){Et===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let ut=null;function at(Z,st){if(h=st.getViewerPose(c||a),_=st,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ht=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let Bt=0;Bt<Et.length;Bt++){const Lt=Et[Bt];let ae=null;if(f!==null)ae=f.getViewport(Lt);else{const xe=d.getViewSubImage(u,Lt);ae=xe.viewport,Bt===0&&(t.setRenderTargetTextures(v,xe.colorTexture,u.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(v))}let Yt=b[Bt];Yt===void 0&&(Yt=new bn,Yt.layers.enable(Bt),Yt.viewport=new fe,b[Bt]=Yt),Yt.matrix.fromArray(Lt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Lt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ae.x,ae.y,ae.width,ae.height),Bt===0&&(M.matrix.copy(Yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push(Yt)}const Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Bt=d.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(t,Bt,i.renderState)}}for(let Et=0;Et<y.length;Et++){const ht=x[Et],Ut=y[Et];ht!==null&&Ut!==void 0&&Ut.update(ht,st,c||a)}ut&&ut(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}const Ot=new mp;Ot.setAnimationLoop(at),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}}const _s=new hi,SM=new Se;function wM(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dp(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,_s.copy(x),_s.x*=-1,_s.y*=-1,_s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(SM.makeRotationFromEuler(_s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function EM(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(_(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(v,T);const A=t.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function h(v){const y=d();v.__bindingPointIndex=y;const x=r.createBuffer(),T=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,T,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=i[v.id],x=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,w=x.length;A<w;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,M=R.length;b<M;b++){const L=R[b];if(f(L,A,b,T)===!0){const O=L.__offset,D=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let F=0;F<D.length;F++){const N=D[F],Y=g(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,O+U,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,y,x,T){const A=v.value,w=y+"_"+x;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{const R=T[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function _(v){const y=v.uniforms;let x=0;const T=16;for(let w=0,R=y.length;w<R;w++){const b=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,L=b.length;M<L;M++){const O=b[M],D=Array.isArray(O.value)?O.value:[O.value];for(let U=0,F=D.length;U<F;U++){const N=D[U],Y=g(N),z=x%T,Q=z%Y.boundary,ot=z+Q;x+=Q,ot!==0&&T-ot<Y.storage&&(x+=T-ot),O.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=Y.storage}}}const A=x%T;return A>0&&(x+=T-A),v.__size=x,v.__cache={},this}function g(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class TM{constructor(t={}){const{canvas:e=pg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=Qi,this.toneMappingExposure=1;const x=this;let T=!1,A=0,w=0,R=null,b=-1,M=null;const L=new fe,O=new fe;let D=null;const U=new Zt(0);let F=0,N=e.width,Y=e.height,z=1,Q=null,ot=null;const ut=new fe(0,0,N,Y),at=new fe(0,0,N,Y);let Ot=!1;const Z=new Lh;let st=!1,Et=!1;const ht=new Se,Ut=new Se,Bt=new W,Lt=new fe,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function xe(){return R===null?z:1}let k=n;function Pe(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bh}`),e.addEventListener("webglcontextlost",X,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",nt,!1),k===null){const H="webgl2";if(k=Pe(H,C),k===null)throw Pe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let jt,Kt,Dt,pe,Rt,P,E,q,tt,it,J,St,pt,xt,Jt,lt,yt,Nt,Ft,Mt,Qt,Vt,rt,I;function $(){jt=new Lx(k),jt.init(),Vt=new _M(k,jt),Kt=new Ex(k,jt,t,Vt),Dt=new fM(k,jt),Kt.reverseDepthBuffer&&u&&Dt.buffers.depth.setReversed(!0),pe=new Nx(k),Rt=new Jy,P=new mM(k,jt,Dt,Rt,Kt,Vt,pe),E=new Ax(x),q=new Px(x),tt=new Vg(k),rt=new Sx(k,tt),it=new Dx(k,tt,pe,rt),J=new Fx(k,it,tt,pe),Ft=new Ux(k,Kt,P),lt=new Tx(Rt),St=new Zy(x,E,q,jt,Kt,rt,lt),pt=new wM(x,Rt),xt=new tM,Jt=new aM(jt),Nt=new bx(x,E,q,Dt,J,f,l),yt=new uM(x,J,Kt),I=new EM(k,pe,Kt,Dt),Mt=new wx(k,jt,pe),Qt=new Ix(k,jt,pe),pe.programs=St.programs,x.capabilities=Kt,x.extensions=jt,x.properties=Rt,x.renderLists=xt,x.shadowMap=yt,x.state=Dt,x.info=pe}$();const B=new bM(x,k);this.xr=B,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(N,Y,!1))},this.getSize=function(C){return C.set(N,Y)},this.setSize=function(C,H,j=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,Y=H,e.width=Math.floor(C*z),e.height=Math.floor(H*z),j===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(N*z,Y*z).floor()},this.setDrawingBufferSize=function(C,H,j){N=C,Y=H,z=j,e.width=Math.floor(C*j),e.height=Math.floor(H*j),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(ut)},this.setViewport=function(C,H,j,K){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,H,j,K),Dt.viewport(L.copy(ut).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,H,j,K){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,H,j,K),Dt.scissor(O.copy(at).multiplyScalar(z).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(C){Dt.setScissorTest(Ot=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){ot=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(C=!0,H=!0,j=!0){let K=0;if(C){let G=!1;if(R!==null){const ct=R.texture.format;G=ct===Ch||ct===Ah||ct===Th}if(G){const ct=R.texture.type,mt=ct===Ni||ct===Ds||ct===ya||ct===Cr||ct===wh||ct===Eh,Tt=Nt.getClearColor(),At=Nt.getClearAlpha(),kt=Tt.r,Wt=Tt.g,Ct=Tt.b;mt?(_[0]=kt,_[1]=Wt,_[2]=Ct,_[3]=At,k.clearBufferuiv(k.COLOR,0,_)):(g[0]=kt,g[1]=Wt,g[2]=Ct,g[3]=At,k.clearBufferiv(k.COLOR,0,g))}else K|=k.COLOR_BUFFER_BIT}H&&(K|=k.DEPTH_BUFFER_BIT),j&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",X,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),xt.dispose(),Jt.dispose(),Rt.dispose(),E.dispose(),q.dispose(),J.dispose(),rt.dispose(),I.dispose(),St.dispose(),B.dispose(),B.removeEventListener("sessionstart",Zn),B.removeEventListener("sessionend",ls),fi.stop()};function X(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=pe.autoReset,H=yt.enabled,j=yt.autoUpdate,K=yt.needsUpdate,G=yt.type;$(),pe.autoReset=C,yt.enabled=H,yt.autoUpdate=j,yt.needsUpdate=K,yt.type=G}function nt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){const H=C.target;H.removeEventListener("dispose",dt),It(H)}function It(C){ie(C),Rt.remove(C)}function ie(C){const H=Rt.get(C).programs;H!==void 0&&(H.forEach(function(j){St.releaseProgram(j)}),C.isShaderMaterial&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,j,K,G,ct){H===null&&(H=ae);const mt=G.isMesh&&G.matrixWorld.determinant()<0,Tt=qp(C,H,j,K,G);Dt.setMaterial(K,mt);let At=j.index,kt=1;if(K.wireframe===!0){if(At=it.getWireframeAttribute(j),At===void 0)return;kt=2}const Wt=j.drawRange,Ct=j.attributes.position;let re=Wt.start*kt,ve=(Wt.start+Wt.count)*kt;ct!==null&&(re=Math.max(re,ct.start*kt),ve=Math.min(ve,(ct.start+ct.count)*kt)),At!==null?(re=Math.max(re,0),ve=Math.min(ve,At.count)):Ct!=null&&(re=Math.max(re,0),ve=Math.min(ve,Ct.count));const ye=ve-re;if(ye<0||ye===1/0)return;rt.setup(G,K,Tt,j,At);let rn,le=Mt;if(At!==null&&(rn=tt.get(At),le=Qt,le.setIndex(rn)),G.isMesh)K.wireframe===!0?(Dt.setLineWidth(K.wireframeLinewidth*xe()),le.setMode(k.LINES)):le.setMode(k.TRIANGLES);else if(G.isLine){let Pt=K.linewidth;Pt===void 0&&(Pt=1),Dt.setLineWidth(Pt*xe()),G.isLineSegments?le.setMode(k.LINES):G.isLineLoop?le.setMode(k.LINE_LOOP):le.setMode(k.LINE_STRIP)}else G.isPoints?le.setMode(k.POINTS):G.isSprite&&le.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)le.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Pt=G._multiDrawStarts,pi=G._multiDrawCounts,ce=G._multiDrawCount,Vn=At?tt.get(At).bytesPerElement:1,Bs=Rt.get(K).currentProgram.getUniforms();for(let gn=0;gn<ce;gn++)Bs.setValue(k,"_gl_DrawID",gn),le.render(Pt[gn]/Vn,pi[gn])}else if(G.isInstancedMesh)le.renderInstances(re,ye,G.count);else if(j.isInstancedBufferGeometry){const Pt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,pi=Math.min(j.instanceCount,Pt);le.renderInstances(re,ye,pi)}else le.render(re,ye)};function gt(C,H,j){C.transparent===!0&&C.side===ri&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,Ra(C,H,j),C.side=ss,C.needsUpdate=!0,Ra(C,H,j),C.side=ri):Ra(C,H,j)}this.compile=function(C,H,j=null){j===null&&(j=C),p=Jt.get(j),p.init(H),y.push(p),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==j&&C.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const K=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ct=G.material;if(ct)if(Array.isArray(ct))for(let mt=0;mt<ct.length;mt++){const Tt=ct[mt];gt(Tt,j,G),K.add(Tt)}else gt(ct,j,G),K.add(ct)}),y.pop(),p=null,K},this.compileAsync=function(C,H,j=null){const K=this.compile(C,H,j);return new Promise(G=>{function ct(){if(K.forEach(function(mt){Rt.get(mt).currentProgram.isReady()&&K.delete(mt)}),K.size===0){G(C);return}setTimeout(ct,10)}jt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let qt=null;function Ue(C){qt&&qt(C)}function Zn(){fi.stop()}function ls(){fi.start()}const fi=new mp;fi.setAnimationLoop(Ue),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(C){qt=C,B.setAnimationLoop(C),C===null?fi.stop():fi.start()},B.addEventListener("sessionstart",Zn),B.addEventListener("sessionend",ls),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(H),H=B.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,H,R),p=Jt.get(C,y.length),p.init(H),y.push(p),Ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Z.setFromProjectionMatrix(Ut),Et=this.localClippingEnabled,st=lt.init(this.clippingPlanes,Et),m=xt.get(C,v.length),m.init(),v.push(m),B.enabled===!0&&B.isPresenting===!0){const ct=x.xr.getDepthSensingMesh();ct!==null&&Ko(ct,H,-1/0,x.sortObjects)}Ko(C,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,ot),Yt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Yt&&Nt.addToRenderList(m,C),this.info.render.frame++,st===!0&&lt.beginShadows();const j=p.state.shadowsArray;yt.render(j,C,H),st===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,G=m.transmissive;if(p.setupLights(),H.isArrayCamera){const ct=H.cameras;if(G.length>0)for(let mt=0,Tt=ct.length;mt<Tt;mt++){const At=ct[mt];Hh(K,G,C,At)}Yt&&Nt.render(C);for(let mt=0,Tt=ct.length;mt<Tt;mt++){const At=ct[mt];Vh(m,C,At,At.viewport)}}else G.length>0&&Hh(K,G,C,H),Yt&&Nt.render(C),Vh(m,C,H);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,H),rt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ko(C,H,j,K){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){K&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ut);const mt=J.update(C),Tt=C.material;Tt.visible&&m.push(C,mt,Tt,j,Lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const mt=J.update(C),Tt=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Lt.copy(mt.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(Ut)),Array.isArray(Tt)){const At=mt.groups;for(let kt=0,Wt=At.length;kt<Wt;kt++){const Ct=At[kt],re=Tt[Ct.materialIndex];re&&re.visible&&m.push(C,mt,re,j,Lt.z,Ct)}}else Tt.visible&&m.push(C,mt,Tt,j,Lt.z,null)}}const ct=C.children;for(let mt=0,Tt=ct.length;mt<Tt;mt++)Ko(ct[mt],H,j,K)}function Vh(C,H,j,K){const G=C.opaque,ct=C.transmissive,mt=C.transparent;p.setupLightsView(j),st===!0&&lt.setGlobalState(x.clippingPlanes,j),K&&Dt.viewport(L.copy(K)),G.length>0&&Ca(G,H,j),ct.length>0&&Ca(ct,H,j),mt.length>0&&Ca(mt,H,j),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Hh(C,H,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Is(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?wa:Ni,minFilter:Ts,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ct=p.state.transmissionRenderTarget[K.id],mt=K.viewport||L;ct.setSize(mt.z,mt.w);const Tt=x.getRenderTarget();x.setRenderTarget(ct),x.getClearColor(U),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&Nt.render(j);const At=x.toneMapping;x.toneMapping=Qi;const kt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),st===!0&&lt.setGlobalState(x.clippingPlanes,K),Ca(C,j,K),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ct=0,re=H.length;Ct<re;Ct++){const ve=H[Ct],ye=ve.object,rn=ve.geometry,le=ve.material,Pt=ve.group;if(le.side===ri&&ye.layers.test(K.layers)){const pi=le.side;le.side=nn,le.needsUpdate=!0,Gh(ye,j,K,rn,le,Pt),le.side=pi,le.needsUpdate=!0,Wt=!0}}Wt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}x.setRenderTarget(Tt),x.setClearColor(U,F),kt!==void 0&&(K.viewport=kt),x.toneMapping=At}function Ca(C,H,j){const K=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ct=C.length;G<ct;G++){const mt=C[G],Tt=mt.object,At=mt.geometry,kt=K===null?mt.material:K,Wt=mt.group;Tt.layers.test(j.layers)&&Gh(Tt,H,j,At,kt,Wt)}}function Gh(C,H,j,K,G,ct){C.onBeforeRender(x,H,j,K,G,ct),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(x,H,j,K,C,ct),G.transparent===!0&&G.side===ri&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,x.renderBufferDirect(j,H,K,G,C,ct),G.side=ss,G.needsUpdate=!0,x.renderBufferDirect(j,H,K,G,C,ct),G.side=ri):x.renderBufferDirect(j,H,K,G,C,ct),C.onAfterRender(x,H,j,K,G,ct)}function Ra(C,H,j){H.isScene!==!0&&(H=ae);const K=Rt.get(C),G=p.state.lights,ct=p.state.shadowsArray,mt=G.state.version,Tt=St.getParameters(C,G.state,ct,H,j),At=St.getProgramCacheKey(Tt);let kt=K.programs;K.environment=C.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(C.isMeshStandardMaterial?q:E).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",dt),kt=new Map,K.programs=kt);let Wt=kt.get(At);if(Wt!==void 0){if(K.currentProgram===Wt&&K.lightsStateVersion===mt)return $h(C,Tt),Wt}else Tt.uniforms=St.getUniforms(C),C.onBeforeCompile(Tt,x),Wt=St.acquireProgram(Tt,At),kt.set(At,Wt),K.uniforms=Tt.uniforms;const Ct=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ct.clippingPlanes=lt.uniform),$h(C,Tt),K.needsLights=Yp(C),K.lightsStateVersion=mt,K.needsLights&&(Ct.ambientLightColor.value=G.state.ambient,Ct.lightProbe.value=G.state.probe,Ct.directionalLights.value=G.state.directional,Ct.directionalLightShadows.value=G.state.directionalShadow,Ct.spotLights.value=G.state.spot,Ct.spotLightShadows.value=G.state.spotShadow,Ct.rectAreaLights.value=G.state.rectArea,Ct.ltc_1.value=G.state.rectAreaLTC1,Ct.ltc_2.value=G.state.rectAreaLTC2,Ct.pointLights.value=G.state.point,Ct.pointLightShadows.value=G.state.pointShadow,Ct.hemisphereLights.value=G.state.hemi,Ct.directionalShadowMap.value=G.state.directionalShadowMap,Ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ct.spotShadowMap.value=G.state.spotShadowMap,Ct.spotLightMatrix.value=G.state.spotLightMatrix,Ct.spotLightMap.value=G.state.spotLightMap,Ct.pointShadowMap.value=G.state.pointShadowMap,Ct.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Wt,K.uniformsList=null,Wt}function Wh(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=xo.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function $h(C,H){const j=Rt.get(C);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function qp(C,H,j,K,G){H.isScene!==!0&&(H=ae),P.resetTextureUnits();const ct=H.fog,mt=K.isMeshStandardMaterial?H.environment:null,Tt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ur,At=(K.isMeshStandardMaterial?q:E).get(K.envMap||mt),kt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Wt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ct=!!j.morphAttributes.position,re=!!j.morphAttributes.normal,ve=!!j.morphAttributes.color;let ye=Qi;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=x.toneMapping);const rn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=rn!==void 0?rn.length:0,Pt=Rt.get(K),pi=p.state.lights;if(st===!0&&(Et===!0||C!==M)){const In=C===M&&K.id===b;lt.setState(K,C,In)}let ce=!1;K.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==pi.state.version||Pt.outputColorSpace!==Tt||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==At||K.fog===!0&&Pt.fog!==ct||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==lt.numPlanes||Pt.numIntersection!==lt.numIntersection)||Pt.vertexAlphas!==kt||Pt.vertexTangents!==Wt||Pt.morphTargets!==Ct||Pt.morphNormals!==re||Pt.morphColors!==ve||Pt.toneMapping!==ye||Pt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Pt.__version=K.version);let Vn=Pt.currentProgram;ce===!0&&(Vn=Ra(K,H,G));let Bs=!1,gn=!1,zr=!1;const Me=Vn.getUniforms(),Jn=Pt.uniforms;if(Dt.useProgram(Vn.program)&&(Bs=!0,gn=!0,zr=!0),K.id!==b&&(b=K.id,gn=!0),Bs||M!==C){Dt.buffers.depth.getReversed()?(ht.copy(C.projectionMatrix),_g(ht),gg(ht),Me.setValue(k,"projectionMatrix",ht)):Me.setValue(k,"projectionMatrix",C.projectionMatrix),Me.setValue(k,"viewMatrix",C.matrixWorldInverse);const Ui=Me.map.cameraPosition;Ui!==void 0&&Ui.setValue(k,Bt.setFromMatrixPosition(C.matrixWorld)),Kt.logarithmicDepthBuffer&&Me.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Me.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,gn=!0,zr=!0)}if(G.isSkinnedMesh){Me.setOptional(k,G,"bindMatrix"),Me.setOptional(k,G,"bindMatrixInverse");const In=G.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Me.setValue(k,"boneTexture",In.boneTexture,P))}G.isBatchedMesh&&(Me.setOptional(k,G,"batchingTexture"),Me.setValue(k,"batchingTexture",G._matricesTexture,P),Me.setOptional(k,G,"batchingIdTexture"),Me.setValue(k,"batchingIdTexture",G._indirectTexture,P),Me.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(k,"batchingColorTexture",G._colorsTexture,P));const Br=j.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Ft.update(G,j,Vn),(gn||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,Me.setValue(k,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Jn.envMap.value=At,Jn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Jn.envMapIntensity.value=H.environmentIntensity),gn&&(Me.setValue(k,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&Xp(Jn,zr),ct&&K.fog===!0&&pt.refreshFogUniforms(Jn,ct),pt.refreshMaterialUniforms(Jn,K,z,Y,p.state.transmissionRenderTarget[C.id]),xo.upload(k,Wh(Pt),Jn,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(xo.upload(k,Wh(Pt),Jn,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Me.setValue(k,"center",G.center),Me.setValue(k,"modelViewMatrix",G.modelViewMatrix),Me.setValue(k,"normalMatrix",G.normalMatrix),Me.setValue(k,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const In=K.uniformsGroups;for(let Ui=0,Fi=In.length;Ui<Fi;Ui++){const qh=In[Ui];I.update(qh,Vn),I.bind(qh,Vn)}}return Vn}function Xp(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Yp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,H,j){Rt.get(C.texture).__webglTexture=H,Rt.get(C.depthTexture).__webglTexture=j;const K=Rt.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){const j=Rt.get(C);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,j=0){R=C,A=H,w=j;let K=!0,G=null,ct=!1,mt=!1;if(C){const At=Rt.get(C);if(At.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(k.FRAMEBUFFER,null),K=!1;else if(At.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(At.__hasExternalTextures)P.rebindTextures(C,Rt.get(C.texture).__webglTexture,Rt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ct=C.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&Rt.has(Ct)&&(C.width!==Ct.image.width||C.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(mt=!0);const Wt=Rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?G=Wt[H][j]:G=Wt[H],ct=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?G=Rt.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?G=Wt[j]:G=Wt,L.copy(C.viewport),O.copy(C.scissor),D=C.scissorTest}else L.copy(ut).multiplyScalar(z).floor(),O.copy(at).multiplyScalar(z).floor(),D=Ot;if(Dt.bindFramebuffer(k.FRAMEBUFFER,G)&&K&&Dt.drawBuffers(C,G),Dt.viewport(L),Dt.scissor(O),Dt.setScissorTest(D),ct){const At=Rt.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,At.__webglTexture,j)}else if(mt){const At=Rt.get(C.texture),kt=H||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,j||0,kt)}b=-1},this.readRenderTargetPixels=function(C,H,j,K,G,ct,mt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){Dt.bindFramebuffer(k.FRAMEBUFFER,Tt);try{const At=C.texture,kt=At.format,Wt=At.type;if(!Kt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-K&&j>=0&&j<=C.height-G&&k.readPixels(H,j,K,G,Vt.convert(kt),Vt.convert(Wt),ct)}finally{const At=R!==null?Rt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(k.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(C,H,j,K,G,ct,mt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){const At=C.texture,kt=At.format,Wt=At.type;if(!Kt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-K&&j>=0&&j<=C.height-G){Dt.bindFramebuffer(k.FRAMEBUFFER,Tt);const Ct=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ct),k.bufferData(k.PIXEL_PACK_BUFFER,ct.byteLength,k.STREAM_READ),k.readPixels(H,j,K,G,Vt.convert(kt),Vt.convert(Wt),0);const re=R!==null?Rt.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(k.FRAMEBUFFER,re);const ve=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await mg(k,ve,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ct),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ct),k.deleteBuffer(Ct),k.deleteSync(ve),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,j=0){C.isTexture!==!0&&(sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);const K=Math.pow(2,-j),G=Math.floor(C.image.width*K),ct=Math.floor(C.image.height*K),mt=H!==null?H.x:0,Tt=H!==null?H.y:0;P.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,mt,Tt,G,ct),Dt.unbindTexture()},this.copyTextureToTexture=function(C,H,j=null,K=null,G=0){C.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],H=arguments[2],G=arguments[3]||0,j=null);let ct,mt,Tt,At,kt,Wt,Ct,re,ve;const ye=C.isCompressedTexture?C.mipmaps[G]:C.image;j!==null?(ct=j.max.x-j.min.x,mt=j.max.y-j.min.y,Tt=j.isBox3?j.max.z-j.min.z:1,At=j.min.x,kt=j.min.y,Wt=j.isBox3?j.min.z:0):(ct=ye.width,mt=ye.height,Tt=ye.depth||1,At=0,kt=0,Wt=0),K!==null?(Ct=K.x,re=K.y,ve=K.z):(Ct=0,re=0,ve=0);const rn=Vt.convert(H.format),le=Vt.convert(H.type);let Pt;H.isData3DTexture?(P.setTexture3D(H,0),Pt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Pt=k.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Pt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);const pi=k.getParameter(k.UNPACK_ROW_LENGTH),ce=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Vn=k.getParameter(k.UNPACK_SKIP_PIXELS),Bs=k.getParameter(k.UNPACK_SKIP_ROWS),gn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ye.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,At),k.pixelStorei(k.UNPACK_SKIP_ROWS,kt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wt);const zr=C.isDataArrayTexture||C.isData3DTexture,Me=H.isDataArrayTexture||H.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Jn=Rt.get(C),Br=Rt.get(H),In=Rt.get(Jn.__renderTarget),Ui=Rt.get(Br.__renderTarget);Dt.bindFramebuffer(k.READ_FRAMEBUFFER,In.__webglFramebuffer),Dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Fi=0;Fi<Tt;Fi++)zr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(C).__webglTexture,G,Wt+Fi),C.isDepthTexture?(Me&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(H).__webglTexture,G,ve+Fi),k.blitFramebuffer(At,kt,ct,mt,Ct,re,ct,mt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Me?k.copyTexSubImage3D(Pt,G,Ct,re,ve+Fi,At,kt,ct,mt):k.copyTexSubImage2D(Pt,G,Ct,re,ve+Fi,At,kt,ct,mt);Dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Me?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Pt,G,Ct,re,ve,ct,mt,Tt,rn,le,ye.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,G,Ct,re,ve,ct,mt,Tt,rn,ye.data):k.texSubImage3D(Pt,G,Ct,re,ve,ct,mt,Tt,rn,le,ye):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,G,Ct,re,ct,mt,rn,le,ye.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,G,Ct,re,ye.width,ye.height,rn,ye.data):k.texSubImage2D(k.TEXTURE_2D,G,Ct,re,ct,mt,rn,le,ye);k.pixelStorei(k.UNPACK_ROW_LENGTH,pi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Vn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Bs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,gn),G===0&&H.generateMipmaps&&k.generateMipmap(Pt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(C,H,j=null,K=null,G=0){return C.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,C=arguments[2],H=arguments[3],G=arguments[4]||0),sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,j,K,G)},this.initRenderTarget=function(C){Rt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Dt.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,Dt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class bp extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class AM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new W;class Do{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Do(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Sp extends Os{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let er;const qr=new W,nr=new W,ir=new W,sr=new Gt,Xr=new Gt,wp=new Se,Qa=new W,Yr=new W,to=new W,ld=new Gt,Ol=new Gt,cd=new Gt;class CM extends $e{constructor(t=new Sp){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new di;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new AM(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new Do(n,3,0,!1)),er.setAttribute("uv",new Do(n,2,3,!1))}this.geometry=er,this.material=t,this.center=new Gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),wp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;eo(Qa.set(-.5,-.5,0),ir,a,nr,i,s),eo(Yr.set(.5,-.5,0),ir,a,nr,i,s),eo(to.set(.5,.5,0),ir,a,nr,i,s),ld.set(0,0),Ol.set(1,0),cd.set(1,1);let o=t.ray.intersectTriangle(Qa,Yr,to,!1,qr);if(o===null&&(eo(Yr.set(-.5,.5,0),ir,a,nr,i,s),Ol.set(0,1),o=t.ray.intersectTriangle(Qa,to,Yr,!1,qr),o===null))return;const l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:On.getInterpolation(qr,Qa,Yr,to,ld,Ol,cd,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function eo(r,t,e,n,i,s){sr.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Xr.x=s*sr.x-i*sr.y,Xr.y=i*sr.x+s*sr.y):Xr.copy(sr),r.copy(t),r.x+=Xr.x,r.y+=Xr.y,r.applyMatrix4(wp)}class jc extends sn{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ih extends di{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let _=0;const g=[],m=n/2;let p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Rn(d,3)),this.setAttribute("normal",new Rn(u,3)),this.setAttribute("uv",new Rn(f,2));function v(){const x=new W,T=new W;let A=0;const w=(e-t)/n;for(let R=0;R<=s;R++){const b=[],M=R/s,L=M*(e-t)+t;for(let O=0;O<=i;O++){const D=O/i,U=D*l+o,F=Math.sin(U),N=Math.cos(U);T.x=L*F,T.y=-M*n+m,T.z=L*N,d.push(T.x,T.y,T.z),x.set(F,w,N).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-M),b.push(_++)}g.push(b)}for(let R=0;R<i;R++)for(let b=0;b<s;b++){const M=g[b][R],L=g[b+1][R],O=g[b+1][R+1],D=g[b][R+1];(t>0||b!==0)&&(h.push(M,L,D),A+=3),(e>0||b!==s-1)&&(h.push(L,O,D),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const T=_,A=new Gt,w=new W;let R=0;const b=x===!0?t:e,M=x===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),_++;const L=_;for(let O=0;O<=i;O++){const U=O/i*l+o,F=Math.cos(U),N=Math.sin(U);w.x=b*N,w.y=m*M,w.z=b*F,d.push(w.x,w.y,w.z),u.push(0,M,0),A.x=F*.5+.5,A.y=N*.5*M+.5,f.push(A.x,A.y),_++}for(let O=0;O<i;O++){const D=T+O,U=L+O;x===!0?h.push(U,U+1,D):h.push(U+1,U,D),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ih(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nh extends Ih{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Nh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uh extends di{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new W,_=new Gt;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const v=p+m,y=v,x=v+n+1,T=v+n+2,A=v+1;o.push(y,x,A),o.push(x,T,A)}}this.setIndex(o),this.setAttribute("position",new Rn(l,3)),this.setAttribute("normal",new Rn(c,3)),this.setAttribute("uv",new Rn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class RM extends Os{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Io extends Os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ip,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class PM extends Io{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Fh extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class LM extends Fh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zl=new Se,hd=new W,ud=new W;class Ep{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lh,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ud),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dd=new Se,jr=new W,Bl=new W;class DM extends Ep{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(jr),Bl.copy(n.position),Bl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bl),n.updateMatrixWorld(),i.makeTranslation(-jr.x,-jr.y,-jr.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd)}}class Kc extends Fh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new DM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class IM extends Ep{constructor(){super(new _p(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class NM extends Fh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new IM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fd=new Se;class UM{constructor(t,e,n=0,i=1/0){this.ray=new lp(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ph,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(pd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Zc(t[i],this,n,e);return n.sort(pd),n}}function pd(r,t){return r.distance-t.distance}function Zc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Zc(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);class Xn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new S);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new S);const n=this.elements,i=t.x,s=t.y,a=t.z;return e.x=n[0]*i+n[1]*s+n[2]*a,e.y=n[3]*i+n[4]*s+n[5]*a,e.z=n[6]*i+n[7]*s+n[8]*a,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new Xn);const n=this.elements,i=t.elements,s=e.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],_=n[8],g=i[0],m=i[1],p=i[2],v=i[3],y=i[4],x=i[5],T=i[6],A=i[7],w=i[8];return s[0]=a*g+o*v+l*T,s[1]=a*m+o*y+l*A,s[2]=a*p+o*x+l*w,s[3]=c*g+h*v+d*T,s[4]=c*m+h*y+d*A,s[5]=c*p+h*x+d*w,s[6]=u*g+f*v+_*T,s[7]=u*m+f*y+_*A,s[8]=u*p+f*x+_*w,e}scale(t,e){e===void 0&&(e=new Xn);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new S);const n=3,i=4,s=[];let a,o;for(a=0;a<n*i;a++)s.push(0);for(a=0;a<3;a++)for(o=0;o<3;o++)s[a+i*o]=this.elements[a+3*o];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(a=c-l,s[a+i*a]===0){for(o=a+1;o<c;o++)if(s[a+i*o]!==0){h=d;do u=d-h,s[u+i*a]+=s[u+i*o];while(--h);break}}if(s[a+i*a]!==0)for(o=a+1;o<c;o++){const f=s[a+i*o]/s[a+i*a];h=d;do u=d-h,s[u+i*o]=u<=a?0:s[u+i*o]-s[u+i*a]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new Xn);const e=3,n=6,i=FM;let s,a;for(s=0;s<3;s++)for(a=0;a<3;a++)i[s+n*a]=this.elements[s+3*a];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let o=3;const l=o;let c;const h=n;let d;do{if(s=l-o,i[s+n*s]===0){for(a=s+1;a<l;a++)if(i[s+n*a]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*a];while(--c);break}}if(i[s+n*s]!==0)for(a=s+1;a<l;a++){const u=i[s+n*a]/i[s+n*s];c=h;do d=h-c,i[d+n*a]=d<=s?0:i[d+n*a]-i[d+n*s]*u;while(--c)}}while(--o);s=2;do{a=s-1;do{const u=i[s+n*a]/i[s+n*s];c=n;do d=n-c,i[d+n*a]=i[d+n*a]-i[d+n*s]*u;while(--c)}while(a--)}while(--s);s=2;do{const u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{a=2;do{if(d=i[e+a+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,a,d)}while(a--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,a=e+e,o=n+n,l=i+i,c=e*a,h=e*o,d=e*l,u=n*o,f=n*l,_=i*l,g=s*a,m=s*o,p=s*l,v=this.elements;return v[0]=1-(u+_),v[1]=h-p,v[2]=d+m,v[3]=h+p,v[4]=1-(c+_),v[5]=f-g,v[6]=d-m,v[7]=f+g,v[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new Xn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const FM=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class S{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,l=this.z;return e.x=o*s-l*i,e.y=l*n-a*s,e.z=a*i-o*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new S(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new S(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Xn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new S);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return Math.sqrt((s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return(s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i)}scale(t,e){e===void 0&&(e=new S);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new S),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new S),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new S),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=OM,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const a=zM;Math.abs(i.x)<.9?(a.set(1,0,0),i.cross(a,t)):(a.set(0,1,0),i.cross(a,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,a=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=a+(t.z-a)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(md),md.almostEquals(t,e)}clone(){return new S(this.x,this.y,this.z)}}S.ZERO=new S(0,0,0);S.UNIT_X=new S(1,0,0);S.UNIT_Y=new S(0,1,0);S.UNIT_Z=new S(0,0,1);const OM=new S,zM=new S,md=new S;class Dn{constructor(t){t===void 0&&(t={}),this.lowerBound=new S,this.upperBound=new S,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,a=this.upperBound,o=n;s.copy(t[0]),o&&o.vmult(s,s),a.copy(s);for(let l=1;l<t.length;l++){let c=t[l];o&&(o.vmult(c,_d),c=_d),c.x>a.x&&(a.x=c.x),c.x<s.x&&(s.x=c.x),c.y>a.y&&(a.y=c.y),c.y<s.y&&(s.y=c.y),c.z>a.z&&(a.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(a,a)),i&&(s.x-=i,s.y-=i,s.z-=i,a.x+=i,a.y+=i,a.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Dn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,a=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,o=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return a&&o&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,a,o,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),a.set(c.x,h.y,c.z),o.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=gd,i=n[0],s=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=gd,i=n[0],s=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,a=1/e.z,o=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*a,u=(this.upperBound.z-n.z)*a,f=Math.max(Math.max(Math.min(o,l),Math.min(c,h)),Math.min(d,u)),_=Math.min(Math.min(Math.max(o,l),Math.max(c,h)),Math.max(d,u));return!(_<0||f>_)}}const _d=new S,gd=[new S,new S,new S,new S,new S,new S,new S,new S];class vd{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const a=s;s=i,i=a}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Tp{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class Ne{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new S),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=BM,i=kM;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Ne);const n=this.x,i=this.y,s=this.z,a=this.w,o=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+a*o+i*c-s*l,e.y=i*h+a*l+s*o-n*c,e.z=s*h+a*c+n*l-i*o,e.w=a*h-n*o-i*l-s*c,e}inverse(t){t===void 0&&(t=new Ne);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const a=1/(e*e+n*n+i*i+s*s);return t.x*=a,t.y*=a,t.z*=a,t.w*=a,t}conjugate(t){return t===void 0&&(t=new Ne),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,l=this.z,c=this.w,h=c*n+o*s-l*i,d=c*i+l*n-a*s,u=c*s+a*i-o*n,f=-a*n-o*i-l*s;return e.x=h*c+f*-a+d*-l-u*-o,e.y=d*c+f*-o+u*-a-h*-l,e.z=u*c+f*-l+h*-o-d*-a,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const a=this.x,o=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=a*o+l*c;if(h>.499&&(n=2*Math.atan2(a,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(a,c),i=-Math.PI/2,s=0),n===void 0){const d=a*a,u=o*o,f=l*l;n=Math.atan2(2*o*c-2*a*l,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*a*c-2*o*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),a=Math.cos(e/2),o=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*a*o+s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o-l*c*h):i==="YXZ"?(this.x=l*a*o+s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o+l*c*h):i==="ZXY"?(this.x=l*a*o-s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o-l*c*h):i==="ZYX"?(this.x=l*a*o-s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o+l*c*h):i==="YZX"?(this.x=l*a*o+s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o-l*c*h):i==="XZY"&&(this.x=l*a*o-s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o+l*c*h),this}clone(){return new Ne(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Ne);const i=this.x,s=this.y,a=this.z,o=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,f,_,g,m;return f=i*l+s*c+a*h+o*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),_=Math.sin(u),g=Math.sin((1-e)*u)/_,m=Math.sin(e*u)/_):(g=1-e,m=e),n.x=g*i+m*l,n.y=g*s+m*c,n.z=g*a+m*h,n.w=g*o+m*d,n}integrate(t,e,n,i){i===void 0&&(i=new Ne);const s=t.x*n.x,a=t.y*n.y,o=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+a*h-o*c),i.y+=u*(a*d+o*l-s*h),i.z+=u*(o*d+s*c-a*l),i.w+=u*(-s*l-a*c-o*h),i}}const BM=new S,kM=new S,VM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class wt{constructor(t){t===void 0&&(t={}),this.id=wt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}wt.idCounter=0;wt.types=VM;class oe{constructor(t){t===void 0&&(t={}),this.position=new S,this.quaternion=new Ne,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return oe.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return oe.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),n.vsub(t,i),e.conjugate(xd),xd.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new S),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new S),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const xd=new Ne;class ha extends wt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:a}=t;super({type:wt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new S;for(let s=0;s!==t.length;s++){const a=t[s],o=a.length;for(let l=0;l!==o;l++){const c=(l+1)%o;e[a[l]].vsub(e[a[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new S;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],a=this.vertices[n[2]];ha.computeNormal(i,s,a,e)}static computeNormal(t,e,n,i){const s=new S,a=new S;e.vsub(t,a),n.vsub(e,s),s.cross(a,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,a,o,l,c){const h=new S;let d=-1,u=-Number.MAX_VALUE;for(let _=0;_<n.faces.length;_++){h.copy(n.faceNormals[_]),s.vmult(h,h);const g=h.dot(a);g>u&&(u=g,d=_)}const f=[];for(let _=0;_<n.faces[d].length;_++){const g=n.vertices[n.faces[d][_]],m=new S;m.copy(g),s.vmult(m,m),i.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(a,t,e,f,o,l,c)}findSeparatingAxis(t,e,n,i,s,a,o,l){const c=new S,h=new S,d=new S,u=new S,f=new S,_=new S;let g=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let p=0;p!==m.uniqueAxes.length;p++){n.vmult(m.uniqueAxes[p],c);const v=m.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<g&&(g=v,a.copy(c))}else{const p=o?o.length:m.faces.length;for(let v=0;v<p;v++){const y=o?o[v]:v;c.copy(m.faceNormals[y]),n.vmult(c,c);const x=m.testSepAxis(c,t,e,n,i,s);if(x===!1)return!1;x<g&&(g=x,a.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){s.vmult(t.uniqueAxes[p],h);const v=m.testSepAxis(h,t,e,n,i,s);if(v===!1)return!1;v<g&&(g=v,a.copy(h))}else{const p=l?l.length:t.faces.length;for(let v=0;v<p;v++){const y=l?l[v]:v;h.copy(t.faceNormals[y]),s.vmult(h,h);const x=m.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<g&&(g=x,a.copy(h))}}for(let p=0;p!==m.uniqueEdges.length;p++){n.vmult(m.uniqueEdges[p],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],f),u.cross(f,_),!_.almostZero()){_.normalize();const y=m.testSepAxis(_,t,e,n,i,s);if(y===!1)return!1;y<g&&(g=y,a.copy(_))}}return i.vsub(e,d),d.dot(a)>0&&a.negate(a),!0}testSepAxis(t,e,n,i,s,a){const o=this;ha.project(o,t,n,i,kl),ha.project(e,t,s,a,Vl);const l=kl[0],c=kl[1],h=Vl[0],d=Vl[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){const n=new S,i=new S;this.computeLocalAABB(i,n);const s=n.x-i.x,a=n.y-i.y,o=n.z-i.z;e.x=1/12*t*(2*a*2*a+2*o*2*o),e.y=1/12*t*(2*s*2*s+2*o*2*o),e.z=1/12*t*(2*a*2*a+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,a,o){const l=new S,c=new S,h=new S,d=new S,u=new S,f=new S,_=new S,g=new S,m=this,p=[],v=i,y=p;let x=-1,T=Number.MAX_VALUE;for(let M=0;M<m.faces.length;M++){l.copy(m.faceNormals[M]),n.vmult(l,l);const L=l.dot(t);L<T&&(T=L,x=M)}if(x<0)return;const A=m.faces[x];A.connectedFaces=[];for(let M=0;M<m.faces.length;M++)for(let L=0;L<m.faces[M].length;L++)A.indexOf(m.faces[M][L])!==-1&&M!==x&&A.connectedFaces.indexOf(M)===-1&&A.connectedFaces.push(M);const w=A.length;for(let M=0;M<w;M++){const L=m.vertices[A[M]],O=m.vertices[A[(M+1)%w]];L.vsub(O,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[x]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(L),n.vmult(f,f),e.vadd(f,f);const D=A.connectedFaces[M];_.copy(this.faceNormals[D]);const U=this.getPlaneConstantOfFace(D);g.copy(_),n.vmult(g,g);const F=U-g.dot(e);for(this.clipFaceAgainstPlane(v,y,g,F);v.length;)v.shift();for(;y.length;)v.push(y.shift())}_.copy(this.faceNormals[x]);const R=this.getPlaneConstantOfFace(x);g.copy(_),n.vmult(g,g);const b=R-g.dot(e);for(let M=0;M<v.length;M++){let L=g.dot(v[M])+b;if(L<=s&&(console.log(`clamped: depth=${L} to minDist=${s}`),L=s),L<=a){const O=v[M];if(L<=1e-6){const D={point:O,normal:g,depth:L};o.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let s,a;const o=t.length;if(o<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<o;h++){if(c=t[h],a=n.dot(c)+i,s<0)if(a<0){const d=new S;d.copy(c),e.push(d)}else{const d=new S;l.lerp(c,s/(s-a),d),e.push(d)}else if(a<0){const d=new S;l.lerp(c,s/(s-a),d),e.push(d),e.push(c)}l=c,s=a}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new S);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new S);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let a,o,l,c,h,d,u=new S;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);const _=u;(a===void 0||_.x<a)&&(a=_.x),(c===void 0||_.x>c)&&(c=_.x),(o===void 0||_.y<o)&&(o=_.y),(h===void 0||_.y>h)&&(h=_.y),(l===void 0||_.z<l)&&(l=_.z),(d===void 0||_.z>d)&&(d=_.z)}n.set(a,o,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new S);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const a=i[s];e.vmult(a,a)}for(let s=0;s<this.faceNormals.length;s++){const a=this.faceNormals[s];e.vmult(a,a)}}if(t)for(let s=0;s<n;s++){const a=i[s];a.vadd(t,a)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new S;this.getAveragePointLocal(s);for(let a=0;a<this.faces.length;a++){let o=i[a];const l=e[n[a][0]],c=new S;t.vsub(l,c);const h=o.dot(c),d=new S;s.vsub(l,d);const u=o.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,n,i,s){const a=t.vertices.length,o=HM;let l=0,c=0;const h=GM,d=t.vertices;h.setZero(),oe.vectorToLocalFrame(n,i,e,o),oe.pointToLocalFrame(n,i,h,h);const u=h.dot(o);c=l=d[0].dot(o);for(let f=1;f<a;f++){const _=d[f].dot(o);_>l&&(l=_),_<c&&(c=_)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const kl=[],Vl=[];new S;const HM=new S,GM=new S;class Ta extends wt{constructor(t){super({type:wt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=S,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],a=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],o=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new ha({vertices:s,faces:a,axes:o});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new S),Ta.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let a=0;a<s.length;a++)Gi.set(s[a][0],s[a][1],s[a][2]),e.vmult(Gi,Gi),t.vadd(Gi,Gi),n(Gi.x,Gi.y,Gi.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;Qn[0].set(s.x,s.y,s.z),Qn[1].set(-s.x,s.y,s.z),Qn[2].set(-s.x,-s.y,s.z),Qn[3].set(-s.x,-s.y,-s.z),Qn[4].set(s.x,-s.y,-s.z),Qn[5].set(s.x,s.y,-s.z),Qn[6].set(-s.x,s.y,-s.z),Qn[7].set(s.x,-s.y,s.z);const a=Qn[0];e.vmult(a,a),t.vadd(a,a),i.copy(a),n.copy(a);for(let o=1;o<8;o++){const l=Qn[o];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}}const Gi=new S,Qn=[new S,new S,new S,new S,new S,new S,new S,new S],Oh={DYNAMIC:1,STATIC:2,KINEMATIC:4},zh={AWAKE:0,SLEEPY:1,SLEEPING:2};class bt extends Tp{constructor(t){t===void 0&&(t={}),super(),this.id=bt.idCounter++,this.index=-1,this.world=null,this.vlambda=new S,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new S,this.previousPosition=new S,this.interpolatedPosition=new S,this.initPosition=new S,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new S,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new S,this.force=new S;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?bt.STATIC:bt.DYNAMIC,typeof t.type==typeof bt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=bt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new S,this.quaternion=new Ne,this.initQuaternion=new Ne,this.previousQuaternion=new Ne,this.interpolatedQuaternion=new Ne,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new S,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new S,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new S,this.invInertia=new S,this.invInertiaWorld=new Xn,this.invMassSolve=0,this.invInertiaSolve=new S,this.invInertiaWorldSolve=new Xn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new S(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new S(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Dn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new S,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=bt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===bt.SLEEPING&&this.dispatchEvent(bt.wakeupEvent)}sleep(){this.sleepState=bt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===bt.AWAKE&&n<i?(this.sleepState=bt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(bt.sleepyEvent)):e===bt.SLEEPY&&n>i?this.wakeUp():e===bt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(bt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===bt.SLEEPING||this.type===bt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new S),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new S),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new S,s=new Ne;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const a=t[s];a.updateBoundingSphereRadius();const o=e[s].length(),l=a.boundingSphereRadius;o+l>i&&(i=o+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=WM,a=$M,o=this.quaternion,l=this.aabb,c=qM;for(let h=0;h!==i;h++){const d=t[h];o.vmult(e[h],s),s.vadd(this.position,s),o.mult(n[h],a),d.calculateWorldAABB(s,a,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=XM,i=YM;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new S),this.type!==bt.DYNAMIC)return;this.sleepState===bt.SLEEPING&&this.wakeUp();const n=jM;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new S),this.type!==bt.DYNAMIC)return;const n=KM,i=ZM;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===bt.DYNAMIC&&(this.sleepState===bt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new S),this.type!==bt.DYNAMIC)return;this.sleepState===bt.SLEEPING&&this.wakeUp();const n=e,i=JM;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=QM;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new S),this.type!==bt.DYNAMIC)return;const n=tb,i=eb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=nb;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ta.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new S;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===bt.DYNAMIC||this.type===bt.KINEMATIC)||this.sleepState===bt.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,a=this.position,o=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=o.x*f*u.x,i.y+=o.y*f*u.y,i.z+=o.z*f*u.z;const _=d.elements,g=this.angularFactor,m=l.x*g.x,p=l.y*g.y,v=l.z*g.z;s.x+=t*(_[0]*m+_[1]*p+_[2]*v),s.y+=t*(_[3]*m+_[4]*p+_[5]*v),s.z+=t*(_[6]*m+_[7]*p+_[8]*v),a.x+=i.x*t,a.y+=i.y*t,a.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}bt.idCounter=0;bt.COLLIDE_EVENT_NAME="collide";bt.DYNAMIC=Oh.DYNAMIC;bt.STATIC=Oh.STATIC;bt.KINEMATIC=Oh.KINEMATIC;bt.AWAKE=zh.AWAKE;bt.SLEEPY=zh.SLEEPY;bt.SLEEPING=zh.SLEEPING;bt.wakeupEvent={type:"wakeup"};bt.sleepyEvent={type:"sleepy"};bt.sleepEvent={type:"sleep"};const WM=new S,$M=new Ne,qM=new Dn,XM=new Xn,YM=new Xn;new Xn;const jM=new S,KM=new S,ZM=new S,JM=new S,QM=new S,tb=new S,eb=new S,nb=new S;class ib{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&bt.STATIC)!==0||t.sleepState===bt.SLEEPING)&&((e.type&bt.STATIC)!==0||e.sleepState===bt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=sb;e.position.vsub(t.position,s);const a=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<a&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=rb,i=ab,s=ob,a=t.length;for(let o=0;o!==a;o++)i[o]=t[o],s[o]=e[o];t.length=0,e.length=0;for(let o=0;o!==a;o++){const l=i[o].id,c=s[o].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=o,n.keys.push(h)}for(let o=0;o!==n.keys.length;o++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new S;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const sb=new S;new S;new Ne;new S;const rb={keys:[]},ab=[],ob=[];new S;new S;new S;class lb extends ib{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let a,o;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)a=i[l],o=i[c],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class No{constructor(){this.rayFromWorld=new S,this.rayToWorld=new S,this.hitNormalWorld=new S,this.hitPointWorld=new S,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,a,o){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=a,this.distance=o}}let Ap,Cp,Rp,Pp,Lp,Dp,Ip;const Bh={CLOSEST:1,ANY:2,ALL:4};Ap=wt.types.SPHERE;Cp=wt.types.PLANE;Rp=wt.types.BOX;Pp=wt.types.CYLINDER;Lp=wt.types.CONVEXPOLYHEDRON;Dp=wt.types.HEIGHTFIELD;Ip=wt.types.TRIMESH;class De{get[Ap](){return this._intersectSphere}get[Cp](){return this._intersectPlane}get[Rp](){return this._intersectBox}get[Pp](){return this._intersectConvex}get[Lp](){return this._intersectConvex}get[Dp](){return this._intersectHeightfield}get[Ip](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new S),e===void 0&&(e=new S),this.from=t.clone(),this.to=e.clone(),this.direction=new S,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=De.ANY,this.result=new No,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||De.ANY,this.result=e.result||new No,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(yd),Hl.length=0,t.broadphase.aabbQuery(t,yd,Hl),this.intersectBodies(Hl),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=cb,s=hb;for(let a=0,o=t.shapes.length;a<o;a++){const l=t.shapes[a];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[a],s),t.quaternion.vmult(t.shapeOffsets[a],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(wb(s,this.direction,n)>t.boundingSphereRadius)return;const o=this[t.type];o&&o.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const a=this.from,o=this.to,l=this.direction,c=new S(0,0,1);e.vmult(c,c);const h=new S;a.vsub(n,h);const d=h.dot(c);o.vsub(n,h);const u=h.dot(c);if(d*u>0||a.distanceTo(o)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const _=new S,g=new S,m=new S;a.vsub(n,_);const p=-c.dot(_)/f;l.scale(p,g),a.vadd(g,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const a=ub;a.from.copy(this.from),a.to.copy(this.to),oe.pointToLocalFrame(n,e,a.from,a.from),oe.pointToLocalFrame(n,e,a.to,a.to),a.updateDirection();const o=db;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new Dn;a.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,o,!0),l=Math.max(l,o[0]),c=Math.max(c,o[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,o,!0),h=Math.min(h,o[0]+1),d=Math.min(d,o[1]+1);for(let f=l;f<h;f++)for(let _=c;_<d;_++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,_,u),!!u.overlapsRay(a)){if(t.getConvexTrianglePillar(f,_,!1),oe.pointToWorldFrame(n,e,t.pillarOffset,no),this._intersectConvex(t.pillarConvex,e,no,i,s,Md),this.result.shouldStop)return;t.getConvexTrianglePillar(f,_,!0),oe.pointToWorldFrame(n,e,t.pillarOffset,no),this._intersectConvex(t.pillarConvex,e,no,i,s,Md)}}}_intersectSphere(t,e,n,i,s){const a=this.from,o=this.to,l=t.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,h=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),d=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-l**2,u=h**2-4*c*d,f=fb,_=pb;if(!(u<0))if(u===0)a.lerp(o,u,f),f.vsub(n,_),_.normalize(),this.reportIntersection(_,f,s,i,-1);else{const g=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(g>=0&&g<=1&&(a.lerp(o,g,f),f.vsub(n,_),_.normalize(),this.reportIntersection(_,f,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(a.lerp(o,m,f),f.vsub(n,_),_.normalize(),this.reportIntersection(_,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,a){const o=mb,l=bd,c=a&&a.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,_=this.from,g=this.to,m=_.distanceTo(g),p=c?c.length:h.length,v=this.result;for(let y=0;!v.shouldStop&&y<p;y++){const x=c?c[y]:y,T=h[x],A=u[x],w=e,R=n;l.copy(d[T[0]]),w.vmult(l,l),l.vadd(R,l),l.vsub(_,l),w.vmult(A,o);const b=f.dot(o);if(Math.abs(b)<this.precision)continue;const M=o.dot(l)/b;if(!(M<0)){f.scale(M,an),an.vadd(_,an),$n.copy(d[T[0]]),w.vmult($n,$n),R.vadd($n,$n);for(let L=1;!v.shouldStop&&L<T.length-1;L++){ti.copy(d[T[L]]),ei.copy(d[T[L+1]]),w.vmult(ti,ti),w.vmult(ei,ei),R.vadd(ti,ti),R.vadd(ei,ei);const O=an.distanceTo(_);!(De.pointInTriangle(an,$n,ti,ei)||De.pointInTriangle(an,ti,$n,ei))||O>m||this.reportIntersection(o,an,s,i,x)}}}}_intersectTrimesh(t,e,n,i,s,a){const o=_b,l=bb,c=Sb,h=bd,d=gb,u=vb,f=xb,_=Mb,g=yb,m=t.indices;t.vertices;const p=this.from,v=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),oe.vectorToLocalFrame(n,e,y,d),oe.pointToLocalFrame(n,e,p,u),oe.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();const x=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let T=0,A=l.length;!this.result.shouldStop&&T!==A;T++){const w=l[T];t.getNormal(w,o),t.getVertex(m[w*3],$n),$n.vsub(u,h);const R=d.dot(o),b=o.dot(h)/R;if(b<0)continue;d.scale(b,an),an.vadd(u,an),t.getVertex(m[w*3+1],ti),t.getVertex(m[w*3+2],ei);const M=an.distanceSquared(u);!(De.pointInTriangle(an,ti,$n,ei)||De.pointInTriangle(an,$n,ti,ei))||M>x||(oe.vectorToWorldFrame(e,o,g),oe.pointToWorldFrame(n,e,an,_),this.reportIntersection(g,_,s,i,w))}l.length=0}reportIntersection(t,e,n,i,s){const a=this.from,o=this.to,l=a.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case De.ALL:this.hasHit=!0,c.set(a,o,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case De.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(a,o,t,e,n,i,l));break;case De.ANY:this.hasHit=!0,c.hasHit=!0,c.set(a,o,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Ss),n.vsub(e,Kr),t.vsub(e,Gl);const s=Ss.dot(Ss),a=Ss.dot(Kr),o=Ss.dot(Gl),l=Kr.dot(Kr),c=Kr.dot(Gl);let h,d;return(h=l*o-a*c)>=0&&(d=s*c-a*o)>=0&&h+d<s*l-a*a}}De.CLOSEST=Bh.CLOSEST;De.ANY=Bh.ANY;De.ALL=Bh.ALL;const yd=new Dn,Hl=[],Kr=new S,Gl=new S,cb=new S,hb=new Ne,an=new S,$n=new S,ti=new S,ei=new S;new S;new No;const Md={faceList:[0]},no=new S,ub=new De,db=[],fb=new S,pb=new S,mb=new S;new S;new S;const bd=new S,_b=new S,gb=new S,vb=new S,xb=new S,yb=new S,Mb=new S;new Dn;const bb=[],Sb=new oe,Ss=new S,io=new S;function wb(r,t,e){e.vsub(r,Ss);const n=Ss.dot(t);return t.scale(n,io),io.vadd(r,io),e.distanceTo(io)}class Eb{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class Sd{constructor(){this.spatial=new S,this.rotational=new S}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class Aa{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Aa.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Sd,this.jacobianElementB=new Sd,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,a=n;this.a=4/(a*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(a*a*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),a=this.computeGiMf();return-s*t-i*e-a*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,a=i.position;return t.spatial.dot(s)+e.spatial.dot(a)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,a=i.velocity,o=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,o)+e.multiplyVectors(a,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,a=i.vlambda,o=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,o)+e.multiplyVectors(a,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,a=n.torque,o=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,wd),o.scale(h,Ed),n.invInertiaWorldSolve.vmult(a,Td),i.invInertiaWorldSolve.vmult(l,Ad),t.multiplyVectors(wd,Td)+e.multiplyVectors(Ed,Ad)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,a=i.invMassSolve,o=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=s+a;return o.vmult(t.rotational,so),c+=so.dot(t.rotational),l.vmult(e.rotational,so),c+=so.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,a=Tb;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,a),i.wlambda.addScaledVector(t,a,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,a),s.wlambda.addScaledVector(t,a,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Aa.idCounter=0;const wd=new S,Ed=new S,Td=new S,Ad=new S,so=new S,Tb=new S;class Ab extends Aa{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new S,this.rj=new S,this.ni=new S}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,a=this.ri,o=this.rj,l=Cb,c=Rb,h=i.velocity,d=i.angularVelocity;i.force,i.torque;const u=s.velocity,f=s.angularVelocity;s.force,s.torque;const _=Pb,g=this.jacobianElementA,m=this.jacobianElementB,p=this.ni;a.cross(p,l),o.cross(p,c),p.negate(g.spatial),l.negate(g.rotational),m.spatial.copy(p),m.rotational.copy(c),_.copy(s.position),_.vadd(o,_),_.vsub(i.position,_),_.vsub(a,_);const v=p.dot(_),y=this.restitution+1,x=y*u.dot(p)-y*h.dot(p)+f.dot(c)-d.dot(l),T=this.computeGiMf();return-v*e-x*n-t*T}getImpactVelocityAlongNormal(){const t=Lb,e=Db,n=Ib,i=Nb,s=Ub;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const Cb=new S,Rb=new S,Pb=new S,Lb=new S,Db=new S,Ib=new S,Nb=new S,Ub=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class Cd extends Aa{constructor(t,e,n){super(t,e,-n,n),this.ri=new S,this.rj=new S,this.t=new S}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=Fb,a=Ob,o=this.t;n.cross(o,s),i.cross(o,a);const l=this.jacobianElementA,c=this.jacobianElementB;o.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(o),c.rotational.copy(a);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const Fb=new S,Ob=new S;class qo{constructor(t,e,n){n=Eb.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=qo.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}qo.idCounter=0;class Xo{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=Xo.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}Xo.idCounter=0;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new De;new S;new S;new S;new S(1,0,0),new S(0,1,0),new S(0,0,1);new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class zb extends wt{constructor(){super({type:wt.types.PLANE}),this.worldNormal=new S,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new S),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){yi.set(0,0,1),e.vmult(yi,yi);const s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),yi.x===1?i.x=t.x:yi.x===-1&&(n.x=t.x),yi.y===1?i.y=t.y:yi.y===-1&&(n.y=t.y),yi.z===1?i.z=t.z:yi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const yi=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new Dn;new S;new Dn;new S;new S;new S;new S;new S;new S;new S;new Dn;new S;new oe;new Dn;class Bb{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class kb extends Bb{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,a=this.equations,o=a.length,l=e.bodies,c=l.length,h=t;let d,u,f,_,g,m;if(o!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();const p=Hb,v=Gb,y=Vb;p.length=o,v.length=o,y.length=o;for(let x=0;x!==o;x++){const T=a[x];y[x]=0,v[x]=T.computeB(h),p[x]=1/T.computeC()}if(o!==0){for(let A=0;A!==c;A++){const w=l[A],R=w.vlambda,b=w.wlambda;R.set(0,0,0),b.set(0,0,0)}for(n=0;n!==i;n++){_=0;for(let A=0;A!==o;A++){const w=a[A];d=v[A],u=p[A],m=y[A],g=w.computeGWlambda(),f=u*(d-g-w.eps*m),m+f<w.minForce?f=w.minForce-m:m+f>w.maxForce&&(f=w.maxForce-m),y[A]+=f,_+=f>0?f:-f,w.addToWlambda(f)}if(_*_<s)break}for(let A=0;A!==c;A++){const w=l[A],R=w.velocity,b=w.angularVelocity;w.vlambda.vmul(w.linearFactor,w.vlambda),R.vadd(w.vlambda,R),w.wlambda.vmul(w.angularFactor,w.wlambda),b.vadd(w.wlambda,b)}let x=a.length;const T=1/h;for(;x--;)a[x].multiplier=y[x]*T}return n}}const Vb=[],Hb=[],Gb=[];class Wb{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class $b extends Wb{constructor(){super(...arguments),this.type=S}constructObject(){return new S}}const be={sphereSphere:wt.types.SPHERE,spherePlane:wt.types.SPHERE|wt.types.PLANE,boxBox:wt.types.BOX|wt.types.BOX,sphereBox:wt.types.SPHERE|wt.types.BOX,planeBox:wt.types.PLANE|wt.types.BOX,convexConvex:wt.types.CONVEXPOLYHEDRON,sphereConvex:wt.types.SPHERE|wt.types.CONVEXPOLYHEDRON,planeConvex:wt.types.PLANE|wt.types.CONVEXPOLYHEDRON,boxConvex:wt.types.BOX|wt.types.CONVEXPOLYHEDRON,sphereHeightfield:wt.types.SPHERE|wt.types.HEIGHTFIELD,boxHeightfield:wt.types.BOX|wt.types.HEIGHTFIELD,convexHeightfield:wt.types.CONVEXPOLYHEDRON|wt.types.HEIGHTFIELD,sphereParticle:wt.types.PARTICLE|wt.types.SPHERE,planeParticle:wt.types.PLANE|wt.types.PARTICLE,boxParticle:wt.types.BOX|wt.types.PARTICLE,convexParticle:wt.types.PARTICLE|wt.types.CONVEXPOLYHEDRON,cylinderCylinder:wt.types.CYLINDER,sphereCylinder:wt.types.SPHERE|wt.types.CYLINDER,planeCylinder:wt.types.PLANE|wt.types.CYLINDER,boxCylinder:wt.types.BOX|wt.types.CYLINDER,convexCylinder:wt.types.CONVEXPOLYHEDRON|wt.types.CYLINDER,heightfieldCylinder:wt.types.HEIGHTFIELD|wt.types.CYLINDER,particleCylinder:wt.types.PARTICLE|wt.types.CYLINDER,sphereTrimesh:wt.types.SPHERE|wt.types.TRIMESH,planeTrimesh:wt.types.PLANE|wt.types.TRIMESH};class qb{get[be.sphereSphere](){return this.sphereSphere}get[be.spherePlane](){return this.spherePlane}get[be.boxBox](){return this.boxBox}get[be.sphereBox](){return this.sphereBox}get[be.planeBox](){return this.planeBox}get[be.convexConvex](){return this.convexConvex}get[be.sphereConvex](){return this.sphereConvex}get[be.planeConvex](){return this.planeConvex}get[be.boxConvex](){return this.boxConvex}get[be.sphereHeightfield](){return this.sphereHeightfield}get[be.boxHeightfield](){return this.boxHeightfield}get[be.convexHeightfield](){return this.convexHeightfield}get[be.sphereParticle](){return this.sphereParticle}get[be.planeParticle](){return this.planeParticle}get[be.boxParticle](){return this.boxParticle}get[be.convexParticle](){return this.convexParticle}get[be.cylinderCylinder](){return this.convexConvex}get[be.sphereCylinder](){return this.sphereConvex}get[be.planeCylinder](){return this.planeConvex}get[be.boxCylinder](){return this.boxConvex}get[be.convexCylinder](){return this.convexConvex}get[be.heightfieldCylinder](){return this.heightfieldCylinder}get[be.particleCylinder](){return this.particleCylinder}get[be.sphereTrimesh](){return this.sphereTrimesh}get[be.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new $b,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=t,o.bj=e):o=new Ab(t,e),o.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;o.restitution=l.restitution,o.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(o.restitution=c.restitution*h.restitution),o.si=s||n,o.sj=a||i,o}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,a=t.sj,o=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||n.material,d=a.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(o.frictionGravity||o.gravity).length();let f=n.invMass+i.invMass;f>0&&(f=1/f);const _=this.frictionEquationPool,g=_.length?_.pop():new Cd(n,i,u*f),m=_.length?_.pop():new Cd(n,i,u*f);return g.bi=m.bi=n,g.bj=m.bj=i,g.minForce=m.minForce=-u*f,g.maxForce=m.maxForce=u*f,g.ri.copy(t.ri),g.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(g.t,m.t),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),g.enabled=m.enabled=t.enabled,e.push(g,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];gs.setZero(),rr.setZero(),ar.setZero();const s=e.bi;e.bj;for(let o=0;o!==t;o++)e=this.result[this.result.length-1-o],e.bi!==s?(gs.vadd(e.ni,gs),rr.vadd(e.ri,rr),ar.vadd(e.rj,ar)):(gs.vsub(e.ni,gs),rr.vadd(e.rj,rr),ar.vadd(e.ri,ar));const a=1/t;rr.scale(a,n.ri),ar.scale(a,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),gs.normalize(),gs.tangents(n.t,i.t)}getContacts(t,e,n,i,s,a,o){this.contactPointPool=s,this.frictionEquationPool=o,this.result=i,this.frictionResult=a;const l=jb,c=Kb,h=Xb,d=Yb;for(let u=0,f=t.length;u!==f;u++){const _=t[u],g=e[u];let m=null;_.material&&g.material&&(m=n.getContactMaterial(_.material,g.material)||null);const p=_.type&bt.KINEMATIC&&g.type&bt.STATIC||_.type&bt.STATIC&&g.type&bt.KINEMATIC||_.type&bt.KINEMATIC&&g.type&bt.KINEMATIC;for(let v=0;v<_.shapes.length;v++){_.quaternion.mult(_.shapeOrientations[v],l),_.quaternion.vmult(_.shapeOffsets[v],h),h.vadd(_.position,h);const y=_.shapes[v];for(let x=0;x<g.shapes.length;x++){g.quaternion.mult(g.shapeOrientations[x],c),g.quaternion.vmult(g.shapeOffsets[x],d),d.vadd(g.position,d);const T=g.shapes[x];if(!(y.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+T.boundingSphereRadius)continue;let A=null;y.material&&T.material&&(A=n.getContactMaterial(y.material,T.material)||null),this.currentContactMaterial=A||m||n.defaultContactMaterial;const w=y.type|T.type,R=this[w];if(R){let b=!1;y.type<T.type?b=R.call(this,y,T,h,d,l,c,_,g,y,T,p):b=R.call(this,T,y,d,h,c,l,g,_,y,T,p),b&&p&&(n.shapeOverlapKeeper.set(y.id,T.id),n.bodyOverlapKeeper.set(_.id,g.id))}}}}}sphereSphere(t,e,n,i,s,a,o,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;const u=this.createContactEquation(o,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(o.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,a,o,l,c,h,d){const u=this.createContactEquation(o,l,t,e,c,h);if(u.ni.set(0,0,1),a.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,ro),u.ni.scale(u.ni.dot(ro),Rd),ro.vsub(Rd,u.rj),-ro.dot(u.ni)<=t.radius){if(d)return!0;const f=u.ri,_=u.rj;f.vadd(n,f),f.vsub(o.position,f),_.vadd(i,_),_.vsub(l.position,_),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,a,o,l,t,e,d)}sphereBox(t,e,n,i,s,a,o,l,c,h,d){const u=this.v3pool,f=bS;n.vsub(i,ao),e.getSideNormals(f,a);const _=t.radius;let g=!1;const m=wS,p=ES,v=TS;let y=null,x=0,T=0,A=0,w=null;for(let N=0,Y=f.length;N!==Y&&g===!1;N++){const z=xS;z.copy(f[N]);const Q=z.length();z.normalize();const ot=ao.dot(z);if(ot<Q+_&&ot>0){const ut=yS,at=MS;ut.copy(f[(N+1)%3]),at.copy(f[(N+2)%3]);const Ot=ut.length(),Z=at.length();ut.normalize(),at.normalize();const st=ao.dot(ut),Et=ao.dot(at);if(st<Ot&&st>-Ot&&Et<Z&&Et>-Z){const ht=Math.abs(ot-Q-_);if((w===null||ht<w)&&(w=ht,T=st,A=Et,y=Q,m.copy(z),p.copy(ut),v.copy(at),x++,d))return!0}}}if(x){g=!0;const N=this.createContactEquation(o,l,t,e,c,h);m.scale(-_,N.ri),N.ni.copy(m),N.ni.negate(N.ni),m.scale(y,m),p.scale(T,p),m.vadd(p,m),v.scale(A,v),m.vadd(v,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(o.position,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}let R=u.get();const b=SS;for(let N=0;N!==2&&!g;N++)for(let Y=0;Y!==2&&!g;Y++)for(let z=0;z!==2&&!g;z++)if(R.set(0,0,0),N?R.vadd(f[0],R):R.vsub(f[0],R),Y?R.vadd(f[1],R):R.vsub(f[1],R),z?R.vadd(f[2],R):R.vsub(f[2],R),i.vadd(R,b),b.vsub(n,b),b.lengthSquared()<_*_){if(d)return!0;g=!0;const Q=this.createContactEquation(o,l,t,e,c,h);Q.ri.copy(b),Q.ri.normalize(),Q.ni.copy(Q.ri),Q.ri.scale(_,Q.ri),Q.rj.copy(R),Q.ri.vadd(n,Q.ri),Q.ri.vsub(o.position,Q.ri),Q.rj.vadd(i,Q.rj),Q.rj.vsub(l.position,Q.rj),this.result.push(Q),this.createFrictionEquationsFromContact(Q,this.frictionResult)}u.release(R),R=null;const M=u.get(),L=u.get(),O=u.get(),D=u.get(),U=u.get(),F=f.length;for(let N=0;N!==F&&!g;N++)for(let Y=0;Y!==F&&!g;Y++)if(N%3!==Y%3){f[Y].cross(f[N],M),M.normalize(),f[N].vadd(f[Y],L),O.copy(n),O.vsub(L,O),O.vsub(i,O);const z=O.dot(M);M.scale(z,D);let Q=0;for(;Q===N%3||Q===Y%3;)Q++;U.copy(n),U.vsub(D,U),U.vsub(L,U),U.vsub(i,U);const ot=Math.abs(z),ut=U.length();if(ot<f[Q].length()&&ut<_){if(d)return!0;g=!0;const at=this.createContactEquation(o,l,t,e,c,h);L.vadd(D,at.rj),at.rj.copy(at.rj),U.negate(at.ni),at.ni.normalize(),at.ri.copy(at.rj),at.ri.vadd(i,at.ri),at.ri.vsub(n,at.ri),at.ri.normalize(),at.ri.scale(_,at.ri),at.ri.vadd(n,at.ri),at.ri.vsub(o.position,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(l.position,at.rj),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult)}}u.release(M,L,O,D,U)}planeBox(t,e,n,i,s,a,o,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,a,o,l,t,e,d)}convexConvex(t,e,n,i,s,a,o,l,c,h,d,u,f){const _=VS;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,a,_,u,f)){const g=[],m=HS;t.clipAgainstHull(n,s,e,i,a,_,-100,100,g);let p=0;for(let v=0;v!==g.length;v++){if(d)return!0;const y=this.createContactEquation(o,l,t,e,c,h),x=y.ri,T=y.rj;_.negate(y.ni),g[v].normal.negate(m),m.scale(g[v].depth,m),g[v].point.vadd(m,x),T.copy(g[v].point),x.vsub(n,x),T.vsub(i,T),x.vadd(n,x),x.vsub(o.position,x),T.vadd(i,T),T.vsub(l.position,T),this.result.push(y),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,s,a,o,l,c,h,d){const u=this.v3pool;n.vsub(i,AS);const f=e.faceNormals,_=e.faces,g=e.vertices,m=t.radius;let p=!1;for(let v=0;v!==g.length;v++){const y=g[v],x=LS;a.vmult(y,x),i.vadd(x,x);const T=PS;if(x.vsub(n,T),T.lengthSquared()<m*m){if(d)return!0;p=!0;const A=this.createContactEquation(o,l,t,e,c,h);A.ri.copy(T),A.ri.normalize(),A.ni.copy(A.ri),A.ri.scale(m,A.ri),x.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(o.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(l.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);return}}for(let v=0,y=_.length;v!==y&&p===!1;v++){const x=f[v],T=_[v],A=DS;a.vmult(x,A);const w=IS;a.vmult(g[T[0]],w),w.vadd(i,w);const R=NS;A.scale(-m,R),n.vadd(R,R);const b=US;R.vsub(w,b);const M=b.dot(A),L=FS;if(n.vsub(w,L),M<0&&L.dot(A)>0){const O=[];for(let D=0,U=T.length;D!==U;D++){const F=u.get();a.vmult(g[T[D]],F),i.vadd(F,F),O.push(F)}if(vS(O,A,n)){if(d)return!0;p=!0;const D=this.createContactEquation(o,l,t,e,c,h);A.scale(-m,D.ri),A.negate(D.ni);const U=u.get();A.scale(-M,U);const F=u.get();A.scale(-m,F),n.vsub(i,D.rj),D.rj.vadd(F,D.rj),D.rj.vadd(U,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(o.position,D.ri),u.release(U),u.release(F),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let N=0,Y=O.length;N!==Y;N++)u.release(O[N]);return}else for(let D=0;D!==T.length;D++){const U=u.get(),F=u.get();a.vmult(g[T[(D+1)%T.length]],U),a.vmult(g[T[(D+2)%T.length]],F),i.vadd(U,U),i.vadd(F,F);const N=CS;F.vsub(U,N);const Y=RS;N.unit(Y);const z=u.get(),Q=u.get();n.vsub(U,Q);const ot=Q.dot(Y);Y.scale(ot,z),z.vadd(U,z);const ut=u.get();if(z.vsub(n,ut),ot>0&&ot*ot<N.lengthSquared()&&ut.lengthSquared()<m*m){if(d)return!0;const at=this.createContactEquation(o,l,t,e,c,h);z.vsub(i,at.rj),z.vsub(n,at.ni),at.ni.normalize(),at.ni.scale(m,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(l.position,at.rj),at.ri.vadd(n,at.ri),at.ri.vsub(o.position,at.ri),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult);for(let Ot=0,Z=O.length;Ot!==Z;Ot++)u.release(O[Ot]);u.release(U),u.release(F),u.release(z),u.release(ut),u.release(Q);return}u.release(U),u.release(F),u.release(z),u.release(ut),u.release(Q)}for(let D=0,U=O.length;D!==U;D++)u.release(O[D])}}}planeConvex(t,e,n,i,s,a,o,l,c,h,d){const u=OS,f=zS;f.set(0,0,1),s.vmult(f,f);let _=0;const g=BS;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),a.vmult(u,u),i.vadd(u,u),u.vsub(n,g),f.dot(g)<=0){if(d)return!0;const v=this.createContactEquation(o,l,t,e,c,h),y=kS;f.scale(f.dot(g),y),u.vsub(y,y),y.vsub(n,v.ri),v.ni.copy(f),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(o.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),_++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&_&&this.createFrictionFromAverage(_)}boxConvex(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}sphereHeightfield(t,e,n,i,s,a,o,l,c,h,d){const u=e.data,f=t.radius,_=e.elementSize,g=tw,m=QS;oe.pointToLocalFrame(i,a,n,m);let p=Math.floor((m.x-f)/_)-1,v=Math.ceil((m.x+f)/_)+1,y=Math.floor((m.y-f)/_)-1,x=Math.ceil((m.y+f)/_)+1;if(v<0||x<0||p>u.length||y>u[0].length)return;p<0&&(p=0),v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),p>=u.length&&(p=u.length-1),v>=u.length&&(v=u.length-1),x>=u[0].length&&(x=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);const T=[];e.getRectMinMax(p,y,v,x,T);const A=T[0],w=T[1];if(m.z-f>w||m.z+f<A)return;const R=this.result;for(let b=p;b<v;b++)for(let M=y;M<x;M++){const L=R.length;let O=!1;if(e.getConvexTrianglePillar(b,M,!1),oe.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,g,s,a,o,l,t,e,d)),d&&O||(e.getConvexTrianglePillar(b,M,!0),oe.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,g,s,a,o,l,t,e,d)),d&&O))return!0;if(R.length-L>2)return}}boxHeightfield(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}convexHeightfield(t,e,n,i,s,a,o,l,c,h,d){const u=e.data,f=e.elementSize,_=t.boundingSphereRadius,g=ZS,m=JS,p=KS;oe.pointToLocalFrame(i,a,n,p);let v=Math.floor((p.x-_)/f)-1,y=Math.ceil((p.x+_)/f)+1,x=Math.floor((p.y-_)/f)-1,T=Math.ceil((p.y+_)/f)+1;if(y<0||T<0||v>u.length||x>u[0].length)return;v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),T<0&&(T=0),v>=u.length&&(v=u.length-1),y>=u.length&&(y=u.length-1),T>=u[0].length&&(T=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);const A=[];e.getRectMinMax(v,x,y,T,A);const w=A[0],R=A[1];if(!(p.z-_>R||p.z+_<w))for(let b=v;b<y;b++)for(let M=x;M<T;M++){let L=!1;if(e.getConvexTrianglePillar(b,M,!1),oe.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,g,s,a,o,l,null,null,d,m,null)),d&&L||(e.getConvexTrianglePillar(b,M,!0),oe.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,g,s,a,o,l,null,null,d,m,null)),d&&L))return!0}}sphereParticle(t,e,n,i,s,a,o,l,c,h,d){const u=qS;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const _=this.createContactEquation(l,o,e,t,c,h);u.normalize(),_.rj.copy(u),_.rj.scale(t.radius,_.rj),_.ni.copy(u),_.ni.negate(_.ni),_.ri.set(0,0,0),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}planeParticle(t,e,n,i,s,a,o,l,c,h,d){const u=GS;u.set(0,0,1),o.quaternion.vmult(u,u);const f=WS;if(i.vsub(o.position,f),u.dot(f)<=0){if(d)return!0;const g=this.createContactEquation(l,o,e,t,c,h);g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0);const m=$S;u.scale(u.dot(i),m),i.vsub(m,m),g.rj.copy(m),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}boxParticle(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}convexParticle(t,e,n,i,s,a,o,l,c,h,d){let u=-1;const f=YS,_=jS;let g=null;const m=XS;if(m.copy(i),m.vsub(n,m),s.conjugate(Pd),Pd.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let p=0,v=t.faces.length;p!==v;p++){const y=[t.worldVertices[t.faces[p][0]]],x=t.worldFaceNormals[p];i.vsub(y[0],Ld);const T=-x.dot(Ld);if(g===null||Math.abs(T)<Math.abs(g)){if(d)return!0;g=T,u=p,f.copy(x)}}if(u!==-1){const p=this.createContactEquation(l,o,e,t,c,h);f.scale(g,_),_.vadd(i,_),_.vsub(n,_),p.rj.copy(_),f.negate(p.ni),p.ri.set(0,0,0);const v=p.ri,y=p.rj;v.vadd(i,v),v.vsub(l.position,v),y.vadd(n,y),y.vsub(o.position,y),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,a,o,l,c,h,d){return this.convexHeightfield(e,t,i,n,a,s,l,o,c,h,d)}particleCylinder(t,e,n,i,s,a,o,l,c,h,d){return this.convexParticle(e,t,i,n,a,s,l,o,c,h,d)}sphereTrimesh(t,e,n,i,s,a,o,l,c,h,d){const u=sS,f=rS,_=aS,g=oS,m=lS,p=cS,v=fS,y=iS,x=eS,T=pS;oe.pointToLocalFrame(i,a,n,m);const A=t.radius;v.lowerBound.set(m.x-A,m.y-A,m.z-A),v.upperBound.set(m.x+A,m.y+A,m.z+A),e.getTrianglesInAABB(v,T);const w=nS,R=t.radius*t.radius;for(let D=0;D<T.length;D++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[T[D]*3+U],w),w.vsub(m,x),x.lengthSquared()<=R){if(y.copy(w),oe.pointToWorldFrame(i,a,y,w),w.vsub(n,x),d)return!0;let F=this.createContactEquation(o,l,t,e,c,h);F.ni.copy(x),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(o.position,F.ri),F.rj.copy(w),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let D=0;D<T.length;D++)for(let U=0;U<3;U++){e.getVertex(e.indices[T[D]*3+U],u),e.getVertex(e.indices[T[D]*3+(U+1)%3],f),f.vsub(u,_),m.vsub(f,p);const F=p.dot(_);m.vsub(u,p);let N=p.dot(_);if(N>0&&F<0&&(m.vsub(u,p),g.copy(_),g.normalize(),N=p.dot(g),g.scale(N,p),p.vadd(u,p),p.distanceTo(m)<t.radius)){if(d)return!0;const z=this.createContactEquation(o,l,t,e,c,h);p.vsub(m,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(o.position,z.ri),oe.pointToWorldFrame(i,a,p,p),p.vsub(l.position,z.rj),oe.vectorToWorldFrame(a,z.ni,z.ni),oe.vectorToWorldFrame(a,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}const b=hS,M=uS,L=dS,O=tS;for(let D=0,U=T.length;D!==U;D++){e.getTriangleVertices(T[D],b,M,L),e.getNormal(T[D],O),m.vsub(b,p);let F=p.dot(O);if(O.scale(F,p),m.vsub(p,p),F=p.distanceTo(m),De.pointInTriangle(p,b,M,L)&&F<t.radius){if(d)return!0;let N=this.createContactEquation(o,l,t,e,c,h);p.vsub(m,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(o.position,N.ri),oe.pointToWorldFrame(i,a,p,p),p.vsub(l.position,N.rj),oe.vectorToWorldFrame(a,N.ni,N.ni),oe.vectorToWorldFrame(a,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}T.length=0}planeTrimesh(t,e,n,i,s,a,o,l,c,h,d){const u=new S,f=Zb;f.set(0,0,1),s.vmult(f,f);for(let _=0;_<e.vertices.length/3;_++){e.getVertex(_,u);const g=new S;g.copy(u),oe.pointToWorldFrame(i,a,g,u);const m=Jb;if(u.vsub(n,m),f.dot(m)<=0){if(d)return!0;const v=this.createContactEquation(o,l,t,e,c,h);v.ni.copy(f);const y=Qb;f.scale(m.dot(f),y),u.vsub(y,y),v.ri.copy(y),v.ri.vsub(o.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}}const gs=new S,rr=new S,ar=new S,Xb=new S,Yb=new S,jb=new Ne,Kb=new Ne,Zb=new S,Jb=new S,Qb=new S,tS=new S,eS=new S;new S;const nS=new S,iS=new S,sS=new S,rS=new S,aS=new S,oS=new S,lS=new S,cS=new S,hS=new S,uS=new S,dS=new S,fS=new Dn,pS=[],ro=new S,Rd=new S,mS=new S,_S=new S,gS=new S;function vS(r,t,e){let n=null;const i=r.length;for(let s=0;s!==i;s++){const a=r[s],o=mS;r[(s+1)%i].vsub(a,o);const l=_S;o.cross(t,l);const c=gS;e.vsub(a,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const ao=new S,xS=new S,yS=new S,MS=new S,bS=[new S,new S,new S,new S,new S,new S],SS=new S,wS=new S,ES=new S,TS=new S,AS=new S,CS=new S,RS=new S,PS=new S,LS=new S,DS=new S,IS=new S,NS=new S,US=new S,FS=new S;new S;new S;const OS=new S,zS=new S,BS=new S,kS=new S,VS=new S,HS=new S,GS=new S,WS=new S,$S=new S,qS=new S,Pd=new Ne,XS=new S;new S;const YS=new S,Ld=new S,jS=new S,KS=new S,ZS=new S,JS=[0],QS=new S,tw=new S;class Dd{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let a=i.length-1;a>=s;a--)i[a+1]=i[a];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,a=i.length;let o=0;for(let l=0;l<s;l++){let c=!1;const h=n[l];for(;h>i[o];)o++;c=h===i[o],c||Id(t,h)}o=0;for(let l=0;l<a;l++){let c=!1;const h=i[l];for(;h>n[o];)o++;c=n[o]===h,c||Id(e,h)}}}function Id(r,t){r.push((t&4294901760)>>16,t&65535)}const Wl=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`;class ew{constructor(){this.data={keys:[]}}get(t,e){const n=Wl(t,e);return this.data[n]}set(t,e,n){const i=Wl(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Wl(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class nw extends Tp{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new S,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new S,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new lb,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new kb,this.constraints=[],this.narrowphase=new qb(this),this.collisionMatrix=new vd,this.collisionMatrixPrevious=new vd,this.bodyOverlapKeeper=new Dd,this.shapeOverlapKeeper=new Dd,this.contactmaterials=[],this.contactMaterialTable=new ew,this.defaultMaterial=new Xo("default"),this.defaultContactMaterial=new qo(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof No?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=De.ALL,n.from=t,n.to=e,n.callback=i,$l.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=De.ANY,n.from=t,n.to=e,n.result=i,$l.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=De.CLOSEST,n.from=t,n.to=e,n.result=i,$l.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof bt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const a=i[s];if(a.id===t)return a}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Fe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Fe.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Fe.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const a=this.accumulator/t;for(let o=0;o!==this.bodies.length;o++){const l=this.bodies[o];l.previousPosition.lerp(l.position,a,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,a,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=ow,i=lw,s=this.bodies.length,a=this.bodies,o=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=bt.DYNAMIC;let u=-1/0;const f=this.constraints,_=aw;l.length();const g=l.x,m=l.y,p=l.z;let v=0;for(c&&(u=Fe.now()),v=0;v!==s;v++){const D=a[v];if(D.type===d){const U=D.force,F=D.mass;U.x+=F*g,U.y+=F*m,U.z+=F*p}}for(let D=0,U=this.subsystems.length;D!==U;D++)this.subsystems[D].update();c&&(u=Fe.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Fe.now()-u);let y=f.length;for(v=0;v!==y;v++){const D=f[v];if(!D.collideConnected)for(let U=n.length-1;U>=0;U-=1)(D.bodyA===n[U]&&D.bodyB===i[U]||D.bodyB===n[U]&&D.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=Fe.now());const x=rw,T=e.length;for(v=0;v!==T;v++)x.push(e[v]);e.length=0;const A=this.frictionEquations.length;for(v=0;v!==A;v++)_.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,x,this.frictionEquations,_),c&&(h.narrowphase=Fe.now()-u),c&&(u=Fe.now()),v=0;v<this.frictionEquations.length;v++)o.addEquation(this.frictionEquations[v]);const w=e.length;for(let D=0;D!==w;D++){const U=e[D],F=U.bi,N=U.bj,Y=U.si,z=U.sj;let Q;if(F.material&&N.material?Q=this.getContactMaterial(F.material,N.material)||this.defaultContactMaterial:Q=this.defaultContactMaterial,Q.friction,F.material&&N.material&&(F.material.friction>=0&&N.material.friction>=0&&F.material.friction*N.material.friction,F.material.restitution>=0&&N.material.restitution>=0&&(U.restitution=F.material.restitution*N.material.restitution)),o.addEquation(U),F.allowSleep&&F.type===bt.DYNAMIC&&F.sleepState===bt.SLEEPING&&N.sleepState===bt.AWAKE&&N.type!==bt.STATIC){const ot=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),ut=N.sleepSpeedLimit**2;ot>=ut*2&&(F.wakeUpAfterNarrowphase=!0)}if(N.allowSleep&&N.type===bt.DYNAMIC&&N.sleepState===bt.SLEEPING&&F.sleepState===bt.AWAKE&&F.type!==bt.STATIC){const ot=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),ut=F.sleepSpeedLimit**2;ot>=ut*2&&(N.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,N,!0),this.collisionMatrixPrevious.get(F,N)||(Zr.body=N,Zr.contact=U,F.dispatchEvent(Zr),Zr.body=F,N.dispatchEvent(Zr)),this.bodyOverlapKeeper.set(F.id,N.id),this.shapeOverlapKeeper.set(Y.id,z.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Fe.now()-u,u=Fe.now()),v=0;v!==s;v++){const D=a[v];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(y=f.length,v=0;v!==y;v++){const D=f[v];D.update();for(let U=0,F=D.equations.length;U!==F;U++){const N=D.equations[U];o.addEquation(N)}}o.solve(t,this),c&&(h.solve=Fe.now()-u),o.removeAllEquations();const R=Math.pow;for(v=0;v!==s;v++){const D=a[v];if(D.type&d){const U=R(1-D.linearDamping,t),F=D.velocity;F.scale(U,F);const N=D.angularVelocity;if(N){const Y=R(1-D.angularDamping,t);N.scale(Y,N)}}}this.dispatchEvent(sw),c&&(u=Fe.now());const M=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(v=0;v!==s;v++)a[v].integrate(t,M,L);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Fe.now()-u),this.stepnumber+=1,this.dispatchEvent(iw);let O=!0;if(this.allowSleep)for(O=!1,v=0;v!==s;v++){const D=a[v];D.sleepTick(this.time),D.sleepState!==bt.SLEEPING&&(O=!0)}this.hasActiveBodies=O}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Mi,bi),t){for(let s=0,a=Mi.length;s<a;s+=2)Jr.bodyA=this.getBodyById(Mi[s]),Jr.bodyB=this.getBodyById(Mi[s+1]),this.dispatchEvent(Jr);Jr.bodyA=Jr.bodyB=null}if(e){for(let s=0,a=bi.length;s<a;s+=2)Qr.bodyA=this.getBodyById(bi[s]),Qr.bodyB=this.getBodyById(bi[s+1]),this.dispatchEvent(Qr);Qr.bodyA=Qr.bodyB=null}Mi.length=bi.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Mi,bi),n){for(let s=0,a=Mi.length;s<a;s+=2){const o=this.getShapeById(Mi[s]),l=this.getShapeById(Mi[s+1]);Si.shapeA=o,Si.shapeB=l,o&&(Si.bodyA=o.body),l&&(Si.bodyB=l.body),this.dispatchEvent(Si)}Si.bodyA=Si.bodyB=Si.shapeA=Si.shapeB=null}if(i){for(let s=0,a=bi.length;s<a;s+=2){const o=this.getShapeById(bi[s]),l=this.getShapeById(bi[s+1]);wi.shapeA=o,wi.shapeB=l,o&&(wi.bodyA=o.body),l&&(wi.bodyB=l.body),this.dispatchEvent(wi)}wi.bodyA=wi.bodyB=wi.shapeA=wi.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Dn;const $l=new De,Fe=globalThis.performance||{};if(!Fe.now){let r=Date.now();Fe.timing&&Fe.timing.navigationStart&&(r=Fe.timing.navigationStart),Fe.now=()=>Date.now()-r}new S;const iw={type:"postStep"},sw={type:"preStep"},Zr={type:bt.COLLIDE_EVENT_NAME,body:null,contact:null},rw=[],aw=[],ow=[],lw=[],Mi=[],bi=[],Jr={type:"beginContact",bodyA:null,bodyB:null},Qr={type:"endContact",bodyA:null,bodyB:null},Si={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},wi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ta=new W;function Un(r,t,e,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;ta.copy(t),ta[n]=0,ta.normalize();const c=.5*a/(a+o),h=1-ta.angleTo(r)/l;return Math.sign(ta[e])===1?h*c:o/(a+o)+c+c*(1-h)}class cw extends zs{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new W,l=new W,c=new W(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,_=new W,g=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:_.set(1,0,0),u[p+0]=Un(_,l,"z","y",s,n),u[p+1]=1-Un(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),u[p+0]=1-Un(_,l,"z","y",s,n),u[p+1]=1-Un(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),u[p+0]=1-Un(_,l,"x","z",s,t),u[p+1]=Un(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[p+0]=1-Un(_,l,"x","z",s,t),u[p+1]=1-Un(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[p+0]=1-Un(_,l,"x","y",s,t),u[p+1]=1-Un(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),u[p+0]=Un(_,l,"x","y",s,t),u[p+1]=1-Un(_,l,"y","x",s,e);break}}}class hw extends bp{constructor(){super();const t=new zs;t.deleteAttribute("uv");const e=new Io({side:nn}),n=new Io,i=new Kc(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new ge(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new ge(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new ge(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new ge(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new ge(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new ge(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new ge(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new ge(t,or(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new ge(t,or(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const _=new ge(t,or(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const g=new ge(t,or(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new ge(t,or(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new ge(t,or(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function or(r){const t=new Ma;return t.color.setScalar(r),t}const ql=[3,4,1,6,2,5],Nd=[1,0,3,2,5,4],uw=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(r=>new S(...r)),We={x0:-4.7,x1:4.7,z0:-1.6,z1:1.6},lr=1/60,Ud=2,Fd=2.4,Jc=-42,dw="M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z",fw={1:[[128,128]],2:[[70,70],[186,186]],3:[[64,64],[128,128],[192,192]],4:[[70,70],[186,70],[70,186],[186,186]],5:[[64,64],[192,64],[128,128],[64,192],[192,192]],6:[[70,60],[186,60],[70,128],[186,128],[70,196],[186,196]]};function Np(r){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,256,256);i.addColorStop(0,"#f1e2bf"),i.addColorStop(.55,"#dcc596"),i.addColorStop(1,"#b39463"),n.fillStyle=i,n.fillRect(0,0,256,256);let s=r*9301+7;const a=()=>(s=s*16807%2147483647)/2147483647;for(let l=0;l<40;l++){n.strokeStyle=`rgba(140,110,60,${.04+a()*.08})`,n.lineWidth=1+a()*2,n.beginPath();const c=a()*256;n.moveTo(0,c);for(let h=0;h<=256;h+=16)n.lineTo(h,c+Math.sin(h/30+l)*2.5);n.stroke()}for(let l=0;l<260;l++)n.fillStyle=`rgba(110,80,40,${.05+a()*.09})`,n.beginPath(),n.arc(a()*256,a()*256,a()*1.4+.3,0,7),n.fill();const o=n.createRadialGradient(256/2,256/2,256*.34,256/2,256/2,256*.74);if(o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(90,65,25,.42)"),n.fillStyle=o,n.fillRect(0,0,256,256),r===1){const l=new Path2D(dw),c=6.6;n.save(),n.translate(128-12*c,128-12.4*c),n.scale(c,c),n.save(),n.translate(.28,.28),n.fillStyle="rgba(255,240,205,.85)",n.fill(l,"evenodd"),n.restore(),n.lineJoin="round",n.lineWidth=.45,n.strokeStyle="#1a0d06",n.stroke(l),n.fillStyle="#3a1c0c",n.fill(l,"evenodd"),n.restore()}else for(const[l,c]of fw[r]){n.fillStyle="rgba(255,240,205,.85)",n.beginPath(),n.arc(l+2,c+2,21+1.5,0,7),n.fill();const d=n.createRadialGradient(l-21*.3,c-21*.35,1,l,c,21);d.addColorStop(0,"#120a05"),d.addColorStop(.7,"#2b1709"),d.addColorStop(1,"#5d3c1c"),n.fillStyle=d,n.beginPath(),n.arc(l,c,21,0,7),n.fill(),n.strokeStyle="rgba(20,10,4,.8)",n.lineWidth=2,n.stroke()}return e}const Od={};function pw(r){return Od[r]||(Od[r]=Np(r).toDataURL("image/png"))}function mw(r){const t=new jc(Np(r));return t.colorSpace=ln,t.anisotropy=8,t}function zd(){const r=new nw({gravity:new S(0,Jc,0),allowSleep:!0});r.defaultContactMaterial.friction=.25,r.defaultContactMaterial.restitution=.4,r.defaultContactMaterial.contactEquationStiffness=5e7,r.defaultContactMaterial.contactEquationRelaxation=3,r.solver.iterations=14;const t=(n,i,s)=>{const a=new bt({mass:0,shape:new zb});return a.position.set(...n),a.quaternion.setFromAxisAngle(new S(...i),s),r.addBody(a),a};r.ground=t([0,0,0],[1,0,0],-Math.PI/2),t([We.x0,0,0],[0,1,0],Math.PI/2),t([We.x1,0,0],[0,1,0],-Math.PI/2),t([0,0,We.z0],[0,1,0],0),t([0,0,We.z1],[0,1,0],Math.PI);const e=new bt({mass:0,shape:new Ta(new S(.62,6,.55))});return e.position.set(We.x1-.5,0,We.z0+.45),r.addBody(e),r}function Bd(){return new bt({mass:1,shape:new Ta(new S(.5,.5,.5)),linearDamping:.02,angularDamping:.04,allowSleep:!0,sleepSpeedLimit:.25,sleepTimeLimit:.2})}function _w(r,{onClack:t,onLand:e,onPower:n,n:i=3}={}){const s=new TM({alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio||1,2)),s.shadowMap.enabled=!0,s.shadowMap.type=Gf,s.toneMapping=$f,s.toneMappingExposure=.6,s.outputColorSpace=ln;const a=s.domElement;a.id="dice3d",r.appendChild(a);const o=new bp,l=new Xc(s);o.environment=l.fromScene(new hw,.04).texture;const c=new bn(24,1,1,200),h=58*Math.PI/180;o.add(new LM(16773590,1712448,.22));const d=new NM(16768174,2.1);d.position.set(-4,12,6),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40}),d.shadow.radius=4,d.shadow.bias=-.0015,o.add(d);const u=new Kc(11566335,10,24);u.position.set(4,5,-4),o.add(u);const f=new Kc(16751178,12,16,1.5);f.position.set(-3.5,3,3),o.add(f);const _=new ge(new Lr(30,30),new RM({opacity:.42}));_.rotation.x=-Math.PI/2,_.receiveShadow=!0,o.add(_);const g=new Uh(.36,.42,48),m=[],p=document.createElement("canvas");p.width=p.height=64;const v=p.getContext("2d"),y=v.createRadialGradient(32,32,0,32,32,32);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(.3,"rgba(255,255,255,.7)"),y.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=y,v.fillRect(0,0,64,64);const x=new jc(p);function T(rt,I,$){const B=Math.round(4+6*$);for(let X=0;X<B;X++){const et=new CM(new Sp({map:x,color:14205856,transparent:!0,opacity:.4*(.5+$),depthWrite:!1})),nt=Math.random()*6.28,dt=.6+Math.random()*1.4;et.position.set(rt+Math.cos(nt)*.3,.08,I+Math.sin(nt)*.3),et.scale.setScalar(.25),o.add(et),m.push({m:et,t:0,life:.55+Math.random()*.35,vx:Math.cos(nt)*dt,vz:Math.sin(nt)*dt,vy:.4+Math.random()*.6,s0:.22+Math.random()*.15,dust:1,o0:et.material.opacity})}if($>.62){const X=new ge(g,new Ma({color:16764794,transparent:!0,opacity:.8,blending:Ro,depthWrite:!1,side:ri}));X.rotation.x=-Math.PI/2,X.position.set(rt,.03,I),o.add(X),m.push({m:X,t:0,life:.45})}}function A(rt){for(let I=m.length-1;I>=0;I--){const $=m[I];$.t+=rt;const B=Math.min(1,$.t/$.life);$.dust?($.m.position.x+=$.vx*rt,$.m.position.z+=$.vz*rt,$.m.position.y+=$.vy*rt,$.vx*=.92,$.vz*=.92,$.m.scale.setScalar($.s0*(1+B*2.2)),$.m.material.opacity=$.o0*(1-B)*(1-B)):($.m.scale.setScalar(.7+B*2),$.m.material.opacity=.8*(1-B)),B>=1&&(o.remove($.m),$.m.material.dispose(),m.splice(I,1))}return m.length>0}const w=document.createElement("canvas");w.width=w.height=128;const R=w.getContext("2d"),b=R.createRadialGradient(64,64,10,64,64,64);b.addColorStop(0,"rgba(255,214,120,0)"),b.addColorStop(.55,"rgba(255,200,90,.0)"),b.addColorStop(.72,"rgba(255,205,100,.95)"),b.addColorStop(.8,"rgba(255,170,60,.55)"),b.addColorStop(1,"rgba(255,140,40,0)"),R.fillStyle=b,R.fillRect(0,0,128,128);const M=R.createRadialGradient(64,64,0,64,64,50);M.addColorStop(0,"rgba(255,200,110,.35)"),M.addColorStop(1,"rgba(255,200,110,0)"),R.fillStyle=M,R.fillRect(0,0,128,128);const L=new jc(w),O=[],D={};for(let rt=1;rt<=6;rt++)D[rt]=new PM({map:mw(rt),roughness:.48,metalness:0,clearcoat:.35,clearcoatRoughness:.4,envMapIntensity:.28});const U=new cw(1,1,1,5,.12),F=new Nh(.19,.11,3,1);F.rotateX(Math.PI/2);const N=new Io({color:14198858,metalness:.95,roughness:.28,envMapIntensity:1.2}),Y=zd(),z=Array.from({length:i},(rt,I)=>{const $=new ge(U,ql.map(et=>D[et]));$.castShadow=!0,o.add($);for(const et of[-1,1])for(const nt of[-1,1])for(const dt of[-1,1]){const It=new ge(F,N);It.position.set(et*.43,nt*.43,dt*.43),It.lookAt(et*2,nt*2,dt*2),$.add(It)}const B=Bd();Y.addBody(B),B.addEventListener("collide",et=>{const nt=Math.abs(et.contact.getImpactVelocityAlongNormal());nt>2.2&&t&&t(Math.min(1,nt/14))});const X=new ge(new Lr(1.7,1.7),new Ma({map:L,transparent:!0,blending:Ro,depthWrite:!1}));return X.rotation.x=-Math.PI/2,X.position.y=.02,o.add(X),O.push(X),{mesh:$,body:B,map:ql.slice()}}),Q=rt=>{rt.mesh.material=rt.map.map(I=>D[I])};function ot(rt,I,$){const B=rt.map,X=B.indexOf($);if(X===I)return;const et=Nd[I],nt=Nd[X],dt=B[I],It=B[et];B[I]=$,B[et]=7-$,B[X]=dt,B[nt]=It,Q(rt)}const ut=rt=>{let I=0,$=-9;return uw.forEach((B,X)=>{const et=rt.vmult(B).y;et>$&&($=et,I=X)}),I},at=()=>z.forEach(rt=>{rt.mesh.position.copy(rt.body.position),rt.mesh.quaternion.copy(rt.body.quaternion)});let Ot=1,Z=1,st=0;function Et(rt,I,$=0){st=$,Ot=rt,Z=I+$,s.setSize(Ot,Z,!1),a.style.width=Ot+"px",a.style.height=Z+"px",a.style.top=-$+"px",c.aspect=Ot/I;const B=Math.tan(c.fov*Math.PI/360),X=We.x1-We.x0+1.6,et=(We.z1-We.z0)*Math.sin(h)+.7,nt=Math.max(X/(2*B*c.aspect),et/(2*B));c.position.set(0,Math.sin(h)*nt,Math.cos(h)*nt),c.lookAt(0,.25,0),c.aspect=Ot/Z,c.fov=2*Math.atan(B*Z/I)*180/Math.PI,c.setViewOffset(Ot,Z,0,-$/2,Ot,Z),c.updateProjectionMatrix(),c.fov=24,ht()}const ht=()=>{f.intensity=11+Math.sin(performance.now()/160)*1.4,z.forEach((rt,I)=>{const $=O[I],B=rt.mesh.position;$.position.x=B.x,$.position.z=B.z;const X=Math.max(0,1-(B.y-.5)/2.2);$.material.opacity=X*X*.18,$.scale.setScalar(.8+.2*X)}),s.render(o,c)},Ut=[[-2.2,.5,.25,.28],[0,.5,-.15,-.3],[2.2,.5,.3,.22]];function Bt(rt=[5,3,6]){Y.gravity.set(0,Jc,0),Lt="rest",Ut.slice(0,i).forEach(([I,$,B,X],et)=>{const nt=rt[et]||1,dt=z[et];dt.body.position.set(I,$,B),dt.body.velocity.setZero(),dt.body.angularVelocity.setZero(),dt.body.quaternion.setFromAxisAngle(new S(0,1,0),X),dt.map=ql.slice(),ot(dt,2,nt),Q(dt),dt.body.sleep()}),at(),ht()}let Lt="rest",ae=new W(0,Fd,0),Yt=null,xe=new W,k=0,Pe=0,jt=!1;const Kt=new UM,Dt=new Gt,pe=new Wi(new W(0,1,0),-Fd),Rt=new W;function P(rt,I){const $=a.getBoundingClientRect();return Dt.set((rt-$.left)/$.width*2-1,-((I-$.top)/$.height)*2+1),Kt.setFromCamera(Dt,c),Kt.ray.intersectPlane(pe,Rt)?(Rt.x=Math.max(We.x0+.9,Math.min(We.x1-.9,Rt.x)),Rt.z=Math.max(We.z0+.6,Math.min(We.z1-.4,Rt.z)),Rt.clone()):null}function E(rt,I){if(Lt==="fly")return!1;Lt="hold",Y.gravity.set(0,0,0),Pe=0,jt=!1;const $=P(rt,I);return $&&ae.copy($),Yt={p:ae.clone(),t:performance.now()},xe.set(0,0,0),z.forEach(B=>{B.body.wakeUp(),B.body.velocity.set(0,9,0)}),Vt(),!0}function q(rt,I){if(Lt!=="hold")return;const $=P(rt,I);if(!$)return;const B=performance.now(),X=Math.max(8,B-Yt.t)/1e3;Pe=Math.min(1.2,Pe+$.distanceTo(Yt.p)/9),Pe>=1&&!jt&&(jt=!0,n&&n()),xe.lerp($.clone().sub(Yt.p).divideScalar(X),.5),Yt={p:$.clone(),t:B},ae.copy($)}const tt=[[-.62,0,.1],[.06,.18,-.2],[.66,.05,.14]];function it(rt){z.forEach((I,$)=>{const B=I.body,X=tt[$],et=Math.sin(rt*9+$*2)*.12,nt=160,dt=14;B.applyForce(new S((ae.x+X[0]-B.position.x)*nt-B.velocity.x*dt,(ae.y+X[1]+et-B.position.y)*nt-B.velocity.y*dt,(ae.z+X[2]-B.position.z)*nt-B.velocity.z*dt));const It=B.angularVelocity,ie=9+Pe*7,gt=It.length()||1;It.scale(.92+.08*ie/gt,It),It.x+=(Math.random()-.5)*3,It.y+=(Math.random()-.5)*2,It.z+=(Math.random()-.5)*3})}let J=null,St=0,pt=null;function xt(){const rt=zd(),I=z.map(gt=>{const qt=Bd();return qt.position.copy(gt.body.position),qt.quaternion.copy(gt.body.quaternion),qt.velocity.copy(gt.body.velocity),qt.angularVelocity.copy(gt.body.angularVelocity),rt.addBody(qt),qt}),$=[];let B=0,X=[],et=[];I.forEach((gt,qt)=>gt.addEventListener("collide",Ue=>{const Zn=Math.abs(Ue.contact.getImpactVelocityAlongNormal());Zn>2.2&&X.push([$.length,Math.min(1,Zn/18)]),Ue.body===rt.ground&&Zn>3&&et.push([$.length,gt.position.x,gt.position.z,Math.min(1,Zn/16)])}));for(let gt=0;gt<600;gt++){for(let qt=0;qt<Ud;qt++)rt.step(lr/Ud);if($.push(I.map(qt=>[qt.position.x,qt.position.y,qt.position.z,qt.quaternion.x,qt.quaternion.y,qt.quaternion.z,qt.quaternion.w])),I.every(qt=>qt.velocity.length()<.06&&qt.angularVelocity.length()<.1)){if(++B>8)break}else B=0}const nt=$[$.length-1],dt=I.map(gt=>ut(gt.quaternion)),It=nt.map(gt=>new Ns(gt[3],gt[4],gt[5],gt[6])),ie=It.map((gt,qt)=>{const Ue=new W(...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]][dt[qt]]).applyQuaternion(gt);return new Ns().setFromUnitVectors(Ue,new W(0,1,0)).multiply(gt)});if(It.some((gt,qt)=>gt.angleTo(ie[qt])>.02))for(let gt=1;gt<=10;gt++){const qt=1-Math.pow(1-gt/10,3);$.push(nt.map((Ue,Zn)=>{const ls=It[Zn].clone().slerp(ie[Zn],qt),fi=Ue[1]+(.5-Ue[1])*qt;return[Math.max(We.x0+.5,Math.min(We.x1-.5,Ue[0])),Math.max(.5,fi),Math.max(We.z0+.5,Math.min(We.z1-.5,Ue[2])),ls.x,ls.y,ls.z,ls.w]}))}return{frames:$,tops:dt,hits:X,floor:et}}function Jt(rt,I,$){Y.gravity.set(0,Jc,0);const B=.75+.45*Math.min(1,$);z.forEach(nt=>{const dt=nt.body;dt.velocity.set(rt+(Math.random()-.5)*3*B,1+2*B-Math.random()*3,I+(Math.random()-.5)*2.4*B),dt.angularVelocity.set((Math.random()-.5)*36*B,(Math.random()-.5)*27*B,(Math.random()-.5)*36*B)});const X=xt();J=X,St=0,Lt="fly";let et;return pt=new Promise(nt=>et=nt),J.res=et,Vt(),X.tops}function lt(){if(Lt!=="hold")return null;const rt=xe.clone().multiplyScalar(.9),I=Math.hypot(rt.x,rt.z),$=16;if(I>$&&rt.multiplyScalar($/I),I<5){const B=ae.x>0?-1:1;rt.x+=B*(6+Math.random()*3)}return Jt(rt.x,rt.z,Pe)}function yt(){if(Lt==="fly")return null;const rt=Math.random()<.5?1:-1;return z.forEach((I,$)=>{I.body.wakeUp(),I.body.position.set(-rt*(3.5-$*.6)+(Math.random()-.5)*.3,2.4+$*.45+Math.random()*.5,($-1)*.55+(Math.random()-.5)*.3),I.body.quaternion.setFromEuler(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28)}),Jt(rt*(10+Math.random()*4),(Math.random()-.5)*3,.9)}function Nt(rt){J&&z.forEach((I,$)=>ot(I,J.tops[$],rt[$]))}function Ft(){return z.map(rt=>{const I=rt.mesh.position.clone().project(c);return{x:(I.x+1)/2*Ot,y:(1-I.y)/2*Z-st}})}function Mt(rt){a.style.opacity=rt?"1":"0"}const Qt=()=>pt;function Vt(){if(k)return;let rt=0,I=performance.now();const $=B=>{k=0;const X=Math.min(.05,(B-I)/1e3);if(I=B,Lt==="hold"){for(rt+=X;rt>=lr;)it(B/1e3),Y.step(lr),rt-=lr;at(),A(X),ht(),k=requestAnimationFrame($);return}if(Lt==="fade"){A(X)?(ht(),k=requestAnimationFrame($)):(Lt="rest",ht());return}if(Lt==="fly"&&J){rt+=X;let et=Math.floor(rt/lr);for(rt-=et*lr;et-- >0&&St<J.frames.length;)J.hits.forEach(([dt,It])=>dt===St&&t&&t(It)),J.floor.forEach(([dt,It,ie,gt])=>dt===St&&T(It,ie,gt)),St++;A(X);const nt=J.frames[Math.min(St,J.frames.length-1)];if(z.forEach((dt,It)=>{const ie=nt[It];dt.mesh.position.set(ie[0],ie[1],ie[2]),dt.mesh.quaternion.set(ie[3],ie[4],ie[5],ie[6])}),ht(),St>=J.frames.length){z.forEach((It,ie)=>{const gt=nt[ie];It.body.position.set(gt[0],gt[1],gt[2]),It.body.quaternion.set(gt[3],gt[4],gt[5],gt[6]),It.body.velocity.setZero(),It.body.angularVelocity.setZero(),It.body.sleep()}),Lt="rest";const dt=J.res;J.res=null,e&&e(),dt&&dt(),m.length&&(Lt="fade",k=requestAnimationFrame($));return}k=requestAnimationFrame($);return}};k=requestAnimationFrame($)}return{resize:Et,rest:Bt,grab:E,move:q,release:lt,throwAuto:yt,setResult:Nt,done:Qt,screenPos:Ft,visible:Mt,get mode(){return Lt},get power(){return Pe}}}const te=(r,t=document)=>t.querySelector(r),oo=(r,t=document)=>[...t.querySelectorAll(r)],on=r=>new Promise(t=>setTimeout(t,r)),Xl=r=>`<img class="d3" src="${pw(r)}" alt="${r}">`,gw={atk:"sword",aoe:"swords",def:"shield",heal:"heart",buff:"up",poison:"drop",weak:"down"},vs=r=>ui("ui3/"+r);let fr=null;function Yo(r,t,e){fr&&fr.destroy(),fr=new vw(r,t,e),window.__B=fr}class vw{constructor(t,e,n){this.bid=t,this.onEnd=n,this.v=e,this.lastE=0,this.busy=!1,this.alive=!0,this.slots=[0,2,1],this.sel=-1,this.cardSel=-1,this.tgt=-1,this.thrown=!1,this.thrownTurn=-1,this.el=document.createElement("div"),this.el.className="battle b3";const i=(s,a)=>`<button class="slot3 s3-${s}" data-s="${a}"><span class="tok" data-s="${a}"></span><b class="s3-l"></b></button>`;this.el.innerHTML=`
      <div class="b3-zone" id="bTop">
        <div class="b3-tbar">
          <span class="b3-ava"><img class="b3-pic" src="${Zi(_t.st.ava)}" onerror="this.remove()"><img class="b3-ring" src="${vs("b_ava.png")}"></span>
          <div class="b3-plq"><img src="${vs("b_plaque.webp")}"><b id="bRound"></b><small id="bTimer"></small></div>
          <button class="b3-flag" id="bSur"><img src="${vs("b_flag.webp")}"></button>
        </div>
        <div class="b3-foes" id="bFoes"></div>
        <div class="b3-allies" id="bAllies"></div>
      </div>
      <div class="b3-pan">
        <div class="b3-tray" id="bTray"><div class="tray-hint" id="bHint"><i class="hand"></i><span>${V("throw_hint")}</span></div></div>
        <button class="b3-rr" id="bRe"><img src="${vs("b_reroll.webp")}"><b></b></button>
        <div class="b3-me" id="bMe"></div>
        ${i("attack",0)}${i("defense",1)}${i("resource",2)}
        <div class="b3-hand" id="bHand"></div>
        <button class="b3-act" id="bAct"><b id="bActL"></b></button>
      </div>
      <div class="b-turn" id="bTurn"></div>
      <div class="b-peek" id="bPeek"></div>
      <div class="b-tip" id="bTip"></div>`,document.body.appendChild(this.el),document.body.classList.add("in-battle"),this.D3=_w(te("#bTray",this.el),{n:3,onClack:s=>zt.clack(s),onPower:()=>{Sn("heavy"),this.el.classList.add("pw"),setTimeout(()=>this.el.classList.remove("pw"),500)}}),this.onResize=()=>{const s=te("#bTray",this.el).getBoundingClientRect();this.D3.resize(Math.max(1,s.width),Math.max(1,s.height),Math.round(s.height*.7))},addEventListener("resize",this.onResize),this.onResize(),this.D3.rest([1,2,3].map(()=>1+Math.floor(Math.random()*6))),this.bindTray(),te("#bSur",this.el).onclick=()=>this.surrender(),te("#bAct",this.el).onclick=()=>this.mainAction(),te("#bRe",this.el).onclick=()=>this.reroll(),this.timer=setInterval(()=>this.tick(),500),this.lastE=e.e,this.D=JSON.parse(JSON.stringify(e.f)),this.render(!0),_e.fromTo(this.el,{opacity:0},{opacity:1,duration:.3}),this.after()}destroy(){this.alive=!1,clearInterval(this.timer),removeEventListener("resize",this.onResize),this.el.remove(),document.body.classList.remove("in-battle"),fr===this&&(fr=null)}get me(){return this.v.f[this.v.me]}get myTurn(){return this.v.turn===this.v.me&&!this.v.over}foes(){return this.v.f.filter(t=>t.team!==this.me.team)}allies(){return this.v.f.filter(t=>t.team===this.me.team&&t.i!==this.v.me)}fd(t){return this.D[t]}render(t){const e=this.v;te("#bRound",this.el).textContent=`${V("round")} ${e.round}`,this.renderFoes(),this.renderMe(),this.renderZone(),this.renderHand(),this.renderBtns()}fighterName(t){return t.kind==="mob"?x_(t.mob):t.name}statusHTML(t){return Object.entries(t||{}).filter(([,e])=>e).map(([e,n])=>`<span class="st st-${e}" title="${V("st_"+e)}"><i></i>${e==="boost"?"×2":n}</span>`).join("")}renderFoes(){const t=this.foes(),e=t.length>1,n=t.filter(s=>this.fd(s.i).hp>0);(this.tgt<0||!n.find(s=>s.i===this.tgt))&&(this.tgt=n.length?n.reduce((s,a)=>this.fd(s.i).hp<=this.fd(a.i).hp?s:a).i:-1);const i=te("#bFoes",this.el);i.className="b3-foes n"+Math.min(3,t.length),i.innerHTML=t.map((s,a)=>{const o=this.fd(s.i),l=s.kind==="mob",c=o.hp<=0,h=l?T_(s.mob):Zi(s.ava),d=l&&!c?`<div class="f3-int it-${s.intent[0]}"><img src="${vs("b_intent.webp")}"><i class="ii ii-${gw[s.intent[0]]}"></i>${["atk","aoe","def","heal","poison","buff","weak"].includes(s.intent[0])?`<b>${s.intent[1]}</b>`:""}</div>`:"",u=(o.dice||s.dice||[]).filter(g=>g>0),f=l?"":`<div class="f3-pv">${u.map(g=>Xl(g)).join("")}<span class="f3-mh"><i class="mi"></i>${o.mana??s.mana}<i class="hi"></i>${s.nh}</span></div>`,_=e&&s.i===this.tgt&&!c;return`<div class="foe3${l?"":" plr"}${s.boss?" boss":""}${c?" dead":""}${_?" tgt":""}${this.v.turn===s.i?" act":""}" data-i="${s.i}" style="--k:${a}">
        <div class="f3-art"><img src="${h}" onerror="this.remove()"></div>${d}${f}
        <div class="f3-sts">${this.statusHTML(o.st)}</div>
        <div class="f3-name"><img src="${vs("b_name.webp")}"><b style="--nf:${this.fighterName(s).length>13?19:this.fighterName(s).length>10?22:25}">${kn(this.fighterName(s))}</b></div>
        <div class="f3-hp"><img src="${vs("b_ehp.webp")}"><i style="width:calc(${Math.max(0,o.hp/s.mx)*438} * var(--q))"></i><span>${Math.max(0,o.hp)} / ${s.mx}</span>${o.arm?`<em>${o.arm}</em>`:""}</div>
      </div>`}).join(""),oo(".foe3",this.el).forEach(s=>s.onclick=()=>{const a=+s.dataset.i;this.fd(a).hp<=0||!e||(this.tgt=a,zt.tap(),this.renderFoes())})}renderMe(){const t=this.me,e=this.fd(t.i),n=this.myTurn?t.mana:0;te("#bMe",this.el).innerHTML=`<i class="m3-fill" style="width:calc(${Math.max(0,e.hp/t.mx)*337} * var(--v))"></i><b class="m3-hp">${Math.max(0,e.hp)} / ${t.mx}</b>
      <b class="m3-arm armor">${e.arm}</b><b class="m3-mana mana">${n}</b><div class="m3-sts">${this.statusHTML(e.st)}</div>`,te("#bAllies",this.el).innerHTML=this.allies().map(i=>{const s=this.fd(i.i);return`<div class="ally3${s.hp<=0?" dead":""}${this.v.turn===i.i?" act":""}" data-i="${i.i}"><span class="a3-ava"><img src="${Zi(i.ava)}" onerror="this.remove()"></span><span class="a3-t"><b>${kn(i.name)}</b><span class="a3-hp"><i style="width:${Math.max(0,s.hp/i.mx*100)}%"></i></span></span><small>${Math.max(0,s.hp)}</small></div>`}).join("")}renderZone(){const t=this.me,e=this.myTurn,n=e&&this.v.phase==="roll",i=n&&!this.thrown;this.el.classList.toggle("throw",i),te("#bHint",this.el).style.display=i?"":"none",i&&this.D3.mode==="rest"&&this.restedFor!==this.turnKey()&&(this.D3.rest([0,0,0].map(()=>1+Math.floor(Math.random()*6))),this.restedFor=this.turnKey());const s=t.dice||[1,1,1];this.el.classList.toggle("live",n&&this.thrown),this.el.classList.toggle("used",e&&this.v.phase==="act"),oo(".slot3",this.el).forEach((a,o)=>{const l=te(".tok",a),c=this.slots[o],h=n&&this.thrown||e&&this.v.phase==="act";l.innerHTML=h?Xl(s[c]):"",a.classList.toggle("sel",n&&h&&this.sel===o),a.classList.toggle("has",h),te(".s3-l",a).innerHTML=h?this.preview(o,s[c]):V(["attack","defense","resource"][o]),a.onclick=()=>this.tapToken(o)})}preview(t,e){const n=this.fd(this.me.i).st||{};if(t===0){let i=e*(n.boost?2:1)+(n.atkplus||0);const s=this.me.dice;return s[0]===s[1]&&s[1]===s[2]&&(i=Math.floor(i*1.5)+2),`${V("attack")} <em>${i}</em>`}return t===1?`${V("defense")} <em>+${e}</em>`:`${V("resource")} <em>+${e}</em>`}renderHand(){const t=this.me,e=t.hand||[],n=this.myTurn?t.mana:0,i=te("#bHand",this.el),s=e.length,a=(s-1)/2;i.innerHTML=e.map((o,l)=>{const c=ne.cards[o.c],h=this.myTurn&&c.cost<=n&&!this.busy,d=(l-a)*4,u=Math.abs(l-a)*Math.abs(l-a)*3;return`<div class="hc${h?" ok":""}${this.cardSel===l?" sel":""}" data-k="${l}" style="--r:${d}deg;--y:${u};--z:${l};--x:${l-a}">${E_(o.c,{lv:o.lv})}</div>`}).join(""),i.style.setProperty("--n",s),oo(".hc",i).forEach(o=>o.onclick=()=>this.tapCard(+o.dataset.k)),this.renderPeek()}renderPeek(){const t=te("#bPeek",this.el),e=this.cardSel,n=this.me.hand?.[e];if(e<0||!n){t.classList.remove("on"),t.innerHTML="";return}const i=ne.cards[n.c],s=this.myTurn&&i.cost<=this.me.mana;t.innerHTML=`<div class="pk-card">${Pi(n.c,{lv:n.lv})}</div>
      <div class="pk-act"><button class="btn dim" data-a="x">${V("close")}</button>
      ${this.myTurn?`<button class="btn ${s?"gold":"dim"}" data-a="play" ${s?"":"disabled"}>${V(s?"play_card":"not_enough_mana")}</button>`:""}</div>`,t.classList.add("on"),t.onclick=o=>{o.target===t&&(this.cardSel=-1,this.renderHand())},te('[data-a="x"]',t).onclick=()=>{this.cardSel=-1,zt.tap(),this.renderHand()};const a=te('[data-a="play"]',t);a&&(a.onclick=()=>this.playCard(e))}renderBtns(){const t=this.me,e=this.v,n=te("#bActL",this.el),i=te("#bAct",this.el),s=te("#bRe",this.el);if(s.style.display=this.myTurn&&e.phase==="roll"&&this.thrown&&t.rr>0?"":"none",s.disabled=this.busy,te("b",s).textContent=t.rr,s.classList.toggle("one",this.sel>=0),i.className="b3-act",queueMicrotask(()=>{const o=n.textContent.length;i.style.setProperty("--fs",o<=8?46:o<=10?37:o<=13?32:27)}),e.over){n.textContent="",i.disabled=!0;return}if(!this.myTurn){const o=e.f[e.turn];n.textContent=o?.team===t.team?V("ally_turn"):V("enemy_turn"),i.disabled=!0,i.classList.add("waiting");return}if(i.disabled=this.busy,e.phase==="roll"&&!this.thrown){n.textContent=V("tap_throw");return}if(e.phase==="roll"){n.textContent=V("commit");return}n.textContent=V("end_turn"),i.classList.add("end")}mainAction(){const t=this.v;if(!(!this.myTurn||this.busy||t.over))return t.phase==="roll"&&!this.thrown?this.autoThrow():t.phase==="roll"?this.commit():this.endTurn()}tick(){const t=this.v,e=te("#bTimer",this.el);if(!t||t.over||!t.dl){e.textContent="";return}const n=t.f[t.turn];if(!n||n.kind!=="human"){e.textContent="";return}const i=Math.max(0,Math.round(t.dl-Date.now()/1e3+this.skew));e.textContent=i>0?`⌛ ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`:"",e.classList.toggle("low",i<=10)}get skew(){return this._skew??0}bindTray(){const t=te("#bTray",this.el);let e=!1;t.addEventListener("pointerdown",i=>{this.canThrow()&&(e=!0,t.setPointerCapture(i.pointerId),this.D3.grab(i.clientX,i.clientY),zt.dice(),te("#bHint",this.el).style.display="none")}),t.addEventListener("pointermove",i=>{e&&this.D3.move(i.clientX,i.clientY)});const n=()=>{if(!e)return;e=!1,this.D3.release()&&this.landed()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}canThrow(){return this.myTurn&&this.v.phase==="roll"&&!this.thrown&&!this.busy&&this.D3.mode!=="fly"}autoThrow(){this.canThrow()&&(zt.dice(),te("#bHint",this.el).style.display="none",this.D3.throwAuto()&&this.landed())}async landed(){this.busy=!0,this.renderBtns(),this.D3.setResult(this.me.dice),await this.D3.done(),this.thrown=!0,this.thrownTurn=this.turnKey(),this.autoSlots(),await this.flyTokens(),this.busy=!1,this.render(),this.tip(2)}turnKey(){return this.v.round+":"+this.v.turn}autoSlots(){const t=this.me.dice,e=[0,1,2].sort((i,s)=>t[s]-t[i]),n=this.fd(this.me.i).hp<this.me.mx*.35;this.slots=n?[e[1],e[0],e[2]]:[e[0],e[2],e[1]]}async flyTokens(){const t=te("#bTray",this.el).getBoundingClientRect(),e=this.D3.screenPos(),n=[];this.slots.forEach((i,s)=>{const a=te(`.tok[data-s="${s}"]`,this.el).getBoundingClientRect(),o=document.createElement("div");o.className="flytok",o.innerHTML=Xl(this.me.dice[i]),document.body.appendChild(o);const l=a.width;_e.set(o,{left:t.left+e[i].x-l/2,top:t.top+e[i].y-l/2,width:l,height:l,rotation:-20+Math.random()*40}),n.push(_e.to(o,{left:a.left,top:a.top,rotation:0,duration:.45,delay:.08*s,ease:"power3.inOut",onComplete:()=>o.remove()}))}),await on(600)}tapToken(t){if(!(!this.myTurn||this.v.phase!=="roll"||!this.thrown||this.busy)){if(zt.tap(),this.sel<0)this.sel=t;else if(this.sel===t)this.sel=-1;else{const e=this.slots[this.sel];this.slots[this.sel]=this.slots[t],this.slots[t]=e,this.sel=-1,Sn()}this.renderZone(),this.renderBtns()}}async send(t,e={}){this.busy=!0,this.renderBtns(),this.renderHand();try{const n=await Ht("battle/act",{bid:this.bid,op:t,tgt:this.tgt,...e});await this.apply(n)}catch(n){ke(n);try{await this.apply(await Ht("battle/get",{bid:this.bid,seq:-9}))}catch{}}this.busy=!1,this.alive&&this.render(),this.after()}async reroll(){if(this.me.rr<=0)return;const t=[!0,!0,!0];this.sel>=0?t[this.slots[this.sel]]=!1:t.fill(!1),this.sel=-1,this.busy=!0,this.renderBtns();let e;try{e=await Ht("battle/act",{bid:this.bid,op:"reroll",keep:t})}catch(n){return this.busy=!1,this.render(),ke(n)}zt.dice(),this.lastE=e.e,this.v=e,this.D=JSON.parse(JSON.stringify(e.f)),this.D3.throwAuto()&&(this.D3.setResult(e.f[e.me].dice),await this.D3.done()),await this.flyTokens(),this.busy=!1,this.render()}commit(){zt.tap(),Sn("medium"),this.send("commit",{slots:{a:this.slots[0],d:this.slots[1],r:this.slots[2]}}),this.tip(3)}tapCard(t){zt.tap(),this.cardSel=this.cardSel===t?-1:t,this.renderHand()}playCard(t){if(!this.me.hand[t])return;this.cardSel=-1;const n=te(`.hc[data-k="${t}"]`,this.el);n&&_e.to(n,{y:-160,scale:1.25,opacity:0,duration:.3}),Sn("medium"),this.send("play",{k:t})}endTurn(){zt.tap(),this.cardSel=-1,this.tip(0),this.send("end")}surrender(){if(this.v.over)return;const t=document.createElement("div");t.className="ov confirm",t.innerHTML=`<div class="sh"><h2>${V("surrender_q")}</h2><div class="row"><button class="btn dim" data-n>${V("no")}</button><button class="btn red" data-y>${V("yes")}</button></div></div>`,document.body.appendChild(t),t.onclick=e=>{(e.target===t||e.target.closest("[data-n]"))&&t.remove()},te("[data-y]",t).onclick=()=>{t.remove(),this.send("surrender")}}async apply(t){if(!this.alive)return;this._skew=t.now-Date.now()/1e3;const e=(t.ev||[]).filter(i=>i.e>this.lastE),n=this.turnKey();this.v={...this.v,f:this.v.f.map(i=>({...i,...t.f[i.i]||{}}))};for(const i of e){if(!this.alive)return;await this.play(i,t)}this.lastE=t.e,this.v=t,this.D=JSON.parse(JSON.stringify(t.f)),(this.thrownTurn!==this.turnKey()||t.phase!=="roll")&&(this.thrown=!1),this.turnKey()!==n&&this.myTurn&&this.turnBanner(V("your_turn")),this.render(),t.over&&this.finish(t)}async after(){for(;this.alive&&!this.v.over&&!this.myTurn;)try{const t=await Ht("battle/get",{bid:this.bid,seq:this.v.seq});if(!this.alive)return;await this.apply(t)}catch{await on(1500)}this.alive&&this.myTurn&&this.v.phase==="roll"&&!this.thrown&&this.tip(1)}fEl(t){return this.el.querySelector(`.foe3[data-i="${t}"], .ally3[data-i="${t}"]`)||(t===this.v.me?te("#bMe",this.el):null)}float(t,e,n){const i=this.fEl(t);if(!i)return;const s=i.getBoundingClientRect(),a=document.createElement("div");a.className="fnum "+n,a.textContent=e,document.body.appendChild(a),_e.set(a,{left:s.left+s.width/2,top:s.top+s.height*(t===this.v.me?.1:.4)}),_e.fromTo(a,{y:0,scale:.6,opacity:0},{y:-50,scale:1,opacity:1,duration:.35,ease:"back.out(2)"}),_e.to(a,{opacity:0,y:-80,delay:.7,duration:.35,onComplete:()=>a.remove()})}shake(t,e=1){const n=this.fEl(t);n&&(_e.fromTo(n,{x:0},{x:0,duration:.4,ease:"none",keyframes:{x:[0,-8*e,7*e,-5*e,3*e,0]}}),n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit"))}lunge(t){const e=this.fEl(t);if(!e)return;const n=this.D[t].team!==this.me.team;_e.fromTo(e,{y:0,scale:1},{y:n?26:-18,scale:1.06,duration:.16,yoyo:!0,repeat:1,ease:"power2.in"})}showPlayed(t,e,n){const i=document.createElement("div");i.className="played",i.innerHTML=`<small>${kn(this.fighterName(this.v.f[t]))} ${V("opp_played")}</small>${Pi(e,{lv:n})}`,this.el.appendChild(i),_e.fromTo(i,{scale:.5,opacity:0,y:-40},{scale:1,opacity:1,y:0,duration:.3,ease:"back.out(1.7)"}),_e.to(i,{opacity:0,scale:.8,delay:1.1,duration:.25,onComplete:()=>i.remove()})}async play(t,e){const n=this.D,i=this.v.me;switch(t.t){case"turn":{t.i!==i&&(this.v.turn=t.i,this.renderFoes(),this.renderBtns()),await on(t.i===i?50:250);break}case"roll":{t.i!==i&&(n[t.i].dice=t.dice,this.renderFoes(),zt.dice(),await on(450));break}case"commit":{t.i===i?t.fate&&(this.turnBanner(V("fate"),"fate"),zt.big()):(this.lunge(t.i),await on(200));break}case"card":{t.i!==i?(this.showPlayed(t.i,t.c,t.lv),zt.hop(),await on(900)):(zt.hop(),await on(150)),n[t.i].mana=t.mana;break}case"intent":{this.lunge(t.i),await on(220);break}case"dmg":case"poison":case"self":{const s=n[t.d];s.hp=t.hp,s.arm=t.arm,(t.n||t.bl)&&(t.t==="dmg"?(zt.boom(),t.d===i&&Sn("heavy")):zt.fail(),this.shake(t.d,t.n>10?1.6:1),t.bl&&this.float(t.d,"🛡"+t.bl,"bl"),t.n&&setTimeout(()=>this.float(t.d,"-"+t.n,t.t==="poison"?"po":"dm"),t.bl?180:0),t.d===i&&t.n&&(this.el.classList.remove("hurt"),this.el.offsetWidth,this.el.classList.add("hurt"))),this.renderFoes(),this.renderMe(),await on(380);break}case"heal":{n[t.d].hp=t.hp,this.float(t.d,"+"+t.n,"he"),zt.build(),this.renderFoes(),this.renderMe(),await on(300);break}case"arm":{n[t.d].arm=t.arm,this.float(t.d,"+"+t.n+"🛡","bl"),zt.shield(),this.renderFoes(),this.renderMe(),await on(260);break}case"st":{n[t.d].st={...n[t.d].st||{}},t.k==="cleanse"?(delete n[t.d].st.poison,delete n[t.d].st.weak):n[t.d].st[t.k]=t.n,this.float(t.d,V("st_"+t.k)||"✦","st"),this.renderFoes(),this.renderMe(),await on(260);break}case"mana":{n[t.i].mana=t.n,t.i===i&&(this.me.mana=t.n,this.renderMe(),this.manaPop());break}case"die":{const s=this.fEl(t.d);s&&(s.classList.add("dying"),zt.boom()),await on(500);break}}}manaPop(){const t=te("#bMe .m3-mana",this.el);t&&_e.fromTo(t,{scale:1.4},{scale:1,duration:.35,ease:"back.out(3)"})}turnBanner(t,e=""){const n=te("#bTurn",this.el);n.className="b-turn on "+e,n.textContent=t,_e.fromTo(n,{scale:.7,opacity:0},{scale:1,opacity:1,duration:.3,ease:"back.out(2)"}),_e.to(n,{opacity:0,delay:1,duration:.3,onComplete:()=>n.className="b-turn"})}tip(t){const e=te("#bTip",this.el);if(!t||_t.st.tut>=4){e.classList.remove("on");return}t<=_t.st.tut||(e.innerHTML=`<p>${V("tut"+t)}</p><button>${V("ok")}</button>`,e.classList.add("on"),te("button",e).onclick=()=>{e.classList.remove("on"),_t.st.tut=t,Ht("tut",{t}).catch(()=>{})})}finish(t){if(this.done)return;this.done=!0;const e=t.over.win===this.me.team;setTimeout(async()=>{let n=t.rw;for(let _=0;!n&&_<4;_++){await on(500);try{n=(await Ht("battle/get",{bid:this.bid,seq:-9})).rw}catch{}}n=n||{};let i=_t.st;try{i=await Ht("state"),pn(i)}catch{}e?zt.big():zt.fail(),Sn(e?"heavy":"light");const s=ne.ranks,a=i.rank,o=s[a+1],l=s[a][0],c=o?Math.max(0,Math.min(100,(i.rating-l)/(o[0]-l)*100)):100,h=n.got?.[0],d=Cn()==="ru",u=document.createElement("div");u.className="result "+(e?"win":"lose"),u.innerHTML=`<div class="rs-rays"></div><div class="rs-in">
        ${e&&d?`<img class="rs-title" src="${Oe("title_win_ru.png")}">`:`<small class="rs-over">${V("match_over")}</small><h1>${V(e?"victory":"defeat")}</h1><p class="rs-sub">${V(e?"win_sub":"lose_sub")}</p>`}
        ${t.mode==="boss"&&n.dmg!=null?`<p class="rs-sub">${V("boss_hp")}: −${n.dmg}</p>`:""}
        <div class="rs-ph"><i>◆</i>${V(e?"win_rewards":"rewards")}<i>◆</i></div>
        <div class="rs-pan">
          <div class="rp gold"><img src="${Oe("rw_gold.png")}"><b>+${n.gold||0}</b><small>${V("gold")}</small></div>
          <div class="rp xp"><img src="${Oe("rw_xp.png")}"><b>+${n.xp||0}</b><small>${V("xp")}</small></div>
        </div>
        ${e&&i.streak>1?`<p class="rs-streak">🔥 ${V("streak")}: ×${i.streak}</p>`:""}
        ${h?`<div class="rs-new">${d?`<img class="rs-ribbon" src="${Oe("ribbon_newcard_ru.png")}">`:`<div class="ribbon">${V("new_card")}</div>`}<div class="rs-card">${Pi(h,{lv:i.cards[h]?.lv})}</div></div>`:""}
        ${n.rating!=null?`<div class="rs-rank"><div class="rr-l"><i class="rk big rk${a}"></i><small>${ne.ranks[a][2]}</small></div>
          <div class="rr-m"><b>${i.rating}</b><small>${V("pts")}</small><span class="rr-d ${n.rating>=0?"up":"dn"}">${n.rating>=0?"+":""}${n.rating}</span>
          <div class="pbar"><i style="width:${c}%"></i></div>${o?`<small class="rr-to">${V("to_rank",{r:o[2],n:o[0]-i.rating})}</small>`:""}</div>
          ${o?`<div class="rr-l dim"><i class="rk big rk${a+1}"></i><small>${o[2]}</small></div>`:""}</div>`:""}
        <div class="rs-btns"><button class="imgbtn" id="rsAgain"><img src="${Oe("btn_again"+(d?"_ru":"")+".png")}">${d?"":`<b class="ib-r">${V("again")}</b>`}</button><button class="imgbtn" id="rsOk"><img src="${Oe("btn_menu"+(d?"_ru":"")+".png")}">${d?"":`<b class="ib-r">${V("to_menu")}</b>`}</button></div></div>`,document.body.appendChild(u),_e.fromTo(te("h1",u),{scale:2.2,opacity:0},{scale:1,opacity:1,duration:.55,ease:"back.out(1.6)"}),_e.fromTo(oo(".rs-in > *:not(h1)",u),{y:20,opacity:0},{y:0,opacity:1,duration:.35,stagger:.07,delay:.25});const f=_=>{u.remove(),this.destroy(),this.onEnd&&this.onEnd(t,_)};te("#rsOk",u).onclick=()=>f(!1),te("#rsAgain",u).onclick=()=>f(!0)},700)}}const Up="9";window.__AV=Up;const Ke=window.Telegram?.WebApp,vt=(r,t=document)=>t.querySelector(r),Be=(r,t=document)=>[...t.querySelectorAll(r)],kd=new URLSearchParams(location.search),lo=Ke?.initDataUnsafe?.start_param||"",_t={st:null,tab:"home",deckEdit:null,filter:{s:"",r:"",q:""},ctab:"col",stab:"pass"};function xw(){if(Ke?.initData)return{init:Ke.initData};let r="";try{r=localStorage.getItem("ks_g")||""}catch{}return{g:r}}async function Ht(r,t={}){const e=await fetch("/api/"+r,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...xw(),...t})});if(e.status===401&&!Ke?.initData)return await Qc(),Ht(r,t);const n=await e.json().catch(()=>({}));if(!e.ok){const i=new Error(n.detail||"err");throw i.code=n.detail,i}return n}async function Qc(){const t=await(await fetch("/api/guest",{method:"POST"})).json();try{localStorage.setItem("ks_g",t.g)}catch{}}function pn(r){r&&(_t.st=r,ba())}function _n(r){const t=vt("#toast");t.textContent=r,t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),2200)}function ke(r){const t={energy:V("no_energy"),money:V("no_money"),guest:V("guest_buy")}[r?.code];_n(t||V("err"))}const Sn=r=>{try{Ke?.HapticFeedback?.impactOccurred(r||"light")}catch{}},Dr=r=>(r=+r||0,r>=1e6?(r/1e6).toFixed(1).replace(".0","")+"M":r>=1e4?(r/1e3).toFixed(1).replace(".0","")+"K":""+r),Yn={gold:'<i class="ico gold"></i>',gems:'<i class="ico gem"></i>',energy:'<i class="ico en"></i>',xp:'<i class="ico xp"></i>'},Vd=r=>ne.ranks?.[r]?.[2]||"",Oe=r=>ui("ui2/"+r),cr=r=>ui("ui3/"+r);function ba(){const r=_t.st;if(!r)return;const t=Math.max(2,Math.min(100,(r.xp-r.xp0)/Math.max(1,r.xp1-r.xp0)*100));vt("#hdr").innerHTML=`
    <button class="h3-ava" id="bMe"><img class="h3-pic" src="${Zi(r.ava)}" onerror="this.remove()"><img class="h3-frame" src="${cr("avaframe.png")}"><b class="h3-lv">${r.lvl}</b></button>
    <b class="h3-name">${kn(r.name)}</b>
    <span class="h3-xp"><i style="width:calc(${t*2.28} * var(--v))"></i><img src="${cr("xpbar.webp")}"></span>
    <button class="h3-pill gold" data-go="shop"><img src="${cr("pill_gold.webp")}"><b>${Dr(r.gold)}</b></button>
    <button class="h3-pill gem" data-go="gems"><img src="${cr("pill_gem.webp")}"><b>${Dr(r.gems)}</b></button>
    <button class="h3-pill en" id="bEn"><img src="${cr("pill_en.webp")}"><b>${r.energy}</b></button>`,vt("#bMe").onclick=()=>{zt.tap(),ze("top")},Be("#hdr [data-go]").forEach(s=>s.onclick=()=>{zt.tap(),_t.stab="shop",ze("shop"),s.dataset.go==="gems"&&setTimeout(()=>vt("#gemsBlock")?.scrollIntoView({behavior:"smooth"}),80)}),vt("#bEn").onclick=()=>_n(r.energy>=r.emax?`${V("energy")}: ${r.energy}/${r.emax}`:`${V("energy")}: ${r.energy}/${r.emax} · ${V("next_energy")} ${Math.floor(r.enext/60)}:${String(r.enext%60).padStart(2,"0")}`),Be("#tabs [data-t]").forEach(s=>s.classList.toggle("on",s.dataset.t===_t.tab));const e=(s,a)=>{const o=vt(`#tabs [data-t="${s}"] .dot`);o&&(o.style.display=a?"block":"none")},n=r.pass,i=Array.from({length:n.lv},(s,a)=>a+1).some(s=>!n.f.includes(s)||n.prem&&!n.p.includes(s));e("shop",i||!r.shop.bought.includes("free")),e("cards",(r.new||[]).length),e("top",r.mail||r.daily.can),document.body.classList.toggle("lang-ru",Cn()==="ru")}const kn=r=>(r??"").toString().replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function ze(r){_t.tab=r,vt("#app").className="pg-"+r,Be("#tabs button").forEach(e=>e.classList.toggle("on",e.dataset.t===r));const t=vt("#main");t.scrollTop=0,{home:Mw,cards:aa,shop:Vp,top:Wp}[r](),_e.fromTo("#main > *",{opacity:0,y:8},{opacity:1,y:0,duration:.25,stagger:.03,clearProps:"all"})}const ea=r=>"/art/r/"+r+"?v="+Up,yw=(r,t,e,n,i)=>`left:calc(${r} * var(--u));top:calc(${t-i} * var(--u));width:calc(${e} * var(--u));height:calc(${n} * var(--u))`;function Uo(){const r=new Date,t=new Date(r);t.setHours(24,0,0,0);const e=Math.max(0,Math.floor((t-r)/1e3)),n=i=>String(i).padStart(2,"0");return`${n(Math.floor(e/3600))}:${n(Math.floor(e/60)%60)}:${n(e%60)}`}const Hd=r=>String(Math.round(+r||0)).replace(/\B(?=(\d{3})+(?!\d))/g," ");function Mw(){const r=_t.st,t=r.boss,e=Math.max(0,Math.min(1,(r.xp-r.xp0)/Math.max(1,r.xp1-r.xp0))),n=(c,h,d,u,f,_,g,m)=>{const[p,...v]=(m||"button").split(" ");return`<${p} ${v.join(" ")} class="${_}" style="${yw(h,d,u,f,c)}">${g||""}</${p}>`},i=(...c)=>n(0,...c),s=(...c)=>n(1080,...c),a=(c,h,d,u,f,_)=>`<button class="${f}" style="left:calc(${c} * var(--u));top:calc(var(--at) + ${(h-200)/1060} * var(--ah));width:calc(${d} * var(--u));height:calc(${u} * var(--u))">${_}</button>`,o=!r.shop.bought.includes("free");vt("#main").innerHTML=`<section class="r1">
    <div class="r1-mid"><img class="r1-art" src="${ea("home_art.webp")}" alt="">
      ${a(1016,574,130,142,"r1-ab r1-mail",`<img src="${ea("home_mail.webp")}" alt="">${r.mail?`<em>${r.mail>9?"9+":r.mail}</em>`:""}`)}
      ${a(1016,728,130,122,"r1-ab r1-gift",`<img src="${ea("home_gift.webp")}" alt="">${o?'<i class="r1-gdot"></i>':""}`)}
    </div>
    <div class="r1-top"><img class="r1-bg" src="${ea("home_top.webp")}" alt="">
      ${i(33,38,124,124,"r1-ava",`<img src="${Zi(r.ava)}" onerror="this.parentNode.remove()" alt="">`,"span")}
      ${i(205,50,258,52,"r1-name",kn(r.name),"b")}
      ${i(470,55,90,42,"r1-vip",`VIP ${r.vip||0}`,"b")}
      ${i(211,118,Math.max(6,345*e),16,"r1-xpf","","i")}
      ${i(206,146,180,38,"r1-lv",`Ур. ${r.lvl}`,"b")}
      ${i(300,146,258,38,"r1-xpt",`${Hd(r.xp-r.xp0)} / ${Hd(r.xp1-r.xp0)} XP`,"b")}
      ${i(700,46,104,68,"r1-num",Dr(r.gold),"b")}
      ${i(960,46,104,68,"r1-num",Dr(r.gems),"b")}
      ${i(700,137,104,55,"r1-num",`${r.energy}/${r.emax}`,"b")}
      ${i(0,0,192,200,"r1-hit","",'button id="hMe"')}
      ${i(618,40,250,80,"r1-hit","",'button data-sh="gold"')}
      ${i(880,40,252,80,"r1-hit","",'button data-sh="gems"')}
      ${i(618,132,186,64,"r1-hit","",'button id="hEn"')}
      ${i(804,132,62,64,"r1-hit","",'button data-sh="gold"')}
      ${i(1030,128,100,80,"r1-hit","",'button id="hSet"')}
    </div>
    <div class="r1-bot"><img class="r1-bg" src="${ea("home_bot.webp")}" alt="">
      ${s(650,1175,482,137,"r1-hit","",'button id="hEv"')}
      ${s(968,1270,150,38,"r1-tm",Uo(),'b id="hTm"')}
      ${s(120,1360,915,200,"r1-hit","",'button id="hPlay"')}
      ${s(37,1650,523,194,"r1-hit","",'button data-m="duel"')}
      ${s(420,1664,120,36,"r1-rt",r.rating,"b")}
      ${s(586,1650,529,194,"r1-hit","",'button data-m="team"')}
      ${s(37,1865,523,189,"r1-hit","",'button data-m="boss"')}
      ${s(586,1865,529,189,"r1-hit","",'button data-m="quick"')}
      ${s(31,2096,1095,130,"r1-hit","",'button id="hDaily"')}
      ${r.daily.can?s(1048,2122,34,34,"r1-dot","","i"):s(843,2132,236,73,"r1-off","","i")}
      ${s(30,2250,200,204,"r1-hit","",'button data-nav="home"')}
      ${s(240,2250,220,204,"r1-hit","",'button data-nav="cards"')}
      ${s(486,2236,180,218,"r1-hit","",'button id="hNavPlay"')}
      ${s(710,2250,200,204,"r1-hit","",'button data-nav="shop"')}
      ${s(928,2250,200,204,"r1-hit","",'button data-nav="top"')}
      ${bw()?s(835,2310,30,30,"r1-dot","","i"):""}
    </div>
  </section>`;const l=(c,h)=>Be(c).forEach(d=>d.onclick=u=>{zt.tap(),Sn(),h(d,u)});l("#hMe",()=>ze("top")),l("[data-sh]",c=>{_t.stab="shop",ze("shop"),c.dataset.sh==="gems"&&setTimeout(()=>vt("#gemsBlock")?.scrollIntoView({behavior:"smooth"}),80)}),l("#hEn",()=>_n(r.energy>=r.emax?`${V("energy")}: ${r.energy}/${r.emax}`:`${V("energy")}: ${r.energy}/${r.emax} · ${V("next_energy")} ${Math.floor(r.enext/60)}:${String(r.enext%60).padStart(2,"0")}`)),l("#hSet",()=>Bp()),l(".r1-mail",()=>zp()),l(".r1-gift",()=>{_t.stab="shop",ze("shop")}),l("#hEv",()=>Nr()),l("#hPlay",()=>r.active?Fo(r.active):eh()),l("#hNavPlay",()=>r.active?Fo(r.active):Ls("quick")),l("#hDaily",()=>Op()),l("[data-nav]",c=>{c.dataset.nav==="cards"&&(_t.ctab="col"),c.dataset.nav!=="home"&&ze(c.dataset.nav)}),l("[data-m]",c=>{const h=c.dataset.m;if(h==="duel")return eh();if(h==="team")return Oo();if(h==="boss")return t.dead?_n(V("boss_dead")):Ls("boss");if(h==="quick")return Ls("quick")}),clearInterval(_t.hT),_t.hT=setInterval(()=>{const c=vt("#hTm");c?c.textContent=Uo():clearInterval(_t.hT)},1e3)}function bw(){const r=_t.st,t=r.pass;return Array.from({length:t.lv},(e,n)=>n+1).some(e=>!t.f.includes(e)||t.prem&&!t.p.includes(e))||!r.shop.bought.includes("free")}async function Ls(r){try{Sn("medium");const t=await Ht("battle/start",{mode:r});Yo(t.bid,t.b,jo)}catch(t){ke(t)}}async function Fo(r){try{const t=await Ht("battle/get",{bid:r,seq:-9});Yo(r,t,jo)}catch(t){ke(t),kh()}}async function jo(r,t){if(await kh(),r?.mode==="maze"&&_t.st.maze)return Nr();if(!t)return;const e=r?.mode;if(e==="duel")return eh();if(e==="team")return Oo();if(e==="maze")return Nr();Ls(e==="boss"&&!_t.st.boss.dead&&_t.st.boss.tries<3?"boss":"quick")}async function kh(){try{pn(await Ht("state")),_t.tab&&ze(_t.tab)}catch{}}function as(r,t=""){const e=document.createElement("div");e.className="ov "+t,e.innerHTML=`<div class="sh">${r}</div>`,document.body.appendChild(e);const n=()=>{_e.to(e,{opacity:0,duration:.18,onComplete:()=>e.remove()})};return e.addEventListener("click",i=>{(i.target===e||i.target.closest("[data-x]"))&&(zt.tap(),n())}),_e.fromTo(e.querySelector(".sh"),{y:40,opacity:0},{y:0,opacity:1,duration:.28,ease:"power3.out"}),e.close=n,e}const Ir=(r,t="")=>`<div class="sh-h"><div><h2>${r}</h2>${t?`<p>${t}</p>`:""}</div><button class="x" data-x>×</button></div>`;function Fp(r){if(!r)return"";const t=[];return r.gold&&t.push(`<span>${Yn.gold}<b>+${Dr(r.gold)}</b></span>`),r.gems&&t.push(`<span>${Yn.gems}<b>+${r.gems}</b></span>`),r.energy&&t.push(`<span>${Yn.energy}<b>+${r.energy}</b></span>`),r.xp&&t.push(`<span>${Yn.xp}<b>+${r.xp}</b></span>`),r.pack&&t.push(`<span class="pk"><img src="${ui("ui/pack_"+r.pack+".webp")}" onerror="this.remove()"><b>${V("p_"+r.pack)}</b></span>`),`<div class="rw">${t.join("")}</div>`}async function Op(){const r=_t.st,t=r.daily.n,e=r.daily.can,n=e?t%7:(t-1+7)%7,i=as(Ir(V("daily"))+`<div class="days">${ne.daily.map((s,a)=>`<div class="dd${a<n||!e&&a===n?" got":""}${e&&a===n?" now":""}">
      <small>${V("day")} ${a+1}</small>${Fp(s)}</div>`).join("")}</div>
      <button class="btn gold wide" id="bTake" ${e?"":"disabled"}>${V(e?"take":"claimed")}</button>`);vt("#bTake",i).onclick=async()=>{try{const s=await Ht("daily");pn(s.st),zt.big(),i.close(),s.got?.length?Us(s.got):_n("+"),ze(_t.tab)}catch(s){ke(s)}}}async function zp(){const r=await Ht("mail").catch(()=>({rows:[]})),t=n=>{const i=(n||"").split("|");return Cn()==="en"&&i[1]?i[1]:i[0]},e=as(Ir(V("mail"))+(r.rows.length?r.rows.map(n=>`<div class="mail${n.claimed?" done":""}">
      <div><b>${kn(t(n.title))}</b><p>${kn(t(n.text))}</p>${Fp(n.att)}</div>
      ${Object.keys(n.att||{}).length?`<button class="btn ${n.claimed?"dim":"gold"}" data-id="${n.id}" ${n.claimed?"disabled":""}>${n.claimed?V("claimed"):V("take")}</button>`:""}
    </div>`).join(""):`<p class="empty">${V("mail_empty")}</p>`));Be("[data-id]",e).forEach(n=>n.onclick=async()=>{try{const i=await Ht("mail/claim",{id:+n.dataset.id});pn(i.st),zt.coin(),n.disabled=!0,n.textContent=V("claimed"),n.className="btn dim",i.got?.length&&Us(i.got),ze(_t.tab)}catch(i){ke(i)}})}function Sw(r,t){const e=`https://t.me/share/url?url=${encodeURIComponent(r)}&text=${encodeURIComponent(t)}`;Ke?.openTelegramLink?Ke.openTelegramLink(e):navigator.share?navigator.share({url:r,text:t}).catch(()=>{}):(navigator.clipboard?.writeText(r),_n(V("copied")))}function Bp(){const r=as(Ir(V("settings"))+`
    <div class="set"><span>${V("language")}</span><div class="seg"><button data-l="ru" class="${Cn()==="ru"?"on":""}">Русский</button><button data-l="en" class="${Cn()==="en"?"on":""}">English</button></div></div>
    <div class="set"><span>${V("sound")}</span><div class="seg"><button data-s="1" class="${du()?"on":""}">${V("on")}</button><button data-s="0" class="${du()?"":"on"}">${V("off")}</button></div></div>
    <div class="set col"><span>${V("promo")}</span><div class="row"><input id="iPromo" maxlength="24" autocomplete="off"><button class="btn gold" id="bPromo">${V("apply")}</button></div></div>
    <p class="ver">v${_t.st.v}</p>`);Be("[data-l]",r).forEach(t=>t.onclick=async()=>{Bf(t.dataset.l),Ht("lang",{l:t.dataset.l}).catch(()=>{}),r.close(),$p(),ze(_t.tab)}),Be("[data-s]",r).forEach(t=>t.onclick=()=>{A_(t.dataset.s==="1"),Be("[data-s]",r).forEach(e=>e.classList.toggle("on",e===t))}),vt("#bPromo",r).onclick=async()=>{try{const t=await Ht("promo",{code:vt("#iPromo",r).value});pn(t.st),zt.big(),r.close(),t.got?.length?Us(t.got):_n("✓"),ze(_t.tab)}catch{_n(V("err"))}}}function aa(){const r=_t.st,t=r.cards,e=Object.keys(ne.cards),n=e.filter(f=>t[f]).length,i=_t.deckEdit||r.deck,s=_t.filter,a=(s.q||"").toLowerCase(),o=f=>e.filter(_=>!f||ne.cards[_].r===f).length,l=e.filter(f=>(!s.s||f[0]===s.s)&&(!s.r||ne.cards[f].r===s.r)&&(!a||Mh(f).toLowerCase().includes(a))).sort((f,_)=>!!t[_]-!!t[f]||"CREL".indexOf(ne.cards[f].r)-"CREL".indexOf(ne.cards[_].r)||ne.cards[f].cost-ne.cards[_].cost),c=f=>t[f]&&t[f].lv<5&&t[f].n-1>=ne.up_copies[t[f].lv],h=new Set(r.new||[]),d=_t.ctab==="deck";vt("#main").innerHTML=`
    <div class="ptitle"><b>${V(d?"deck":"collection_t")}</b><i></i></div>
    <p class="plaque-sub">${d?`${i.length}/12 · ${V("deck_need")}`:`${n} / ${e.length} ${V("collected")}`}</p>
    ${d?`
    <div class="cgrid deck">${i.map(f=>Pi(f,{lv:t[f]?.lv,inDeck:!0})).join("")}${Array.from({length:Math.max(0,12-i.length)},()=>'<div class="card empty"></div>').join("")}</div>
    <h3 class="sub">${V("collection")}</h3>
    <div class="cgrid">${e.filter(f=>t[f]&&!i.includes(f)).map(f=>Pi(f,{lv:t[f].lv,n:t[f].n})).join("")}</div>
    <div class="dock"><button class="btn dim" id="bBack">${V("back")}</button><button class="btn gold" id="bSaveDeck" ${_t.deckEdit&&i.length===12?"":"disabled"}>${V("save_deck")}</button></div>`:`
    <label class="search"><i></i><input id="iQ" placeholder="${V("search_ph")}" value="${kn(s.q||"")}" autocomplete="off"></label>
    <div class="chips">${["","C","R","E","L"].map(f=>`<button data-fr="${f}" class="r${f} ${s.r===f?"on":""}"><i></i>${V(f?"r_"+f:"all")}<em>${o(f)}</em></button>`).join("")}</div>
    <div class="suits"><span>${V("suits")}:</span>${["","k","b","r","s"].map(f=>`<button data-fs="${f}" class="sb${s.s===f?" on":""}"><img src="${Oe("suit_"+(f||"all")+".png")}"><small>${V(f?"s_"+f:"all")}</small></button>`).join("")}</div>
    <div class="prog"><span>${V("progress_c")}</span><div class="pbar"><i style="width:${n/e.length*100}%"></i><span class="pb-die" style="left:calc(${n/e.length*100}% - 12px)"></span></div><b>${Math.round(n/e.length*100)}%</b></div>
    <div class="cgrid">${l.map(f=>Pi(f,{lv:t[f]?.lv,n:t[f]?.n,locked:!t[f],isNew:h.has(f),inDeck:i.includes(f),up:c(f)})).join("")||'<p class="empty">—</p>'}</div>
    <div class="dock"><button class="imgbtn deckbtn" id="bDeckMode"><img src="${Oe("btn_deck"+(Cn()==="ru"?"_ru":"")+".png")}">${Cn()==="ru"?"":`<b>${V("make_deck")}</b>`}</button></div>`}`,Be("[data-fs]").forEach(f=>f.onclick=()=>{s.s=f.dataset.fs,zt.tap(),aa()}),Be("[data-fr]").forEach(f=>f.onclick=()=>{s.r=f.dataset.fr,zt.tap(),aa()});const u=vt("#iQ");if(u){let f;u.oninput=()=>{clearTimeout(f),f=setTimeout(()=>{s.q=u.value,aa();const _=vt("#iQ");_.focus(),_.setSelectionRange(99,99)},250)}}Be(".cgrid .card[data-c]").forEach(f=>f.onclick=()=>{zt.tap(),kp(f.dataset.c)}),vt("#bDeckMode")&&(vt("#bDeckMode").onclick=()=>{_t.ctab="deck",zt.tap(),ze("cards")}),vt("#bBack")&&(vt("#bBack").onclick=()=>{_t.ctab="col",_t.deckEdit=null,ze("cards")}),vt("#bSaveDeck")&&(vt("#bSaveDeck").onclick=async()=>{try{pn(await Ht("deck",{deck:_t.deckEdit})),_t.deckEdit=null,zt.build(),_n("✓"),aa()}catch(f){ke(f)}}),h.size&&!d&&Ht("seen").then(()=>{_t.st.new=[],ba()}).catch(()=>{})}function kp(r){const t=_t.st,e=t.cards[r],n=_t.deckEdit||t.deck,i=n.includes(r),s=e?.lv||1,a=e&&s<5?ne.up_copies[s]:0,o=e&&s<5?ne.up_gold[s]:0,l=as(`<button class="x float" data-x>×</button><div class="cd">${Pi(r,{lv:s,locked:!e})}</div>
    ${e?`
    <div class="cd-lv"><span>${V("level")} ${s}/5</span>${s<5?`<div class="pbar"><i style="width:${Math.min(100,(e.n-1)/a*100)}%"></i></div><small>${V("copies")}: ${e.n-1}/${a}</small>`:`<small>${V("max_lv")}</small>`}</div>
    ${s<5?`<div class="cd-next"><small>${V("level")} ${s+1}:</small> ${yh(r,s+1).map(([c,h])=>V("e_"+c,{n:h})).join(". ")}</div>`:""}
    <div class="cd-act">
      ${s<5?`<button class="btn gold" id="bUp" ${e.n-1>=a&&t.gold>=o?"":"disabled"}>${V("upgrade")} · ${Yn.gold}${o}</button>`:""}
      <button class="btn ${i?"dim":"blue"}" id="bDeck">${V(i?"remove_deck":"add_deck")}</button>
      <button class="btn dim" id="bAva">${V("make_ava")}</button>
    </div>`:`<p class="empty">${V("locked")}</p>`}`,"cardsheet");e&&(vt("#bUp")&&(vt("#bUp").onclick=async()=>{try{pn(await Ht("upgrade",{c:r})),zt.big(),Sn("heavy"),l.close(),ze("cards"),setTimeout(()=>kp(r),200)}catch(c){ke(c)}}),vt("#bDeck").onclick=()=>{const c=(_t.deckEdit||t.deck).slice();if(i)c.splice(c.indexOf(r),1);else{if(c.length>=12)return _n(V("deck_full"));c.push(r)}_t.deckEdit=c,l.close(),ze("cards")},vt("#bAva").onclick=async()=>{try{pn(await Ht("ava",{c:r})),l.close(),_n("✓")}catch(c){ke(c)}})}const ww={C:"got_c",R:"got_r",E:"got_e",L:"got_l"};function Us(r,t){if(!r?.length)return;const e=r.map((l,c)=>[l,c]).sort((l,c)=>"CREL".indexOf(ne.cards[l[0]].r)-"CREL".indexOf(ne.cards[c[0]].r)).map(l=>l[0]),n=document.createElement("div");n.className="packov",n.innerHTML=`<div class="pk-rays"></div><div class="pk-top"><div class="plaque"><span>${V("pack_open")}</span></div></div>
    <div class="pk-stage">
      ${t?`<button class="pk-box" id="pkBox">${Cn()==="ru"?`<img class="pack-art fate" src="${Oe("pack_fate.png")}">`:Tw(t)}<small>${V("tap_open")}</small></button>`:""}
      <div class="pk-reveal" id="pkRev"></div>
    </div>
    <div class="pk-bot" id="pkBot" style="opacity:0"><button class="imgbtn takeall" id="pkAll"><img src="${Oe("btn_takeall"+(Cn()==="ru"?"_ru":"")+".png")}">${Cn()==="ru"?"":`<b class="ib-d">${V("take_all")}</b>`}</button>
      <p class="pk-n">✓ ${V("cards_added",{n:r.length})}</p><p class="pk-pg" id="pkPg"></p></div>`,document.body.appendChild(n);let i=-1;const s=()=>{if(i++,i>=e.length)return a();const l=e[i],c=ne.cards[l].r,h=_t.st.cards[l],d=ne.odds?.[c];vt("#pkRev",n).innerHTML=`<h2 class="pk-h r-${c}">${V(ww[c])}</h2><p class="pk-sub">${V("r_"+c)}${d?` · ${V("chance")} ${d}%`:""}</p>
      <div class="pk-fan">${e.length>1?'<i class="fb l"></i><i class="fb r"></i>':""}<div class="pk-card r-${c}">${Pi(l,{lv:h?.lv,isNew:h?.n===1})}</div></div>`,vt("#pkPg",n).innerHTML=`${i+1} / ${e.length}${e.length>1?` · ${V("tap_next")}`:""}`,n.className="packov rr-"+c,_e.fromTo(vt(".pk-card",n),{rotationY:180,scale:.6,opacity:0},{rotationY:0,scale:1,opacity:1,duration:.6,ease:"back.out(1.4)"}),_e.fromTo(vt(".pk-h",n),{scale:1.6,opacity:0},{scale:1,opacity:1,duration:.45,delay:.15,ease:"back.out(2)"}),c==="E"||c==="L"?(zt.big(),Sn("heavy")):zt.hop()},a=()=>{_e.to(n,{opacity:0,duration:.2,onComplete:()=>n.remove()}),ba()},o=()=>{_e.to("#pkBot",{opacity:1,duration:.3}),s()};if(vt("#pkRev",n).onclick=()=>s(),vt("#pkAll",n).onclick=a,t){const l=vt("#pkBox",n);_e.fromTo(l,{scale:.6,opacity:0},{scale:1,opacity:1,duration:.5,ease:"back.out(1.7)"}),_e.to(vt(".pack-art",l),{rotation:2.5,yoyo:!0,repeat:-1,duration:.14,ease:"sine.inOut",delay:.5}),l.onclick=()=>{zt.boom(),Sn("heavy"),_e.to(l,{scale:1.5,opacity:0,duration:.35,onComplete:()=>{l.remove(),o()}})}}else o()}const Ew={small:"k8",big:"r10",epic:"s11",legend:"k12"};function Tw(r){return`<span class="pack-art p-${r}"><i class="pa-b"></i><i class="pa-b b2"></i><span class="pa-f"><img src="${ui("cards/"+Ew[r]+".webp")}" onerror="this.remove()"><b>${V("p_"+r)}</b><i class="pa-d"></i></span></span>`}function Vp(){_t.st.shop,vt("#main").innerHTML=`<div class="seg big top-tabs"><button data-st="pass" class="${_t.stab==="pass"?"on":""}"><i class="ti ti-pass"></i>${V("pass_title")}</button><button data-st="shop" class="${_t.stab==="shop"?"on":""}"><i class="ti ti-shop"></i>${V("shop")}</button></div><div id="stBody"></div>`,Be("[data-st]").forEach(t=>t.onclick=()=>{_t.stab=t.dataset.st,zt.tap(),Vp()}),_t.stab==="pass"?Gp():th()}function th(){const r=_t.st,t=r.shop,e=vt("#stBody"),n=s=>{const a=t.bought.includes(s.k),o=s.card?`<div class="of-card">${Pi(s.card,{lv:r.cards[s.card]?.lv})}<em>×${s.n}</em></div>`:s.energy?`<div class="of-ico"><i class="ico en xl"></i><b>+${s.energy}</b></div>`:`<div class="of-ico"><i class="ico chest xl"></i><b>+${s.gold}</b></div>`,l=s.cur==="free"?V("free"):`${s.cur==="gold"?Yn.gold:Yn.gems}${s.price}`;return`<button class="offer${a?" done":""}${s.cur==="free"?" free":""}" data-of="${s.k}" ${a?"disabled":""}>${o}<span class="pr">${a?V("bought"):l}</span></button>`},i={small:"",big:"tag_hit",epic:"tag_epic",legend:"tag_best"};e.innerHTML=`
    <div class="sec-h"><i class="ico chest"></i><span>${V("packs")}</span></div>
    <div class="packs">${Object.entries(ne.packs).map(([s,a])=>`<button class="pack p-${s}" data-p="${s}">${i[s]?`<em class="ptag">${V(i[s])}</em>`:""}
      <img class="pk-img2" src="${Oe("pack_"+s+".png")}"><span class="pk-tx"><b>${V("p_"+s)}</b><small>${V("p_"+s+"_d")}</small><span class="pr ${a.cur}">${a.cur==="gold"?Yn.gold:Yn.gems}${a.price}</span></span></button>`).join("")}</div>
    <div class="sec-h"><i class="ico clock"></i><span>${V("daily_offers")}</span><em><i class="ico clock"></i><b id="shT">${Uo()}</b></em></div>
    <div class="offers">${t.offers.map(n).join("")}</div>
    <div class="sec-h" id="gemsBlock"><i class="ico gem"></i><span>${V("gems_for_stars")}</span></div>
    <div class="gemsrow">${Object.entries(ne.stars).filter(([s])=>s!=="pass").map(([s,a])=>`<button class="gpack${a.best?" best":""}" data-sk="${s}">
      ${a.best?`<em>${V("best")}</em>`:""}<i class="ico gem xl g${s}"></i><b>${a.gems}</b><span class="pr"><i class="ico star"></i>${a.stars}</span></button>`).join("")}</div>`,clearInterval(_t.shT),_t.shT=setInterval(()=>{const s=vt("#shT");s?s.textContent=Uo():clearInterval(_t.shT)},1e3),Be("[data-p]").forEach(s=>s.onclick=async()=>{const a=s.dataset.p,o=ne.packs[a];if(r[o.cur]<o.price)return _n(V("no_money"));try{const l=await Ht("pack",{p:a});pn(l.st),Us(l.got,a),th()}catch(l){ke(l)}}),Be("[data-of]").forEach(s=>s.onclick=async()=>{try{const a=await Ht("shop",{k:s.dataset.of});pn(a.st),zt.coin(),a.got?.length&&Us(a.got),th()}catch(a){ke(a)}}),Be("[data-sk]").forEach(s=>s.onclick=()=>Hp(s.dataset.sk))}async function Hp(r){if(!Ke?.initData)return _n(V("guest_buy"));try{const t=await Ht("buy",{item:r});Ke.openInvoice(t.url,async e=>{if(e==="paid"){zt.big();for(let n=0;n<6;n++)await new Promise(i=>setTimeout(i,1200)),await kh()}})}catch(t){ke(t)}}function Gp(){const r=_t.st,t=r.pass,e=ne.pass,n=vt("#stBody"),i=Cn()==="ru",s=t.lv>=e.lv?e.xp:t.xp-t.lv*e.xp,a=u=>u.pack?`<img class="pi-pack" src="${Oe("pack_"+u.pack+".png")}">`:u.gems?`<img src="${Oe("gem_on.png")}">`:`<img src="${Oe("rw_gold.png")}">`,o=u=>u.pack?V("p_"+u.pack):u.gems?`${u.gems} ${V("gems").toLowerCase()}`:`${Dr(u.gold)} ${V("gold").toLowerCase()}`,l=(u,f,_)=>{const g=(_?t.p:t.f).includes(f),m=f<=t.lv,p=_&&!t.prem,v=m&&!g&&!p;return Math.max(1,t.lv),`<button class="pc${g?" got":""}${v?" can":""}${p?" lock":""}${_?" prem":""}" data-lv="${f}" data-pr="${_?1:0}" ${v?"":"disabled"}>
      <span class="pc-i">${a(u)}</span><b>${o(u)}</b>${g?'<i class="ck"></i>':p?'<i class="lk"></i>':""}${v?`<em>${V("claim")}</em>`:""}</button>`},c=Math.max(1,Math.ceil((new Date(Date.UTC(new Date().getUTCFullYear(),new Date().getUTCMonth()+1,1))-Date.now())/864e5));n.innerHTML=`
    <section class="season2"><img src="${Oe("season_banner.webp")}"><span class="sz-chip"><i class="ico clock"></i>${V("days_left",{n:c})}</span></section>
    <div class="pl-row"><span>${V("pass_level")}:</span><b class="pl-n">${t.lv}</b><div class="pbar"><i style="width:${s/e.xp*100}%"></i><span>${t.lv>=e.lv?"MAX":`${s} / ${e.xp} XP`}</span></div></div>
    <div class="ptrack2">
      <div class="pt-lbls"><span class="lb"><img src="${Oe("lbl_free_ru.png")}">${i?"":`<b>${V("pass_free")}</b>`}</span><span class="lb"><img src="${Oe("lbl_prem_ru.png")}">${i?"":`<b>${V("pass_prem")}</b>`}</span></div>
      <div class="pt-scroll">${e.f.map((u,f)=>`<div class="pt-col${f+1<=t.lv?" reached":""}${f+1===Math.max(1,t.lv)?" here":""}"><span class="pt-n"><b>${f+1}</b></span>${l(u,f+1,0)}${l(e.p[f],f+1,1)}</div>`).join("")}</div>
    </div>
    ${t.prem?`<div class="prem-on"><i class="ico crown"></i>${V("prem_active")}</div>`:`<button class="prem2" id="bPrem"><img src="${Oe("prem_icon.png")}"><span class="grow"><b>${V("prem_title")}</b><small>${V("prem_d")}</small></span><span class="btn gold sm">${V("activate")} <i class="ico star"></i>${ne.stars.pass.stars}</span></button>`}`,vt("#bPrem")&&(vt("#bPrem").onclick=()=>Hp("pass")),Be(".pc[data-lv]").forEach(u=>u.onclick=async()=>{try{const f=await Ht("pass/claim",{lv:+u.dataset.lv,prem:+u.dataset.pr});pn(f.st),zt.coin(),f.got?.length&&Us(f.got,f.rw.pack),Gp()}catch(f){ke(f)}});const h=vt(".pt-scroll"),d=vt(".pc.can")||vt(".pt-col.here");h&&d&&t.lv>2&&(h.scrollLeft=Math.max(0,(d.closest(".pt-col")||d).offsetLeft-60))}let co="all";async function Wp(){const r=_t.st,t=r.wins+r.losses?Math.round(r.wins/(r.wins+r.losses)*100):0;vt("#main").innerHTML=`<div class="ptitle"><b>${V("profile")}</b><i></i></div>
    <div class="prof2"><span class="h-ava big"><img class="h-pic" src="${Zi(r.ava)}" onerror="this.remove()"><img class="h-frame" src="${Oe("avaframe.png")}"></span>
      <div class="grow"><b>${kn(r.name)}</b><small><i class="rk rk${r.rank}"></i>${Vd(r.rank)} · ${r.rating}</small></div></div>
    <div class="pact"><button id="pMail">${V("mail")}${r.mail?`<em>${r.mail}</em>`:""}</button><button id="pDaily">${V("daily")}${r.daily.can?'<i class="rdot"></i>':""}</button><button id="pMaze">${V("maze")}</button><button id="bSet2">${V("settings")}</button></div>
    <div class="stats"><div><b>${r.lvl}</b><small>${V("level")}</small></div><div><b>${r.wins}</b><small>${V("victory")}</small></div><div><b>${t}%</b><small>WR</small></div><div><b>${Object.keys(r.cards).length}/45</b><small>${V("cards")}</small></div></div>
    <div class="ptitle sm"><b>${V("top")}</b><i></i></div><div class="seg big"><button data-sc="all" class="${co==="all"?"on":""}">${V("world")}</button><button data-sc="friends" class="${co==="friends"?"on":""}">${V("friends")}</button></div><div id="tl" class="tl"><div class="spin"></div></div>`,Be("[data-sc]").forEach(n=>n.onclick=()=>{co=n.dataset.sc,Wp()}),vt("#bSet2").onclick=Bp,vt("#pMail").onclick=zp,vt("#pDaily").onclick=Op,vt("#pMaze").onclick=()=>Nr();const e=await Ht("top",{scope:co}).catch(()=>({rows:[],pos:0}));_t.tab==="top"&&(vt("#tl").innerHTML=`<div class="mypos"><span>${V("you")}</span><b>${e.pos} ${V("place")}</b><span><i class="rk rk${_t.st.rank}"></i>${_t.st.rating}</span></div>`+(e.rows.length?e.rows.map((n,i)=>`<div class="lrow${n.id===_t.st.uid?" me":""}"><span class="pos p${i+1}">${i+1}</span>
      <span class="ava sm"><img src="${Zi(n.ava)}" onerror="this.remove()"><em>${n.lvl}</em></span>
      <span class="grow"><b>${kn(n.name)}</b><small><i class="rk rk${n.rank}"></i>${Vd(n.rank)}</small></span><span class="rt">${n.rating}</span></div>`).join(""):`<p class="empty">${V("no_friends")}</p>`))}async function eh(){if(_t.st.energy<ne.modes.duel.energy)return _n(V("no_energy"));let r=!1;const t=as(`<div class="search"><div class="ring"><span class="ava lg"><img src="${Zi(_t.st.ava)}" onerror="this.remove()"></span><i></i><i></i></div>
    <h2>${V("searching")}</h2><p>${V("searching_d")}</p><b id="sLeft">15</b><button class="btn dim wide" id="sCancel">${V("cancel")}</button></div>`,"searchov");t.querySelector(".sh").addEventListener("click",e=>e.stopPropagation()),vt("#sCancel",t).onclick=()=>{r=!0,Ht("mm/cancel").catch(()=>{}),t.close()};try{let e=await Ht("mm/join");for(;!r&&!e.bid;){if(await new Promise(i=>setTimeout(i,1e3)),r)return;e=await Ht("mm/poll"),e.gone&&(e=await Ht("mm/join")),e.left!=null&&vt("#sLeft",t)&&(vt("#sLeft",t).textContent=Math.max(0,e.left))}if(r)return;zt.big(),Sn("heavy"),vt("h2",t).textContent=V("found");const n=await Ht("battle/get",{bid:e.bid,seq:-9});setTimeout(()=>{t.remove(),Yo(e.bid,n,jo)},600)}catch(e){t.close(),ke(e)}}async function Oo(r){let t;try{t=r?await Ht("room/join",{code:r}):await Ht("room/create")}catch(o){return ke(o)}let e=!0;const n=as(Ir(V("team"),V("vs_pair"))+'<div id="rmBody"></div>',"roomov"),i=()=>t.host.id===_t.st.uid,s=()=>{const o=(l,c)=>`<div class="rslot${l?" on":""}"><span class="ava lg">${l?`<b>${kn(l.name?.[0]||"?")}</b>`:'<i class="dots"></i>'}</span><b>${l?kn(l.name):V("waiting_friend")}</b><small>${c}</small></div>`;vt("#rmBody",n).innerHTML=`<div class="rslots">${o(t.host,V("host"))}<span class="vs">+</span>${o(t.guest,V("guest"))}</div>
      <div class="rcode"><small>${V("code")}</small><b>${t.code}</b></div>
      ${i()?`<p class="hint">${V("room_d")}</p><div class="invite"><button class="btn blue" id="rShare">${V("share")}</button>
        <button class="btn gold" id="rStart" ${t.guest?"":"disabled"}>${V("start")} · ${Yn.energy}${ne.modes.team.energy}</button></div>`:`<p class="hint">${V("waiting_host")}</p>`}`,vt("#rShare",n)&&(vt("#rShare",n).onclick=()=>Sw(t.link||t.url,`${V("team")} — ${V("code")} ${t.code}`)),vt("#rStart",n)&&(vt("#rStart",n).onclick=async()=>{try{t=await Ht("room/start",{code:t.code})}catch(l){ke(l)}})};s();const a=n.close;for(n.close=()=>{e=!1,t.bid||Ht("room/leave",{code:t.code}).catch(()=>{}),a()},n.addEventListener("click",o=>{(o.target===n||o.target.closest("[data-x]"))&&(e=!1)});e&&document.body.contains(n);){if(await new Promise(o=>setTimeout(o,1200)),!e){Ht("room/leave",{code:t.code}).catch(()=>{});break}try{const o=await Ht("room/poll",{code:t.code});if(o.gone){n.close();break}const l=!!o.guest!=!!t.guest;if(t=o,l&&(zt.hop(),s()),o.bid){e=!1;const c=await Ht("battle/get",{bid:o.bid,seq:-9});n.remove(),Yo(o.bid,c,jo);break}}catch{}}}async function Nr(){const r=_t.st,t=r.maze;if(!t){const i=as(Ir(V("maze"),V("maze_d"))+`<div class="maze-intro"><div class="mz-path">${Array.from({length:6},(s,a)=>`<i class="${a===5?"boss":""}"></i>`).join("<s></s>")}</div>
      <button class="btn gold wide" id="mzGo">${V("maze_start")} · ${Yn.energy}${ne.modes.maze.energy}</button></div>`);vt("#mzGo",i).onclick=async()=>{try{pn(await Ht("maze/start")),i.close(),Nr()}catch(s){ke(s)}};return}const e=i=>V("g_"+i.k,{n:i.n}),n=as(Ir(V("maze"),V("maze_step",{n:t.step+1}))+`
    <div class="mz-path">${Array.from({length:6},(i,s)=>`<i class="${s<t.step?"done":s===t.step?"now":""}${s===5?" boss":""}"></i>`).join("<s></s>")}</div>
    <div class="mz-hp"><span>${V("hp")}</span><div class="hpbar"><i style="width:${t.hp/t.mx*100}%"></i></div><b>${t.hp}/${t.mx}</b></div>
    ${t.pick?`<h3 class="sub">${V("maze_pick")}</h3><div class="gifts">${t.pick.map(i=>`<button class="gift g-${i.k}" data-g="${i.k}"><i></i><b>${e(i)}</b></button>`).join("")}</div>`:`<button class="btn gold wide" id="mzNext">${V("maze_go")}</button>`}
    <button class="btn dim wide" id="mzQuit">${V("maze_quit")}</button>`);Be("[data-g]",n).forEach(i=>i.onclick=async()=>{try{pn(await Ht("maze/pick",{k:i.dataset.g})),zt.coin(),n.remove(),Nr()}catch(s){ke(s)}}),vt("#mzNext",n)&&(vt("#mzNext",n).onclick=()=>{n.remove(),Ls("maze")}),vt("#mzQuit",n).onclick=async()=>{try{pn(await Ht("maze/quit")),n.close(),ze("home")}catch(i){ke(i)}}}function $p(){const r=(t,e)=>`<button class="n3 n3-${t}" data-t="${t}"><span>${V(e)}</span><i class="dot"></i></button>`;vt("#tabs").innerHTML=`<img class="n3-bg" src="${cr("navbar.webp")}">`+r("home","home")+r("cards","collection")+'<button class="n3-play" id="tPlay"></button>'+r("shop","shop")+r("top","profile"),Be("#tabs [data-t]").forEach(t=>t.onclick=()=>{zt.tap(),Sn(),t.dataset.t==="cards"&&(_t.ctab="col"),ze(t.dataset.t)}),vt("#tPlay").onclick=()=>{zt.tap(),_t.st?.active?Fo(_t.st.active):Ls("quick")},document.title="Dreadroll"}async function Aw(){if(Ke){Ke.ready(),Ke.expand();try{Ke.setHeaderColor("#0b090d"),Ke.setBackgroundColor("#0b090d"),Ke.disableVerticalSwipes?.()}catch{}}__();const r=await fetch("/api/content").then(i=>i.json());Object.assign(ne,r);const t=kd.get("ref")||(lo.startsWith("ref_")?lo.slice(4):""),e=kd.get("room")||(lo.startsWith("room_")?lo.slice(5):"");if(!Ke?.initData)try{localStorage.getItem("ks_g")||await Qc()}catch{await Qc()}const n=await Ht("state",{ref:t});n.ul&&Bf(n.ul),_t.st=n,$p(),ba(),ze("home"),vt("#boot").classList.add("gone"),setTimeout(()=>vt("#boot")?.remove(),600),e?Oo(e):n.active&&Fo(n.active),setInterval(()=>{!document.hidden&&!document.querySelector(".battle")&&Ht("state").then(i=>{_t.st=i,ba()}).catch(()=>{})},6e4),window.__ks={S:_t,go:ze,api:Ht,startBattle:Ls,showCards:Us,openRoom:Oo}}Aw().catch(r=>{console.error(r),window.__E?.unshift((r?.code?r.code+": ":"")+(r?.message||r)),window.__diag?window.__diag(r?.code==="bad initData"||r?.code==="expired"?"вход через Telegram не прошёл проверку":"ошибка запуска"):vt("#boot").innerHTML=`<p>${V("err")}</p><button onclick="location.reload()">↻</button>`});
