(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();function Ni(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Qd(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var On={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ca={duration:.5,overwrite:!1,delay:0},mh,tn,Ce,Xn=1e8,_e=1/Xn,cc=Math.PI*2,am=cc/4,om=0,tf=Math.sqrt,lm=Math.cos,cm=Math.sin,Je=function(t){return typeof t=="string"},Ie=function(t){return typeof t=="function"},Bi=function(t){return typeof t=="number"},_h=function(t){return typeof t>"u"},xi=function(t){return typeof t=="object"},bn=function(t){return t!==!1},gh=function(){return typeof window<"u"},Wa=function(t){return Ie(t)||Je(t)},ef=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},cn=Array.isArray,hm=/random\([^)]+\)/g,um=/,\s*/g,nu=/(?:-?\.?\d|\.)+/gi,nf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,wr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ul=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,sf=/[+-]=-?[.\d]+/,dm=/[^,'"\[\]\s]+/gi,fm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Pe,ui,hc,vh,zn={},Fo={},rf,af=function(t){return(Fo=Ur(t,zn))&&An},xh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ra=function(t,e){return!e&&console.warn(t)},of=function(t,e){return t&&(zn[t]=e)&&Fo&&(Fo[t]=e)||zn},Pa=function(){return 0},pm={suppressEvents:!0,isStart:!0,kill:!1},To={suppressEvents:!0,kill:!1},mm={suppressEvents:!0},yh={},ss=[],uc={},lf,Dn={},dl={},iu=30,Ao=[],Mh="",bh=function(t){var e=t[0],n,i;if(xi(e)||Ie(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Ao.length;i--&&!Ao[i].targetTest(e););n=Ao[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Pf(t[i],n)))||t.splice(i,1);return t},Os=function(t){return t._gsap||bh(Yn(t))[0]._gsap},cf=function(t,e,n){return(n=t[e])&&Ie(n)?t[e]():_h(n)&&t.getAttribute&&t.getAttribute(e)||n},Sn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ue=function(t){return Math.round(t*1e5)/1e5||0},Re=function(t){return Math.round(t*1e7)/1e7||0},Cr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},_m=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Oo=function(){var t=ss.length,e=ss.slice(0),n,i;for(uc={},ss.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Sh=function(t){return!!(t._initted||t._startAt||t.add)},hf=function(t,e,n,i){ss.length&&!tn&&Oo(),t.render(e,n,!!(tn&&e<0&&Sh(t))),ss.length&&!tn&&Oo()},uf=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(dm).length<2?e:Je(t)?t.trim():t},df=function(t){return t},Bn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},gm=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Ur=function(t,e){for(var n in e)t[n]=e[n];return t},su=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=xi(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},ko=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},ba=function(t){var e=t.parent||Pe,n=t.keyframes?gm(cn(t.keyframes)):Bn;if(bn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},vm=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},ff=function(t,e,n,i,s){var a=t[i],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},Jo=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,a=e._next;s?s._next=a:t[n]===e&&(t[n]=a),a?a._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},us=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ks=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},xm=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},dc=function(t,e,n,i){return t._startAt&&(tn?t._startAt.revert(To):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},ym=function r(t){return!t||t._ts&&r(t.parent)},ru=function(t){return t._repeat?Fr(t._tTime,t=t.duration()+t._rDelay)*t:0},Fr=function(t,e){var n=Math.floor(t=Re(t/e));return t&&n===t?n-1:n},zo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Qo=function(t){return t._end=Re(t._start+(t._tDur/Math.abs(t._ts||t._rts||_e)||0))},tl=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Re(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Qo(t),n._dirty||ks(n,t)),t},pf=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=zo(t.rawTime(),e),(!e._dur||Ba(0,e.totalDuration(),n)-e._tTime>_e)&&e.render(n,!0)),ks(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-_e}},fi=function(t,e,n,i){return e.parent&&us(e),e._start=Re((Bi(n)?n:!n&&Bo(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Pe?Wn(t,n,e):t._time)+e._delay),e._end=Re(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),ff(t,e,"_first","_last",t._sort?"_start":0),Bo(e)||(t._recent=e),i||pf(t,e),t._ts<0&&tl(t,t._tTime),t},mf=function(t,e){return(zn.ScrollTrigger||xh("scrollTrigger",e))&&zn.ScrollTrigger.create(e,t)},_f=function(t,e,n,i,s){if(Eh(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!tn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&lf!==Nn.frame)return ss.push(t),t._lazy=[s,i],1},Mm=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Bo=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},bm=function(t,e,n,i){var s=t.ratio,a=e<0||!e&&(!t._start&&Mm(t)&&!(!t._initted&&Bo(t))||(t._ts<0||t._dp._ts<0)&&!Bo(t))?0:1,o=t._rDelay,l=0,c,h,d;if(o&&t._repeat&&(l=Ba(0,t._tDur,e),h=Fr(l,o),t._yoyo&&h&1&&(a=1-a),h!==Fr(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||tn||i||t._zTime===_e||!e&&t._zTime){if(!t._initted&&_f(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?_e:0),n||(n=e&&!d),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&dc(t,e,n,!0),t._onUpdate&&!n&&Un(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Un(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&us(t,1),!n&&!tn&&(Un(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Sm=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Or=function(t,e,n,i){var s=t._repeat,a=Re(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:Re(a*(s+1)+t._rDelay*s):a,o>0&&!i&&tl(t,t._tTime=t._tDur*o),t.parent&&Qo(t),n||ks(t.parent,t),t},au=function(t){return t instanceof yn?ks(t):Or(t,t._dur)},wm={_start:0,endTime:Pa,totalDuration:Pa},Wn=function r(t,e,n){var i=t.labels,s=t._recent||wm,a=t.duration()>=Xn?s.endTime(!1):t._dur,o,l,c;return Je(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(cn(n)?n[0]:n).totalDuration()),o>1?r(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Sa=function(t,e,n){var i=Bi(e[1]),s=(i?2:1)+(t<2?0:1),a=e[s],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=bn(l.vars.inherit)&&l.parent;a.immediateRender=bn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new Be(e[0],a,e[s+1])},gs=function(t,e){return t||t===0?e(t):e},Ba=function(t,e,n){return n<t?t:n>e?e:n},ln=function(t,e){return!Je(t)||!(e=fm.exec(t))?"":e[1]},Em=function(t,e,n){return gs(n,function(i){return Ba(t,e,i)})},fc=[].slice,gf=function(t,e){return t&&xi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&xi(t[0]))&&!t.nodeType&&t!==ui},Tm=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Je(i)&&!e||gf(i,1)?(s=n).push.apply(s,Yn(i)):n.push(i)})||n},Yn=function(t,e,n){return Ce&&!e&&Ce.selector?Ce.selector(t):Je(t)&&!n&&(hc||!kr())?fc.call((e||vh).querySelectorAll(t),0):cn(t)?Tm(t,n):gf(t)?fc.call(t,0):t?[t]:[]},pc=function(t){return t=Yn(t)[0]||Ra("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Yn(e,n.querySelectorAll?n:n===t?Ra("Invalid scope")||vh.createElement("div"):t)}},vf=function(t){return t.sort(function(){return .5-Math.random()})},xf=function(t){if(Ie(t))return t;var e=xi(t)?t:{each:t},n=zs(e.ease),i=e.from||0,s=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,d=i;return Je(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],d=i[1]),function(u,m,f){var g=(f||e).length,p=a[g],_,v,y,x,w,T,S,R,M;if(!p){if(M=e.grid==="auto"?0:(e.grid||[1,Xn])[1],!M){for(S=-Xn;S<(S=f[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(p=a[g]=[],_=l?Math.min(M,g)*h-.5:i%M,v=M===Xn?0:l?g*d/M-.5:i/M|0,S=0,R=Xn,T=0;T<g;T++)y=T%M-_,x=v-(T/M|0),p[T]=w=c?Math.abs(c==="y"?x:y):tf(y*y+x*x),w>S&&(S=w),w<R&&(R=w);i==="random"&&vf(p),p.max=S-R,p.min=R,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),p.b=g<0?s-g:s,p.u=ln(e.amount||e.each)||0,n=n&&g<0?zm(n):n}return g=(p[u]-p.min)/p.max||0,Re(p.b+(n?n(g):g)*p.v)+p.u}},mc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Re(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Bi(n)?0:ln(n))}},yf=function(t,e){var n=cn(t),i,s;return!n&&xi(t)&&(i=n=t.radius||Xn,t.values?(t=Yn(t.values),(s=!Bi(t[0]))&&(i*=i)):t=mc(t.increment)),gs(e,n?Ie(t)?function(a){return s=t(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Xn,h=0,d=t.length,u,m;d--;)s?(u=t[d].x-o,m=t[d].y-l,u=u*u+m*m):u=Math.abs(t[d]-o),u<c&&(c=u,h=d);return h=!i||c<=i?t[h]:a,s||h===a||Bi(a)?h:h+ln(a)}:mc(t))},Mf=function(t,e,n,i){return gs(cn(t)?!e:n===!0?!!(n=0):!i,function(){return cn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Am=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,a){return a(s)},i)}},Cm=function(t,e){return function(n){return t(parseFloat(n))+(e||ln(n))}},Rm=function(t,e,n){return Sf(t,e,0,1,n)},bf=function(t,e,n){return gs(n,function(i){return t[~~e(i)]})},Pm=function r(t,e,n){var i=e-t;return cn(t)?bf(t,r(0,t.length),e):gs(n,function(s){return(i+(s-t)%i)%i+t})},Lm=function r(t,e,n){var i=e-t,s=i*2;return cn(t)?bf(t,r(0,t.length-1),e):gs(n,function(a){return a=(s+(a-t)%s)%s||0,t+(a>i?s-a:a)})},La=function(t){return t.replace(hm,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(um);return Mf(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Sf=function(t,e,n,i,s){var a=e-t,o=i-n;return gs(s,function(l){return n+((l-t)/a*o||0)})},Dm=function r(t,e,n,i){var s=isNaN(t+e)?0:function(m){return(1-m)*t+m*e};if(!s){var a=Je(t),o={},l,c,h,d,u;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(cn(t)&&!cn(e)){for(h=[],d=t.length,u=d-2,c=1;c<d;c++)h.push(r(t[c-1],t[c]));d--,s=function(f){f*=d;var g=Math.min(u,~~f);return h[g](f-g)},n=e}else i||(t=Ur(cn(t)?[]:{},t));if(!h){for(l in e)wh.call(o,t,l,"get",e[l]);s=function(f){return Ch(f,o)||(a?t.p:t)}}}return gs(n,s)},ou=function(t,e,n){var i=t.labels,s=Xn,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Un=function(t,e,n){var i=t.vars,s=i[e],a=Ce,o=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&ss.length&&Oo(),o&&(Ce=o),h=l?s.apply(c,l):s.call(c),Ce=a,h},_a=function(t){return us(t),t.scrollTrigger&&t.scrollTrigger.kill(!!tn),t.progress()<1&&Un(t,"onInterrupt"),t},Er,wf=[],Ef=function(t){if(t)if(t=!t.name&&t.default||t,gh()||t.headless){var e=t.name,n=Ie(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Pa,render:Ch,add:wh,kill:jm,modifier:Ym,rawVars:0},a={targetTest:0,get:0,getSetter:Ah,aliases:{},register:0};if(kr(),t!==i){if(Dn[e])return;Bn(i,Bn(ko(t,s),a)),Ur(i.prototype,Ur(s,ko(t,a))),Dn[i.prop=e]=i,t.targetTest&&(Ao.push(i),yh[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}of(e,i),t.register&&t.register(An,i,wn)}else wf.push(t)},xe=255,ga={aqua:[0,xe,xe],lime:[0,xe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,xe],navy:[0,0,128],white:[xe,xe,xe],olive:[128,128,0],yellow:[xe,xe,0],orange:[xe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[xe,0,0],pink:[xe,192,203],cyan:[0,xe,xe],transparent:[xe,xe,xe,0]},fl=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*xe+.5|0},Tf=function(t,e,n){var i=t?Bi(t)?[t>>16,t>>8&xe,t&xe]:0:ga.black,s,a,o,l,c,h,d,u,m,f;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ga[t])i=ga[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&xe,i&xe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&xe,t&xe]}else if(t.substr(0,3)==="hsl"){if(i=f=t.match(nu),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,s=h*2-a,i.length>3&&(i[3]*=1),i[0]=fl(l+1/3,s,a),i[1]=fl(l,s,a),i[2]=fl(l-1/3,s,a);else if(~t.indexOf("="))return i=t.match(nf),n&&i.length<4&&(i[3]=1),i}else i=t.match(nu)||ga.transparent;i=i.map(Number)}return e&&!f&&(s=i[0]/xe,a=i[1]/xe,o=i[2]/xe,d=Math.max(s,a,o),u=Math.min(s,a,o),h=(d+u)/2,d===u?l=c=0:(m=d-u,c=h>.5?m/(2-d-u):m/(d+u),l=d===s?(a-o)/m+(a<o?6:0):d===a?(o-s)/m+2:(s-a)/m+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Af=function(t){var e=[],n=[],i=-1;return t.split(rs).forEach(function(s){var a=s.match(wr)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},lu=function(t,e,n){var i="",s=(t+i).match(rs),a=e?"hsla(":"rgba(",o=0,l,c,h,d;if(!s)return t;if(s=s.map(function(u){return(u=Tf(u,e,1))&&a+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=Af(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(rs,"1").split(wr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(rs),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},rs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ga)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),Im=/hsl[a]?\(/,Cf=function(t){var e=t.join(" "),n;if(rs.lastIndex=0,rs.test(e))return n=Im.test(e),t[1]=lu(t[1],n),t[0]=lu(t[0],n,Af(t[1])),!0},Da,Nn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,h,d,u,m,f=function g(p){var _=r()-i,v=p===!0,y,x,w,T;if((_>t||_<0)&&(n+=_-e),i+=_,w=i-n,y=w-a,(y>0||v)&&(T=++d.frame,u=w-d.time*1e3,d.time=w=w/1e3,a+=y+(y>=s?0:s-y),x=1),v||(l=c(g)),x)for(m=0;m<o.length;m++)o[m](w,u,T,p)};return d={time:0,frame:0,tick:function(){f(!0)},deltaRatio:function(p){return u/(1e3/(p||60))},wake:function(){rf&&(!hc&&gh()&&(ui=hc=window,vh=ui.document||{},zn.gsap=An,(ui.gsapVersions||(ui.gsapVersions=[])).push(An.version),af(Fo||ui.GreenSockGlobals||!ui.gsap&&ui||{}),wf.forEach(Ef)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(p){return setTimeout(p,a-d.time*1e3+1|0)},Da=1,f(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Da=0,c=Pa},lagSmoothing:function(p,_){t=p||1/0,e=Math.min(_||33,t)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,_,v){var y=_?function(x,w,T,S){p(x,w,T,S),d.remove(y)}:p;return d.remove(p),o[v?"unshift":"push"](y),kr(),y},remove:function(p,_){~(_=o.indexOf(p))&&o.splice(_,1)&&m>=_&&m--},_listeners:o},d})(),kr=function(){return!Da&&Nn.wake()},re={},Nm=/^[\d.\-M][\d.\-,\s]/,Um=/["']/g,Fm=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(Um,"").trim():+c,i=l.substr(o+1).trim();return e},Om=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},km=function(t){var e=(t+"").split("("),n=re[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Fm(e[1])]:Om(t).split(",").map(uf)):re._CE&&Nm.test(t)?re._CE("",t):n},zm=function(t){return function(e){return 1-t(1-e)}},zs=function(t,e){return t&&(Ie(t)?t:re[t]||km(t))||e},Xs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},a;return Sn(t,function(o){re[o]=zn[o]=s,re[a=o.toLowerCase()]=n;for(var l in s)re[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=re[o+"."+l]=s[l]}),s},Rf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},pl=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),a=s/cc*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*cm((h-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Rf(o);return s=cc/s,l.config=function(c,h){return r(t,c,h)},l},ml=function r(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Rf(n);return i.config=function(s){return r(t,s)},i};Sn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Xs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});re.Linear.easeNone=re.none=re.Linear.easeIn;Xs("Elastic",pl("in"),pl("out"),pl());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?r*o*o:o<n?r*Math.pow(o-1.5/t,2)+.75:o<i?r*(o-=2.25/t)*o+.9375:r*Math.pow(o-2.625/t,2)+.984375};Xs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Xs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Xs("Circ",function(r){return-(tf(1-r*r)-1)});Xs("Sine",function(r){return r===1?1:-lm(r*am)+1});Xs("Back",ml("in"),ml("out"),ml());re.SteppedEase=re.steps=zn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,a=1-_e;return function(o){return((i*Ba(0,a,o)|0)+s)*n}}};Ca.ease=re["quad.out"];Sn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Mh+=r+","+r+"Params,"});var Pf=function(t,e){this.id=om++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:cf,this.set=e?e.getSetter:Ah},Ia=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Or(this,+e.duration,1,1),this.data=e.data,Ce&&(this._ctx=Ce,Ce.data.push(this)),Da||Nn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Or(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(kr(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(tl(this,n),!s._dp||s.parent||pf(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===_e||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),hf(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ru(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ru(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Fr(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-_e?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?zo(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-_e?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Ba(-Math.abs(this._delay),o,s),i!==!1),Qo(this),xm(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{kr(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==_e,a;if(s)for(this._tTime-=_e,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+_e){s=!1;break}a=a._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Re(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&fi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(bn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?zo(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=mm);var i=tn;return tn=n,Sh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),tn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,au(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,au(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Wn(this,n),bn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,bn(i)),this._dur||(this._zTime=-_e),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-_e:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-_e,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-_e)},t.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Ie(n)?n:df,l=function(){var h=i.then;i.then=null,s&&s(),Ie(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){_a(this)},r})();Bn(Ia.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-_e,_prom:0,_ps:!1,_rts:1});var yn=(function(r){Qd(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=bn(n.sortChildren),Pe&&fi(n.parent||Pe,Ni(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&mf(Ni(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,a){return Sa(0,arguments,this),this},e.from=function(i,s,a){return Sa(1,arguments,this),this},e.fromTo=function(i,s,a,o){return Sa(2,arguments,this),this},e.set=function(i,s,a){return s.duration=0,s.parent=this,ba(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Be(i,s,Wn(this,a),1),this},e.call=function(i,s,a){return fi(this,Be.delayedCall(0,i,s),a)},e.staggerTo=function(i,s,a,o,l,c,h){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Be(i,a,Wn(this,l)),this},e.staggerFrom=function(i,s,a,o,l,c,h){return a.runBackwards=1,ba(a).immediateRender=bn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,h)},e.staggerFromTo=function(i,s,a,o,l,c,h,d){return o.startAt=a,ba(o).immediateRender=bn(o.immediateRender),this.staggerTo(i,s,o,l,c,h,d)},e.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Re(i),d=this._zTime<0!=i<0&&(this._initted||!c),u,m,f,g,p,_,v,y,x,w,T,S;if(this!==Pe&&h>l&&i>=0&&(h=l),h!==this._tTime||a||d){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),u=h,x=this._start,y=this._ts,_=!y,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(u=Re(h%p),h===l?(g=this._repeat,u=c):(w=Re(h/p),g=~~w,g&&g===w&&(u=c,g--),u>c&&(u=c)),w=Fr(this._tTime,p),!o&&this._tTime&&w!==g&&this._tTime-w*p-this._dur<=0&&(w=g),T&&g&1&&(u=c-u,S=1),g!==w&&!this._lock){var R=T&&w&1,M=R===(T&&g&1);if(g<w&&(R=!R),o=R?0:h%c?c:h,this._lock=1,this.render(o||(S?0:Re(g*p)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&Un(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1,w=g),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,o=R?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Sm(this,Re(o),Re(u)),v&&(h-=u-(u=v._start))),this._tTime=h,this._time=u,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!w&&(Un(this,"onStart"),this._tTime!==h))return this;if(u>=o&&i>=0)for(m=this._first;m;){if(f=m._next,(m._act||u>=m._start)&&m._ts&&v!==m){if(m.parent!==this)return this.render(i,s,a);if(m.render(m._ts>0?(u-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(u-m._start)*m._ts,s,a),u!==this._time||!this._ts&&!_){v=0,f&&(h+=this._zTime=-_e);break}}m=f}else{m=this._last;for(var b=i<0?i:u;m;){if(f=m._prev,(m._act||b<=m._end)&&m._ts&&v!==m){if(m.parent!==this)return this.render(i,s,a);if(m.render(m._ts>0?(b-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(b-m._start)*m._ts,s,a||tn&&Sh(m)),u!==this._time||!this._ts&&!_){v=0,f&&(h+=this._zTime=b?-_e:_e);break}}m=f}}if(v&&!s&&(this.pause(),v.render(u>=o?0:-_e)._zTime=u>=o?1:-1,this._ts))return this._start=x,Qo(this),this.render(i,s,a);this._onUpdate&&!s&&Un(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&us(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(Un(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var a=this;if(Bi(s)||(s=Wn(this,s,i)),!(i instanceof Ia)){if(cn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(Je(i))return this.addLabel(i,s);if(Ie(i))i=Be.delayedCall(0,i);else return this}return this!==i?fi(this,i,s):this},e.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Xn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Be?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},e.remove=function(i){return Je(i)?this.removeLabel(i):Ie(i)?this.killTweensOf(i):(i.parent===this&&Jo(this,i),i===this._recent&&(this._recent=this._last),ks(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Re(Nn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Wn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,a){var o=Be.delayedCall(0,s||Pa,a);return o.data="isPause",this._hasPause=1,fi(this,o,Wn(this,i))},e.removePause=function(i){var s=this._first;for(i=Wn(this,i);s;)s._start===i&&s.data==="isPause"&&us(s),s=s._next},e.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)ts!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var a=[],o=Yn(i),l=this._first,c=Bi(s),h;l;)l instanceof Be?_m(l._targets,o)&&(c?(!ts||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(h=l.getTweensOf(o,s)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,s){s=s||{};var a=this,o=Wn(a,i),l=s,c=l.startAt,h=l.onStart,d=l.onStartParams,u=l.immediateRender,m,f=Be.to(a,Bn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||_e,onStart:function(){if(a.pause(),!m){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());f._dur!==p&&Or(f,p,0,1).render(f._time,!0,!0),m=1}h&&h.apply(f,d||[])}},s));return u?f.render(0):f},e.tweenFromTo=function(i,s,a){return this.tweenTo(s,Bn({startAt:{time:Wn(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),ou(this,Wn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),ou(this,Wn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+_e)},e.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Re(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return ks(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ks(this)},e.totalDuration=function(i){var s=0,a=this,o=a._last,l=Xn,c,h,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,fi(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Re(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Or(a,a===Pe&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(Pe._ts&&(hf(Pe,zo(i,Pe)),lf=Nn.frame),Nn.frame>=iu){iu+=On.autoSleep||120;var s=Pe._first;if((!s||!s._ts)&&On.autoSleep&&Nn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Nn.sleep()}}},t})(Ia);Bn(yn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Bm=function(t,e,n,i,s,a,o){var l=new wn(this._pt,t,e,0,1,Uf,null,s),c=0,h=0,d,u,m,f,g,p,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=La(i)),a&&(v=[n,i],a(v,t,e),n=v[0],i=v[1]),u=n.match(ul)||[];d=ul.exec(i);)f=d[0],g=i.substring(c,d.index),m?m=(m+1)%5:g.substr(-5)==="rgba("&&(m=1),f!==u[h++]&&(p=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:p,c:f.charAt(1)==="="?Cr(p,f)-p:parseFloat(f)-p,m:m&&m<4?Math.round:0},c=ul.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(sf.test(i)||_)&&(l.e=0),this._pt=l,l},wh=function(t,e,n,i,s,a,o,l,c,h){Ie(i)&&(i=i(s||0,t,a));var d=t[e],u=n!=="get"?n:Ie(d)?c?t[e.indexOf("set")||!Ie(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,m=Ie(d)?c?Wm:If:Th,f;if(Je(i)&&(~i.indexOf("random(")&&(i=La(i)),i.charAt(1)==="="&&(f=Cr(u,i)+(ln(u)||0),(f||f===0)&&(i=f))),!h||u!==i||_c)return!isNaN(u*i)&&i!==""?(f=new wn(this._pt,t,e,+u||0,i-(u||0),typeof d=="boolean"?Xm:Nf,0,m),c&&(f.fp=c),o&&f.modifier(o,this,t),this._pt=f):(!d&&!(e in t)&&xh(e,i),Bm.call(this,t,e,u,i,m,l||On.stringFilter,c))},Vm=function(t,e,n,i,s){if(Ie(t)&&(t=wa(t,s,e,n,i)),!xi(t)||t.style&&t.nodeType||cn(t)||ef(t))return Je(t)?wa(t,s,e,n,i):t;var a={},o;for(o in t)a[o]=wa(t[o],s,e,n,i);return a},Lf=function(t,e,n,i,s,a){var o,l,c,h;if(Dn[t]&&(o=new Dn[t]).init(s,o.rawVars?e[t]:Vm(e[t],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new wn(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==Er))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},ts,_c,Eh=function r(t,e,n){var i=t.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,u=i.keyframes,m=i.autoRevert,f=t._dur,g=t._startAt,p=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:p,y=t._overwrite==="auto"&&!mh,x=t.timeline,w=i.easeReverse||d,T,S,R,M,b,L,F,P,U,O,N,Y,z;if(x&&(!u||!s)&&(s="none"),t._ease=zs(s,Ca.ease),t._rEase=w&&(zs(w)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||u&&!i.stagger){if(P=p[0]?Os(p[0]).harness:0,Y=P&&i[P.prop],T=ko(i,yh),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!m?g.render(-1,!0):g.revert(h&&f?To:pm),g._lazy=0),a){if(us(t._startAt=Be.set(p,Bn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&bn(l),startAt:null,delay:0,onUpdate:c&&function(){return Un(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(tn||!o&&!m)&&t._startAt.revert(To),o&&f&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&f&&!g){if(e&&(o=!1),R=Bn({overwrite:!1,data:"isFromStart",lazy:o&&!g&&bn(l),immediateRender:o,stagger:0,parent:_},T),Y&&(R[P.prop]=Y),us(t._startAt=Be.set(p,R)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(tn?t._startAt.revert(To):t._startAt.render(-1,!0)),t._zTime=e,!o)r(t._startAt,_e,_e);else if(!e)return}for(t._pt=t._ptCache=0,l=f&&bn(l)||l&&!f,S=0;S<p.length;S++){if(b=p[S],F=b._gsap||bh(p)[S]._gsap,t._ptLookup[S]=O={},uc[F.id]&&ss.length&&Oo(),N=v===p?S:v.indexOf(b),P&&(U=new P).init(b,Y||T,t,N,v)!==!1&&(t._pt=M=new wn(t._pt,b,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(Q){O[Q]=M}),U.priority&&(L=1)),!P||Y)for(R in T)Dn[R]&&(U=Lf(R,T,t,N,b,v))?U.priority&&(L=1):O[R]=M=wh.call(t,b,R,"get",T[R],N,v,0,i.stringFilter);t._op&&t._op[S]&&t.kill(b,t._op[S]),y&&t._pt&&(ts=t,Pe.killTweensOf(b,O,t.globalTime(e)),z=!t.parent,ts=0),t._pt&&l&&(uc[F.id]=1)}L&&Ff(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!z,u&&e<=0&&x.render(Xn,!0,!0)},Hm=function(t,e,n,i,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,u,m;if(!c)for(c=t._ptCache[e]=[],u=t._ptLookup,m=t._targets.length;m--;){if(h=u[m][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return _c=1,t.vars[e]="+=0",Eh(t,o),_c=0,l?Ra(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(m=c.length;m--;)d=c[m],h=d._pt||d,h.s=(i||i===0)&&!s?i:h.s+(i||0)+a*h.c,h.c=n-h.s,d.e&&(d.e=Ue(n)+ln(d.e)),d.b&&(d.b=h.s+ln(d.b))},Gm=function(t,e){var n=t[0]?Os(t[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return e;s=Ur({},e);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},$m=function(t,e,n,i){var s=e.ease||i||"power1.inOut",a,o;if(cn(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},wa=function(t,e,n,i,s){return Ie(t)?t.call(e,n,i,s):Je(t)&&~t.indexOf("random(")?La(t):t},Vo=Mh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Df={};Sn(Vo+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Df[r]=1});Vo=Vo.split(",");var Be=(function(r){Qd(t,r);function t(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:ba(i))||this;var l=o.vars,c=l.duration,h=l.delay,d=l.immediateRender,u=l.stagger,m=l.overwrite,f=l.keyframes,g=l.defaults,p=l.scrollTrigger,_=i.parent||Pe,v=(cn(n)||ef(n)?Bi(n[0]):"length"in i)?[n]:Yn(n),y,x,w,T,S,R,M,b;if(o._targets=v.length?bh(v):Ra("GSAP target "+n+" not found. https://gsap.com",!On.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=m,f||u||Wa(c)||Wa(h)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(y=o.timeline=new yn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),y.kill(),y.parent=y._dp=Ni(o),y._start=0,u||Wa(c)||Wa(h)){if(T=v.length,M=u&&xf(u),xi(u))for(S in u)~Vo.indexOf(S)&&(b||(b={}),b[S]=u[S]);for(x=0;x<T;x++)w=ko(i,Df),w.stagger=0,L&&(w.easeReverse=L),b&&Ur(w,b),R=v[x],w.duration=+wa(c,Ni(o),x,R,v),w.delay=(+wa(h,Ni(o),x,R,v)||0)-o._delay,!u&&T===1&&w.delay&&(o._delay=h=w.delay,o._start+=h,w.delay=0),y.to(R,w,M?M(x,R,v):0),y._ease=re.none;y.duration()?c=h=0:o.timeline=0}else if(f){ba(Bn(y.vars.defaults,{ease:"none"})),y._ease=zs(f.ease||i.ease||"none");var F=0,P,U,O;if(cn(f))f.forEach(function(N){return y.to(v,N,">")}),y.duration();else{w={};for(S in f)S==="ease"||S==="easeEach"||$m(S,f[S],w,f.easeEach);for(S in w)for(P=w[S].sort(function(N,Y){return N.t-Y.t}),F=0,x=0;x<P.length;x++)U=P[x],O={ease:U.e,duration:(U.t-(x?P[x-1].t:0))/100*c},O[S]=U.v,y.to(v,O,F),F+=O.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return m===!0&&!mh&&(ts=Ni(o),Pe.killTweensOf(v),ts=0),fi(_,Ni(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!f&&o._start===Re(_._time)&&bn(d)&&ym(Ni(o))&&_.data!=="nested")&&(o._tTime=-_e,o.render(Math.max(0,-h)||0)),p&&mf(Ni(o),p),o}var e=t.prototype;return e.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-_e&&!h?l:i<_e?0:i,u,m,f,g,p,_,v,y;if(!c)bm(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=d,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,s,a);if(u=Re(d%g),d===l?(f=this._repeat,u=c):(p=Re(d/g),f=~~p,f&&f===p?(u=c,f--):u>c&&(u=c)),_=this._yoyo&&f&1,_&&(u=c-u),p=Fr(this._tTime,g),u===o&&!a&&this._initted&&f===p)return this._tTime=d,this;f!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&u!==g&&this._initted&&(this._lock=a=1,this.render(Re(g*f),!0).invalidate()._lock=0)}if(!this._initted){if(_f(this,h?i:u,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&f!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var x=u<o;if(x!==this._inv){var w=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(x?-1:1)/w:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(u/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(Un(this,"onStart"),this._tTime!==d))return this;for(m=this._pt;m;)m.r(v,m.d),m=m._next;y&&y.render(i<0?i:y._dur*y._ease(u/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&dc(this,i,s,a),Un(this,"onUpdate")),this._repeat&&f!==p&&this.vars.onRepeat&&!s&&this.parent&&Un(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&dc(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&us(this,1),!s&&!(h&&!o)&&(d||o||_)&&(Un(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,a,o,l){Da||Nn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Eh(this,c),h=this._ease(c/this._dur),Hm(this,i,s,a,o,h,c,l)?this.resetTo(i,s,a,o,1):(tl(this,0),this.parent||ff(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?_a(this):this.scrollTrigger&&this.scrollTrigger.kill(!!tn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ts&&ts.vars.overwrite!==!0)._first||_a(this),this.parent&&a!==this.timeline.totalDuration()&&Or(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Yn(i):o,c=this._ptLookup,h=this._pt,d,u,m,f,g,p,_;if((!s||s==="all")&&vm(o,l))return s==="all"&&(this._pt=0),_a(this);for(d=this._op=this._op||[],s!=="all"&&(Je(s)&&(g={},Sn(s,function(v){return g[v]=1}),s=g),s=Gm(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){u=c[_],s==="all"?(d[_]=s,f=u,m={}):(m=d[_]=d[_]||{},f=s);for(g in f)p=u&&u[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Jo(this,p,"_pt"),delete u[g]),m!=="all"&&(m[g]=1)}return this._initted&&!this._pt&&h&&_a(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Sa(1,arguments)},t.delayedCall=function(i,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,s,a){return Sa(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,a){return Pe.killTweensOf(i,s,a)},t})(Ia);Bn(Be.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Sn("staggerTo,staggerFrom,staggerFromTo",function(r){Be[r]=function(){var t=new yn,e=fc.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Th=function(t,e,n){return t[e]=n},If=function(t,e,n){return t[e](n)},Wm=function(t,e,n,i){return t[e](i.fp,n)},qm=function(t,e,n){return t.setAttribute(e,n)},Ah=function(t,e){return Ie(t[e])?If:_h(t[e])&&t.setAttribute?qm:Th},Nf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Xm=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Uf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Ch=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Ym=function(t,e,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(t,e,n),s=a},jm=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Jo(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Km=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Ff=function(t){for(var e=t._pt,n,i,s,a;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=s},wn=(function(){function r(e,n,i,s,a,o,l,c,h){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||Nf,this.d=l||this,this.set=c||Th,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Km,this.m=n,this.mt=s,this.tween=i},r})();Sn(Mh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return yh[r]=1});zn.TweenMax=zn.TweenLite=Be;zn.TimelineLite=zn.TimelineMax=yn;Pe=new yn({sortChildren:!1,defaults:Ca,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});On.stringFilter=Cf;var Bs=[],Co={},Zm=[],cu=0,Jm=0,_l=function(t){return(Co[t]||Zm).map(function(e){return e()})},Na=function(){var t=Date.now(),e=[];t-cu>2&&(_l("matchMediaInit"),Bs.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=ui.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),_l("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),cu=t,_l("matchMedia"))},Of=(function(){function r(e,n){this.selector=n&&pc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Jm++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ie(n)&&(s=i,i=n,n=Ie);var a=this,o=function(){var c=Ce,h=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=pc(s)),Ce=a,d=i.apply(a,arguments),Ie(d)&&a._r.push(d),Ce=c,a.selector=h,a.isReverted=!1,d};return a.last=o,n===Ie?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=Ce;Ce=null,n(this),Ce=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Be&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof yn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Be)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Bs.length;a--;)Bs[a].id===this.id&&Bs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Na):o.removeEventListener("change",Na)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),Qm=(function(){function r(e){this.contexts=[],this.scope=e,Ce&&Ce.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){xi(n)||(n={matches:n});var a=new Of(0,s||this.scope),o=a.conditions={},l,c,h;Ce&&!a.selector&&(a.selector=Ce.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=ui.matchMedia(n[c]),l&&(Bs.indexOf(a)<0&&Bs.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Na):l.addEventListener("change",Na),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(d){return a.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Ho={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Ef(i)})},timeline:function(t){return new yn(t)},getTweensOf:function(t,e){return Pe.getTweensOf(t,e)},getProperty:function(t,e,n,i){Je(t)&&(t=Yn(t)[0]);var s=Os(t||{}).get,a=n?df:uf;return n==="native"&&(n=""),t&&(e?a((Dn[e]&&Dn[e].get||s)(t,e,n,i)):function(o,l,c){return a((Dn[o]&&Dn[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Yn(t),t.length>1){var i=t.map(function(h){return An.quickSetter(h,e,n)}),s=i.length;return function(h){for(var d=s;d--;)i[d](h)}}t=t[0]||{};var a=Dn[e],o=Os(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var d=new a;Er._pt=0,d.init(t,n?h+n:h,Er,0,[t]),d.render(1,d),Er._pt&&Ch(1,Er)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=An.to(t,Bn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return s.resetTo(e,l,c,h)};return a.tween=s,a},isTweening:function(t){return Pe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=zs(t.ease,Ca.ease)),su(Ca,t||{})},config:function(t){return su(On,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Dn[o]&&!zn[o]&&Ra(e+" effect requires "+o+" plugin.")}),dl[e]=function(o,l,c){return n(Yn(o),Bn(l||{},s),c)},a&&(yn.prototype[e]=function(o,l,c){return this.add(dl[e](o,xi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){re[t]=zs(e)},parseEase:function(t,e){return arguments.length?zs(t,e):re},getById:function(t){return Pe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new yn(t),i,s;for(n.smoothChildTiming=bn(t.smoothChildTiming),Pe.remove(n),n._dp=0,n._time=n._tTime=Pe._time,i=Pe._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Be&&i.vars.onComplete===i._targets[0]))&&fi(n,i,i._start-i._delay),i=s;return fi(Pe,n,0),n},context:function(t,e){return t?new Of(t,e):Ce},matchMedia:function(t){return new Qm(t)},matchMediaRefresh:function(){return Bs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Na()},addEventListener:function(t,e){var n=Co[t]||(Co[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Co[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Pm,wrapYoyo:Lm,distribute:xf,random:Mf,snap:yf,normalize:Rm,getUnit:ln,clamp:Em,splitColor:Tf,toArray:Yn,selector:pc,mapRange:Sf,pipe:Am,unitize:Cm,interpolate:Dm,shuffle:vf},install:af,effects:dl,ticker:Nn,updateRoot:yn.updateRoot,plugins:Dn,globalTimeline:Pe,core:{PropTween:wn,globals:of,Tween:Be,Timeline:yn,Animation:Ia,getCache:Os,_removeLinkedListItem:Jo,reverting:function(){return tn},context:function(t){return t&&Ce&&(Ce.data.push(t),t._ctx=Ce),Ce},suppressOverwrites:function(t){return mh=t}}};Sn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ho[r]=Be[r]});Nn.add(yn.updateRoot);Er=Ho.to({},{duration:0});var t_=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},e_=function(t,e){var n=t._targets,i,s,a;for(i in e)for(s=n.length;s--;)a=t._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=t_(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[s],i))},gl=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(Je(s)&&(l={},Sn(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}e_(o,s)}}}},An=Ho.registerPlugin({name:"attr",init:function(t,e,n,i,s){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)tn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},gl("roundProps",mc),gl("modifiers"),gl("snap",yf))||Ho;Be.version=yn.version=An.version="3.15.1";rf=1;gh()&&kr();re.Power0;re.Power1;re.Power2;re.Power3;re.Power4;re.Linear;re.Quad;re.Cubic;re.Quart;re.Quint;re.Strong;re.Elastic;re.Back;re.SteppedEase;re.Bounce;re.Sine;re.Expo;re.Circ;var hu,es,Rr,Rh,Is,uu,Ph,n_=function(){return typeof window<"u"},Vi={},Cs=180/Math.PI,Pr=Math.PI/180,Js=Math.atan2,du=1e8,Lh=/([A-Z])/g,i_=/(left|right|width|margin|padding|x)/i,s_=/[\s,\(]\S/,gi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},gc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},r_=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},a_=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},o_=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},l_=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},kf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},zf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},c_=function(t,e,n){return t.style[e]=n},h_=function(t,e,n){return t.style.setProperty(e,n)},u_=function(t,e,n){return t._gsap[e]=n},d_=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},f_=function(t,e,n,i,s){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},p_=function(t,e,n,i,s){var a=t._gsap;a[e]=n,a.renderTransform(s,a)},Le="transform",En=Le+"Origin",m_=function r(t,e){var n=this,i=this.target,s=i.style,a=i._gsap;if(t in Vi&&s){if(this.tfm=this.tfm||{},t!=="transform")t=gi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Ui(i,o)}):this.tfm[t]=a.x?a[t]:Ui(i,t),t===En&&(this.tfm.zOrigin=a.zOrigin);else return gi.transform.split(",").forEach(function(o){return r.call(n,o,e)});if(this.props.indexOf(Le)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(En,e,"")),t=Le}(s||e)&&this.props.push(t,e,s[t])},Bf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},__=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Lh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Ph(),(!s||!s.isStart)&&!n[Le]&&(Bf(n),i.zOrigin&&n[En]&&(n[En]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Vf=function(t,e){var n={target:t,props:[],revert:__,save:m_};return t._gsap||An.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Hf,vc=function(t,e){var n=es.createElementNS?es.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):es.createElement(t);return n&&n.style?n:es.createElement(t)},Fn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Lh,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,zr(e)||e,1)||""},fu="O,Moz,ms,Ms,Webkit".split(","),zr=function(t,e,n){var i=e||Is,s=i.style,a=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(fu[a]+t in s););return a<0?null:(a===3?"ms":a>=0?fu[a]:"")+t},xc=function(){n_()&&window.document&&(hu=window,es=hu.document,Rr=es.documentElement,Is=vc("div")||{style:{}},vc("div"),Le=zr(Le),En=Le+"Origin",Is.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Hf=!!zr("perspective"),Ph=An.core.reverting,Rh=1)},pu=function(t){var e=t.ownerSVGElement,n=vc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Rr.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Rr.removeChild(n),s},mu=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Gf=function(t){var e,n;try{e=t.getBBox()}catch{e=pu(t),n=1}return e&&(e.width||e.height)||n||(e=pu(t)),e&&!e.width&&!e.x&&!e.y?{x:+mu(t,["x","cx","x1"])||0,y:+mu(t,["y","cy","y1"])||0,width:0,height:0}:e},$f=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Gf(t))},ds=function(t,e){if(e){var n=t.style,i;e in Vi&&e!==En&&(e=Le),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Lh,"-$1").toLowerCase())):n.removeAttribute(e)}},ns=function(t,e,n,i,s,a){var o=new wn(t._pt,e,n,0,1,a?zf:kf);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},_u={deg:1,rad:1,turn:1},g_={grid:1,flex:1},fs=function r(t,e,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Is.style,l=i_.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,u=i==="px",m=i==="%",f,g,p,_;if(i===a||!s||_u[i]||_u[a])return s;if(a!=="px"&&!u&&(s=r(t,e,n,"px")),_=t.getCTM&&$f(t),(m||a==="%")&&(Vi[e]||~e.indexOf("adius")))return f=_?t.getBBox()[l?"width":"height"]:t[h],Ue(m?s/f*d:s/100*f);if(o[l?"width":"height"]=d+(u?a:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===es||!g.appendChild)&&(g=es.body),p=g._gsap,p&&m&&p.width&&l&&p.time===Nn.time&&!p.uncache)return Ue(s/p.width*d);if(m&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+i,f=t[h],v?t.style[e]=v:ds(t,e)}else(m||a==="%")&&!g_[Fn(g,"display")]&&(o.position=Fn(t,"position")),g===t&&(o.position="static"),g.appendChild(Is),f=Is[h],g.removeChild(Is),o.position="absolute";return l&&m&&(p=Os(g),p.time=Nn.time,p.width=g[h]),Ue(u?f*s/d:f&&s?d/f*s:0)},Ui=function(t,e,n,i){var s;return Rh||xc(),e in gi&&e!=="transform"&&(e=gi[e],~e.indexOf(",")&&(e=e.split(",")[0])),Vi[e]&&e!=="transform"?(s=Fa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:$o(Fn(t,En))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Go[e]&&Go[e](t,e,n)||Fn(t,e)||cf(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?fs(t,e,s,n)+n:s},v_=function(t,e,n,i){if(!n||n==="none"){var s=zr(e,t,1),a=s&&Fn(t,s,1);a&&a!==n?(e=s,n=a):e==="borderColor"&&(n=Fn(t,"borderTopColor"))}var o=new wn(this._pt,t.style,e,0,1,Uf),l=0,c=0,h,d,u,m,f,g,p,_,v,y,x,w;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Fn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=Fn(t,e)||i,g?t.style[e]=g:ds(t,e)),h=[n,i],Cf(h),n=h[0],i=h[1],u=n.match(wr)||[],w=i.match(wr)||[],w.length){for(;d=wr.exec(i);)p=d[0],v=i.substring(l,d.index),f?f=(f+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(f=1),p!==(g=u[c++]||"")&&(m=parseFloat(g)||0,x=g.substr((m+"").length),p.charAt(1)==="="&&(p=Cr(m,p)+x),_=parseFloat(p),y=p.substr((_+"").length),l=wr.lastIndex-y.length,y||(y=y||On.units[e]||x,l===i.length&&(i+=y,o.e+=y)),x!==y&&(m=fs(t,e,g,y)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:m,c:_-m,m:f&&f<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?zf:kf;return sf.test(i)&&(o.e=0),this._pt=o,o},gu={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},x_=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=gu[n]||n,e[1]=gu[i]||i,e.join(" ")},y_=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Vi[o]&&(l=1,o=o==="transformOrigin"?En:Le),ds(n,o);l&&(ds(n,Le),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Fa(n,1),a.uncache=1,Bf(i)))}},Go={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var a=t._pt=new wn(t._pt,e,n,0,0,y_);return a.u=i,a.pr=-10,a.tween=s,t._props.push(n),1}}},Ua=[1,0,0,1,0,0],Wf={},qf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},vu=function(t){var e=Fn(t,Le);return qf(e)?Ua:e.substr(7).match(nf).map(Ue)},Dh=function(t,e){var n=t._gsap||Os(t),i=t.style,s=vu(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ua:s):(s===Ua&&!t.offsetParent&&t!==Rr&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Rr.appendChild(t)),s=vu(t),l?i.display=l:ds(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Rr.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},yc=function(t,e,n,i,s,a){var o=t._gsap,l=s||Dh(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,d=o.xOffset||0,u=o.yOffset||0,m=l[0],f=l[1],g=l[2],p=l[3],_=l[4],v=l[5],y=e.split(" "),x=parseFloat(y[0])||0,w=parseFloat(y[1])||0,T,S,R,M;n?l!==Ua&&(S=m*p-f*g)&&(R=x*(p/S)+w*(-g/S)+(g*v-p*_)/S,M=x*(-f/S)+w*(m/S)-(m*v-f*_)/S,x=R,w=M):(T=Gf(t),x=T.x+(~y[0].indexOf("%")?x/100*T.width:x),w=T.y+(~(y[1]||y[0]).indexOf("%")?w/100*T.height:w)),i||i!==!1&&o.smooth?(_=x-c,v=w-h,o.xOffset=d+(_*m+v*g)-_,o.yOffset=u+(_*f+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=w,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[En]="0px 0px",a&&(ns(a,o,"xOrigin",c,x),ns(a,o,"yOrigin",h,w),ns(a,o,"xOffset",d,o.xOffset),ns(a,o,"yOffset",u,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+w)},Fa=function(t,e){var n=t._gsap||new Pf(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Fn(t,En)||"0",h,d,u,m,f,g,p,_,v,y,x,w,T,S,R,M,b,L,F,P,U,O,N,Y,z,Q,ot,mt,at,Vt,Z,st;return h=d=u=g=p=_=v=y=x=0,m=f=1,n.svg=!!(t.getCTM&&$f(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Le]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Le]!=="none"?l[Le]:"")),i.scale=i.rotate=i.translate="none"),S=Dh(t,n.svg),n.svg&&(n.uncache?(z=t.getBBox(),c=n.xOrigin-z.x+"px "+(n.yOrigin-z.y)+"px",Y=""):Y=!e&&t.getAttribute("data-svg-origin"),yc(t,Y||c,!!Y||n.originIsAbsolute,n.smooth!==!1,S)),w=n.xOrigin||0,T=n.yOrigin||0,S!==Ua&&(L=S[0],F=S[1],P=S[2],U=S[3],h=O=S[4],d=N=S[5],S.length===6?(m=Math.sqrt(L*L+F*F),f=Math.sqrt(U*U+P*P),g=L||F?Js(F,L)*Cs:0,v=P||U?Js(P,U)*Cs+g:0,v&&(f*=Math.abs(Math.cos(v*Pr))),n.svg&&(h-=w-(w*L+T*P),d-=T-(w*F+T*U))):(st=S[6],Vt=S[7],ot=S[8],mt=S[9],at=S[10],Z=S[11],h=S[12],d=S[13],u=S[14],R=Js(st,at),p=R*Cs,R&&(M=Math.cos(-R),b=Math.sin(-R),Y=O*M+ot*b,z=N*M+mt*b,Q=st*M+at*b,ot=O*-b+ot*M,mt=N*-b+mt*M,at=st*-b+at*M,Z=Vt*-b+Z*M,O=Y,N=z,st=Q),R=Js(-P,at),_=R*Cs,R&&(M=Math.cos(-R),b=Math.sin(-R),Y=L*M-ot*b,z=F*M-mt*b,Q=P*M-at*b,Z=U*b+Z*M,L=Y,F=z,P=Q),R=Js(F,L),g=R*Cs,R&&(M=Math.cos(R),b=Math.sin(R),Y=L*M+F*b,z=O*M+N*b,F=F*M-L*b,N=N*M-O*b,L=Y,O=z),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,_=180-_),m=Ue(Math.sqrt(L*L+F*F+P*P)),f=Ue(Math.sqrt(N*N+st*st)),R=Js(O,N),v=Math.abs(R)>2e-4?R*Cs:0,x=Z?1/(Z<0?-Z:Z):0),n.svg&&(Y=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!qf(Fn(t,Le)),Y&&t.setAttribute("transform",Y))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(m*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(f*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=u+a,n.scaleX=Ue(m),n.scaleY=Ue(f),n.rotation=Ue(g)+o,n.rotationX=Ue(p)+o,n.rotationY=Ue(_)+o,n.skewX=v+o,n.skewY=y+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[En]=$o(c)),n.xOffset=n.yOffset=0,n.force3D=On.force3D,n.renderTransform=n.svg?b_:Hf?Xf:M_,n.uncache=0,n},$o=function(t){return(t=t.split(" "))[0]+" "+t[1]},vl=function(t,e,n){var i=ln(e);return Ue(parseFloat(e)+parseFloat(fs(t,"x",n+"px",i)))+i},M_=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Xf(t,e)},vs="0deg",ta="0px",xs=") ",Xf=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,u=n.skewX,m=n.skewY,f=n.scaleX,g=n.scaleY,p=n.transformPerspective,_=n.force3D,v=n.target,y=n.zOrigin,x="",w=_==="auto"&&t&&t!==1||_===!0;if(y&&(d!==vs||h!==vs)){var T=parseFloat(h)*Pr,S=Math.sin(T),R=Math.cos(T),M;T=parseFloat(d)*Pr,M=Math.cos(T),a=vl(v,a,S*M*-y),o=vl(v,o,-Math.sin(T)*-y),l=vl(v,l,R*M*-y+y)}p!==ta&&(x+="perspective("+p+xs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(w||a!==ta||o!==ta||l!==ta)&&(x+=l!==ta||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+xs),c!==vs&&(x+="rotate("+c+xs),h!==vs&&(x+="rotateY("+h+xs),d!==vs&&(x+="rotateX("+d+xs),(u!==vs||m!==vs)&&(x+="skew("+u+", "+m+xs),(f!==1||g!==1)&&(x+="scale("+f+", "+g+xs),v.style[Le]=x||"translate(0, 0)"},b_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,u=n.scaleY,m=n.target,f=n.xOrigin,g=n.yOrigin,p=n.xOffset,_=n.yOffset,v=n.forceCSS,y=parseFloat(a),x=parseFloat(o),w,T,S,R,M;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Pr,c*=Pr,w=Math.cos(l)*d,T=Math.sin(l)*d,S=Math.sin(l-c)*-u,R=Math.cos(l-c)*u,c&&(h*=Pr,M=Math.tan(c-h),M=Math.sqrt(1+M*M),S*=M,R*=M,h&&(M=Math.tan(h),M=Math.sqrt(1+M*M),w*=M,T*=M)),w=Ue(w),T=Ue(T),S=Ue(S),R=Ue(R)):(w=d,R=u,T=S=0),(y&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(y=fs(m,"x",a,"px"),x=fs(m,"y",o,"px")),(f||g||p||_)&&(y=Ue(y+f-(f*w+g*S)+p),x=Ue(x+g-(f*T+g*R)+_)),(i||s)&&(M=m.getBBox(),y=Ue(y+i/100*M.width),x=Ue(x+s/100*M.height)),M="matrix("+w+","+T+","+S+","+R+","+y+","+x+")",m.setAttribute("transform",M),v&&(m.style[Le]=M)},S_=function(t,e,n,i,s){var a=360,o=Je(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Cs:1),c=l-i,h=i+c+"deg",d,u;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*du)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*du)%a-~~(c/a)*a)),t._pt=u=new wn(t._pt,e,n,i,c,r_),u.e=h,u.u="deg",t._props.push(n),u},xu=function(t,e){for(var n in e)t[n]=e[n];return t},w_=function(t,e,n){var i=xu({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,d,u,m,f;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Le]=e,o=Fa(n,1),ds(n,Le),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Le],a[Le]=e,o=Fa(n,1),a[Le]=c);for(l in Vi)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(m=ln(c),f=ln(h),d=m!==f?fs(n,l,c,f):parseFloat(c),u=parseFloat(h),t._pt=new wn(t._pt,o,l,d,u-d,gc),t._pt.u=f||0,t._props.push(l));xu(o,i)};Sn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",a=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?r+o:"border"+o+r});Go[t>1?"border"+r:r]=function(o,l,c,h,d){var u,m;if(arguments.length<4)return u=a.map(function(f){return Ui(o,f,c)}),m=u.join(" "),m.split(u[0]).length===5?u[0]:m;u=(h+"").split(" "),m={},a.forEach(function(f,g){return m[f]=u[g]=u[g]||u[(g-1)/2|0]}),o.init(l,m,d)}});var Yf={name:"css",register:xc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var a=this._props,o=t.style,l=n.vars.startAt,c,h,d,u,m,f,g,p,_,v,y,x,w,T,S,R,M;Rh||xc(),this.styles=this.styles||Vf(t),R=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(Dn[g]&&Lf(g,e,n,i,t,s)))){if(m=typeof h,f=Go[g],m==="function"&&(h=h.call(n,i,t,s),m=typeof h),m==="string"&&~h.indexOf("random(")&&(h=La(h)),f)f(this,t,g,h,n)&&(S=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",rs.lastIndex=0,rs.test(c)||(p=ln(c),_=ln(h),_?p!==_&&(c=fs(t,g,c,_)+_):p&&(h+=p)),this.add(o,"setProperty",c,h,i,s,0,0,g),a.push(g),R.push(g,0,o[g]);else if(m!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],Je(c)&&~c.indexOf("random(")&&(c=La(c)),ln(c+"")||c==="auto"||(c+=On.units[g]||ln(Ui(t,g))||""),(c+"").charAt(1)==="="&&(c=Ui(t,g))):c=Ui(t,g),u=parseFloat(c),v=m==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),d=parseFloat(h),g in gi&&(g==="autoAlpha"&&(u===1&&Ui(t,"visibility")==="hidden"&&d&&(u=0),R.push("visibility",0,o.visibility),ns(this,o,"visibility",u?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=gi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in Vi,y){if(this.styles.save(g),M=h,m==="string"&&h.substring(0,6)==="var(--"){if(h=Fn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=t.style.perspective;t.style.perspective=h,h=Fn(t,"perspective"),b?t.style.perspective=b:ds(t,"perspective")}d=parseFloat(h)}if(x||(w=t._gsap,w.renderTransform&&!e.parseTransform||Fa(t,e.parseTransform),T=e.smoothOrigin!==!1&&w.smooth,x=this._pt=new wn(this._pt,o,Le,0,1,w.renderTransform,w,0,-1),x.dep=1),g==="scale")this._pt=new wn(this._pt,w,"scaleY",w.scaleY,(v?Cr(w.scaleY,v+d):d)-w.scaleY||0,gc),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){R.push(En,0,o[En]),h=x_(h),w.svg?yc(t,h,0,T,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==w.zOrigin&&ns(this,w,"zOrigin",w.zOrigin,_),ns(this,o,g,$o(c),$o(h)));continue}else if(g==="svgOrigin"){yc(t,h,1,T,0,this);continue}else if(g in Wf){S_(this,w,g,u,v?Cr(u,v+h):h);continue}else if(g==="smoothOrigin"){ns(this,w,"smooth",w.smooth,h);continue}else if(g==="force3D"){w[g]=h;continue}else if(g==="transform"){w_(this,h,t);continue}}else g in o||(g=zr(g)||g);if(y||(d||d===0)&&(u||u===0)&&!s_.test(h)&&g in o)p=(c+"").substr((u+"").length),d||(d=0),_=ln(h)||(g in On.units?On.units[g]:p),p!==_&&(u=fs(t,g,c,_)),this._pt=new wn(this._pt,y?w:o,g,u,(v?Cr(u,v+d):d)-u,!y&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?l_:gc),this._pt.u=_||0,y&&M!==h?(this._pt.b=c,this._pt.e=M,this._pt.r=o_):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=a_);else if(g in o)v_.call(this,t,g,c,v?v+h:h);else if(g in t)this.add(t,g,c||t[g],v?v+h:h,i,s);else if(g!=="parseTransform"){xh(g,h);continue}y||(g in o?R.push(g,0,o[g]):typeof t[g]=="function"?R.push(g,2,t[g]()):R.push(g,1,c||t[g])),a.push(g)}}S&&Ff(this)},render:function(t,e){if(e.tween._time||!Ph())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ui,aliases:gi,getSetter:function(t,e,n){var i=gi[e];return i&&i.indexOf(",")<0&&(e=i),e in Vi&&e!==En&&(t._gsap.x||Ui(t,"x"))?n&&uu===n?e==="scale"?d_:u_:(uu=n||{})&&(e==="scale"?f_:p_):t.style&&!_h(t.style[e])?c_:~e.indexOf("-")?h_:Ah(t,e)},core:{_removeProperty:ds,_getMatrix:Dh}};An.utils.checkPrefix=zr;An.core.getStyleSaver=Vf;(function(r,t,e,n){var i=Sn(r+","+t+","+e,function(s){Vi[s]=1});Sn(t,function(s){On.units[s]="deg",Wf[s]=1}),gi[i[13]]=r+","+t,Sn(n,function(s){var a=s.split(":");gi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Sn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){On.units[r]="px"});An.registerPlugin(Yf);var se=An.registerPlugin(Yf)||An;se.core.Tween;const E_={profile:"Профиль",progress_c:"Прогресс коллекции",tagline:"Кости · Карты · Судьба",resume_hint:"Твой бой ещё идёт",play_hint:"Нажмите, чтобы начать матч",daily_d:"Заберите бонус судьбы",daily_done:"Возвращайтесь завтра",collection_t:"Коллекция карт",collected:"собрано",search_ph:"Поиск карты, героя или масти...",suits:"Масти",make_deck:"Создать колоду",pack_open:"Открытие пака",take_all:"Забрать все",cards_added:"Карт добавлено в коллекцию: {n}",tap_next:"нажмите, чтобы продолжить",chance:"шанс",got_c:"Обычная карта",got_r:"Редкая карта!",got_e:"Эпическая карта!",got_l:"Легендарная карта!",tag_hit:"Хит",tag_epic:"Выгодно",tag_best:"Новинка",refresh_in:"Обновление через",season_name:"Судьба",days_left:"Осталось: {n} дн.",pass_level:"Уровень пропуска",prem_active:"Премиум-пропуск активен",prem_title:"Премиум-пропуск",prem_d:"Все награды премиум-ряда, 30 уровней",activate:"Активировать",xp:"опыта",match_over:"Матч завершён",win_sub:"Соперник повержен",lose_sub:"Судьба отвернулась",win_rewards:"Награды за победу",streak:"Серия побед",new_card:"Новая карта!",again:"Ещё раз",to_menu:"В меню",your_hand:"Твоя рука",help:"Помощь",pts:"очков рейтинга",to_rank:"До ранга «{r}» осталось {n}",title:"Dreadroll",play:"В бой",play_card:"Разыграть",waiting_host:"Ждём, когда создатель начнёт бой",home:"Главная",cards:"Карты",shop:"Магазин",pass:"Пропуск",top:"Рейтинг",quick:"Быстрый режим",quick_d:"случайный бой",duel:"Дуэль",duel_d:"1 на 1 · рейтинг",team:"Командный 2 на 2",team_d:"с другом",boss_left:"попытки: {n} из 3",boss_dead_s:"новый босс завтра",boss:"Босс",boss_d:"Награды ×2",maze:"Тёмный лабиринт",maze_d:"6 залов, одна жизнь",event:"Событие",energy:"Энергия",gold:"Золото",gems:"Кристаллы",lvl:"Ур.",rank:"Ранг",rating:"Рейтинг",season:"Сезон",no_energy:"Не хватает энергии",no_money:"Не хватает средств",next_energy:"Следующая через",attack:"Атака",defense:"Защита",resource:"Ресурс",mana:"Мана",armor:"Броня",hp:"Здоровье",throw_hint:"Потряси и брось кости",tap_throw:"Бросить",reroll:"Перебросить",reroll_sel:"Перебросить ({n})",commit:"Применить",end_turn:"Конец хода",your_turn:"Твой ход",enemy_turn:"Ход противника",ally_turn:"Ход союзника",swap_hint:"Нажми на две кости, чтобы поменять их местами",cards_hint:"Разыгрывай карты за ману",not_enough_mana:"Не хватает маны",pick_target:"Цель",fate:"Судьба! ×1.5",victory:"Победа",defeat:"Поражение",rewards:"Награды",continue:"Продолжить",surrender:"Сдаться",surrender_q:"Сдаться и покинуть бой?",yes:"Да",no:"Нет",close:"Закрыть",back:"Назад",ok:"Понятно",collection:"Коллекция",deck:"Колода",all:"Все",progress:"Собрано",copies:"Копии",level:"Уровень",upgrade:"Улучшить",max_lv:"Максимальный уровень",in_deck:"В колоде",add_deck:"В колоду",remove_deck:"Убрать",deck_full:"В колоде уже 12 карт",deck_need:"Нужно ровно 12 карт",save_deck:"Сохранить колоду",make_ava:"Сделать аватаром",locked:"Не найдена",new:"Новая",r_C:"Обычная",r_R:"Редкая",r_E:"Эпическая",r_L:"Легендарная",s_k:"Кости",s_b:"Кровь",s_r:"Руны",s_s:"Тени",packs:"Наборы карт",p_small:"Малый пак карт",p_big:"Большой пак карт",p_epic:"Эпический пак «Судьба»",p_legend:"Легендарный пак ×10",p_small_d:"3 карты",p_big_d:"10 карт, эпическая гарантирована",p_epic_d:"5 карт, эпическая гарантирована",p_legend_d:"10 карт, легендарная гарантирована",open:"Открыть",tap_open:"Нажми, чтобы открыть",daily_offers:"Предложения дня",buy:"Купить",bought:"Куплено",free:"Бесплатно",take:"Забрать",gems_for_stars:"Кристаллы",best:"Выгодно",energy_pack:"Энергия",pass_title:"Боевой пропуск",pass_free:"Бесплатно",pass_prem:"Премиум",pass_buy:"Открыть премиум",pass_xp:"Опыт пропуска",claim:"Забрать",claimed:"Получено",daily:"Ежедневная награда",day:"День",mail:"Почта",mail_empty:"Писем пока нет",settings:"Настройки",language:"Язык",sound:"Звук",on:"Вкл",off:"Выкл",promo:"Промокод",apply:"Применить",friends:"Друзья",invite:"Позвать друга",invite_d:"Вам обоим — 30 кристаллов и набор",copy:"Скопировать",copied:"Скопировано",world:"Мир",you:"Ты",place:"место",online:"в сети",no_friends:"Позови друзей — сражайтесь вместе 2 на 2",searching:"Ищем соперника",searching_d:"Если живой игрок не найдётся, сразишься с тенью игрока",cancel:"Отмена",found:"Соперник найден",room:"Комната",room_d:"Отправь другу ссылку — когда он зайдёт, начинайте бой",waiting_friend:"Ждём друга…",start:"Начать",share:"Отправить другу",join_room:"Войти в комнату",code:"Код",host:"Создатель",guest:"Друг",vs_pair:"Против вас — пара сильных теней",boss_tries:"Ежедневный рейд · {n}/3",boss_dead:"Босс повержен — новый завтра",boss_hp:"Здоровье босса",maze_step:"Зал {n} из 6",maze_pick:"Выбери дар",maze_go:"В следующий зал",maze_quit:"Покинуть лабиринт",maze_start:"Войти в лабиринт",g_heal:"Исцеление +{n}",g_max:"Здоровье макс. +{n}",g_gold:"Золото +{n}",g_arm:"Броня в начале боя +{n}",g_dice:"Кости +{n} в начале боя",intent_atk:"Атакует",intent_def:"Защищается",intent_heal:"Лечится",intent_buff:"Усиливается",intent_poison:"Отравляет",intent_weak:"Ослабляет",intent_aoe:"Бьёт всех",st_poison:"Яд",st_weak:"Слабость",st_boost:"Ярость",st_atkplus:"Сила",st_dice:"Удача",st_buff:"Мощь",e_dmg:"Урон {n}",e_pierce:"Урон {n} сквозь броню",e_aoe:"Урон {n} всем врагам",e_arm:"Броня {n}",e_heal:"Лечение {n}",e_mana:"Мана +{n}",e_draw:"Взять карт: {n}",e_poison:"Яд {n}",e_poisonall:"Яд {n} всем",e_weak:"Слабость {n} х.",e_boost:"Атака ×2 в этот ход",e_atkplus:"Атака +{n}",e_dice:"Кости +{n}",e_reroll:"Переброс +{n}",e_self:"Потеря {n} здоровья",e_life:"Вампиризм",e_teamarm:"Броня {n} союзникам",e_fate:"Урон: сумма костей ×{n}",e_exec:"Урон {n}, ×2 по раненым",e_cleanse:"Снять яд и слабость",tut1:"Брось кости: потряси их пальцем и отпусти.",tut2:"Кость в Атаке — урон, в Защите — броня, в Ресурсе — мана для карт. Нажми две кости, чтобы поменять местами.",tut3:"Нажми «Применить», затем разыгрывай карты за ману.",tut4:"Когда закончишь — «Конец хода». Противник покажет намерение заранее.",guest_buy:"Покупки доступны в Telegram",err:"Ошибка, попробуй ещё раз",turn_timer:"с",rank_up:"Новый ранг",lvl_up:"Новый уровень",vs:"против",ghost:"тень",live:"вживую",round:"Раунд",deck_cards:"в колоде",disc:"сброс",opp_played:"разыгрывает"},yu={profile:"Профиль",progress_c:"Прогресс коллекции",tagline:"Кости · Карты · Судьба",resume_hint:"Твой бой ещё идёт",play_hint:"Нажмите, чтобы начать матч",daily_d:"Заберите бонус судьбы",daily_done:"Возвращайтесь завтра",collection_t:"Card Collection",collected:"collected",search_ph:"Search cards…",suits:"Suits",make_deck:"Build deck",pack_open:"Pack Opening",take_all:"Take all",cards_added:"{n} cards added to collection",tap_next:"tap to continue",chance:"chance",got_c:"Common card",got_r:"Rare card!",got_e:"Epic card!",got_l:"Legendary card!",tag_hit:"Hit",tag_epic:"Value",tag_best:"New",refresh_in:"Refresh in",season_name:"FATE",days_left:"{n} days left",pass_level:"Pass level",prem_active:"Premium pass active",prem_title:"Premium Pass",prem_d:"All premium rewards, 30 levels",activate:"Activate",xp:"XP",match_over:"Match over",win_sub:"Your foe has fallen",lose_sub:"Fate turned away",win_rewards:"Victory rewards",streak:"Win streak",new_card:"New card!",again:"Play again",to_menu:"Menu",your_hand:"Your hand",help:"Help",pts:"rating points",to_rank:"{n} to {r}",title:"Dreadroll",play:"Battle",play_card:"Play",waiting_host:"Waiting for the host to start",home:"Home",cards:"Cards",shop:"Shop",pass:"Pass",top:"Ranking",quick:"Quick Battle",quick_d:"random match",duel:"Duel",duel_d:"1 vs 1 · ranked",team:"2 vs 2",team_d:"with a friend",boss_left:"tries: {n} of 3",boss_dead_s:"new boss tomorrow",boss:"Daily Boss",boss_d:"Rewards ×2",maze:"Dark Labyrinth",maze_d:"6 halls, one life",event:"Event",energy:"Energy",gold:"Gold",gems:"Gems",lvl:"Lv.",rank:"Rank",rating:"Rating",season:"Season",no_energy:"Not enough energy",no_money:"Not enough funds",next_energy:"Next in",attack:"Attack",defense:"Defense",resource:"Resource",mana:"Mana",armor:"Armor",hp:"Health",throw_hint:"Shake and throw the dice",tap_throw:"Throw",reroll:"Reroll",reroll_sel:"Reroll ({n})",commit:"Apply",end_turn:"End turn",your_turn:"Your turn",enemy_turn:"Enemy turn",ally_turn:"Ally turn",swap_hint:"Tap two dice to swap them",cards_hint:"Play cards with mana",not_enough_mana:"Not enough mana",pick_target:"Target",fate:"Fate! ×1.5",victory:"Victory",defeat:"Defeat",rewards:"Rewards",continue:"Continue",surrender:"Surrender",surrender_q:"Surrender and leave the battle?",yes:"Yes",no:"No",close:"Close",back:"Back",ok:"Got it",collection:"Collection",deck:"Deck",all:"All",progress:"Collected",copies:"Copies",level:"Level",upgrade:"Upgrade",max_lv:"Max level",in_deck:"In deck",add_deck:"Add to deck",remove_deck:"Remove",deck_full:"Deck already has 12 cards",deck_need:"Deck needs exactly 12 cards",save_deck:"Save deck",make_ava:"Set as avatar",locked:"Not found",new:"New",r_C:"Common",r_R:"Rare",r_E:"Epic",r_L:"Legendary",s_k:"Bones",s_b:"Blood",s_r:"Runes",s_s:"Shadows",packs:"Card packs",p_small:"Small Pack",p_big:"Big Pack",p_epic:"Epic Pack",p_legend:"Legendary Pack",p_small_d:"3 cards",p_big_d:"10 cards, epic guaranteed",p_epic_d:"5 cards, epic guaranteed",p_legend_d:"10 cards, legendary guaranteed",open:"Open",tap_open:"Tap to open",daily_offers:"Daily offers",buy:"Buy",bought:"Bought",free:"Free",take:"Take",gems_for_stars:"Gems",best:"Best value",energy_pack:"Energy",pass_title:"Battle Pass",pass_free:"Free",pass_prem:"Premium",pass_buy:"Unlock premium",pass_xp:"Pass XP",claim:"Claim",claimed:"Claimed",daily:"Daily reward",day:"Day",mail:"Mail",mail_empty:"No mail yet",settings:"Settings",language:"Language",sound:"Sound",on:"On",off:"Off",promo:"Promo code",apply:"Apply",friends:"Friends",invite:"Invite a friend",invite_d:"You both get 30 gems and a pack",copy:"Copy",copied:"Copied",world:"World",you:"You",place:"place",online:"online",no_friends:"Invite friends and fight together 2 vs 2",searching:"Searching for an opponent",searching_d:"If no live player is found, you will fight a player’s shadow",cancel:"Cancel",found:"Opponent found",room:"Room",room_d:"Send the link to a friend — start once they join",waiting_friend:"Waiting for your friend…",start:"Start",share:"Send to a friend",join_room:"Join room",code:"Code",host:"Host",guest:"Friend",vs_pair:"You face a pair of strong shadows",boss_tries:"Daily raid · {n}/3",boss_dead:"Boss defeated — a new one tomorrow",boss_hp:"Boss health",maze_step:"Hall {n} of 6",maze_pick:"Choose a gift",maze_go:"Next hall",maze_quit:"Leave the labyrinth",maze_start:"Enter the labyrinth",g_heal:"Heal +{n}",g_max:"Max health +{n}",g_gold:"Gold +{n}",g_arm:"Armor at battle start +{n}",g_dice:"Dice +{n} at battle start",intent_atk:"Attacks",intent_def:"Defends",intent_heal:"Heals",intent_buff:"Grows stronger",intent_poison:"Poisons",intent_weak:"Weakens",intent_aoe:"Hits everyone",st_poison:"Poison",st_weak:"Weak",st_boost:"Fury",st_atkplus:"Power",st_dice:"Luck",st_buff:"Might",e_dmg:"Deal {n}",e_pierce:"Deal {n}, ignores armor",e_aoe:"Deal {n} to all foes",e_arm:"Armor {n}",e_heal:"Heal {n}",e_mana:"Mana +{n}",e_draw:"Draw {n}",e_poison:"Poison {n}",e_poisonall:"Poison {n} to all",e_weak:"Weak {n} turns",e_boost:"Attack ×2 this turn",e_atkplus:"Attack +{n}",e_dice:"Dice +{n}",e_reroll:"Reroll +{n}",e_self:"Lose {n} health",e_life:"Lifesteal",e_teamarm:"Armor {n} to allies",e_fate:"Deal sum of dice ×{n}",e_exec:"Deal {n}, ×2 vs wounded",e_cleanse:"Remove poison and weak",tut1:"Throw the dice: shake them with your finger and let go.",tut2:"A die in Attack deals damage, in Defense gives armor, in Resource gives mana for cards. Tap two dice to swap them.",tut3:"Tap “Apply”, then play cards with your mana.",tut4:"When you are done — “End turn”. The enemy shows its intent in advance.",guest_buy:"Purchases are available in Telegram",err:"Error, try again",turn_timer:"s",rank_up:"New rank",lvl_up:"Level up",vs:"vs",ghost:"shadow",live:"live",round:"Round",deck_cards:"in deck",disc:"discard",opp_played:"plays"},T_=["ru","uk","be","kk","ky","uz","tg","hy","az","ka"];let el="en";function A_(r){const t=window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code||navigator.language||"en";return el=T_.includes(t.slice(0,2))?"ru":"en"}const jf=r=>el=r,Ke=()=>el;function B(r,t){let e=(el==="ru"?E_:yu)[r]??yu[r]??r;if(t)for(const n in t)e=e.replace("{"+n+"}",t[n]);return e}const Ot={cards:{},enemies:{}},C_=new Set(["dmg","pierce","aoe","arm","heal","poison","poisonall","teamarm","exec","atkplus"]),Yr="16",ai=r=>`/art/${r}?v=${Yr}`,Kf={k:'<path fill-rule="evenodd" d="M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z"/>',b:'<path d="M12 2c3 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 3-7 6-12z"/>',r:'<path d="M12 2l8 5v10l-8 5-8-5V7zM12 6l-1 5h-3l4 7 1-5h3z"/>',s:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>'},R_=r=>`<svg viewBox="0 0 24 24" class="sico s-${r}"><g fill="currentColor">${Kf[r]}</g></svg>`;function nl(r,t=1){const e=Ot.cards[r];return e?e.eff.map(([n,i])=>[n,C_.has(n)?Math.round(i*(1+.12*(t-1))):i]):[]}const as=r=>{const t=Ot.cards[r];return t?Ke()==="ru"&&t.ru||t.en:r},P_=r=>{const t=Ot.enemies[r];return t?Ke()==="ru"&&t.ru||t.en:r},Zf=(r,t)=>nl(r,t).map(([e,n])=>B("e_"+e,{n})).join(". "),L_=r=>ai("ui2/"+r),xl=r=>`/art/r/${r}?v=${Yr}`,D_={sw:'<path d="M20 3l1 1-9.5 9.5 1.5 1.5-1.5 1.5-1.8-1.8L6 18.4V20H4v-2h1.6l3.7-3.7-1.8-1.8L9 11l1.5 1.5L20 3z"/>',sh:'<path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/>',he:'<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',sk:Kf.k,ma:'<path d="M12 2l6 9-6 11-6-11z"/>',ca:'<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm5 5l-3 4 3 4 3-4z"/>',di:'<path fill-rule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM8 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',st:'<path d="M12 2l2.2 6.8H21l-5.5 4 2.1 6.7L12 15.4l-5.6 4.1 2.1-6.7-5.5-4h6.8z"/>'},I_={dmg:"sw",pierce:"sw",aoe:"sw",exec:"sw",fate:"sw",atkplus:"sw",boost:"sw",arm:"sh",teamarm:"sh",heal:"he",life:"he",poison:"sk",poisonall:"sk",weak:"sk",self:"sk",mana:"ma",draw:"ca",dice:"di",reroll:"di",cleanse:"st"},N_=r=>`<svg viewBox="0 0 24 24"><g fill="currentColor">${D_[r]}</g></svg>`;function ti(r,t={}){const e=Ot.cards[r];if(!e)return"";const n=t.lv||1,i=t.locked?"":nl(r,n).slice(0,3).map(([s,a])=>`<span title="${B("e_"+s,{n:a})}">${N_(I_[s]||"st")}<b>${typeof a=="number"&&s!=="life"&&s!=="cleanse"&&s!=="boost"?(s==="mana"||s==="draw"||s==="dice"||s==="reroll"||s==="atkplus"?"+":"")+a:""}</b></span>`).join("");return`<div class="card rc r-${e.r} s-${e.suit}${t.locked?" locked":""}" data-c="${r}">
    <div class="rc-art"><img src="${ai("cards/"+r+".webp")}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="rc-name"><b>${as(r)}</b></div>
    <img class="rc-frame" src="${xl("card_"+e.r+".webp")}" alt="">
    <img class="rc-suit" src="${xl("suit_"+e.suit+".webp")}" alt="">
    <b class="rc-cost">${e.cost}</b>
    <b class="rc-rar">${B("r_"+e.r)}</b>
    ${t.n!=null&&!t.locked?`<b class="rc-n">x${t.n}</b>`:""}
    <div class="rc-st">${i}</div>
    ${n>1&&!t.locked?`<b class="rc-lv">${n}</b>`:""}
    ${t.isNew?Ke()==="ru"?`<img class="rc-new" src="${xl("tag_new.webp")}" alt="">`:`<b class="rc-newt">${B("new")}</b>`:""}
    ${t.locked?'<div class="c-lock"></div>':""}
    ${t.inDeck?'<div class="c-deck"></div>':""}
    ${t.up?'<div class="c-up"></div>':""}
  </div>`}function U_(r,t={}){const e=Ot.cards[r];if(!e)return"";const n=t.lv||1;return`<div class="card ca r-${e.r} s-${e.suit}" data-c="${r}">
    <div class="ca-art"><img src="${ai("cards/"+r+".webp")}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="ca-name">${as(r)}</div>
    <div class="ca-eff">${Zf(r,n)}</div>
    <img class="ca-frame" src="${L_("cardA.png")}" alt="">
    <div class="ca-cost"><b>${e.cost}</b></div>
    <div class="ca-rar">${B("r_"+e.r)}</div>
    ${n>1?`<div class="ca-lv">${n}</div>`:""}
  </div>`}function F_(r){return ai("enemies/"+r+".webp")}function Fi(r){return ai("cards/"+r+".webp")}let ea,il=(()=>{try{return localStorage.getItem("kd_snd")!=="0"}catch{return!0}})();const Mu=()=>il;function O_(r){il=r;try{localStorage.setItem("kd_snd",r?"1":"0")}catch{}}function Jf(){if(!ea)try{ea=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return ea.state==="suspended"&&ea.resume(),ea}function Rn(r,t=.12,e="sine",n=.15,i=0,s=0){const a=il&&Jf();if(!a)return;const o=a.currentTime+i,l=a.createOscillator(),c=a.createGain();l.type=e,l.frequency.setValueAtTime(r,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,r+s),o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+.01),c.gain.exponentialRampToValueAtTime(5e-4,o+t),l.connect(c).connect(a.destination),l.start(o),l.stop(o+t+.02)}function yl(r=.08,t=.12,e=0,n=1500){const i=il&&Jf();if(!i)return;const s=i.currentTime+e,a=i.createBuffer(1,i.sampleRate*r,i.sampleRate),o=a.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=(Math.random()*2-1)*(1-d/o.length);const l=i.createBufferSource(),c=i.createBiquadFilter(),h=i.createGain();c.type="highpass",c.frequency.value=n,h.gain.value=t,l.buffer=a,l.connect(c).connect(h).connect(i.destination),l.start(s)}const Ft={tap:()=>Rn(660,.05,"triangle",.06),dice:()=>{for(let r=0;r<7;r++)yl(.04,.1,r*.07+Math.random()*.03,2500)},hop:()=>Rn(520+Math.random()*60,.07,"triangle",.07),coin:()=>{Rn(1320,.08,"square",.05),Rn(1760,.14,"square",.05,.06)},big:()=>[523,659,784,1047].forEach((r,t)=>Rn(r,.25,"triangle",.09,t*.08)),boom:()=>{yl(.35,.25,0,200),Rn(90,.4,"sawtooth",.12,0,-50)},shield:()=>Rn(300,.3,"sine",.12,0,500),safe:()=>{Rn(200,.06,"square",.06),Rn(160,.08,"square",.05,.05)},build:()=>{Rn(392,.1,"triangle",.08),Rn(587,.18,"triangle",.08,.08)},clack:(r=.5)=>{yl(.03,.05+.12*r,0,1800+Math.random()*1500),Rn(900+Math.random()*500,.03,"square",.02+.03*r)},fail:()=>Rn(220,.25,"sawtooth",.07,0,-90)};const Ih="170",k_=0,bu=1,z_=2,Qf=1,tp=2,Ii=3,ps=0,mn=1,pi=2,os=0,Lr=1,Ea=2,Su=3,wu=4,B_=5,Ps=100,V_=101,H_=102,G_=103,$_=104,W_=200,q_=201,X_=202,Y_=203,Mc=204,bc=205,j_=206,K_=207,Z_=208,J_=209,Q_=210,tg=211,eg=212,ng=213,ig=214,Sc=0,wc=1,Ec=2,Br=3,Tc=4,Ac=5,Cc=6,Rc=7,ep=0,sg=1,rg=2,ls=0,ag=1,og=2,lg=3,np=4,cg=5,hg=6,ug=7,ip=300,Vr=301,Hr=302,Pc=303,Lc=304,sl=306,Dc=1e3,Ns=1001,Ic=1002,si=1003,dg=1004,qa=1005,vi=1006,Ml=1007,Us=1008,Hi=1009,sp=1010,rp=1011,Oa=1012,Nh=1013,Hs=1014,Oi=1015,Va=1016,Uh=1017,Fh=1018,Gr=1020,ap=35902,op=1021,lp=1022,ei=1023,cp=1024,hp=1025,Dr=1026,$r=1027,up=1028,Oh=1029,dp=1030,kh=1031,zh=1033,Ro=33776,Po=33777,Lo=33778,Do=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,kc=36196,zc=37492,Bc=37496,Vc=37808,Hc=37809,Gc=37810,$c=37811,Wc=37812,qc=37813,Xc=37814,Yc=37815,jc=37816,Kc=37817,Zc=37818,Jc=37819,Qc=37820,th=37821,Io=36492,eh=36494,nh=36495,fp=36283,ih=36284,sh=36285,rh=36286,fg=3200,pg=3201,pp=0,mg=1,Qi="",fn="srgb",jr="srgb-linear",rl="linear",pe="srgb",Qs=7680,Eu=519,_g=512,gg=513,vg=514,mp=515,xg=516,yg=517,Mg=518,bg=519,ah=35044,Tu="300 es",ki=2e3,Wo=2001;class Kr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=Math.PI/180,oh=180/Math.PI;function cs(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function pn(r,t,e){return Math.max(t,Math.min(e,r))}function Sg(r,t){return(r%t+t)%t}function Sl(r,t,e){return(1-e)*r+e*t}function mi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function me(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,s,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],f=n[8],g=i[0],p=i[3],_=i[6],v=i[1],y=i[4],x=i[7],w=i[2],T=i[5],S=i[8];return s[0]=a*g+o*v+l*w,s[3]=a*p+o*y+l*T,s[6]=a*_+o*x+l*S,s[1]=c*g+h*v+d*w,s[4]=c*p+h*y+d*T,s[7]=c*_+h*x+d*S,s[2]=u*g+m*v+f*w,s[5]=u*p+m*y+f*T,s[8]=u*_+m*x+f*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,m=c*s-a*l,f=e*d+n*u+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/f;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=u*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-o*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wl=new jt;function _p(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function qo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wg(){const r=qo("canvas");return r.style.display="block",r}const Au={};function va(r){r in Au||(Au[r]=!0,console.warn(r))}function Eg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Tg(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ag(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?rl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function zi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ir(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Cu=[.64,.33,.3,.6,.15,.06],Ru=[.2126,.7152,.0722],Pu=[.3127,.329],Lu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[jr]:{primaries:Cu,whitePoint:Pu,transfer:rl,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:Ru,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Cu,whitePoint:Pu,transfer:pe,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:Ru,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});let tr;class Cg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=qo("canvas")),tr.width=t.width,tr.height=t.height;const n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=zi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rg=0;class gp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(El(i[a].image)):s.push(El(i[a]))}else s=El(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function El(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Cg.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pg=0;class _n extends Kr{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,n=Ns,i=Ns,s=vi,a=Us,o=ei,l=Hi,c=_n.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=cs(),this.name="",this.source=new gp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ip)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dc:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dc:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ip;_n.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,i=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],f=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(m+1)/2,w=(_+1)/2,T=(h+u)/4,S=(d+g)/4,R=(f+p)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=S/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=R/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=S/s,i=R/s),this.set(n,i,s,e),this}let v=Math.sqrt((p-f)*(p-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-f)/v,this.y=(d-g)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+_-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lg extends Kr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new gp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gs extends Lg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vp extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dg extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let $s=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],m=s[a+1],f=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=f,t[e+3]=g;return}if(d!==g||l!==u||c!==m||h!==f){let p=1-o;const _=l*u+c*m+h*f+d*g,v=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){const w=Math.sqrt(y),T=Math.atan2(w,_*v);p=Math.sin(p*T)/w,o=Math.sin(o*T)/w}const x=o*v;if(l=l*p+u*x,c=c*p+m*x,h=h*p+f*x,d=d*p+g*x,p===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],m=s[a+2],f=s[a+3];return t[e]=o*f+h*d+l*m-c*u,t[e+1]=l*f+h*u+c*d-o*m,t[e+2]=c*f+h*m+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),m=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"YXZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"ZXY":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"ZYX":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"YZX":this._x=u*h*d+c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d-u*m*f;break;case"XZY":this._x=u*h*d-c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d+u*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-i)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(s-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class ${constructor(t=0,e=0,n=0){$.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new $,Iu=new $s;class Ha{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(s,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),Ya.subVectors(this.max,na),er.subVectors(t.a,na),nr.subVectors(t.b,na),ir.subVectors(t.c,na),Wi.subVectors(nr,er),qi.subVectors(ir,nr),ys.subVectors(er,ir);let e=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-ys.z,ys.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,ys.z,0,-ys.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-ys.y,ys.x,0];return!Al(e,er,nr,ir,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Al(e,er,nr,ir,Ya))?!1:(ja.crossVectors(Wi,qi),e=[ja.x,ja.y,ja.z],Al(e,er,nr,ir,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new $,new $,new $,new $,new $,new $,new $,new $],Kn=new $,Xa=new Ha,er=new $,nr=new $,ir=new $,Wi=new $,qi=new $,ys=new $,na=new $,Ya=new $,ja=new $,Ms=new $;function Al(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ms.fromArray(r,s);const o=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ig=new Ha,ia=new $,Cl=new $;class Bh{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ig.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);const e=ia.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ia,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Cl)),this.expandByPoint(ia.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new $,Rl=new $,Ka=new $,Xi=new $,Pl=new $,Za=new $,Ll=new $;let xp=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rl.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(Rl);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ka),o=Xi.dot(this.direction),l=-Xi.dot(Ka),c=Xi.lengthSq(),h=Math.abs(1-a*a);let d,u,m,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){const g=1/h;d*=g,u*=g,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Rl).addScaledVector(Ka,u),m}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const n=wi.dot(this.direction),i=wi.dot(wi)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,i,s){Pl.subVectors(e,t),Za.subVectors(n,t),Ll.crossVectors(Pl,Za);let a=this.direction.dot(Ll),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,t);const l=o*this.direction.dot(Za.crossVectors(Xi,Za));if(l<0)return null;const c=o*this.direction.dot(Pl.cross(Xi));if(c<0||l+c>a)return null;const h=-o*Xi.dot(Ll);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class Ae{constructor(t,e,n,i,s,a,o,l,c,h,d,u,m,f,g,p){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,d,u,m,f,g,p)}set(t,e,n,i,s,a,o,l,c,h,d,u,m,f,g,p){const _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=m,_[7]=f,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/sr.setFromMatrixColumn(t,0).length(),s=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,m=a*d,f=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+f*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=f+m*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,f=c*h,g=c*d;e[0]=u+g*o,e[4]=f*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-f,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,f=c*h,g=c*d;e[0]=u-g*o,e[4]=-a*d,e[8]=f+m*o,e[1]=m+f*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,m=a*d,f=o*h,g=o*d;e[0]=l*h,e[4]=f*c-m,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=m*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,f=o*l,g=o*c;e[0]=l*h,e[4]=g-u*d,e[8]=f*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+f,e[10]=u-g*d}else if(t.order==="XZY"){const u=a*l,m=a*c,f=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=a*h,e[9]=m*d-f,e[2]=f*d-m,e[6]=o*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ng,t,Ug)}lookAt(t,e,n){const i=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Yi.crossVectors(n,Pn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Yi.crossVectors(n,Pn)),Yi.normalize(),Ja.crossVectors(Pn,Yi),i[0]=Yi.x,i[4]=Ja.x,i[8]=Pn.x,i[1]=Yi.y,i[5]=Ja.y,i[9]=Pn.y,i[2]=Yi.z,i[6]=Ja.z,i[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],f=n[2],g=n[6],p=n[10],_=n[14],v=n[3],y=n[7],x=n[11],w=n[15],T=i[0],S=i[4],R=i[8],M=i[12],b=i[1],L=i[5],F=i[9],P=i[13],U=i[2],O=i[6],N=i[10],Y=i[14],z=i[3],Q=i[7],ot=i[11],mt=i[15];return s[0]=a*T+o*b+l*U+c*z,s[4]=a*S+o*L+l*O+c*Q,s[8]=a*R+o*F+l*N+c*ot,s[12]=a*M+o*P+l*Y+c*mt,s[1]=h*T+d*b+u*U+m*z,s[5]=h*S+d*L+u*O+m*Q,s[9]=h*R+d*F+u*N+m*ot,s[13]=h*M+d*P+u*Y+m*mt,s[2]=f*T+g*b+p*U+_*z,s[6]=f*S+g*L+p*O+_*Q,s[10]=f*R+g*F+p*N+_*ot,s[14]=f*M+g*P+p*Y+_*mt,s[3]=v*T+y*b+x*U+w*z,s[7]=v*S+y*L+x*O+w*Q,s[11]=v*R+y*F+x*N+w*ot,s[15]=v*M+y*P+x*Y+w*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],f=t[3],g=t[7],p=t[11],_=t[15];return f*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*m-n*l*m)+g*(+e*l*m-e*c*u+s*a*u-i*a*m+i*c*h-s*l*h)+p*(+e*c*d-e*o*m-s*a*d+n*a*m+s*o*h-n*c*h)+_*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],f=t[12],g=t[13],p=t[14],_=t[15],v=d*p*c-g*u*c+g*l*m-o*p*m-d*l*_+o*u*_,y=f*u*c-h*p*c-f*l*m+a*p*m+h*l*_-a*u*_,x=h*g*c-f*d*c+f*o*m-a*g*m-h*o*_+a*d*_,w=f*d*l-h*g*l-f*o*u+a*g*u+h*o*p-a*d*p,T=e*v+n*y+i*x+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/T;return t[0]=v*S,t[1]=(g*u*s-d*p*s-g*i*m+n*p*m+d*i*_-n*u*_)*S,t[2]=(o*p*s-g*l*s+g*i*c-n*p*c-o*i*_+n*l*_)*S,t[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*m-n*l*m)*S,t[4]=y*S,t[5]=(h*p*s-f*u*s+f*i*m-e*p*m-h*i*_+e*u*_)*S,t[6]=(f*l*s-a*p*s-f*i*c+e*p*c+a*i*_-e*l*_)*S,t[7]=(a*u*s-h*l*s+h*i*c-e*u*c-a*i*m+e*l*m)*S,t[8]=x*S,t[9]=(f*d*s-h*g*s-f*n*m+e*g*m+h*n*_-e*d*_)*S,t[10]=(a*g*s-f*o*s+f*n*c-e*g*c-a*n*_+e*o*_)*S,t[11]=(h*o*s-a*d*s-h*n*c+e*d*c+a*n*m-e*o*m)*S,t[12]=w*S,t[13]=(h*g*i-f*d*i+f*n*u-e*g*u-h*n*p+e*d*p)*S,t[14]=(f*o*i-a*g*i-f*n*l+e*g*l+a*n*p-e*o*p)*S,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,m=s*h,f=s*d,g=a*h,p=a*d,_=o*d,v=l*c,y=l*h,x=l*d,w=n.x,T=n.y,S=n.z;return i[0]=(1-(g+_))*w,i[1]=(m+x)*w,i[2]=(f-y)*w,i[3]=0,i[4]=(m-x)*T,i[5]=(1-(u+_))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(f+y)*S,i[9]=(p-v)*S,i[10]=(1-(u+g))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=sr.set(i[0],i[1],i[2]).length();const a=sr.set(i[4],i[5],i[6]).length(),o=sr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Zn.copy(this);const c=1/s,h=1/a,d=1/o;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=ki){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let m,f;if(o===ki)m=-(a+s)/(a-s),f=-2*a*s/(a-s);else if(o===Wo)m=-a/(a-s),f=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=ki){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-s),u=(e+t)*c,m=(n+i)*h;let f,g;if(o===ki)f=(a+s)*d,g=-2*d;else if(o===Wo)f=s*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const sr=new $,Zn=new Ae,Ng=new $(0,0,0),Ug=new $(1,1,1),Yi=new $,Ja=new $,Pn=new $,Nu=new Ae,Uu=new $s;class yi{constructor(t=0,e=0,n=0,i=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fg=0;const Fu=new $,rr=new $s,Ei=new Ae,Qa=new $,sa=new $,Og=new $,kg=new $s,Ou=new $(1,0,0),ku=new $(0,1,0),zu=new $(0,0,1),Bu={type:"added"},zg={type:"removed"},ar={type:"childadded",child:null},Dl={type:"childremoved",child:null};class Ze extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new $,e=new yi,n=new $s,i=new $(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new jt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(sa,Qa,this.up):Ei.lookAt(Qa,sa,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),rr.setFromRotationMatrix(Ei),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zg),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,Og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ze.DEFAULT_UP=new $(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new $,Ti=new $,Il=new $,Ai=new $,or=new $,lr=new $,Vu=new $,Nl=new $,Ul=new $,Fl=new $,Ol=new ge,kl=new ge,zl=new ge;class qn{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Jn.subVectors(i,e),Ti.subVectors(n,e),Il.subVectors(t,e);const a=Jn.dot(Jn),o=Jn.dot(Ti),l=Jn.dot(Il),c=Ti.dot(Ti),h=Ti.dot(Il),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,m=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-m-f,f,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Ol.setScalar(0),kl.setScalar(0),zl.setScalar(0),Ol.fromBufferAttribute(t,e),kl.fromBufferAttribute(t,n),zl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ol,s.x),a.addScaledVector(kl,s.y),a.addScaledVector(zl,s.z),a}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),Ti.subVectors(t,e),Jn.cross(Ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return qn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;or.subVectors(i,n),lr.subVectors(s,n),Nl.subVectors(t,n);const l=or.dot(Nl),c=lr.dot(Nl);if(l<=0&&c<=0)return e.copy(n);Ul.subVectors(t,i);const h=or.dot(Ul),d=lr.dot(Ul);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(or,a);Fl.subVectors(t,s);const m=or.dot(Fl),f=lr.dot(Fl);if(f>=0&&m<=f)return e.copy(s);const g=m*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(lr,o);const p=h*f-m*d;if(p<=0&&d-h>=0&&m-f>=0)return Vu.subVectors(s,i),o=(d-h)/(d-h+(m-f)),e.copy(i).addScaledVector(Vu,o);const _=1/(p+g+u);return a=g*_,o=u*_,e.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},to={h:0,s:0,l:0};function Bl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Sg(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Bl(a,s,t+1/3),this.g=Bl(a,s,t),this.b=Bl(a,s,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=fn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){const n=yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ae.fromWorkingColorSpace(rn.copy(this),t),Math.round(pn(rn.r*255,0,255))*65536+Math.round(pn(rn.g*255,0,255))*256+Math.round(pn(rn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(rn.copy(this),e);const n=rn.r,i=rn.g,s=rn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=fn){ae.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,i=rn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(to);const n=Sl(ji.h,to.h,e),i=Sl(ji.s,to.s,e),s=Sl(ji.l,to.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new ee;ee.NAMES=yp;let Bg=0,Ys=class extends Kr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=cs(),this.name="",this.blending=Lr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==bc&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class Nr extends Ys{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new $,eo=new Xt;class ri{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ah&&(t.usage=this.usage),t}}class Mp extends ri{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bp extends ri{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class kn extends ri{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vg=0;const Gn=new Ae,Vl=new Ze,cr=new $,Ln=new Ha,ra=new Ha,je=new $;class Mi extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_p(t)?bp:Mp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ha);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bh);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(Ln.min,ra.min),Ln.expandByPoint(je),je.addVectors(Ln.max,ra.max),Ln.expandByPoint(je)):(Ln.expandByPoint(ra.min),Ln.expandByPoint(ra.max))}Ln.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)je.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(je));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)je.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),je.add(cr)),i=Math.max(i,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new $,l[R]=new $;const c=new $,h=new $,d=new $,u=new Xt,m=new Xt,f=new Xt,g=new $,p=new $;function _(R,M,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,b),u.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),f.fromBufferAttribute(s,b),h.sub(c),d.sub(c),m.sub(u),f.sub(u);const L=1/(m.x*f.y-f.x*m.y);isFinite(L)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-f.x).multiplyScalar(L),o[R].add(g),o[M].add(g),o[b].add(g),l[R].add(p),l[M].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,M=v.length;R<M;++R){const b=v[R],L=b.start,F=b.count;for(let P=L,U=L+F;P<U;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const y=new $,x=new $,w=new $,T=new $;function S(R){w.fromBufferAttribute(i,R),T.copy(w);const M=o[R];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(T,M);const L=x.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,M=v.length;R<M;++R){const b=v[R],L=b.start,F=b.count;for(let P=L,U=L+F;P<U;P+=3)S(t.getX(P+0)),S(t.getX(P+1)),S(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const i=new $,s=new $,a=new $,o=new $,l=new $,c=new $,h=new $,d=new $;if(t)for(let u=0,m=t.count;u<m;u+=3){const f=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let m=0,f=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*h;for(let _=0;_<h;_++)u[f++]=c[m++]}return new ri(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Mi,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hu=new Ae,bs=new xp,no=new Bh,Gu=new $,io=new $,so=new $,ro=new $,Hl=new $,ao=new $,$u=new $,oo=new $;class de extends Ze{constructor(t=new Mi,e=new Nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){ao.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Hl.fromBufferAttribute(d,t),a?ao.addScaledVector(Hl,h):ao.addScaledVector(Hl.sub(e),h))}e.add(ao)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),bs.copy(t.ray).recast(t.near),!(no.containsPoint(bs.origin)===!1&&(bs.intersectSphere(no,Gu)===null||bs.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Hu.copy(s).invert(),bs.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){const p=u[f],_=a[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=v,w=y;x<w;x+=3){const T=o.getX(x),S=o.getX(x+1),R=o.getX(x+2);i=lo(this,_,t,n,c,h,d,T,S,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const f=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=f,_=g;p<_;p+=3){const v=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);i=lo(this,a,t,n,c,h,d,v,y,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){const p=u[f],_=a[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=v,w=y;x<w;x+=3){const T=x,S=x+1,R=x+2;i=lo(this,_,t,n,c,h,d,T,S,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const f=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=f,_=g;p<_;p+=3){const v=p,y=p+1,x=p+2;i=lo(this,a,t,n,c,h,d,v,y,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Hg(r,t,e,n,i,s,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===ps,o),l===null)return null;oo.copy(o),oo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:r}}function lo(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,io),r.getVertexPosition(l,so),r.getVertexPosition(c,ro);const h=Hg(r,t,e,n,io,so,ro,$u);if(h){const d=new $;qn.getBarycoord($u,io,so,ro,d),i&&(h.uv=qn.getInterpolatedAttribute(i,o,l,c,d,new Xt)),s&&(h.uv1=qn.getInterpolatedAttribute(s,o,l,c,d,new Xt)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,d,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new $,materialIndex:0};qn.getNormal(io,so,ro,u.normal),h.face=u,h.barycoord=d}return h}class js extends Mi{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,m=0;f("z","y","x",-1,-1,n,e,t,a,s,0),f("z","y","x",1,-1,n,e,-t,a,s,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,s,4),f("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new kn(c,3)),this.setAttribute("normal",new kn(h,3)),this.setAttribute("uv",new kn(d,2));function f(g,p,_,v,y,x,w,T,S,R,M){const b=x/S,L=w/R,F=x/2,P=w/2,U=T/2,O=S+1,N=R+1;let Y=0,z=0;const Q=new $;for(let ot=0;ot<N;ot++){const mt=ot*L-P;for(let at=0;at<O;at++){const Vt=at*b-F;Q[g]=Vt*v,Q[p]=mt*y,Q[_]=U,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[p]=0,Q[_]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(at/S),d.push(1-ot/R),Y+=1}}for(let ot=0;ot<R;ot++)for(let mt=0;mt<S;mt++){const at=u+mt+O*ot,Vt=u+mt+O*(ot+1),Z=u+(mt+1)+O*(ot+1),st=u+(mt+1)+O*ot;l.push(at,Vt,st),l.push(Vt,Z,st),z+=6}o.addGroup(m,z,M),m+=z,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Wr(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function dn(r){const t={};for(let e=0;e<r.length;e++){const n=Wr(r[e]);for(const i in n)t[i]=n[i]}return t}function Gg(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Sp(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const $g={clone:Wr,merge:dn};var Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends Ys{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=Gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wp extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new $,Wu=new Xt,qu=new Xt;class In extends wp{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oh*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,qu),e.subVectors(qu,Wu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hr=-90,ur=1;class Xg extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new In(hr,ur,t,e);i.layers=this.layers,this.add(i);const s=new In(hr,ur,t,e);s.layers=this.layers,this.add(s);const a=new In(hr,ur,t,e);a.layers=this.layers,this.add(a);const o=new In(hr,ur,t,e);o.layers=this.layers,this.add(o);const l=new In(hr,ur,t,e);l.layers=this.layers,this.add(l);const c=new In(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Ep extends _n{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Vr,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yg extends Gs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ep(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new js(5,5,5),s=new ms({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:os});s.uniforms.tEquirect.value=e;const a=new de(i,s),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=vi),new Xg(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Gl=new $,jg=new $,Kg=new jt;let Ji=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Gl.subVectors(n,e).cross(jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kg.getNormalMatrix(t),i=this.coplanarPoint(Gl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Ss=new Bh,co=new $;class Hh{constructor(t=new Ji,e=new Ji,n=new Ji,i=new Ji,s=new Ji,a=new Ji){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],m=i[8],f=i[9],g=i[10],p=i[11],_=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,p-m,x-_).normalize(),n[1].setComponents(l+s,u+c,p+m,x+_).normalize(),n[2].setComponents(l+a,u+h,p+f,x+v).normalize(),n[3].setComponents(l-a,u-h,p-f,x-v).normalize(),n[4].setComponents(l-o,u-d,p-g,x-y).normalize(),e===ki)n[5].setComponents(l+o,u+d,p+g,x+y).normalize();else if(e===Wo)n[5].setComponents(o,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(co.x=i.normal.x>0?t.max.x:t.min.x,co.y=i.normal.y>0?t.max.y:t.min.y,co.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Tp(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Zg(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=r.HALF_FLOAT:m=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=r.SHORT;else if(c instanceof Uint32Array)m=r.UNSIGNED_INT;else if(c instanceof Int32Array)m=r.INT;else if(c instanceof Int8Array)m=r.BYTE;else if(c instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((m,f)=>m.start-f.start);let u=0;for(let m=1;m<d.length;m++){const f=d[u],g=d[m];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++u,d[u]=g)}d.length=u+1;for(let m=0,f=d.length;m<f;m++){const g=d[m];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}class Vs extends Mi{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,m=[],f=[],g=[],p=[];for(let _=0;_<h;_++){const v=_*u-a;for(let y=0;y<c;y++){const x=y*d-s;f.push(x,-v,0),g.push(0,0,1),p.push(y/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){const y=v+c*_,x=v+c*(_+1),w=v+1+c*(_+1),T=v+1+c*_;m.push(y,x,T),m.push(x,w,T)}this.setIndex(m),this.setAttribute("position",new kn(f,3)),this.setAttribute("normal",new kn(g,3)),this.setAttribute("uv",new kn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,b0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,K0=`struct PhysicalMaterial {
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ov=`#if defined( USE_POINTS_UV )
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
#endif`,lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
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
#endif`,pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yv=`#ifdef USE_NORMALMAP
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
#endif`,Mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fv=`float getShadowMask() {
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
}`,Ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,Vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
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
}`,sx=`#if DEPTH_PACKING == 3200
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
}`,rx=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,px=`#define LAMBERT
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
}`,mx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Cx=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Jg,alphahash_pars_fragment:Qg,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:_0,color_fragment:g0,color_pars_fragment:v0,color_pars_vertex:x0,color_vertex:y0,common:M0,cube_uv_reflection_fragment:b0,defaultnormal_vertex:S0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:$0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:k0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:B0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:H0,lights_pars_begin:G0,lights_toon_fragment:W0,lights_toon_pars_fragment:q0,lights_phong_fragment:X0,lights_phong_pars_fragment:Y0,lights_physical_fragment:j0,lights_physical_pars_fragment:K0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:Q0,logdepthbuf_fragment:tv,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:nv,logdepthbuf_vertex:iv,map_fragment:sv,map_pars_fragment:rv,map_particle_fragment:av,map_particle_pars_fragment:ov,metalnessmap_fragment:lv,metalnessmap_pars_fragment:cv,morphinstance_vertex:hv,morphcolor_vertex:uv,morphnormal_vertex:dv,morphtarget_pars_vertex:fv,morphtarget_vertex:pv,normal_fragment_begin:mv,normal_fragment_maps:_v,normal_pars_fragment:gv,normal_pars_vertex:vv,normal_vertex:xv,normalmap_pars_fragment:yv,clearcoat_normal_fragment_begin:Mv,clearcoat_normal_fragment_maps:bv,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:wv,opaque_fragment:Ev,packing:Tv,premultiplied_alpha_fragment:Av,project_vertex:Cv,dithering_fragment:Rv,dithering_pars_fragment:Pv,roughnessmap_fragment:Lv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Iv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Uv,shadowmask_pars_fragment:Fv,skinbase_vertex:Ov,skinning_pars_vertex:kv,skinning_vertex:zv,skinnormal_vertex:Bv,specularmap_fragment:Vv,specularmap_pars_fragment:Hv,tonemapping_fragment:Gv,tonemapping_pars_fragment:$v,transmission_fragment:Wv,transmission_pars_fragment:qv,uv_pars_fragment:Xv,uv_pars_vertex:Yv,uv_vertex:jv,worldpos_vertex:Kv,background_vert:Zv,background_frag:Jv,backgroundCube_vert:Qv,backgroundCube_frag:tx,cube_vert:ex,cube_frag:nx,depth_vert:ix,depth_frag:sx,distanceRGBA_vert:rx,distanceRGBA_frag:ax,equirect_vert:ox,equirect_frag:lx,linedashed_vert:cx,linedashed_frag:hx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:fx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:_x,meshnormal_vert:gx,meshnormal_frag:vx,meshphong_vert:xx,meshphong_frag:yx,meshphysical_vert:Mx,meshphysical_frag:bx,meshtoon_vert:Sx,meshtoon_frag:wx,points_vert:Ex,points_frag:Tx,shadow_vert:Ax,shadow_frag:Cx,sprite_vert:Rx,sprite_frag:Px},_t={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},di={basic:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ee(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:dn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:dn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ee(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:dn([_t.points,_t.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:dn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:dn([_t.common,_t.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:dn([_t.sprite,_t.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:dn([_t.common,_t.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:dn([_t.lights,_t.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};di.physical={uniforms:dn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const ho={r:0,b:0,g:0},ws=new yi,Lx=new Ae;function Dx(r,t,e,n,i,s,a){const o=new ee(0);let l=s===!0?0:1,c,h,d=null,u=0,m=null;function f(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1;const x=f(v);x===null?_(o,l):x&&x.isColor&&(_(x,1),y=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(v,y){const x=f(y);x&&(x.isCubeTexture||x.mapping===sl)?(h===void 0&&(h=new de(new js(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:Wr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ws.copy(y.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(ws)),h.material.toneMapped=ae.getTransfer(x.colorSpace)!==pe,(d!==x||u!==x.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,m=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new de(new Vs(2,2),new ms({name:"BackgroundMaterial",uniforms:Wr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ae.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||m!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,m=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function _(v,y){v.getRGB(ho,Sp(r)),n.buffers.color.setClear(ho.r,ho.g,ho.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,_(o,l)},render:g,addToRenderList:p}}function Ix(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(b,L,F,P,U){let O=!1;const N=d(P,F,L);s!==N&&(s=N,c(s.object)),O=m(b,P,F,U),O&&f(b,P,F,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(b,L,F,P),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function d(b,L,F){const P=F.wireframe===!0;let U=n[b.id];U===void 0&&(U={},n[b.id]=U);let O=U[L.id];O===void 0&&(O={},U[L.id]=O);let N=O[P];return N===void 0&&(N=u(l()),O[P]=N),N}function u(b){const L=[],F=[],P=[];for(let U=0;U<e;U++)L[U]=0,F[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:P,object:b,attributes:{},index:null}}function m(b,L,F,P){const U=s.attributes,O=L.attributes;let N=0;const Y=F.getAttributes();for(const z in Y)if(Y[z].location>=0){const ot=U[z];let mt=O[z];if(mt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),ot===void 0||ot.attribute!==mt||mt&&ot.data!==mt.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function f(b,L,F,P){const U={},O=L.attributes;let N=0;const Y=F.getAttributes();for(const z in Y)if(Y[z].location>=0){let ot=O[z];ot===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor));const mt={};mt.attribute=ot,ot&&ot.data&&(mt.data=ot.data),U[z]=mt,N++}s.attributes=U,s.attributesNum=N,s.index=P}function g(){const b=s.newAttributes;for(let L=0,F=b.length;L<F;L++)b[L]=0}function p(b){_(b,0)}function _(b,L){const F=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;F[b]=1,P[b]===0&&(r.enableVertexAttribArray(b),P[b]=1),U[b]!==L&&(r.vertexAttribDivisor(b,L),U[b]=L)}function v(){const b=s.newAttributes,L=s.enabledAttributes;for(let F=0,P=L.length;F<P;F++)L[F]!==b[F]&&(r.disableVertexAttribArray(F),L[F]=0)}function y(b,L,F,P,U,O,N){N===!0?r.vertexAttribIPointer(b,L,F,U,O):r.vertexAttribPointer(b,L,F,P,U,O)}function x(b,L,F,P){g();const U=P.attributes,O=F.getAttributes(),N=L.defaultAttributeValues;for(const Y in O){const z=O[Y];if(z.location>=0){let Q=U[Y];if(Q===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const ot=Q.normalized,mt=Q.itemSize,at=t.get(Q);if(at===void 0)continue;const Vt=at.buffer,Z=at.type,st=at.bytesPerElement,Et=Z===r.INT||Z===r.UNSIGNED_INT||Q.gpuType===Nh;if(Q.isInterleavedBufferAttribute){const ut=Q.data,zt=ut.stride,Ht=Q.offset;if(ut.isInstancedInterleavedBuffer){for(let Nt=0;Nt<z.locationSize;Nt++)_(z.location+Nt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Nt=0;Nt<z.locationSize;Nt++)p(z.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,Vt);for(let Nt=0;Nt<z.locationSize;Nt++)y(z.location+Nt,mt/z.locationSize,Z,ot,zt*st,(Ht+mt/z.locationSize*Nt)*st,Et)}else{if(Q.isInstancedBufferAttribute){for(let ut=0;ut<z.locationSize;ut++)_(z.location+ut,Q.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ut=0;ut<z.locationSize;ut++)p(z.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Vt);for(let ut=0;ut<z.locationSize;ut++)y(z.location+ut,mt/z.locationSize,Z,ot,mt*st,mt/z.locationSize*ut*st,Et)}}else if(N!==void 0){const ot=N[Y];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(z.location,ot);break;case 3:r.vertexAttrib3fv(z.location,ot);break;case 4:r.vertexAttrib4fv(z.location,ot);break;default:r.vertexAttrib1fv(z.location,ot)}}}}v()}function w(){R();for(const b in n){const L=n[b];for(const F in L){const P=L[F];for(const U in P)h(P[U].object),delete P[U];delete L[F]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const F in L){const P=L[F];for(const U in P)h(P[U].object),delete P[U];delete L[F]}delete n[b.id]}function S(b){for(const L in n){const F=n[L];if(F[b.id]===void 0)continue;const P=F[b.id];for(const U in P)h(P[U].object),delete P[U];delete F[b.id]}}function R(){M(),a=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function Nx(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let f=0;f<d;f++)m+=h[f];e.update(m,n,1)}function l(c,h,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<c.length;f++)a(c[f],h[f],u[f]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g]*u[g];e.update(f,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ux(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==ei&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const R=S===Va&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Hi&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Oi&&!R)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=f>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function Fx(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Ji,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||i;return i=u,n=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const f=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,_=r.get(d);if(!i||f===null||f.length===0||s&&!p)s?h(null):c();else{const v=s?0:n,y=v*4;let x=_.clippingState||null;l.value=x,x=h(f,u,y,m);for(let w=0;w!==y;++w)x[w]=e[w];_.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,f){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=l.value,f!==!0||p===null){const _=m+g*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let y=0,x=m;y!==g;++y,x+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Ox(r){let t=new WeakMap;function e(a,o){return o===Pc?a.mapping=Vr:o===Lc&&(a.mapping=Hr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Pc||o===Lc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Yg(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Ap extends wp{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Tr=4,Xu=[.125,.215,.35,.446,.526,.582],Ls=20,$l=new Ap,Yu=new ee;let Wl=null,ql=0,Xl=0,Yl=!1;const Rs=(1+Math.sqrt(5))/2,dr=1/Rs,ju=[new $(-Rs,dr,0),new $(Rs,dr,0),new $(-dr,0,Rs),new $(dr,0,Rs),new $(0,Rs,-dr),new $(0,Rs,dr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)];class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Wl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wl,ql,Xl),this._renderer.xr.enabled=Yl,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vr||t.mapping===Hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Va,format:ei,colorSpace:jr,depthBuffer:!1},i=Ku(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kx(s)),this._blurMaterial=zx(s,t,e)}return i}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,n,i){const o=new In(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Yu),h.toneMapping=ls,h.autoClear=!1;const m=new Nr({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),f=new de(new js,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Yu),g=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(o.up.set(0,l[_],0),o.lookAt(c[_],0,0)):v===1?(o.up.set(0,0,l[_]),o.lookAt(0,c[_],0)):(o.up.set(0,l[_],0),o.lookAt(0,0,c[_]));const y=this._cubeSize;uo(i,v*y,_>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(f,o),h.render(t,o)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Vr||t.mapping===Hr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;uo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,$l)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ju[(i-s-1)%ju.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new de(this._lodPlanes[i],c),u=c.uniforms,m=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ls-1),g=s/f,p=isFinite(s)?1+Math.floor(h*g):Ls;p>Ls&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ls}`);const _=[];let v=0;for(let S=0;S<Ls;++S){const R=S/g,M=Math.exp(-R*R/2);_.push(M),S===0?v+=M:S<p&&(v+=2*M)}for(let S=0;S<_.length;S++)_[S]=_[S]/v;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=_,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=f,u.mipInt.value=y-n;const x=this._sizeLods[i],w=3*x*(i>y-Tr?i-y+Tr:0),T=4*(this._cubeSize-x);uo(e,w,T,3*x,2*x),l.setRenderTarget(e),l.render(d,$l)}}function kx(r){const t=[],e=[],n=[];let i=r;const s=r-Tr+1+Xu.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Tr?l=Xu[a-r+Tr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,f=6,g=3,p=2,_=1,v=new Float32Array(g*f*m),y=new Float32Array(p*f*m),x=new Float32Array(_*f*m);for(let T=0;T<m;T++){const S=T%3*2/3-1,R=T>2?0:-1,M=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];v.set(M,g*f*T),y.set(u,p*f*T);const b=[T,T,T,T,T,T];x.set(b,_*f*T)}const w=new Mi;w.setAttribute("position",new ri(v,g)),w.setAttribute("uv",new ri(y,p)),w.setAttribute("faceIndex",new ri(x,_)),t.push(w),i>Tr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ku(r,t,e){const n=new Gs(r,t,e);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function zx(r,t,e){const n=new Float32Array(Ls),i=new $(0,1,0);return new ms({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Zu(){return new ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Ju(){return new ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function Bx(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Pc||l===Lc,h=l===Vr||l===Hr;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new lh(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new lh(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Vx(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&va("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hx(r,t,e,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const f in u.attributes)t.remove(u.attributes[f]);for(const f in u.morphAttributes){const g=u.morphAttributes[f];for(let p=0,_=g.length;p<_;p++)t.remove(g[p])}u.removeEventListener("dispose",a),delete i[u.id];const m=s.get(u);m&&(t.remove(m),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],r.ARRAY_BUFFER);const m=d.morphAttributes;for(const f in m){const g=m[f];for(let p=0,_=g.length;p<_;p++)t.update(g[p],r.ARRAY_BUFFER)}}function c(d){const u=[],m=d.index,f=d.attributes.position;let g=0;if(m!==null){const v=m.array;g=m.version;for(let y=0,x=v.length;y<x;y+=3){const w=v[y+0],T=v[y+1],S=v[y+2];u.push(w,T,T,S,S,w)}}else if(f!==void 0){const v=f.array;g=f.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const w=y+0,T=y+1,S=y+2;u.push(w,T,T,S,S,w)}}else return;const p=new(_p(u)?bp:Mp)(u,1);p.version=g;const _=s.get(d);_&&t.remove(_),s.set(d,p)}function h(d){const u=s.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Gx(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,m){r.drawElements(n,m,s,u*a),e.update(m,n,1)}function c(u,m,f){f!==0&&(r.drawElementsInstanced(n,m,s,u*a,f),e.update(m,n,f))}function h(u,m,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,u,0,f);let p=0;for(let _=0;_<f;_++)p+=m[_];e.update(p,n,1)}function d(u,m,f,g){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<u.length;_++)c(u[_]/a,m[_],g[_]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,u,0,g,0,f);let _=0;for(let v=0;v<f;v++)_+=m[v]*g[v];e.update(_,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function $x(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Wx(r,t,e){const n=new WeakMap,i=new ge;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var m=b;u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),p===!0&&(x=3);let w=o.attributes.position.count*x,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const S=new Float32Array(w*T*4*d),R=new vp(S,w,T,d);R.type=Oi,R.needsUpdate=!0;const M=x*4;for(let L=0;L<d;L++){const F=_[L],P=v[L],U=y[L],O=w*T*4*L;for(let N=0;N<F.count;N++){const Y=N*M;f===!0&&(i.fromBufferAttribute(F,N),S[O+Y+0]=i.x,S[O+Y+1]=i.y,S[O+Y+2]=i.z,S[O+Y+3]=0),g===!0&&(i.fromBufferAttribute(P,N),S[O+Y+4]=i.x,S[O+Y+5]=i.y,S[O+Y+6]=i.z,S[O+Y+7]=0),p===!0&&(i.fromBufferAttribute(U,N),S[O+Y+8]=i.x,S[O+Y+9]=i.y,S[O+Y+10]=i.z,S[O+Y+11]=U.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new Xt(w,T)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function qx(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class Cp extends _n{constructor(t,e,n,i,s,a,o,l,c,h=Dr){if(h!==Dr&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Dr&&(n=Hs),n===void 0&&h===$r&&(n=Gr),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Rp=new _n,Qu=new Cp(1,1),Pp=new vp,Lp=new Dg,Dp=new Ep,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Zr(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=td[i];if(s===void 0&&(s=new Float32Array(i),td[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function We(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function qe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function al(r,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Xx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Yx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2fv(this.addr,t),qe(e,t)}}function jx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;r.uniform3fv(this.addr,t),qe(e,t)}}function Kx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4fv(this.addr,t),qe(e,t)}}function Zx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;sd.set(n),r.uniformMatrix2fv(this.addr,!1,sd),qe(e,n)}}function Jx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;id.set(n),r.uniformMatrix3fv(this.addr,!1,id),qe(e,n)}}function Qx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;nd.set(n),r.uniformMatrix4fv(this.addr,!1,nd),qe(e,n)}}function ty(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function ey(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2iv(this.addr,t),qe(e,t)}}function ny(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;r.uniform3iv(this.addr,t),qe(e,t)}}function iy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4iv(this.addr,t),qe(e,t)}}function sy(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function ry(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2uiv(this.addr,t),qe(e,t)}}function ay(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;r.uniform3uiv(this.addr,t),qe(e,t)}}function oy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4uiv(this.addr,t),qe(e,t)}}function ly(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Qu.compareFunction=mp,s=Qu):s=Rp,e.setTexture2D(t||s,i)}function cy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Lp,i)}function hy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Dp,i)}function uy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pp,i)}function dy(r){switch(r){case 5126:return Xx;case 35664:return Yx;case 35665:return jx;case 35666:return Kx;case 35674:return Zx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(r,t){r.uniform1fv(this.addr,t)}function py(r,t){const e=Zr(t,this.size,2);r.uniform2fv(this.addr,e)}function my(r,t){const e=Zr(t,this.size,3);r.uniform3fv(this.addr,e)}function _y(r,t){const e=Zr(t,this.size,4);r.uniform4fv(this.addr,e)}function gy(r,t){const e=Zr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function vy(r,t){const e=Zr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function xy(r,t){const e=Zr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function yy(r,t){r.uniform1iv(this.addr,t)}function My(r,t){r.uniform2iv(this.addr,t)}function by(r,t){r.uniform3iv(this.addr,t)}function Sy(r,t){r.uniform4iv(this.addr,t)}function wy(r,t){r.uniform1uiv(this.addr,t)}function Ey(r,t){r.uniform2uiv(this.addr,t)}function Ty(r,t){r.uniform3uiv(this.addr,t)}function Ay(r,t){r.uniform4uiv(this.addr,t)}function Cy(r,t,e){const n=this.cache,i=t.length,s=al(e,i);We(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Rp,s[a])}function Ry(r,t,e){const n=this.cache,i=t.length,s=al(e,i);We(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Lp,s[a])}function Py(r,t,e){const n=this.cache,i=t.length,s=al(e,i);We(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Dp,s[a])}function Ly(r,t,e){const n=this.cache,i=t.length,s=al(e,i);We(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Pp,s[a])}function Dy(r){switch(r){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return _y;case 35674:return gy;case 35675:return vy;case 35676:return xy;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Sy;case 5125:return wy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}class Iy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}}class Ny{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}}class Uy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const jl=/(\w+)(\])?(\[|\.)?/g;function rd(r,t){r.seq.push(t),r.map[t.id]=t}function Fy(r,t,e){const n=r.name,i=n.length;for(jl.lastIndex=0;;){const s=jl.exec(n),a=jl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){rd(e,c===void 0?new Iy(o,r,t):new Ny(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Uy(o),rd(e,d)),e=d}}}class No{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Fy(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ad(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Oy=37297;let ky=0;function zy(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const od=new jt;function By(r){ae._getMatrix(od,ae.workingColorSpace,r);const t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(r)){case rl:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ld(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+zy(r.getShaderSource(t),a)}else return i}function Vy(r,t){const e=By(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hy(r,t){let e;switch(t){case ag:e="Linear";break;case og:e="Reinhard";break;case lg:e="Cineon";break;case np:e="ACESFilmic";break;case hg:e="AgX";break;case ug:e="Neutral";break;case cg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fo=new $;function Gy(){ae.getLuminanceCoefficients(fo);const r=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $y(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Wy(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function xa(r){return r!==""}function cd(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(r){return r.replace(Xy,jy)}const Yy=new Map;function jy(r,t){let e=Kt[t];if(e===void 0){const n=Yy.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}const Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(r){return r.replace(Ky,Zy)}function Zy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function dd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Jy(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Qf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===tp?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Qy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Vr:case Hr:t="ENVMAP_TYPE_CUBE";break;case sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tM(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Hr&&(t="ENVMAP_MODE_REFRACTION"),t}function eM(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ep:t="ENVMAP_BLENDING_MULTIPLY";break;case sg:t="ENVMAP_BLENDING_MIX";break;case rg:t="ENVMAP_BLENDING_ADD";break}return t}function nM(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iM(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jy(e),c=Qy(e),h=tM(e),d=eM(e),u=nM(e),m=$y(e),f=Wy(s),g=i.createProgram();let p,_,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xa).join(`
`),p.length>0&&(p+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xa).join(`
`),_.length>0&&(_+=`
`)):(p=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),_=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ls?Hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Vy("linearToOutputTexel",e.outputColorSpace),Gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=ch(a),a=cd(a,e),a=hd(a,e),o=ch(o),o=cd(o,e),o=hd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const y=v+p+a,x=v+_+o,w=ad(i,i.VERTEX_SHADER,y),T=ad(i,i.FRAGMENT_SHADER,x);i.attachShader(g,w),i.attachShader(g,T),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(L){if(r.debug.checkShaderErrors){const F=i.getProgramInfoLog(g).trim(),P=i.getShaderInfoLog(w).trim(),U=i.getShaderInfoLog(T).trim();let O=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,w,T);else{const Y=ld(i,w,"vertex"),z=ld(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+Y+`
`+z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(P===""||U==="")&&(N=!1);N&&(L.diagnostics={runnable:O,programLog:F,vertexShader:{log:P,prefix:p},fragmentShader:{log:U,prefix:_}})}i.deleteShader(w),i.deleteShader(T),R=new No(i,g),M=qy(i,g)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,Oy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}let sM=0;class rM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new aM(t),e.set(t,n)),n}}class aM{constructor(t){this.id=sM++,this.code=t,this.usedTimes=0}}function oM(r,t,e,n,i,s,a){const o=new Vh,l=new rM,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let m=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,b,L,F,P){const U=F.fog,O=P.geometry,N=M.isMeshStandardMaterial?F.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),z=Y&&Y.mapping===sl?Y.image.height:null,Q=f[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,mt=ot!==void 0?ot.length:0;let at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let Vt,Z,st,Et;if(Q){const pt=di[Q];Vt=pt.vertexShader,Z=pt.fragmentShader}else Vt=M.vertexShader,Z=M.fragmentShader,l.update(M),st=l.getVertexShaderID(M),Et=l.getFragmentShaderID(M);const ut=r.getRenderTarget(),zt=r.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,Nt=P.isBatchedMesh===!0,le=!!M.map,Zt=!!M.matcap,Se=!!Y,V=!!M.aoMap,Fe=!!M.lightMap,Jt=!!M.bumpMap,Qt=!!M.normalMap,Ut=!!M.displacementMap,ve=!!M.emissiveMap,Pt=!!M.metalnessMap,D=!!M.roughnessMap,A=M.anisotropy>0,X=M.clearcoat>0,et=M.dispersion>0,it=M.iridescence>0,J=M.sheen>0,St=M.transmission>0,gt=A&&!!M.anisotropyMap,xt=X&&!!M.clearcoatMap,ne=X&&!!M.clearcoatNormalMap,lt=X&&!!M.clearcoatRoughnessMap,yt=it&&!!M.iridescenceMap,kt=it&&!!M.iridescenceThicknessMap,Bt=J&&!!M.sheenColorMap,Mt=J&&!!M.sheenRoughnessMap,ie=!!M.specularMap,Wt=!!M.specularColorMap,rt=!!M.specularIntensityMap,I=St&&!!M.transmissionMap,W=St&&!!M.thicknessMap,k=!!M.gradientMap,q=!!M.alphaMap,nt=M.alphaTest>0,tt=!!M.alphaHash,ht=!!M.extensions;let Tt=ls;M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Tt=r.toneMapping);const te={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Vt,fragmentShader:Z,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Nt,batchingColor:Nt&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ut===null?r.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:jr,alphaToCoverage:!!M.alphaToCoverage,map:le,matcap:Zt,envMap:Se,envMapMode:Se&&Y.mapping,envMapCubeUVHeight:z,aoMap:V,lightMap:Fe,bumpMap:Jt,normalMap:Qt,displacementMap:u&&Ut,emissiveMap:ve,normalMapObjectSpace:Qt&&M.normalMapType===mg,normalMapTangentSpace:Qt&&M.normalMapType===pp,metalnessMap:Pt,roughnessMap:D,anisotropy:A,anisotropyMap:gt,clearcoat:X,clearcoatMap:xt,clearcoatNormalMap:ne,clearcoatRoughnessMap:lt,dispersion:et,iridescence:it,iridescenceMap:yt,iridescenceThicknessMap:kt,sheen:J,sheenColorMap:Bt,sheenRoughnessMap:Mt,specularMap:ie,specularColorMap:Wt,specularIntensityMap:rt,transmission:St,transmissionMap:I,thicknessMap:W,gradientMap:k,opaque:M.transparent===!1&&M.blending===Lr&&M.alphaToCoverage===!1,alphaMap:q,alphaTest:nt,alphaHash:tt,combine:M.combine,mapUv:le&&g(M.map.channel),aoMapUv:V&&g(M.aoMap.channel),lightMapUv:Fe&&g(M.lightMap.channel),bumpMapUv:Jt&&g(M.bumpMap.channel),normalMapUv:Qt&&g(M.normalMap.channel),displacementMapUv:Ut&&g(M.displacementMap.channel),emissiveMapUv:ve&&g(M.emissiveMap.channel),metalnessMapUv:Pt&&g(M.metalnessMap.channel),roughnessMapUv:D&&g(M.roughnessMap.channel),anisotropyMapUv:gt&&g(M.anisotropyMap.channel),clearcoatMapUv:xt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(M.sheenRoughnessMap.channel),specularMapUv:ie&&g(M.specularMap.channel),specularColorMapUv:Wt&&g(M.specularColorMap.channel),specularIntensityMapUv:rt&&g(M.specularIntensityMap.channel),transmissionMapUv:I&&g(M.transmissionMap.channel),thicknessMapUv:W&&g(M.thicknessMap.channel),alphaMapUv:q&&g(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Qt||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(le||q),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:zt,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:at,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Tt,decodeVideoTexture:le&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===pe,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===pe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pi,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function _(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const b=f[M.type];let L;if(b){const F=di[b];L=$g.clone(F.uniforms)}else L=M.uniforms;return L}function w(M,b){let L;for(let F=0,P=h.length;F<P;F++){const U=h[F];if(U.cacheKey===b){L=U,++L.usedTimes;break}}return L===void 0&&(L=new iM(r,b,M,s),h.push(L)),L}function T(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:R}}function lM(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function cM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function fd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function pd(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,m,f,g,p){let _=r[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:m,groupOrder:f,renderOrder:d.renderOrder,z:g,group:p},r[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=m,_.groupOrder=f,_.renderOrder=d.renderOrder,_.z=g,_.group=p),t++,_}function o(d,u,m,f,g,p){const _=a(d,u,m,f,g,p);m.transmission>0?n.push(_):m.transparent===!0?i.push(_):e.push(_)}function l(d,u,m,f,g,p){const _=a(d,u,m,f,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):e.unshift(_)}function c(d,u){e.length>1&&e.sort(d||cM),n.length>1&&n.sort(u||fd),i.length>1&&i.sort(u||fd)}function h(){for(let d=t,u=r.length;d<u;d++){const m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function hM(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new pd,r.set(n,[a])):i>=s.length?(a=new pd,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function uM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new ee};break;case"SpotLight":e={position:new $,direction:new $,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new $,halfWidth:new $,halfHeight:new $};break}return r[t.id]=e,e}}}function dM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let fM=0;function pM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function mM(r){const t=new uM,e=dM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);const i=new $,s=new Ae,a=new Ae;function o(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,f=0,g=0,p=0,_=0,v=0,y=0,x=0,w=0,T=0,S=0;c.sort(pM);for(let M=0,b=c.length;M<b;M++){const L=c[M],F=L.color,P=L.intensity,U=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*P,d+=F.g*P,u+=F.b*P;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],P);S++}else if(L.isDirectionalLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,z=e.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=L.shadow.matrix,v++}n.directional[m]=N,m++}else if(L.isSpotLight){const N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(F).multiplyScalar(P),N.distance=U,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[g]=N;const Y=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,Y.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[g]=Y.matrix,L.castShadow){const z=e.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=O,x++}g++}else if(L.isRectAreaLight){const N=t.get(L);N.color.copy(F).multiplyScalar(P),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=N,p++}else if(L.isPointLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const Y=L.shadow,z=e.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[f]=z,n.pointShadowMap[f]=O,n.pointShadowMatrix[f]=L.shadow.matrix,y++}n.point[f]=N,f++}else if(L.isHemisphereLight){const N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(P),N.groundColor.copy(L.groundColor).multiplyScalar(P),n.hemi[_]=N,_++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==m||R.pointLength!==f||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==_||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==S)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=f,n.hemi.length=_,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,R.directionalLength=m,R.pointLength=f,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=_,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=S,n.version=fM++)}function l(c,h){let d=0,u=0,m=0,f=0,g=0;const p=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){const y=c[_];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(y.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const x=n.rectArea[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),f++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function md(r){const t=new mM(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function _M(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new md(r),t.set(i,[o])):s>=a.length?(o=new md(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class gM extends Ys{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vM extends Ys{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
}`;function MM(r,t,e){let n=new Hh;const i=new Xt,s=new Xt,a=new ge,o=new gM({depthPacking:pg}),l=new vM,c={},h=e.maxTextureSize,d={[ps]:mn,[mn]:ps,[pi]:pi},u=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:xM,fragmentShader:yM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const f=new Mi;f.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new de(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qf;let _=this.type;this.render=function(T,S,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const M=r.getRenderTarget(),b=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),F=r.state;F.setBlending(os),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const P=_!==Ii&&this.type===Ii,U=_===Ii&&this.type!==Ii;for(let O=0,N=T.length;O<N;O++){const Y=T[O],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Q=z.getFrameExtents();if(i.multiply(Q),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,z.mapSize.y=s.y)),z.map===null||P===!0||U===!0){const mt=this.type!==Ii?{minFilter:si,magFilter:si}:{};z.map!==null&&z.map.dispose(),z.map=new Gs(i.x,i.y,mt),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const ot=z.getViewportCount();for(let mt=0;mt<ot;mt++){const at=z.getViewport(mt);a.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),F.viewport(a),z.updateMatrices(Y,mt),n=z.getFrustum(),x(S,R,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Ii&&v(z,R),z.needsUpdate=!1}_=this.type,p.needsUpdate=!1,r.setRenderTarget(M,b,L)};function v(T,S){const R=t.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gs(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,R,u,g,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,R,m,g,null)}function y(T,S,R,M){let b=null;const L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=R.isPointLight===!0?l:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const F=b.uuid,P=S.uuid;let U=c[F];U===void 0&&(U={},c[F]=U);let O=U[P];O===void 0&&(O=b.clone(),U[P]=O,S.addEventListener("dispose",w)),b=O}if(b.visible=S.visible,b.wireframe=S.wireframe,M===Ii?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:d[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=r.properties.get(b);F.light=R}return b}function x(T,S,R,M,b){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const P=t.update(T),U=T.material;if(Array.isArray(U)){const O=P.groups;for(let N=0,Y=O.length;N<Y;N++){const z=O[N],Q=U[z.materialIndex];if(Q&&Q.visible){const ot=y(T,Q,M,b);T.onBeforeShadow(r,T,S,R,P,ot,z),r.renderBufferDirect(R,null,P,ot,T,z),T.onAfterShadow(r,T,S,R,P,ot,z)}}}else if(U.visible){const O=y(T,U,M,b);T.onBeforeShadow(r,T,S,R,P,O,null),r.renderBufferDirect(R,null,P,O,T,null),T.onAfterShadow(r,T,S,R,P,O,null)}}const F=T.children;for(let P=0,U=F.length;P<U;P++)x(F[P],S,R,M,b)}function w(T){T.target.removeEventListener("dispose",w);for(const R in c){const M=c[R],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const bM={[Sc]:wc,[Ec]:Cc,[Tc]:Rc,[Br]:Ac,[wc]:Sc,[Cc]:Ec,[Rc]:Tc,[Ac]:Br};function SM(r,t){function e(){let I=!1;const W=new ge;let k=null;const q=new ge(0,0,0,0);return{setMask:function(nt){k!==nt&&!I&&(r.colorMask(nt,nt,nt,nt),k=nt)},setLocked:function(nt){I=nt},setClear:function(nt,tt,ht,Tt,te){te===!0&&(nt*=Tt,tt*=Tt,ht*=Tt),W.set(nt,tt,ht,Tt),q.equals(W)===!1&&(r.clearColor(nt,tt,ht,Tt),q.copy(W))},reset:function(){I=!1,k=null,q.set(-1,0,0,0)}}}function n(){let I=!1,W=!1,k=null,q=null,nt=null;return{setReversed:function(tt){if(W!==tt){const ht=t.get("EXT_clip_control");W?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const Tt=nt;nt=null,this.setClear(Tt)}W=tt},getReversed:function(){return W},setTest:function(tt){tt?ut(r.DEPTH_TEST):zt(r.DEPTH_TEST)},setMask:function(tt){k!==tt&&!I&&(r.depthMask(tt),k=tt)},setFunc:function(tt){if(W&&(tt=bM[tt]),q!==tt){switch(tt){case Sc:r.depthFunc(r.NEVER);break;case wc:r.depthFunc(r.ALWAYS);break;case Ec:r.depthFunc(r.LESS);break;case Br:r.depthFunc(r.LEQUAL);break;case Tc:r.depthFunc(r.EQUAL);break;case Ac:r.depthFunc(r.GEQUAL);break;case Cc:r.depthFunc(r.GREATER);break;case Rc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}q=tt}},setLocked:function(tt){I=tt},setClear:function(tt){nt!==tt&&(W&&(tt=1-tt),r.clearDepth(tt),nt=tt)},reset:function(){I=!1,k=null,q=null,nt=null,W=!1}}}function i(){let I=!1,W=null,k=null,q=null,nt=null,tt=null,ht=null,Tt=null,te=null;return{setTest:function(pt){I||(pt?ut(r.STENCIL_TEST):zt(r.STENCIL_TEST))},setMask:function(pt){W!==pt&&!I&&(r.stencilMask(pt),W=pt)},setFunc:function(pt,Oe,en){(k!==pt||q!==Oe||nt!==en)&&(r.stencilFunc(pt,Oe,en),k=pt,q=Oe,nt=en)},setOp:function(pt,Oe,en){(tt!==pt||ht!==Oe||Tt!==en)&&(r.stencilOp(pt,Oe,en),tt=pt,ht=Oe,Tt=en)},setLocked:function(pt){I=pt},setClear:function(pt){te!==pt&&(r.clearStencil(pt),te=pt)},reset:function(){I=!1,W=null,k=null,q=null,nt=null,tt=null,ht=null,Tt=null,te=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,m=[],f=null,g=!1,p=null,_=null,v=null,y=null,x=null,w=null,T=null,S=new ee(0,0,0),R=0,M=!1,b=null,L=null,F=null,P=null,U=null;const O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,Y=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=Y>=2);let Q=null,ot={};const mt=r.getParameter(r.SCISSOR_BOX),at=r.getParameter(r.VIEWPORT),Vt=new ge().fromArray(mt),Z=new ge().fromArray(at);function st(I,W,k,q){const nt=new Uint8Array(4),tt=r.createTexture();r.bindTexture(I,tt),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ht=0;ht<k;ht++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(W,0,r.RGBA,1,1,q,0,r.RGBA,r.UNSIGNED_BYTE,nt):r.texImage2D(W+ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,nt);return tt}const Et={};Et[r.TEXTURE_2D]=st(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=st(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=st(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=st(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(r.DEPTH_TEST),a.setFunc(Br),Jt(!1),Qt(bu),ut(r.CULL_FACE),V(os);function ut(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function zt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function Ht(I,W){return d[I]!==W?(r.bindFramebuffer(I,W),d[I]=W,I===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=W),I===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=W),!0):!1}function Nt(I,W){let k=m,q=!1;if(I){k=u.get(W),k===void 0&&(k=[],u.set(W,k));const nt=I.textures;if(k.length!==nt.length||k[0]!==r.COLOR_ATTACHMENT0){for(let tt=0,ht=nt.length;tt<ht;tt++)k[tt]=r.COLOR_ATTACHMENT0+tt;k.length=nt.length,q=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,q=!0);q&&r.drawBuffers(k)}function le(I){return f!==I?(r.useProgram(I),f=I,!0):!1}const Zt={[Ps]:r.FUNC_ADD,[V_]:r.FUNC_SUBTRACT,[H_]:r.FUNC_REVERSE_SUBTRACT};Zt[G_]=r.MIN,Zt[$_]=r.MAX;const Se={[W_]:r.ZERO,[q_]:r.ONE,[X_]:r.SRC_COLOR,[Mc]:r.SRC_ALPHA,[Q_]:r.SRC_ALPHA_SATURATE,[Z_]:r.DST_COLOR,[j_]:r.DST_ALPHA,[Y_]:r.ONE_MINUS_SRC_COLOR,[bc]:r.ONE_MINUS_SRC_ALPHA,[J_]:r.ONE_MINUS_DST_COLOR,[K_]:r.ONE_MINUS_DST_ALPHA,[tg]:r.CONSTANT_COLOR,[eg]:r.ONE_MINUS_CONSTANT_COLOR,[ng]:r.CONSTANT_ALPHA,[ig]:r.ONE_MINUS_CONSTANT_ALPHA};function V(I,W,k,q,nt,tt,ht,Tt,te,pt){if(I===os){g===!0&&(zt(r.BLEND),g=!1);return}if(g===!1&&(ut(r.BLEND),g=!0),I!==B_){if(I!==p||pt!==M){if((_!==Ps||x!==Ps)&&(r.blendEquation(r.FUNC_ADD),_=Ps,x=Ps),pt)switch(I){case Lr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ea:r.blendFunc(r.ONE,r.ONE);break;case Su:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ea:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Su:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,y=null,w=null,T=null,S.set(0,0,0),R=0,p=I,M=pt}return}nt=nt||W,tt=tt||k,ht=ht||q,(W!==_||nt!==x)&&(r.blendEquationSeparate(Zt[W],Zt[nt]),_=W,x=nt),(k!==v||q!==y||tt!==w||ht!==T)&&(r.blendFuncSeparate(Se[k],Se[q],Se[tt],Se[ht]),v=k,y=q,w=tt,T=ht),(Tt.equals(S)===!1||te!==R)&&(r.blendColor(Tt.r,Tt.g,Tt.b,te),S.copy(Tt),R=te),p=I,M=!1}function Fe(I,W){I.side===pi?zt(r.CULL_FACE):ut(r.CULL_FACE);let k=I.side===mn;W&&(k=!k),Jt(k),I.blending===Lr&&I.transparent===!1?V(os):V(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const q=I.stencilWrite;o.setTest(q),q&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ut(r.SAMPLE_ALPHA_TO_COVERAGE):zt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(I){b!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),b=I)}function Qt(I){I!==k_?(ut(r.CULL_FACE),I!==L&&(I===bu?r.cullFace(r.BACK):I===z_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):zt(r.CULL_FACE),L=I}function Ut(I){I!==F&&(N&&r.lineWidth(I),F=I)}function ve(I,W,k){I?(ut(r.POLYGON_OFFSET_FILL),(P!==W||U!==k)&&(r.polygonOffset(W,k),P=W,U=k)):zt(r.POLYGON_OFFSET_FILL)}function Pt(I){I?ut(r.SCISSOR_TEST):zt(r.SCISSOR_TEST)}function D(I){I===void 0&&(I=r.TEXTURE0+O-1),Q!==I&&(r.activeTexture(I),Q=I)}function A(I,W,k){k===void 0&&(Q===null?k=r.TEXTURE0+O-1:k=Q);let q=ot[k];q===void 0&&(q={type:void 0,texture:void 0},ot[k]=q),(q.type!==I||q.texture!==W)&&(Q!==k&&(r.activeTexture(k),Q=k),r.bindTexture(I,W||Et[I]),q.type=I,q.texture=W)}function X(){const I=ot[Q];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{r.compressedTexImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{r.compressedTexImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{r.texSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{r.texSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{r.texStorage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{r.texStorage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{r.texImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(){try{r.texImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Bt(I){Vt.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Vt.copy(I))}function Mt(I){Z.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function ie(I,W){let k=c.get(W);k===void 0&&(k=new WeakMap,c.set(W,k));let q=k.get(I);q===void 0&&(q=r.getUniformBlockIndex(W,I.name),k.set(I,q))}function Wt(I,W){const q=c.get(W).get(I);l.get(W)!==q&&(r.uniformBlockBinding(W,q,I.__bindingPointIndex),l.set(W,q))}function rt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Q=null,ot={},d={},u=new WeakMap,m=[],f=null,g=!1,p=null,_=null,v=null,y=null,x=null,w=null,T=null,S=new ee(0,0,0),R=0,M=!1,b=null,L=null,F=null,P=null,U=null,Vt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ut,disable:zt,bindFramebuffer:Ht,drawBuffers:Nt,useProgram:le,setBlending:V,setMaterial:Fe,setFlipSided:Jt,setCullFace:Qt,setLineWidth:Ut,setPolygonOffset:ve,setScissorTest:Pt,activeTexture:D,bindTexture:A,unbindTexture:X,compressedTexImage2D:et,compressedTexImage3D:it,texImage2D:yt,texImage3D:kt,updateUBOMapping:ie,uniformBlockBinding:Wt,texStorage2D:ne,texStorage3D:lt,texSubImage2D:J,texSubImage3D:St,compressedTexSubImage2D:gt,compressedTexSubImage3D:xt,scissor:Bt,viewport:Mt,reset:rt}}function _d(r,t,e,n){const i=wM(n);switch(e){case op:return r*t;case cp:return r*t;case hp:return r*t*2;case up:return r*t/i.components*i.byteLength;case Oh:return r*t/i.components*i.byteLength;case dp:return r*t*2/i.components*i.byteLength;case kh:return r*t*2/i.components*i.byteLength;case lp:return r*t*3/i.components*i.byteLength;case ei:return r*t*4/i.components*i.byteLength;case zh:return r*t*4/i.components*i.byteLength;case Ro:case Po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Oc:return Math.max(r,16)*Math.max(t,8)/4;case Nc:case Fc:return Math.max(r,8)*Math.max(t,8)/2;case kc:case zc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Bc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Io:case eh:case nh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case fp:case ih:return Math.ceil(r/4)*Math.ceil(t/4)*8;case sh:case rh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wM(r){switch(r){case Hi:case sp:return{byteLength:1,components:1};case Oa:case rp:case Va:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case Hs:case Nh:case Oi:return{byteLength:4,components:1};case ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function EM(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(D,A){return m?new OffscreenCanvas(D,A):qo("canvas")}function g(D,A,X){let et=1;const it=Pt(D);if((it.width>X||it.height>X)&&(et=X/Math.max(it.width,it.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(et*it.width),St=Math.floor(et*it.height);d===void 0&&(d=f(J,St));const gt=A?f(J,St):d;return gt.width=J,gt.height=St,gt.getContext("2d").drawImage(D,0,0,J,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+St+")."),gt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function p(D){return D.generateMipmaps}function _(D){r.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(D,A,X,et,it=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=A;if(A===r.RED&&(X===r.FLOAT&&(J=r.R32F),X===r.HALF_FLOAT&&(J=r.R16F),X===r.UNSIGNED_BYTE&&(J=r.R8)),A===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.R8UI),X===r.UNSIGNED_SHORT&&(J=r.R16UI),X===r.UNSIGNED_INT&&(J=r.R32UI),X===r.BYTE&&(J=r.R8I),X===r.SHORT&&(J=r.R16I),X===r.INT&&(J=r.R32I)),A===r.RG&&(X===r.FLOAT&&(J=r.RG32F),X===r.HALF_FLOAT&&(J=r.RG16F),X===r.UNSIGNED_BYTE&&(J=r.RG8)),A===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RG8UI),X===r.UNSIGNED_SHORT&&(J=r.RG16UI),X===r.UNSIGNED_INT&&(J=r.RG32UI),X===r.BYTE&&(J=r.RG8I),X===r.SHORT&&(J=r.RG16I),X===r.INT&&(J=r.RG32I)),A===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGB8UI),X===r.UNSIGNED_SHORT&&(J=r.RGB16UI),X===r.UNSIGNED_INT&&(J=r.RGB32UI),X===r.BYTE&&(J=r.RGB8I),X===r.SHORT&&(J=r.RGB16I),X===r.INT&&(J=r.RGB32I)),A===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),X===r.UNSIGNED_INT&&(J=r.RGBA32UI),X===r.BYTE&&(J=r.RGBA8I),X===r.SHORT&&(J=r.RGBA16I),X===r.INT&&(J=r.RGBA32I)),A===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),A===r.RGBA){const St=it?rl:ae.getTransfer(et);X===r.FLOAT&&(J=r.RGBA32F),X===r.HALF_FLOAT&&(J=r.RGBA16F),X===r.UNSIGNED_BYTE&&(J=St===pe?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(D,A){let X;return D?A===null||A===Hs||A===Gr?X=r.DEPTH24_STENCIL8:A===Oi?X=r.DEPTH32F_STENCIL8:A===Oa&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Hs||A===Gr?X=r.DEPTH_COMPONENT24:A===Oi?X=r.DEPTH_COMPONENT32F:A===Oa&&(X=r.DEPTH_COMPONENT16),X}function w(D,A){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==vi?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){const A=D.target;A.removeEventListener("dispose",T),R(A),A.isVideoTexture&&h.delete(A)}function S(D){const A=D.target;A.removeEventListener("dispose",S),b(A)}function R(D){const A=n.get(D);if(A.__webglInit===void 0)return;const X=D.source,et=u.get(X);if(et){const it=et[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(D),Object.keys(et).length===0&&u.delete(X)}n.remove(D)}function M(D){const A=n.get(D);r.deleteTexture(A.__webglTexture);const X=D.source,et=u.get(X);delete et[A.__cacheKey],a.memory.textures--}function b(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let it=0;it<A.__webglFramebuffer[et].length;it++)r.deleteFramebuffer(A.__webglFramebuffer[et][it]);else r.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)r.deleteFramebuffer(A.__webglFramebuffer[et]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const X=D.textures;for(let et=0,it=X.length;et<it;et++){const J=n.get(X[et]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(X[et])}n.remove(D)}let L=0;function F(){L=0}function P(){const D=L;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),L+=1,D}function U(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function O(D,A){const X=n.get(D);if(D.isVideoTexture&&Ut(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,D,A);return}}e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+A)}function N(D,A){const X=n.get(D);if(D.version>0&&X.__version!==D.version){Z(X,D,A);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+A)}function Y(D,A){const X=n.get(D);if(D.version>0&&X.__version!==D.version){Z(X,D,A);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+A)}function z(D,A){const X=n.get(D);if(D.version>0&&X.__version!==D.version){st(X,D,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+A)}const Q={[Dc]:r.REPEAT,[Ns]:r.CLAMP_TO_EDGE,[Ic]:r.MIRRORED_REPEAT},ot={[si]:r.NEAREST,[dg]:r.NEAREST_MIPMAP_NEAREST,[qa]:r.NEAREST_MIPMAP_LINEAR,[vi]:r.LINEAR,[Ml]:r.LINEAR_MIPMAP_NEAREST,[Us]:r.LINEAR_MIPMAP_LINEAR},mt={[_g]:r.NEVER,[bg]:r.ALWAYS,[gg]:r.LESS,[mp]:r.LEQUAL,[vg]:r.EQUAL,[Mg]:r.GEQUAL,[xg]:r.GREATER,[yg]:r.NOTEQUAL};function at(D,A){if(A.type===Oi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===vi||A.magFilter===Ml||A.magFilter===qa||A.magFilter===Us||A.minFilter===vi||A.minFilter===Ml||A.minFilter===qa||A.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,Q[A.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Q[A.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Q[A.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,ot[A.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,ot[A.minFilter]),A.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===si||A.minFilter!==qa&&A.minFilter!==Us||A.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Vt(D,A){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",T));const et=A.source;let it=u.get(et);it===void 0&&(it={},u.set(et,it));const J=U(A);if(J!==D.__cacheKey){it[J]===void 0&&(it[J]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[J].usedTimes++;const St=it[D.__cacheKey];St!==void 0&&(it[D.__cacheKey].usedTimes--,St.usedTimes===0&&M(A)),D.__cacheKey=J,D.__webglTexture=it[J].texture}return X}function Z(D,A,X){let et=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=r.TEXTURE_3D);const it=Vt(D,A),J=A.source;e.bindTexture(et,D.__webglTexture,r.TEXTURE0+X);const St=n.get(J);if(J.version!==St.__version||it===!0){e.activeTexture(r.TEXTURE0+X);const gt=ae.getPrimaries(ae.workingColorSpace),xt=A.colorSpace===Qi?null:ae.getPrimaries(A.colorSpace),ne=A.colorSpace===Qi||gt===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let lt=g(A.image,!1,i.maxTextureSize);lt=ve(A,lt);const yt=s.convert(A.format,A.colorSpace),kt=s.convert(A.type);let Bt=y(A.internalFormat,yt,kt,A.colorSpace,A.isVideoTexture);at(et,A);let Mt;const ie=A.mipmaps,Wt=A.isVideoTexture!==!0,rt=St.__version===void 0||it===!0,I=J.dataReady,W=w(A,lt);if(A.isDepthTexture)Bt=x(A.format===$r,A.type),rt&&(Wt?e.texStorage2D(r.TEXTURE_2D,1,Bt,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Bt,lt.width,lt.height,0,yt,kt,null));else if(A.isDataTexture)if(ie.length>0){Wt&&rt&&e.texStorage2D(r.TEXTURE_2D,W,Bt,ie[0].width,ie[0].height);for(let k=0,q=ie.length;k<q;k++)Mt=ie[k],Wt?I&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,Mt.width,Mt.height,yt,kt,Mt.data):e.texImage2D(r.TEXTURE_2D,k,Bt,Mt.width,Mt.height,0,yt,kt,Mt.data);A.generateMipmaps=!1}else Wt?(rt&&e.texStorage2D(r.TEXTURE_2D,W,Bt,lt.width,lt.height),I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,yt,kt,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Bt,lt.width,lt.height,0,yt,kt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Wt&&rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,W,Bt,ie[0].width,ie[0].height,lt.depth);for(let k=0,q=ie.length;k<q;k++)if(Mt=ie[k],A.format!==ei)if(yt!==null)if(Wt){if(I)if(A.layerUpdates.size>0){const nt=_d(Mt.width,Mt.height,A.format,A.type);for(const tt of A.layerUpdates){const ht=Mt.data.subarray(tt*nt/Mt.data.BYTES_PER_ELEMENT,(tt+1)*nt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,tt,Mt.width,Mt.height,1,yt,ht)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,0,Mt.width,Mt.height,lt.depth,yt,Mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,k,Bt,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?I&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,0,Mt.width,Mt.height,lt.depth,yt,kt,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,k,Bt,Mt.width,Mt.height,lt.depth,0,yt,kt,Mt.data)}else{Wt&&rt&&e.texStorage2D(r.TEXTURE_2D,W,Bt,ie[0].width,ie[0].height);for(let k=0,q=ie.length;k<q;k++)Mt=ie[k],A.format!==ei?yt!==null?Wt?I&&e.compressedTexSubImage2D(r.TEXTURE_2D,k,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,k,Bt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?I&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,Mt.width,Mt.height,yt,kt,Mt.data):e.texImage2D(r.TEXTURE_2D,k,Bt,Mt.width,Mt.height,0,yt,kt,Mt.data)}else if(A.isDataArrayTexture)if(Wt){if(rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,W,Bt,lt.width,lt.height,lt.depth),I)if(A.layerUpdates.size>0){const k=_d(lt.width,lt.height,A.format,A.type);for(const q of A.layerUpdates){const nt=lt.data.subarray(q*k/lt.data.BYTES_PER_ELEMENT,(q+1)*k/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,q,lt.width,lt.height,1,yt,kt,nt)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Bt,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(A.isData3DTexture)Wt?(rt&&e.texStorage3D(r.TEXTURE_3D,W,Bt,lt.width,lt.height,lt.depth),I&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Bt,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(A.isFramebufferTexture){if(rt)if(Wt)e.texStorage2D(r.TEXTURE_2D,W,Bt,lt.width,lt.height);else{let k=lt.width,q=lt.height;for(let nt=0;nt<W;nt++)e.texImage2D(r.TEXTURE_2D,nt,Bt,k,q,0,yt,kt,null),k>>=1,q>>=1}}else if(ie.length>0){if(Wt&&rt){const k=Pt(ie[0]);e.texStorage2D(r.TEXTURE_2D,W,Bt,k.width,k.height)}for(let k=0,q=ie.length;k<q;k++)Mt=ie[k],Wt?I&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,yt,kt,Mt):e.texImage2D(r.TEXTURE_2D,k,Bt,yt,kt,Mt);A.generateMipmaps=!1}else if(Wt){if(rt){const k=Pt(lt);e.texStorage2D(r.TEXTURE_2D,W,Bt,k.width,k.height)}I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,kt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Bt,yt,kt,lt);p(A)&&_(et),St.__version=J.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function st(D,A,X){if(A.image.length!==6)return;const et=Vt(D,A),it=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+X);const J=n.get(it);if(it.version!==J.__version||et===!0){e.activeTexture(r.TEXTURE0+X);const St=ae.getPrimaries(ae.workingColorSpace),gt=A.colorSpace===Qi?null:ae.getPrimaries(A.colorSpace),xt=A.colorSpace===Qi||St===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const ne=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let q=0;q<6;q++)!ne&&!lt?yt[q]=g(A.image[q],!0,i.maxCubemapSize):yt[q]=lt?A.image[q].image:A.image[q],yt[q]=ve(A,yt[q]);const kt=yt[0],Bt=s.convert(A.format,A.colorSpace),Mt=s.convert(A.type),ie=y(A.internalFormat,Bt,Mt,A.colorSpace),Wt=A.isVideoTexture!==!0,rt=J.__version===void 0||et===!0,I=it.dataReady;let W=w(A,kt);at(r.TEXTURE_CUBE_MAP,A);let k;if(ne){Wt&&rt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,W,ie,kt.width,kt.height);for(let q=0;q<6;q++){k=yt[q].mipmaps;for(let nt=0;nt<k.length;nt++){const tt=k[nt];A.format!==ei?Bt!==null?Wt?I&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt,0,0,tt.width,tt.height,Bt,tt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt,ie,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt,0,0,tt.width,tt.height,Bt,Mt,tt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt,ie,tt.width,tt.height,0,Bt,Mt,tt.data)}}}else{if(k=A.mipmaps,Wt&&rt){k.length>0&&W++;const q=Pt(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,W,ie,q.width,q.height)}for(let q=0;q<6;q++)if(lt){Wt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,yt[q].width,yt[q].height,Bt,Mt,yt[q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,ie,yt[q].width,yt[q].height,0,Bt,Mt,yt[q].data);for(let nt=0;nt<k.length;nt++){const ht=k[nt].image[q].image;Wt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt+1,0,0,ht.width,ht.height,Bt,Mt,ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt+1,ie,ht.width,ht.height,0,Bt,Mt,ht.data)}}else{Wt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Bt,Mt,yt[q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,ie,Bt,Mt,yt[q]);for(let nt=0;nt<k.length;nt++){const tt=k[nt];Wt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt+1,0,0,Bt,Mt,tt.image[q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt+1,ie,Bt,Mt,tt.image[q])}}}p(A)&&_(r.TEXTURE_CUBE_MAP),J.__version=it.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Et(D,A,X,et,it,J){const St=s.convert(X.format,X.colorSpace),gt=s.convert(X.type),xt=y(X.internalFormat,St,gt,X.colorSpace),ne=n.get(A),lt=n.get(X);if(lt.__renderTarget=A,!ne.__hasExternalTextures){const yt=Math.max(1,A.width>>J),kt=Math.max(1,A.height>>J);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,J,xt,yt,kt,A.depth,0,St,gt,null):e.texImage2D(it,J,xt,yt,kt,0,St,gt,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),Qt(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,it,lt.__webglTexture,0,Jt(A)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,it,lt.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(D,A,X){if(r.bindRenderbuffer(r.RENDERBUFFER,D),A.depthBuffer){const et=A.depthTexture,it=et&&et.isDepthTexture?et.type:null,J=x(A.stencilBuffer,it),St=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=Jt(A);Qt(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt,J,A.width,A.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt,J,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,J,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,D)}else{const et=A.textures;for(let it=0;it<et.length;it++){const J=et[it],St=s.convert(J.format,J.colorSpace),gt=s.convert(J.type),xt=y(J.internalFormat,St,gt,J.colorSpace),ne=Jt(A);X&&Qt(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,xt,A.width,A.height):Qt(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne,xt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,xt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function zt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(A.depthTexture);et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);const it=et.__webglTexture,J=Jt(A);if(A.depthTexture.format===Dr)Qt(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0);else if(A.depthTexture.format===$r)Qt(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ht(D){const A=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){const it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",it)};et.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=et}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");zt(A.__webglFramebuffer,D)}else if(X){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=r.createRenderbuffer(),ut(A.__webglDepthbuffer[et],D,!1);else{const it=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),ut(A.__webglDepthbuffer,D,!1);else{const et=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,it)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Nt(D,A,X){const et=n.get(D);A!==void 0&&Et(et.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Ht(D)}function le(D){const A=D.texture,X=n.get(D),et=n.get(A);D.addEventListener("dispose",S);const it=D.textures,J=D.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=A.version,a.memory.textures++),J){X.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[gt]=[];for(let xt=0;xt<A.mipmaps.length;xt++)X.__webglFramebuffer[gt][xt]=r.createFramebuffer()}else X.__webglFramebuffer[gt]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)X.__webglFramebuffer[gt]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(St)for(let gt=0,xt=it.length;gt<xt;gt++){const ne=n.get(it[gt]);ne.__webglTexture===void 0&&(ne.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Qt(D)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){const xt=it[gt];X.__webglColorRenderbuffer[gt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[gt]);const ne=s.convert(xt.format,xt.colorSpace),lt=s.convert(xt.type),yt=y(xt.internalFormat,ne,lt,xt.colorSpace,D.isXRRenderTarget===!0),kt=Jt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,kt,yt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,X.__webglColorRenderbuffer[gt])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),at(r.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)Et(X.__webglFramebuffer[gt][xt],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,xt);else Et(X.__webglFramebuffer[gt],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(A)&&_(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let gt=0,xt=it.length;gt<xt;gt++){const ne=it[gt],lt=n.get(ne);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),at(r.TEXTURE_2D,ne),Et(X.__webglFramebuffer,D,ne,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,0),p(ne)&&_(r.TEXTURE_2D)}e.unbindTexture()}else{let gt=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(gt,et.__webglTexture),at(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)Et(X.__webglFramebuffer[xt],D,A,r.COLOR_ATTACHMENT0,gt,xt);else Et(X.__webglFramebuffer,D,A,r.COLOR_ATTACHMENT0,gt,0);p(A)&&_(gt),e.unbindTexture()}D.depthBuffer&&Ht(D)}function Zt(D){const A=D.textures;for(let X=0,et=A.length;X<et;X++){const it=A[X];if(p(it)){const J=v(D),St=n.get(it).__webglTexture;e.bindTexture(J,St),_(J),e.unbindTexture()}}}const Se=[],V=[];function Fe(D){if(D.samples>0){if(Qt(D)===!1){const A=D.textures,X=D.width,et=D.height;let it=r.COLOR_BUFFER_BIT;const J=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(D),gt=A.length>1;if(gt)for(let xt=0;xt<A.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<A.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),gt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const ne=n.get(A[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ne,0)}r.blitFramebuffer(0,0,X,et,0,0,X,et,it,r.NEAREST),l===!0&&(Se.length=0,V.length=0,Se.push(r.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Se.push(J),V.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,V)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),gt)for(let xt=0;xt<A.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const ne=n.get(A[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,ne,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const A=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Jt(D){return Math.min(i.maxSamples,D.samples)}function Qt(D){const A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(D){const A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function ve(D,A){const X=D.colorSpace,et=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==jr&&X!==Qi&&(ae.getTransfer(X)===pe?(et!==ei||it!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Pt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=Nt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Qt}function TM(r,t){function e(n,i=Qi){let s;const a=ae.getTransfer(i);if(n===Hi)return r.UNSIGNED_BYTE;if(n===Uh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ap)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===sp)return r.BYTE;if(n===rp)return r.SHORT;if(n===Oa)return r.UNSIGNED_SHORT;if(n===Nh)return r.INT;if(n===Hs)return r.UNSIGNED_INT;if(n===Oi)return r.FLOAT;if(n===Va)return r.HALF_FLOAT;if(n===op)return r.ALPHA;if(n===lp)return r.RGB;if(n===ei)return r.RGBA;if(n===cp)return r.LUMINANCE;if(n===hp)return r.LUMINANCE_ALPHA;if(n===Dr)return r.DEPTH_COMPONENT;if(n===$r)return r.DEPTH_STENCIL;if(n===up)return r.RED;if(n===Oh)return r.RED_INTEGER;if(n===dp)return r.RG;if(n===kh)return r.RG_INTEGER;if(n===zh)return r.RGBA_INTEGER;if(n===Ro||n===Po||n===Lo||n===Do)if(a===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ro)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ro)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Nc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===zc||n===Bc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===kc||n===zc)return a===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Bc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Hc||n===Gc||n===$c||n===Wc||n===qc||n===Xc||n===Yc||n===jc||n===Kc||n===Zc||n===Jc||n===Qc||n===th)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===eh||n===nh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Io)return a===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fp||n===ih||n===sh||n===rh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Io)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class AM extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class po extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CM={type:"move"};class Kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new po,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new po,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new po,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),_=this._getHandJoint(c,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,f=.005;c.inputState.pinching&&u>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(CM)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new po;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const RM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PM=`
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

}`;class LM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new _n,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ms({vertexShader:RM,fragmentShader:PM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DM extends Kr{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,f=null;const g=new LM,p=e.getContextAttributes();let _=null,v=null;const y=[],x=[],w=new Xt;let T=null;const S=new In;S.viewport=new ge;const R=new In;R.viewport=new ge;const M=[S,R],b=new AM;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=y[Z];return st===void 0&&(st=new Kl,y[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=y[Z];return st===void 0&&(st=new Kl,y[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=y[Z];return st===void 0&&(st=new Kl,y[Z]=st),st.getHandSpace()};function P(Z){const st=x.indexOf(Z.inputSource);if(st===-1)return;const Et=y[st];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||a),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",O);for(let Z=0;Z<y.length;Z++){const st=x[Z];st!==null&&(x[Z]=null,y[Z].disconnect(st))}L=null,F=null,g.reset(),t.setRenderTarget(_),m=null,u=null,d=null,i=null,v=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",U),i.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){const st={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Gs(m.framebufferWidth,m.framebufferHeight,{format:ei,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,Et=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?$r:Dr,Et=p.stencil?Gr:Hs);const zt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Gs(u.textureWidth,u.textureHeight,{format:ei,type:Hi,depthTexture:new Cp(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Z){for(let st=0;st<Z.removed.length;st++){const Et=Z.removed[st],ut=x.indexOf(Et);ut>=0&&(x[ut]=null,y[ut].disconnect(Et))}for(let st=0;st<Z.added.length;st++){const Et=Z.added[st];let ut=x.indexOf(Et);if(ut===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=x.length){x.push(Et),ut=Ht;break}else if(x[Ht]===null){x[Ht]=Et,ut=Ht;break}if(ut===-1)break}const zt=y[ut];zt&&zt.connect(Et)}}const N=new $,Y=new $;function z(Z,st,Et){N.setFromMatrixPosition(st.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);const ut=N.distanceTo(Y),zt=st.projectionMatrix.elements,Ht=Et.projectionMatrix.elements,Nt=zt[14]/(zt[10]-1),le=zt[14]/(zt[10]+1),Zt=(zt[9]+1)/zt[5],Se=(zt[9]-1)/zt[5],V=(zt[8]-1)/zt[0],Fe=(Ht[8]+1)/Ht[0],Jt=Nt*V,Qt=Nt*Fe,Ut=ut/(-V+Fe),ve=Ut*-V;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ve),Z.translateZ(Ut),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),zt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Pt=Nt+Ut,D=le+Ut,A=Jt-ve,X=Qt+(ut-ve),et=Zt*le/D*Pt,it=Se*le/D*Pt;Z.projectionMatrix.makePerspective(A,X,et,it,Pt,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,Et=Z.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),b.near=R.near=S.near=st,b.far=R.far=S.far=Et,(L!==b.near||F!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,F=b.far),S.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,b.layers.mask=S.layers.mask|R.layers.mask;const ut=Z.parent,zt=b.cameras;Q(b,ut);for(let Ht=0;Ht<zt.length;Ht++)Q(zt[Ht],ut);zt.length===2?z(b,S,R):b.projectionMatrix.copy(S.projectionMatrix),ot(Z,b,ut)};function ot(Z,st,Et){Et===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=oh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let mt=null;function at(Z,st){if(h=st.getViewerPose(c||a),f=st,h!==null){const Et=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let ut=!1;Et.length!==b.cameras.length&&(b.cameras.length=0,ut=!0);for(let Ht=0;Ht<Et.length;Ht++){const Nt=Et[Ht];let le=null;if(m!==null)le=m.getViewport(Nt);else{const Se=d.getViewSubImage(u,Nt);le=Se.viewport,Ht===0&&(t.setRenderTargetTextures(v,Se.colorTexture,u.ignoreDepthValues?void 0:Se.depthStencilTexture),t.setRenderTarget(v))}let Zt=M[Ht];Zt===void 0&&(Zt=new In,Zt.layers.enable(Ht),Zt.viewport=new ge,M[Ht]=Zt),Zt.matrix.fromArray(Nt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Nt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(le.x,le.y,le.width,le.height),Ht===0&&(b.matrix.copy(Zt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ut===!0&&b.cameras.push(Zt)}const zt=i.enabledFeatures;if(zt&&zt.includes("depth-sensing")){const Ht=d.getDepthInformation(Et[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(t,Ht,i.renderState)}}for(let Et=0;Et<y.length;Et++){const ut=x[Et],zt=y[Et];ut!==null&&zt!==void 0&&zt.update(ut,st,c||a)}mt&&mt(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),f=null}const Vt=new Tp;Vt.setAnimationLoop(at),this.setAnimationLoop=function(Z){mt=Z},this.dispose=function(){}}}const Es=new yi,IM=new Ae;function NM(r,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Sp(r)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,v,y,x){_.isMeshBasicMaterial||_.isMeshLambertMaterial?s(p,_):_.isMeshToonMaterial?(s(p,_),d(p,_)):_.isMeshPhongMaterial?(s(p,_),h(p,_)):_.isMeshStandardMaterial?(s(p,_),u(p,_),_.isMeshPhysicalMaterial&&m(p,_,x)):_.isMeshMatcapMaterial?(s(p,_),f(p,_)):_.isMeshDepthMaterial?s(p,_):_.isMeshDistanceMaterial?(s(p,_),g(p,_)):_.isMeshNormalMaterial?s(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,v,y):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===mn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===mn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);const v=t.get(_),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,Es.copy(x),Es.x*=-1,Es.y*=-1,Es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),p.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(Es)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,y){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=y*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function d(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function u(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function m(p,_,v){p.ior.value=_.ior,_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===mn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){const v=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function UM(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(f(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",p));const w=y.program;n.updateUBOMapping(v,w);const T=t.render.frame;s[v.id]!==T&&(u(v),s[v.id]=T)}function h(v){const y=d();v.__bindingPointIndex=y;const x=r.createBuffer(),w=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,w,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=i[v.id],x=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,S=x.length;T<S;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,b=R.length;M<b;M++){const L=R[M];if(m(L,T,M,w)===!0){const F=L.__offset,P=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let O=0;O<P.length;O++){const N=P[O],Y=g(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,F+U,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function m(v,y,x,w){const T=v.value,S=y+"_"+x;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{const R=w[S];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[S]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function f(v){const y=v.uniforms;let x=0;const w=16;for(let S=0,R=y.length;S<R;S++){const M=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,L=M.length;b<L;b++){const F=M[b],P=Array.isArray(F.value)?F.value:[F.value];for(let U=0,O=P.length;U<O;U++){const N=P[U],Y=g(N),z=x%w,Q=z%Y.boundary,ot=z+Q;x+=Q,ot!==0&&w-ot<Y.storage&&(x+=w-ot),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=Y.storage}}}const T=x%w;return T>0&&(x+=w-T),v.__size=x,v.__cache={},this}function g(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){const y=v.target;y.removeEventListener("dispose",p);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function _(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:_}}class FM{constructor(t={}){const{canvas:e=wg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const f=new Uint32Array(4),g=new Int32Array(4);let p=null,_=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=ls,this.toneMappingExposure=1;const x=this;let w=!1,T=0,S=0,R=null,M=-1,b=null;const L=new ge,F=new ge;let P=null;const U=new ee(0);let O=0,N=e.width,Y=e.height,z=1,Q=null,ot=null;const mt=new ge(0,0,N,Y),at=new ge(0,0,N,Y);let Vt=!1;const Z=new Hh;let st=!1,Et=!1;const ut=new Ae,zt=new Ae,Ht=new $,Nt=new ge,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Se(){return R===null?z:1}let V=n;function Fe(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ih}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",nt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),V===null){const H="webgl2";if(V=Fe(H,C),V===null)throw Fe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Jt,Qt,Ut,ve,Pt,D,A,X,et,it,J,St,gt,xt,ne,lt,yt,kt,Bt,Mt,ie,Wt,rt,I;function W(){Jt=new Vx(V),Jt.init(),Wt=new TM(V,Jt),Qt=new Ux(V,Jt,t,Wt),Ut=new SM(V,Jt),Qt.reverseDepthBuffer&&u&&Ut.buffers.depth.setReversed(!0),ve=new $x(V),Pt=new lM,D=new EM(V,Jt,Ut,Pt,Qt,Wt,ve),A=new Ox(x),X=new Bx(x),et=new Zg(V),rt=new Ix(V,et),it=new Hx(V,et,ve,rt),J=new qx(V,it,et,ve),Bt=new Wx(V,Qt,D),lt=new Fx(Pt),St=new oM(x,A,X,Jt,Qt,rt,lt),gt=new NM(x,Pt),xt=new hM,ne=new _M(Jt),kt=new Dx(x,A,X,Ut,J,m,l),yt=new MM(x,J,Qt),I=new UM(V,ve,Qt,Ut),Mt=new Nx(V,Jt,ve),ie=new Gx(V,Jt,ve),ve.programs=St.programs,x.capabilities=Qt,x.extensions=Jt,x.properties=Pt,x.renderLists=xt,x.shadowMap=yt,x.state=Ut,x.info=ve}W();const k=new DM(x,V);this.xr=k,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=Jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(N,Y,!1))},this.getSize=function(C){return C.set(N,Y)},this.setSize=function(C,H,j=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,Y=H,e.width=Math.floor(C*z),e.height=Math.floor(H*z),j===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(N*z,Y*z).floor()},this.setDrawingBufferSize=function(C,H,j){N=C,Y=H,z=j,e.width=Math.floor(C*j),e.height=Math.floor(H*j),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,H,j,K){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,H,j,K),Ut.viewport(L.copy(mt).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,H,j,K){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,H,j,K),Ut.scissor(F.copy(at).multiplyScalar(z).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){Ut.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){ot=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(C=!0,H=!0,j=!0){let K=0;if(C){let G=!1;if(R!==null){const ct=R.texture.format;G=ct===zh||ct===kh||ct===Oh}if(G){const ct=R.texture.type,vt=ct===Hi||ct===Hs||ct===Oa||ct===Gr||ct===Uh||ct===Fh,At=kt.getClearColor(),Ct=kt.getClearAlpha(),Gt=At.r,Yt=At.g,Rt=At.b;vt?(f[0]=Gt,f[1]=Yt,f[2]=Rt,f[3]=Ct,V.clearBufferuiv(V.COLOR,0,f)):(g[0]=Gt,g[1]=Yt,g[2]=Rt,g[3]=Ct,V.clearBufferiv(V.COLOR,0,g))}else K|=V.COLOR_BUFFER_BIT}H&&(K|=V.DEPTH_BUFFER_BIT),j&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),xt.dispose(),ne.dispose(),Pt.dispose(),A.dispose(),X.dispose(),J.dispose(),rt.dispose(),I.dispose(),St.dispose(),k.dispose(),k.removeEventListener("sessionstart",Ks),k.removeEventListener("sessionend",Lt),It.stop()};function q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=ve.autoReset,H=yt.enabled,j=yt.autoUpdate,K=yt.needsUpdate,G=yt.type;W(),ve.autoReset=C,yt.enabled=H,yt.autoUpdate=j,yt.needsUpdate=K,yt.type=G}function tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ht(C){const H=C.target;H.removeEventListener("dispose",ht),Tt(H)}function Tt(C){te(C),Pt.remove(C)}function te(C){const H=Pt.get(C).programs;H!==void 0&&(H.forEach(function(j){St.releaseProgram(j)}),C.isShaderMaterial&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,j,K,G,ct){H===null&&(H=le);const vt=G.isMesh&&G.matrixWorld.determinant()<0,At=im(C,H,j,K,G);Ut.setMaterial(K,vt);let Ct=j.index,Gt=1;if(K.wireframe===!0){if(Ct=it.getWireframeAttribute(j),Ct===void 0)return;Gt=2}const Yt=j.drawRange,Rt=j.attributes.position;let oe=Yt.start*Gt,Me=(Yt.start+Yt.count)*Gt;ct!==null&&(oe=Math.max(oe,ct.start*Gt),Me=Math.min(Me,(ct.start+ct.count)*Gt)),Ct!==null?(oe=Math.max(oe,0),Me=Math.min(Me,Ct.count)):Rt!=null&&(oe=Math.max(oe,0),Me=Math.min(Me,Rt.count));const we=Me-oe;if(we<0||we===1/0)return;rt.setup(G,K,At,j,Ct);let gn,he=Mt;if(Ct!==null&&(gn=et.get(Ct),he=ie,he.setIndex(gn)),G.isMesh)K.wireframe===!0?(Ut.setLineWidth(K.wireframeLinewidth*Se()),he.setMode(V.LINES)):he.setMode(V.TRIANGLES);else if(G.isLine){let Dt=K.linewidth;Dt===void 0&&(Dt=1),Ut.setLineWidth(Dt*Se()),G.isLineSegments?he.setMode(V.LINES):G.isLineLoop?he.setMode(V.LINE_LOOP):he.setMode(V.LINE_STRIP)}else G.isPoints?he.setMode(V.POINTS):G.isSprite&&he.setMode(V.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)he.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Dt=G._multiDrawStarts,bi=G._multiDrawCounts,ue=G._multiDrawCount,jn=Ct?et.get(Ct).bytesPerElement:1,Zs=Pt.get(K).currentProgram.getUniforms();for(let Cn=0;Cn<ue;Cn++)Zs.setValue(V,"_gl_DrawID",Cn),he.render(Dt[Cn]/jn,bi[Cn])}else if(G.isInstancedMesh)he.renderInstances(oe,we,G.count);else if(j.isInstancedBufferGeometry){const Dt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,bi=Math.min(j.instanceCount,Dt);he.renderInstances(oe,we,bi)}else he.render(oe,we)};function pt(C,H,j){C.transparent===!0&&C.side===pi&&C.forceSinglePass===!1?(C.side=mn,C.needsUpdate=!0,Qe(C,H,j),C.side=ps,C.needsUpdate=!0,Qe(C,H,j),C.side=pi):Qe(C,H,j)}this.compile=function(C,H,j=null){j===null&&(j=C),_=ne.get(j),_.init(H),y.push(_),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),C!==j&&C.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights();const K=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ct=G.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){const At=ct[vt];pt(At,j,G),K.add(At)}else pt(ct,j,G),K.add(ct)}),y.pop(),_=null,K},this.compileAsync=function(C,H,j=null){const K=this.compile(C,H,j);return new Promise(G=>{function ct(){if(K.forEach(function(vt){Pt.get(vt).currentProgram.isReady()&&K.delete(vt)}),K.size===0){G(C);return}setTimeout(ct,10)}Jt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Oe=null;function en(C){Oe&&Oe(C)}function Ks(){It.stop()}function Lt(){It.start()}const It=new Tp;It.setAnimationLoop(en),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(C){Oe=C,k.setAnimationLoop(C),C===null?It.stop():It.start()},k.addEventListener("sessionstart",Ks),k.addEventListener("sessionend",Lt),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(H),H=k.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,H,R),_=ne.get(C,y.length),_.init(H),y.push(_),zt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Z.setFromProjectionMatrix(zt),Et=this.localClippingEnabled,st=lt.init(this.clippingPlanes,Et),p=xt.get(C,v.length),p.init(),v.push(p),k.enabled===!0&&k.isPresenting===!0){const ct=x.xr.getDepthSensingMesh();ct!==null&&fe(ct,H,-1/0,x.sortObjects)}fe(C,H,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,ot),Zt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Zt&&kt.addToRenderList(p,C),this.info.render.frame++,st===!0&&lt.beginShadows();const j=_.state.shadowsArray;yt.render(j,C,H),st===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=p.opaque,G=p.transmissive;if(_.setupLights(),H.isArrayCamera){const ct=H.cameras;if(G.length>0)for(let vt=0,At=ct.length;vt<At;vt++){const Ct=ct[vt];Xe(K,G,C,Ct)}Zt&&kt.render(C);for(let vt=0,At=ct.length;vt<At;vt++){const Ct=ct[vt];ye(p,C,Ct,Ct.viewport)}}else G.length>0&&Xe(K,G,C,H),Zt&&kt.render(C),ye(p,C,H);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,H),rt.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(_=y[y.length-1],st===!0&&lt.setGlobalState(x.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function fe(C,H,j,K){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){K&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(zt);const vt=J.update(C),At=C.material;At.visible&&p.push(C,vt,At,j,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const vt=J.update(C),At=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Nt.copy(vt.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(zt)),Array.isArray(At)){const Ct=vt.groups;for(let Gt=0,Yt=Ct.length;Gt<Yt;Gt++){const Rt=Ct[Gt],oe=At[Rt.materialIndex];oe&&oe.visible&&p.push(C,vt,oe,j,Nt.z,Rt)}}else At.visible&&p.push(C,vt,At,j,Nt.z,null)}}const ct=C.children;for(let vt=0,At=ct.length;vt<At;vt++)fe(ct[vt],H,j,K)}function ye(C,H,j,K){const G=C.opaque,ct=C.transmissive,vt=C.transparent;_.setupLightsView(j),st===!0&&lt.setGlobalState(x.clippingPlanes,j),K&&Ut.viewport(L.copy(K)),G.length>0&&nn(G,H,j),ct.length>0&&nn(ct,H,j),vt.length>0&&nn(vt,H,j),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Xe(C,H,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[K.id]===void 0&&(_.state.transmissionRenderTarget[K.id]=new Gs(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Va:Hi,minFilter:Us,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ct=_.state.transmissionRenderTarget[K.id],vt=K.viewport||L;ct.setSize(vt.z,vt.w);const At=x.getRenderTarget();x.setRenderTarget(ct),x.getClearColor(U),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&kt.render(j);const Ct=x.toneMapping;x.toneMapping=ls;const Gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),_.setupLightsView(K),st===!0&&lt.setGlobalState(x.clippingPlanes,K),nn(C,j,K),D.updateMultisampleRenderTarget(ct),D.updateRenderTargetMipmap(ct),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Rt=0,oe=H.length;Rt<oe;Rt++){const Me=H[Rt],we=Me.object,gn=Me.geometry,he=Me.material,Dt=Me.group;if(he.side===pi&&we.layers.test(K.layers)){const bi=he.side;he.side=mn,he.needsUpdate=!0,Ye(we,j,K,gn,he,Dt),he.side=bi,he.needsUpdate=!0,Yt=!0}}Yt===!0&&(D.updateMultisampleRenderTarget(ct),D.updateRenderTargetMipmap(ct))}x.setRenderTarget(At),x.setClearColor(U,O),Gt!==void 0&&(K.viewport=Gt),x.toneMapping=Ct}function nn(C,H,j){const K=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ct=C.length;G<ct;G++){const vt=C[G],At=vt.object,Ct=vt.geometry,Gt=K===null?vt.material:K,Yt=vt.group;At.layers.test(j.layers)&&Ye(At,H,j,Ct,Gt,Yt)}}function Ye(C,H,j,K,G,ct){C.onBeforeRender(x,H,j,K,G,ct),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(x,H,j,K,C,ct),G.transparent===!0&&G.side===pi&&G.forceSinglePass===!1?(G.side=mn,G.needsUpdate=!0,x.renderBufferDirect(j,H,K,G,C,ct),G.side=ps,G.needsUpdate=!0,x.renderBufferDirect(j,H,K,G,C,ct),G.side=pi):x.renderBufferDirect(j,H,K,G,C,ct),C.onAfterRender(x,H,j,K,G,ct)}function Qe(C,H,j){H.isScene!==!0&&(H=le);const K=Pt.get(C),G=_.state.lights,ct=_.state.shadowsArray,vt=G.state.version,At=St.getParameters(C,G.state,ct,H,j),Ct=St.getProgramCacheKey(At);let Gt=K.programs;K.environment=C.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(C.isMeshStandardMaterial?X:A).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",ht),Gt=new Map,K.programs=Gt);let Yt=Gt.get(Ct);if(Yt!==void 0){if(K.currentProgram===Yt&&K.lightsStateVersion===vt)return tu(C,At),Yt}else At.uniforms=St.getUniforms(C),C.onBeforeCompile(At,x),Yt=St.acquireProgram(At,Ct),Gt.set(Ct,Yt),K.uniforms=At.uniforms;const Rt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=lt.uniform),tu(C,At),K.needsLights=rm(C),K.lightsStateVersion=vt,K.needsLights&&(Rt.ambientLightColor.value=G.state.ambient,Rt.lightProbe.value=G.state.probe,Rt.directionalLights.value=G.state.directional,Rt.directionalLightShadows.value=G.state.directionalShadow,Rt.spotLights.value=G.state.spot,Rt.spotLightShadows.value=G.state.spotShadow,Rt.rectAreaLights.value=G.state.rectArea,Rt.ltc_1.value=G.state.rectAreaLTC1,Rt.ltc_2.value=G.state.rectAreaLTC2,Rt.pointLights.value=G.state.point,Rt.pointLightShadows.value=G.state.pointShadow,Rt.hemisphereLights.value=G.state.hemi,Rt.directionalShadowMap.value=G.state.directionalShadowMap,Rt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Rt.spotShadowMap.value=G.state.spotShadowMap,Rt.spotLightMatrix.value=G.state.spotLightMatrix,Rt.spotLightMap.value=G.state.spotLightMap,Rt.pointShadowMap.value=G.state.pointShadowMap,Rt.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Yt,K.uniformsList=null,Yt}function Qh(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=No.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function tu(C,H){const j=Pt.get(C);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function im(C,H,j,K,G){H.isScene!==!0&&(H=le),D.resetTextureUnits();const ct=H.fog,vt=K.isMeshStandardMaterial?H.environment:null,At=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:jr,Ct=(K.isMeshStandardMaterial?X:A).get(K.envMap||vt),Gt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Yt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Rt=!!j.morphAttributes.position,oe=!!j.morphAttributes.normal,Me=!!j.morphAttributes.color;let we=ls;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=x.toneMapping);const gn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,he=gn!==void 0?gn.length:0,Dt=Pt.get(K),bi=_.state.lights;if(st===!0&&(Et===!0||C!==b)){const Hn=C===b&&K.id===M;lt.setState(K,C,Hn)}let ue=!1;K.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==bi.state.version||Dt.outputColorSpace!==At||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Ct||K.fog===!0&&Dt.fog!==ct||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==Gt||Dt.vertexTangents!==Yt||Dt.morphTargets!==Rt||Dt.morphNormals!==oe||Dt.morphColors!==Me||Dt.toneMapping!==we||Dt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Dt.__version=K.version);let jn=Dt.currentProgram;ue===!0&&(jn=Qe(K,H,G));let Zs=!1,Cn=!1,Jr=!1;const Ee=jn.getUniforms(),oi=Dt.uniforms;if(Ut.useProgram(jn.program)&&(Zs=!0,Cn=!0,Jr=!0),K.id!==M&&(M=K.id,Cn=!0),Zs||b!==C){Ut.buffers.depth.getReversed()?(ut.copy(C.projectionMatrix),Tg(ut),Ag(ut),Ee.setValue(V,"projectionMatrix",ut)):Ee.setValue(V,"projectionMatrix",C.projectionMatrix),Ee.setValue(V,"viewMatrix",C.matrixWorldInverse);const Gi=Ee.map.cameraPosition;Gi!==void 0&&Gi.setValue(V,Ht.setFromMatrixPosition(C.matrixWorld)),Qt.logarithmicDepthBuffer&&Ee.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ee.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Cn=!0,Jr=!0)}if(G.isSkinnedMesh){Ee.setOptional(V,G,"bindMatrix"),Ee.setOptional(V,G,"bindMatrixInverse");const Hn=G.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Ee.setValue(V,"boneTexture",Hn.boneTexture,D))}G.isBatchedMesh&&(Ee.setOptional(V,G,"batchingTexture"),Ee.setValue(V,"batchingTexture",G._matricesTexture,D),Ee.setOptional(V,G,"batchingIdTexture"),Ee.setValue(V,"batchingIdTexture",G._indirectTexture,D),Ee.setOptional(V,G,"batchingColorTexture"),G._colorsTexture!==null&&Ee.setValue(V,"batchingColorTexture",G._colorsTexture,D));const Qr=j.morphAttributes;if((Qr.position!==void 0||Qr.normal!==void 0||Qr.color!==void 0)&&Bt.update(G,j,jn),(Cn||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,Ee.setValue(V,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(oi.envMap.value=Ct,oi.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(oi.envMapIntensity.value=H.environmentIntensity),Cn&&(Ee.setValue(V,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&sm(oi,Jr),ct&&K.fog===!0&&gt.refreshFogUniforms(oi,ct),gt.refreshMaterialUniforms(oi,K,z,Y,_.state.transmissionRenderTarget[C.id]),No.upload(V,Qh(Dt),oi,D)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(No.upload(V,Qh(Dt),oi,D),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ee.setValue(V,"center",G.center),Ee.setValue(V,"modelViewMatrix",G.modelViewMatrix),Ee.setValue(V,"normalMatrix",G.normalMatrix),Ee.setValue(V,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Hn=K.uniformsGroups;for(let Gi=0,$i=Hn.length;Gi<$i;Gi++){const eu=Hn[Gi];I.update(eu,jn),I.bind(eu,jn)}}return jn}function sm(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function rm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,H,j){Pt.get(C.texture).__webglTexture=H,Pt.get(C.depthTexture).__webglTexture=j;const K=Pt.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){const j=Pt.get(C);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,j=0){R=C,T=H,S=j;let K=!0,G=null,ct=!1,vt=!1;if(C){const Ct=Pt.get(C);if(Ct.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(V.FRAMEBUFFER,null),K=!1;else if(Ct.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Ct.__hasExternalTextures)D.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Rt=C.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&Pt.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(vt=!0);const Yt=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?G=Yt[H][j]:G=Yt[H],ct=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?G=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?G=Yt[j]:G=Yt,L.copy(C.viewport),F.copy(C.scissor),P=C.scissorTest}else L.copy(mt).multiplyScalar(z).floor(),F.copy(at).multiplyScalar(z).floor(),P=Vt;if(Ut.bindFramebuffer(V.FRAMEBUFFER,G)&&K&&Ut.drawBuffers(C,G),Ut.viewport(L),Ut.scissor(F),Ut.setScissorTest(P),ct){const Ct=Pt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,j)}else if(vt){const Ct=Pt.get(C.texture),Gt=H||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ct.__webglTexture,j||0,Gt)}M=-1},this.readRenderTargetPixels=function(C,H,j,K,G,ct,vt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){Ut.bindFramebuffer(V.FRAMEBUFFER,At);try{const Ct=C.texture,Gt=Ct.format,Yt=Ct.type;if(!Qt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-K&&j>=0&&j<=C.height-G&&V.readPixels(H,j,K,G,Wt.convert(Gt),Wt.convert(Yt),ct)}finally{const Ct=R!==null?Pt.get(R).__webglFramebuffer:null;Ut.bindFramebuffer(V.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(C,H,j,K,G,ct,vt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){const Ct=C.texture,Gt=Ct.format,Yt=Ct.type;if(!Qt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-K&&j>=0&&j<=C.height-G){Ut.bindFramebuffer(V.FRAMEBUFFER,At);const Rt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Rt),V.bufferData(V.PIXEL_PACK_BUFFER,ct.byteLength,V.STREAM_READ),V.readPixels(H,j,K,G,Wt.convert(Gt),Wt.convert(Yt),0);const oe=R!==null?Pt.get(R).__webglFramebuffer:null;Ut.bindFramebuffer(V.FRAMEBUFFER,oe);const Me=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Eg(V,Me,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Rt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ct),V.deleteBuffer(Rt),V.deleteSync(Me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,j=0){C.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);const K=Math.pow(2,-j),G=Math.floor(C.image.width*K),ct=Math.floor(C.image.height*K),vt=H!==null?H.x:0,At=H!==null?H.y:0;D.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,vt,At,G,ct),Ut.unbindTexture()},this.copyTextureToTexture=function(C,H,j=null,K=null,G=0){C.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],H=arguments[2],G=arguments[3]||0,j=null);let ct,vt,At,Ct,Gt,Yt,Rt,oe,Me;const we=C.isCompressedTexture?C.mipmaps[G]:C.image;j!==null?(ct=j.max.x-j.min.x,vt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,Ct=j.min.x,Gt=j.min.y,Yt=j.isBox3?j.min.z:0):(ct=we.width,vt=we.height,At=we.depth||1,Ct=0,Gt=0,Yt=0),K!==null?(Rt=K.x,oe=K.y,Me=K.z):(Rt=0,oe=0,Me=0);const gn=Wt.convert(H.format),he=Wt.convert(H.type);let Dt;H.isData3DTexture?(D.setTexture3D(H,0),Dt=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(D.setTexture2DArray(H,0),Dt=V.TEXTURE_2D_ARRAY):(D.setTexture2D(H,0),Dt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);const bi=V.getParameter(V.UNPACK_ROW_LENGTH),ue=V.getParameter(V.UNPACK_IMAGE_HEIGHT),jn=V.getParameter(V.UNPACK_SKIP_PIXELS),Zs=V.getParameter(V.UNPACK_SKIP_ROWS),Cn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,we.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,we.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ct),V.pixelStorei(V.UNPACK_SKIP_ROWS,Gt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Yt);const Jr=C.isDataArrayTexture||C.isData3DTexture,Ee=H.isDataArrayTexture||H.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const oi=Pt.get(C),Qr=Pt.get(H),Hn=Pt.get(oi.__renderTarget),Gi=Pt.get(Qr.__renderTarget);Ut.bindFramebuffer(V.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let $i=0;$i<At;$i++)Jr&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,G,Yt+$i),C.isDepthTexture?(Ee&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.get(H).__webglTexture,G,Me+$i),V.blitFramebuffer(Ct,Gt,ct,vt,Rt,oe,ct,vt,V.DEPTH_BUFFER_BIT,V.NEAREST)):Ee?V.copyTexSubImage3D(Dt,G,Rt,oe,Me+$i,Ct,Gt,ct,vt):V.copyTexSubImage2D(Dt,G,Rt,oe,Me+$i,Ct,Gt,ct,vt);Ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ee?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Dt,G,Rt,oe,Me,ct,vt,At,gn,he,we.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,G,Rt,oe,Me,ct,vt,At,gn,we.data):V.texSubImage3D(Dt,G,Rt,oe,Me,ct,vt,At,gn,he,we):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,G,Rt,oe,ct,vt,gn,he,we.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,G,Rt,oe,we.width,we.height,gn,we.data):V.texSubImage2D(V.TEXTURE_2D,G,Rt,oe,ct,vt,gn,he,we);V.pixelStorei(V.UNPACK_ROW_LENGTH,bi),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ue),V.pixelStorei(V.UNPACK_SKIP_PIXELS,jn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Zs),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Cn),G===0&&H.generateMipmaps&&V.generateMipmap(Dt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(C,H,j=null,K=null,G=0){return C.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,C=arguments[2],H=arguments[3],G=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,j,K,G)},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){T=0,S=0,R=null,Ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Ip extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class OM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new $;class Xo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Np extends Ys{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fr;const aa=new $,pr=new $,mr=new $,_r=new Xt,oa=new Xt,Up=new Ae,mo=new $,la=new $,_o=new $,gd=new Xt,Zl=new Xt,vd=new Xt;class kM extends Ze{constructor(t=new Np){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Mi;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new OM(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Xo(n,3,0,!1)),fr.setAttribute("uv",new Xo(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new Xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Up.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;go(mo.set(-.5,-.5,0),mr,a,pr,i,s),go(la.set(.5,-.5,0),mr,a,pr,i,s),go(_o.set(.5,.5,0),mr,a,pr,i,s),gd.set(0,0),Zl.set(1,0),vd.set(1,1);let o=t.ray.intersectTriangle(mo,la,_o,!1,aa);if(o===null&&(go(la.set(-.5,.5,0),mr,a,pr,i,s),Zl.set(0,1),o=t.ray.intersectTriangle(mo,_o,la,!1,aa),o===null))return;const l=t.ray.origin.distanceTo(aa);l<t.near||l>t.far||e.push({distance:l,point:aa.clone(),uv:qn.getInterpolation(aa,mo,la,_o,gd,Zl,vd,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function go(r,t,e,n,i,s){_r.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(oa.x=s*_r.x-i*_r.y,oa.y=i*_r.x+s*_r.y):oa.copy(_r),r.copy(t),r.x+=oa.x,r.y+=oa.y,r.applyMatrix4(Up)}class br extends _n{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ka extends Mi{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],m=[];let f=0;const g=[],p=n/2;let _=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new kn(d,3)),this.setAttribute("normal",new kn(u,3)),this.setAttribute("uv",new kn(m,2));function v(){const x=new $,w=new $;let T=0;const S=(e-t)/n;for(let R=0;R<=s;R++){const M=[],b=R/s,L=b*(e-t)+t;for(let F=0;F<=i;F++){const P=F/i,U=P*l+o,O=Math.sin(U),N=Math.cos(U);w.x=L*O,w.y=-b*n+p,w.z=L*N,d.push(w.x,w.y,w.z),x.set(O,S,N).normalize(),u.push(x.x,x.y,x.z),m.push(P,1-b),M.push(f++)}g.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){const b=g[M][R],L=g[M+1][R],F=g[M+1][R+1],P=g[M][R+1];(t>0||M!==0)&&(h.push(b,L,P),T+=3),(e>0||M!==s-1)&&(h.push(L,F,P),T+=3)}c.addGroup(_,T,0),_+=T}function y(x){const w=f,T=new Xt,S=new $;let R=0;const M=x===!0?t:e,b=x===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,p*b,0),u.push(0,b,0),m.push(.5,.5),f++;const L=f;for(let F=0;F<=i;F++){const U=F/i*l+o,O=Math.cos(U),N=Math.sin(U);S.x=M*N,S.y=p*b,S.z=M*O,d.push(S.x,S.y,S.z),u.push(0,b,0),T.x=O*.5+.5,T.y=N*.5*b+.5,m.push(T.x,T.y),f++}for(let F=0;F<i;F++){const P=w+F,U=L+F;x===!0?h.push(U,U+1,P):h.push(U+1,U,P),R+=3}c.addGroup(_,R,x===!0?1:2),_+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $h extends ka{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new $h(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wh extends Mi{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,m=new $,f=new Xt;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){const _=s+p/n*a;m.x=d*Math.cos(_),m.y=d*Math.sin(_),l.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/e+1)/2,f.y=(m.y/e+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<i;g++){const p=g*(n+1);for(let _=0;_<n;_++){const v=_+p,y=v,x=v+n+1,w=v+n+2,T=v+1;o.push(y,x,T),o.push(x,w,T)}}this.setIndex(o),this.setAttribute("position",new kn(l,3)),this.setAttribute("normal",new kn(c,3)),this.setAttribute("uv",new kn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zM extends Ys{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ee(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Fs extends Ys{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pp,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class BM extends Fs{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class qh extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class VM extends qh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jl=new Ae,xd=new $,yd=new $;class Fp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hh,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yd),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Md=new Ae,ca=new $,Ql=new $;class HM extends Fp{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ca.setFromMatrixPosition(t.matrixWorld),n.position.copy(ca),Ql.copy(n.position),Ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ql),n.updateMatrixWorld(),i.makeTranslation(-ca.x,-ca.y,-ca.z),Md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md)}}class Uo extends qh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new HM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class GM extends Fp{constructor(){super(new Ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $M extends qh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new GM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const bd=new Ae;class WM{constructor(t,e,n=0,i=1/0){this.ray=new xp(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Vh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(t,e=!0,n=[]){return hh(t,this,n,e),n.sort(Sd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)hh(t[i],this,n,e);return n.sort(Sd),n}}function Sd(r,t){return r.distance-t.distance}function hh(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)hh(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);class ni{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new E);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new E);const n=this.elements,i=t.x,s=t.y,a=t.z;return e.x=n[0]*i+n[1]*s+n[2]*a,e.y=n[3]*i+n[4]*s+n[5]*a,e.z=n[6]*i+n[7]*s+n[8]*a,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new ni);const n=this.elements,i=t.elements,s=e.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],m=n[7],f=n[8],g=i[0],p=i[1],_=i[2],v=i[3],y=i[4],x=i[5],w=i[6],T=i[7],S=i[8];return s[0]=a*g+o*v+l*w,s[1]=a*p+o*y+l*T,s[2]=a*_+o*x+l*S,s[3]=c*g+h*v+d*w,s[4]=c*p+h*y+d*T,s[5]=c*_+h*x+d*S,s[6]=u*g+m*v+f*w,s[7]=u*p+m*y+f*T,s[8]=u*_+m*x+f*S,e}scale(t,e){e===void 0&&(e=new ni);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new E);const n=3,i=4,s=[];let a,o;for(a=0;a<n*i;a++)s.push(0);for(a=0;a<3;a++)for(o=0;o<3;o++)s[a+i*o]=this.elements[a+3*o];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(a=c-l,s[a+i*a]===0){for(o=a+1;o<c;o++)if(s[a+i*o]!==0){h=d;do u=d-h,s[u+i*a]+=s[u+i*o];while(--h);break}}if(s[a+i*a]!==0)for(o=a+1;o<c;o++){const m=s[a+i*o]/s[a+i*a];h=d;do u=d-h,s[u+i*o]=u<=a?0:s[u+i*o]-s[u+i*a]*m;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new ni);const e=3,n=6,i=qM;let s,a;for(s=0;s<3;s++)for(a=0;a<3;a++)i[s+n*a]=this.elements[s+3*a];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let o=3;const l=o;let c;const h=n;let d;do{if(s=l-o,i[s+n*s]===0){for(a=s+1;a<l;a++)if(i[s+n*a]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*a];while(--c);break}}if(i[s+n*s]!==0)for(a=s+1;a<l;a++){const u=i[s+n*a]/i[s+n*s];c=h;do d=h-c,i[d+n*a]=d<=s?0:i[d+n*a]-i[d+n*s]*u;while(--c)}}while(--o);s=2;do{a=s-1;do{const u=i[s+n*a]/i[s+n*s];c=n;do d=n-c,i[d+n*a]=i[d+n*a]-i[d+n*s]*u;while(--c)}while(a--)}while(--s);s=2;do{const u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{a=2;do{if(d=i[e+a+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,a,d)}while(a--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,a=e+e,o=n+n,l=i+i,c=e*a,h=e*o,d=e*l,u=n*o,m=n*l,f=i*l,g=s*a,p=s*o,_=s*l,v=this.elements;return v[0]=1-(u+f),v[1]=h-_,v[2]=d+p,v[3]=h+_,v[4]=1-(c+f),v[5]=m-g,v[6]=d-p,v[7]=m+g,v[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new ni);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const qM=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class E{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new E);const n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,l=this.z;return e.x=o*s-l*i,e.y=l*n-a*s,e.z=a*i-o*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new E(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new E(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new ni([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new E);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return Math.sqrt((s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return(s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i)}scale(t,e){e===void 0&&(e=new E);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new E),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new E),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new E),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=XM,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const a=YM;Math.abs(i.x)<.9?(a.set(1,0,0),i.cross(a,t)):(a.set(0,1,0),i.cross(a,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,a=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=a+(t.z-a)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(wd),wd.almostEquals(t,e)}clone(){return new E(this.x,this.y,this.z)}}E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);const XM=new E,YM=new E,wd=new E;class Vn{constructor(t){t===void 0&&(t={}),this.lowerBound=new E,this.upperBound=new E,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,a=this.upperBound,o=n;s.copy(t[0]),o&&o.vmult(s,s),a.copy(s);for(let l=1;l<t.length;l++){let c=t[l];o&&(o.vmult(c,Ed),c=Ed),c.x>a.x&&(a.x=c.x),c.x<s.x&&(s.x=c.x),c.y>a.y&&(a.y=c.y),c.y<s.y&&(s.y=c.y),c.z>a.z&&(a.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(a,a)),i&&(s.x-=i,s.y-=i,s.z-=i,a.x+=i,a.y+=i,a.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Vn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,a=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,o=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return a&&o&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,a,o,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),a.set(c.x,h.y,c.z),o.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=Td,i=n[0],s=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,l,c,h,d);for(let u=0;u!==8;u++){const m=n[u];t.pointToLocal(m,m)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Td,i=n[0],s=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,l,c,h,d);for(let u=0;u!==8;u++){const m=n[u];t.pointToWorld(m,m)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,a=1/e.z,o=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*a,u=(this.upperBound.z-n.z)*a,m=Math.max(Math.max(Math.min(o,l),Math.min(c,h)),Math.min(d,u)),f=Math.min(Math.min(Math.max(o,l),Math.max(c,h)),Math.max(d,u));return!(f<0||m>f)}}const Ed=new E,Td=[new E,new E,new E,new E,new E,new E,new E,new E];class Ad{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const a=s;s=i,i=a}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Op{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class Ve{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new E),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=jM,i=KM;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Ve);const n=this.x,i=this.y,s=this.z,a=this.w,o=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+a*o+i*c-s*l,e.y=i*h+a*l+s*o-n*c,e.z=s*h+a*c+n*l-i*o,e.w=a*h-n*o-i*l-s*c,e}inverse(t){t===void 0&&(t=new Ve);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const a=1/(e*e+n*n+i*i+s*s);return t.x*=a,t.y*=a,t.z*=a,t.w*=a,t}conjugate(t){return t===void 0&&(t=new Ve),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new E);const n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,l=this.z,c=this.w,h=c*n+o*s-l*i,d=c*i+l*n-a*s,u=c*s+a*i-o*n,m=-a*n-o*i-l*s;return e.x=h*c+m*-a+d*-l-u*-o,e.y=d*c+m*-o+u*-a-h*-l,e.z=u*c+m*-l+h*-o-d*-a,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const a=this.x,o=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=a*o+l*c;if(h>.499&&(n=2*Math.atan2(a,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(a,c),i=-Math.PI/2,s=0),n===void 0){const d=a*a,u=o*o,m=l*l;n=Math.atan2(2*o*c-2*a*l,1-2*u-2*m),i=Math.asin(2*h),s=Math.atan2(2*a*c-2*o*l,1-2*d-2*m)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),a=Math.cos(e/2),o=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*a*o+s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o-l*c*h):i==="YXZ"?(this.x=l*a*o+s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o+l*c*h):i==="ZXY"?(this.x=l*a*o-s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o-l*c*h):i==="ZYX"?(this.x=l*a*o-s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o+l*c*h):i==="YZX"?(this.x=l*a*o+s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o-l*c*h):i==="XZY"&&(this.x=l*a*o-s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o+l*c*h),this}clone(){return new Ve(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Ve);const i=this.x,s=this.y,a=this.z,o=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,m,f,g,p;return m=i*l+s*c+a*h+o*d,m<0&&(m=-m,l=-l,c=-c,h=-h,d=-d),1-m>1e-6?(u=Math.acos(m),f=Math.sin(u),g=Math.sin((1-e)*u)/f,p=Math.sin(e*u)/f):(g=1-e,p=e),n.x=g*i+p*l,n.y=g*s+p*c,n.z=g*a+p*h,n.w=g*o+p*d,n}integrate(t,e,n,i){i===void 0&&(i=new Ve);const s=t.x*n.x,a=t.y*n.y,o=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+a*h-o*c),i.y+=u*(a*d+o*l-s*h),i.z+=u*(o*d+s*c-a*l),i.w+=u*(-s*l-a*c-o*h),i}}const jM=new E,KM=new E,ZM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class wt{constructor(t){t===void 0&&(t={}),this.id=wt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}wt.idCounter=0;wt.types=ZM;class ce{constructor(t){t===void 0&&(t={}),this.position=new E,this.quaternion=new Ve,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return ce.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return ce.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),n.vsub(t,i),e.conjugate(Cd),Cd.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new E),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new E),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const Cd=new Ve;class Ta extends wt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:a}=t;super({type:wt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new E;for(let s=0;s!==t.length;s++){const a=t[s],o=a.length;for(let l=0;l!==o;l++){const c=(l+1)%o;e[a[l]].vsub(e[a[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new E;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],a=this.vertices[n[2]];Ta.computeNormal(i,s,a,e)}static computeNormal(t,e,n,i){const s=new E,a=new E;e.vsub(t,a),n.vsub(e,s),s.cross(a,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,a,o,l,c){const h=new E;let d=-1,u=-Number.MAX_VALUE;for(let f=0;f<n.faces.length;f++){h.copy(n.faceNormals[f]),s.vmult(h,h);const g=h.dot(a);g>u&&(u=g,d=f)}const m=[];for(let f=0;f<n.faces[d].length;f++){const g=n.vertices[n.faces[d][f]],p=new E;p.copy(g),s.vmult(p,p),i.vadd(p,p),m.push(p)}d>=0&&this.clipFaceAgainstHull(a,t,e,m,o,l,c)}findSeparatingAxis(t,e,n,i,s,a,o,l){const c=new E,h=new E,d=new E,u=new E,m=new E,f=new E;let g=Number.MAX_VALUE;const p=this;if(p.uniqueAxes)for(let _=0;_!==p.uniqueAxes.length;_++){n.vmult(p.uniqueAxes[_],c);const v=p.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<g&&(g=v,a.copy(c))}else{const _=o?o.length:p.faces.length;for(let v=0;v<_;v++){const y=o?o[v]:v;c.copy(p.faceNormals[y]),n.vmult(c,c);const x=p.testSepAxis(c,t,e,n,i,s);if(x===!1)return!1;x<g&&(g=x,a.copy(c))}}if(t.uniqueAxes)for(let _=0;_!==t.uniqueAxes.length;_++){s.vmult(t.uniqueAxes[_],h);const v=p.testSepAxis(h,t,e,n,i,s);if(v===!1)return!1;v<g&&(g=v,a.copy(h))}else{const _=l?l.length:t.faces.length;for(let v=0;v<_;v++){const y=l?l[v]:v;h.copy(t.faceNormals[y]),s.vmult(h,h);const x=p.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<g&&(g=x,a.copy(h))}}for(let _=0;_!==p.uniqueEdges.length;_++){n.vmult(p.uniqueEdges[_],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],m),u.cross(m,f),!f.almostZero()){f.normalize();const y=p.testSepAxis(f,t,e,n,i,s);if(y===!1)return!1;y<g&&(g=y,a.copy(f))}}return i.vsub(e,d),d.dot(a)>0&&a.negate(a),!0}testSepAxis(t,e,n,i,s,a){const o=this;Ta.project(o,t,n,i,tc),Ta.project(e,t,s,a,ec);const l=tc[0],c=tc[1],h=ec[0],d=ec[1];if(l<d||h<c)return!1;const u=l-d,m=h-c;return u<m?u:m}calculateLocalInertia(t,e){const n=new E,i=new E;this.computeLocalAABB(i,n);const s=n.x-i.x,a=n.y-i.y,o=n.z-i.z;e.x=1/12*t*(2*a*2*a+2*o*2*o),e.y=1/12*t*(2*s*2*s+2*o*2*o),e.z=1/12*t*(2*a*2*a+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,a,o){const l=new E,c=new E,h=new E,d=new E,u=new E,m=new E,f=new E,g=new E,p=this,_=[],v=i,y=_;let x=-1,w=Number.MAX_VALUE;for(let b=0;b<p.faces.length;b++){l.copy(p.faceNormals[b]),n.vmult(l,l);const L=l.dot(t);L<w&&(w=L,x=b)}if(x<0)return;const T=p.faces[x];T.connectedFaces=[];for(let b=0;b<p.faces.length;b++)for(let L=0;L<p.faces[b].length;L++)T.indexOf(p.faces[b][L])!==-1&&b!==x&&T.connectedFaces.indexOf(b)===-1&&T.connectedFaces.push(b);const S=T.length;for(let b=0;b<S;b++){const L=p.vertices[T[b]],F=p.vertices[T[(b+1)%S]];L.vsub(F,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[x]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),m.copy(L),n.vmult(m,m),e.vadd(m,m);const P=T.connectedFaces[b];f.copy(this.faceNormals[P]);const U=this.getPlaneConstantOfFace(P);g.copy(f),n.vmult(g,g);const O=U-g.dot(e);for(this.clipFaceAgainstPlane(v,y,g,O);v.length;)v.shift();for(;y.length;)v.push(y.shift())}f.copy(this.faceNormals[x]);const R=this.getPlaneConstantOfFace(x);g.copy(f),n.vmult(g,g);const M=R-g.dot(e);for(let b=0;b<v.length;b++){let L=g.dot(v[b])+M;if(L<=s&&(console.log(`clamped: depth=${L} to minDist=${s}`),L=s),L<=a){const F=v[b];if(L<=1e-6){const P={point:F,normal:g,depth:L};o.push(P)}}}}clipFaceAgainstPlane(t,e,n,i){let s,a;const o=t.length;if(o<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<o;h++){if(c=t[h],a=n.dot(c)+i,s<0)if(a<0){const d=new E;d.copy(c),e.push(d)}else{const d=new E;l.lerp(c,s/(s-a),d),e.push(d)}else if(a<0){const d=new E;l.lerp(c,s/(s-a),d),e.push(d),e.push(c)}l=c,s=a}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new E);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let a,o,l,c,h,d,u=new E;for(let m=0;m<s.length;m++){u.copy(s[m]),e.vmult(u,u),t.vadd(u,u);const f=u;(a===void 0||f.x<a)&&(a=f.x),(c===void 0||f.x>c)&&(c=f.x),(o===void 0||f.y<o)&&(o=f.y),(h===void 0||f.y>h)&&(h=f.y),(l===void 0||f.z<l)&&(l=f.z),(d===void 0||f.z>d)&&(d=f.z)}n.set(a,o,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new E);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const a=i[s];e.vmult(a,a)}for(let s=0;s<this.faceNormals.length;s++){const a=this.faceNormals[s];e.vmult(a,a)}}if(t)for(let s=0;s<n;s++){const a=i[s];a.vadd(t,a)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new E;this.getAveragePointLocal(s);for(let a=0;a<this.faces.length;a++){let o=i[a];const l=e[n[a][0]],c=new E;t.vsub(l,c);const h=o.dot(c),d=new E;s.vsub(l,d);const u=o.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,n,i,s){const a=t.vertices.length,o=JM;let l=0,c=0;const h=QM,d=t.vertices;h.setZero(),ce.vectorToLocalFrame(n,i,e,o),ce.pointToLocalFrame(n,i,h,h);const u=h.dot(o);c=l=d[0].dot(o);for(let m=1;m<a;m++){const f=d[m].dot(o);f>l&&(l=f),f<c&&(c=f)}if(c-=u,l-=u,c>l){const m=c;c=l,l=m}s[0]=l,s[1]=c}}const tc=[],ec=[];new E;const JM=new E,QM=new E;class Ga extends wt{constructor(t){super({type:wt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=E,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],a=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],o=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Ta({vertices:s,faces:a,axes:o});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new E),Ga.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let a=0;a<s.length;a++)Zi.set(s[a][0],s[a][1],s[a][2]),e.vmult(Zi,Zi),t.vadd(Zi,Zi),n(Zi.x,Zi.y,Zi.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;li[0].set(s.x,s.y,s.z),li[1].set(-s.x,s.y,s.z),li[2].set(-s.x,-s.y,s.z),li[3].set(-s.x,-s.y,-s.z),li[4].set(s.x,-s.y,-s.z),li[5].set(s.x,s.y,-s.z),li[6].set(-s.x,s.y,-s.z),li[7].set(s.x,-s.y,s.z);const a=li[0];e.vmult(a,a),t.vadd(a,a),i.copy(a),n.copy(a);for(let o=1;o<8;o++){const l=li[o];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}}const Zi=new E,li=[new E,new E,new E,new E,new E,new E,new E,new E],Xh={DYNAMIC:1,STATIC:2,KINEMATIC:4},Yh={AWAKE:0,SLEEPY:1,SLEEPING:2};class bt extends Op{constructor(t){t===void 0&&(t={}),super(),this.id=bt.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new E,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new E,this.force=new E;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?bt.STATIC:bt.DYNAMIC,typeof t.type==typeof bt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=bt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new Ve,this.initQuaternion=new Ve,this.previousQuaternion=new Ve,this.interpolatedQuaternion=new Ve,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new E,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new ni,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new ni,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new E(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new E(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Vn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=bt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===bt.SLEEPING&&this.dispatchEvent(bt.wakeupEvent)}sleep(){this.sleepState=bt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===bt.AWAKE&&n<i?(this.sleepState=bt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(bt.sleepyEvent)):e===bt.SLEEPY&&n>i?this.wakeUp():e===bt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(bt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===bt.SLEEPING||this.type===bt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new E),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new E),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new E,s=new Ve;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const a=t[s];a.updateBoundingSphereRadius();const o=e[s].length(),l=a.boundingSphereRadius;o+l>i&&(i=o+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=tb,a=eb,o=this.quaternion,l=this.aabb,c=nb;for(let h=0;h!==i;h++){const d=t[h];o.vmult(e[h],s),s.vadd(this.position,s),o.mult(n[h],a),d.calculateWorldAABB(s,a,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=ib,i=sb;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new E),this.type!==bt.DYNAMIC)return;this.sleepState===bt.SLEEPING&&this.wakeUp();const n=rb;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new E),this.type!==bt.DYNAMIC)return;const n=ab,i=ob;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===bt.DYNAMIC&&(this.sleepState===bt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new E),this.type!==bt.DYNAMIC)return;this.sleepState===bt.SLEEPING&&this.wakeUp();const n=e,i=lb;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=cb;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new E),this.type!==bt.DYNAMIC)return;const n=hb,i=ub;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=db;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ga.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new E;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===bt.DYNAMIC||this.type===bt.KINEMATIC)||this.sleepState===bt.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,a=this.position,o=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,m=h*t;i.x+=o.x*m*u.x,i.y+=o.y*m*u.y,i.z+=o.z*m*u.z;const f=d.elements,g=this.angularFactor,p=l.x*g.x,_=l.y*g.y,v=l.z*g.z;s.x+=t*(f[0]*p+f[1]*_+f[2]*v),s.y+=t*(f[3]*p+f[4]*_+f[5]*v),s.z+=t*(f[6]*p+f[7]*_+f[8]*v),a.x+=i.x*t,a.y+=i.y*t,a.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}bt.idCounter=0;bt.COLLIDE_EVENT_NAME="collide";bt.DYNAMIC=Xh.DYNAMIC;bt.STATIC=Xh.STATIC;bt.KINEMATIC=Xh.KINEMATIC;bt.AWAKE=Yh.AWAKE;bt.SLEEPY=Yh.SLEEPY;bt.SLEEPING=Yh.SLEEPING;bt.wakeupEvent={type:"wakeup"};bt.sleepyEvent={type:"sleepy"};bt.sleepEvent={type:"sleep"};const tb=new E,eb=new Ve,nb=new Vn,ib=new ni,sb=new ni;new ni;const rb=new E,ab=new E,ob=new E,lb=new E,cb=new E,hb=new E,ub=new E,db=new E;class fb{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&bt.STATIC)!==0||t.sleepState===bt.SLEEPING)&&((e.type&bt.STATIC)!==0||e.sleepState===bt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=pb;e.position.vsub(t.position,s);const a=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<a&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=mb,i=_b,s=gb,a=t.length;for(let o=0;o!==a;o++)i[o]=t[o],s[o]=e[o];t.length=0,e.length=0;for(let o=0;o!==a;o++){const l=i[o].id,c=s[o].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=o,n.keys.push(h)}for(let o=0;o!==n.keys.length;o++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new E;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const pb=new E;new E;new Ve;new E;const mb={keys:[]},_b=[],gb=[];new E;new E;new E;class vb extends fb{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let a,o;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)a=i[l],o=i[c],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class Yo{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,a,o){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=a,this.distance=o}}let kp,zp,Bp,Vp,Hp,Gp,$p;const jh={CLOSEST:1,ANY:2,ALL:4};kp=wt.types.SPHERE;zp=wt.types.PLANE;Bp=wt.types.BOX;Vp=wt.types.CYLINDER;Hp=wt.types.CONVEXPOLYHEDRON;Gp=wt.types.HEIGHTFIELD;$p=wt.types.TRIMESH;class ze{get[kp](){return this._intersectSphere}get[zp](){return this._intersectPlane}get[Bp](){return this._intersectBox}get[Vp](){return this._intersectConvex}get[Hp](){return this._intersectConvex}get[Gp](){return this._intersectHeightfield}get[$p](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new E),e===void 0&&(e=new E),this.from=t.clone(),this.to=e.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=ze.ANY,this.result=new Yo,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||ze.ANY,this.result=e.result||new Yo,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Rd),nc.length=0,t.broadphase.aabbQuery(t,Rd,nc),this.intersectBodies(nc),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=xb,s=yb;for(let a=0,o=t.shapes.length;a<o;a++){const l=t.shapes[a];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[a],s),t.quaternion.vmult(t.shapeOffsets[a],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(Nb(s,this.direction,n)>t.boundingSphereRadius)return;const o=this[t.type];o&&o.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const a=this.from,o=this.to,l=this.direction,c=new E(0,0,1);e.vmult(c,c);const h=new E;a.vsub(n,h);const d=h.dot(c);o.vsub(n,h);const u=h.dot(c);if(d*u>0||a.distanceTo(o)<d)return;const m=c.dot(l);if(Math.abs(m)<this.precision)return;const f=new E,g=new E,p=new E;a.vsub(n,f);const _=-c.dot(f)/m;l.scale(_,g),a.vadd(g,p),this.reportIntersection(c,p,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const a=Mb;a.from.copy(this.from),a.to.copy(this.to),ce.pointToLocalFrame(n,e,a.from,a.from),ce.pointToLocalFrame(n,e,a.to,a.to),a.updateDirection();const o=bb;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new Vn;a.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,o,!0),l=Math.max(l,o[0]),c=Math.max(c,o[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,o,!0),h=Math.min(h,o[0]+1),d=Math.min(d,o[1]+1);for(let m=l;m<h;m++)for(let f=c;f<d;f++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(m,f,u),!!u.overlapsRay(a)){if(t.getConvexTrianglePillar(m,f,!1),ce.pointToWorldFrame(n,e,t.pillarOffset,vo),this._intersectConvex(t.pillarConvex,e,vo,i,s,Pd),this.result.shouldStop)return;t.getConvexTrianglePillar(m,f,!0),ce.pointToWorldFrame(n,e,t.pillarOffset,vo),this._intersectConvex(t.pillarConvex,e,vo,i,s,Pd)}}}_intersectSphere(t,e,n,i,s){const a=this.from,o=this.to,l=t.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,h=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),d=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-l**2,u=h**2-4*c*d,m=Sb,f=wb;if(!(u<0))if(u===0)a.lerp(o,u,m),m.vsub(n,f),f.normalize(),this.reportIntersection(f,m,s,i,-1);else{const g=(-h-Math.sqrt(u))/(2*c),p=(-h+Math.sqrt(u))/(2*c);if(g>=0&&g<=1&&(a.lerp(o,g,m),m.vsub(n,f),f.normalize(),this.reportIntersection(f,m,s,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(a.lerp(o,p,m),m.vsub(n,f),f.normalize(),this.reportIntersection(f,m,s,i,-1))}}_intersectConvex(t,e,n,i,s,a){const o=Eb,l=Ld,c=a&&a.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,m=this.direction,f=this.from,g=this.to,p=f.distanceTo(g),_=c?c.length:h.length,v=this.result;for(let y=0;!v.shouldStop&&y<_;y++){const x=c?c[y]:y,w=h[x],T=u[x],S=e,R=n;l.copy(d[w[0]]),S.vmult(l,l),l.vadd(R,l),l.vsub(f,l),S.vmult(T,o);const M=m.dot(o);if(Math.abs(M)<this.precision)continue;const b=o.dot(l)/M;if(!(b<0)){m.scale(b,vn),vn.vadd(f,vn),Qn.copy(d[w[0]]),S.vmult(Qn,Qn),R.vadd(Qn,Qn);for(let L=1;!v.shouldStop&&L<w.length-1;L++){ci.copy(d[w[L]]),hi.copy(d[w[L+1]]),S.vmult(ci,ci),S.vmult(hi,hi),R.vadd(ci,ci),R.vadd(hi,hi);const F=vn.distanceTo(f);!(ze.pointInTriangle(vn,Qn,ci,hi)||ze.pointInTriangle(vn,ci,Qn,hi))||F>p||this.reportIntersection(o,vn,s,i,x)}}}}_intersectTrimesh(t,e,n,i,s,a){const o=Tb,l=Db,c=Ib,h=Ld,d=Ab,u=Cb,m=Rb,f=Lb,g=Pb,p=t.indices;t.vertices;const _=this.from,v=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),ce.vectorToLocalFrame(n,e,y,d),ce.pointToLocalFrame(n,e,_,u),ce.pointToLocalFrame(n,e,v,m),m.x*=t.scale.x,m.y*=t.scale.y,m.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,m.vsub(u,d),d.normalize();const x=u.distanceSquared(m);t.tree.rayQuery(this,c,l);for(let w=0,T=l.length;!this.result.shouldStop&&w!==T;w++){const S=l[w];t.getNormal(S,o),t.getVertex(p[S*3],Qn),Qn.vsub(u,h);const R=d.dot(o),M=o.dot(h)/R;if(M<0)continue;d.scale(M,vn),vn.vadd(u,vn),t.getVertex(p[S*3+1],ci),t.getVertex(p[S*3+2],hi);const b=vn.distanceSquared(u);!(ze.pointInTriangle(vn,ci,Qn,hi)||ze.pointInTriangle(vn,Qn,ci,hi))||b>x||(ce.vectorToWorldFrame(e,o,g),ce.pointToWorldFrame(n,e,vn,f),this.reportIntersection(g,f,s,i,S))}l.length=0}reportIntersection(t,e,n,i,s){const a=this.from,o=this.to,l=a.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case ze.ALL:this.hasHit=!0,c.set(a,o,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case ze.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(a,o,t,e,n,i,l));break;case ze.ANY:this.hasHit=!0,c.hasHit=!0,c.set(a,o,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Ds),n.vsub(e,ha),t.vsub(e,ic);const s=Ds.dot(Ds),a=Ds.dot(ha),o=Ds.dot(ic),l=ha.dot(ha),c=ha.dot(ic);let h,d;return(h=l*o-a*c)>=0&&(d=s*c-a*o)>=0&&h+d<s*l-a*a}}ze.CLOSEST=jh.CLOSEST;ze.ANY=jh.ANY;ze.ALL=jh.ALL;const Rd=new Vn,nc=[],ha=new E,ic=new E,xb=new E,yb=new Ve,vn=new E,Qn=new E,ci=new E,hi=new E;new E;new Yo;const Pd={faceList:[0]},vo=new E,Mb=new ze,bb=[],Sb=new E,wb=new E,Eb=new E;new E;new E;const Ld=new E,Tb=new E,Ab=new E,Cb=new E,Rb=new E,Pb=new E,Lb=new E;new Vn;const Db=[],Ib=new ce,Ds=new E,xo=new E;function Nb(r,t,e){e.vsub(r,Ds);const n=Ds.dot(t);return t.scale(n,xo),xo.vadd(r,xo),e.distanceTo(xo)}class Ub{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class Dd{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class $a{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=$a.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Dd,this.jacobianElementB=new Dd,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,a=n;this.a=4/(a*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(a*a*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),a=this.computeGiMf();return-s*t-i*e-a*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,a=i.position;return t.spatial.dot(s)+e.spatial.dot(a)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,a=i.velocity,o=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,o)+e.multiplyVectors(a,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,a=i.vlambda,o=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,o)+e.multiplyVectors(a,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,a=n.torque,o=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Id),o.scale(h,Nd),n.invInertiaWorldSolve.vmult(a,Ud),i.invInertiaWorldSolve.vmult(l,Fd),t.multiplyVectors(Id,Ud)+e.multiplyVectors(Nd,Fd)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,a=i.invMassSolve,o=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=s+a;return o.vmult(t.rotational,yo),c+=yo.dot(t.rotational),l.vmult(e.rotational,yo),c+=yo.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,a=Fb;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,a),i.wlambda.addScaledVector(t,a,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,a),s.wlambda.addScaledVector(t,a,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}$a.idCounter=0;const Id=new E,Nd=new E,Ud=new E,Fd=new E,yo=new E,Fb=new E;class Ob extends $a{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,a=this.ri,o=this.rj,l=kb,c=zb,h=i.velocity,d=i.angularVelocity;i.force,i.torque;const u=s.velocity,m=s.angularVelocity;s.force,s.torque;const f=Bb,g=this.jacobianElementA,p=this.jacobianElementB,_=this.ni;a.cross(_,l),o.cross(_,c),_.negate(g.spatial),l.negate(g.rotational),p.spatial.copy(_),p.rotational.copy(c),f.copy(s.position),f.vadd(o,f),f.vsub(i.position,f),f.vsub(a,f);const v=_.dot(f),y=this.restitution+1,x=y*u.dot(_)-y*h.dot(_)+m.dot(c)-d.dot(l),w=this.computeGiMf();return-v*e-x*n-t*w}getImpactVelocityAlongNormal(){const t=Vb,e=Hb,n=Gb,i=$b,s=Wb;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const kb=new E,zb=new E,Bb=new E,Vb=new E,Hb=new E,Gb=new E,$b=new E,Wb=new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;class Od extends $a{constructor(t,e,n){super(t,e,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=qb,a=Xb,o=this.t;n.cross(o,s),i.cross(o,a);const l=this.jacobianElementA,c=this.jacobianElementB;o.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(o),c.rotational.copy(a);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const qb=new E,Xb=new E;class ol{constructor(t,e,n){n=Ub.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=ol.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}ol.idCounter=0;class ll{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=ll.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}ll.idCounter=0;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new ze;new E;new E;new E;new E(1,0,0),new E(0,1,0),new E(0,0,1);new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;class Yb extends wt{constructor(){super({type:wt.types.PLANE}),this.worldNormal=new E,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new E),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Ci.set(0,0,1),e.vmult(Ci,Ci);const s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),Ci.x===1?i.x=t.x:Ci.x===-1&&(n.x=t.x),Ci.y===1?i.y=t.y:Ci.y===-1&&(n.y=t.y),Ci.z===1?i.z=t.z:Ci.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const Ci=new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new Vn;new E;new Vn;new E;new E;new E;new E;new E;new E;new E;new Vn;new E;new ce;new Vn;class jb{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class Kb extends jb{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,a=this.equations,o=a.length,l=e.bodies,c=l.length,h=t;let d,u,m,f,g,p;if(o!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();const _=Jb,v=Qb,y=Zb;_.length=o,v.length=o,y.length=o;for(let x=0;x!==o;x++){const w=a[x];y[x]=0,v[x]=w.computeB(h),_[x]=1/w.computeC()}if(o!==0){for(let T=0;T!==c;T++){const S=l[T],R=S.vlambda,M=S.wlambda;R.set(0,0,0),M.set(0,0,0)}for(n=0;n!==i;n++){f=0;for(let T=0;T!==o;T++){const S=a[T];d=v[T],u=_[T],p=y[T],g=S.computeGWlambda(),m=u*(d-g-S.eps*p),p+m<S.minForce?m=S.minForce-p:p+m>S.maxForce&&(m=S.maxForce-p),y[T]+=m,f+=m>0?m:-m,S.addToWlambda(m)}if(f*f<s)break}for(let T=0;T!==c;T++){const S=l[T],R=S.velocity,M=S.angularVelocity;S.vlambda.vmul(S.linearFactor,S.vlambda),R.vadd(S.vlambda,R),S.wlambda.vmul(S.angularFactor,S.wlambda),M.vadd(S.wlambda,M)}let x=a.length;const w=1/h;for(;x--;)a[x].multiplier=y[x]*w}return n}}const Zb=[],Jb=[],Qb=[];class tS{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class eS extends tS{constructor(){super(...arguments),this.type=E}constructObject(){return new E}}const Te={sphereSphere:wt.types.SPHERE,spherePlane:wt.types.SPHERE|wt.types.PLANE,boxBox:wt.types.BOX|wt.types.BOX,sphereBox:wt.types.SPHERE|wt.types.BOX,planeBox:wt.types.PLANE|wt.types.BOX,convexConvex:wt.types.CONVEXPOLYHEDRON,sphereConvex:wt.types.SPHERE|wt.types.CONVEXPOLYHEDRON,planeConvex:wt.types.PLANE|wt.types.CONVEXPOLYHEDRON,boxConvex:wt.types.BOX|wt.types.CONVEXPOLYHEDRON,sphereHeightfield:wt.types.SPHERE|wt.types.HEIGHTFIELD,boxHeightfield:wt.types.BOX|wt.types.HEIGHTFIELD,convexHeightfield:wt.types.CONVEXPOLYHEDRON|wt.types.HEIGHTFIELD,sphereParticle:wt.types.PARTICLE|wt.types.SPHERE,planeParticle:wt.types.PLANE|wt.types.PARTICLE,boxParticle:wt.types.BOX|wt.types.PARTICLE,convexParticle:wt.types.PARTICLE|wt.types.CONVEXPOLYHEDRON,cylinderCylinder:wt.types.CYLINDER,sphereCylinder:wt.types.SPHERE|wt.types.CYLINDER,planeCylinder:wt.types.PLANE|wt.types.CYLINDER,boxCylinder:wt.types.BOX|wt.types.CYLINDER,convexCylinder:wt.types.CONVEXPOLYHEDRON|wt.types.CYLINDER,heightfieldCylinder:wt.types.HEIGHTFIELD|wt.types.CYLINDER,particleCylinder:wt.types.PARTICLE|wt.types.CYLINDER,sphereTrimesh:wt.types.SPHERE|wt.types.TRIMESH,planeTrimesh:wt.types.PLANE|wt.types.TRIMESH};class nS{get[Te.sphereSphere](){return this.sphereSphere}get[Te.spherePlane](){return this.spherePlane}get[Te.boxBox](){return this.boxBox}get[Te.sphereBox](){return this.sphereBox}get[Te.planeBox](){return this.planeBox}get[Te.convexConvex](){return this.convexConvex}get[Te.sphereConvex](){return this.sphereConvex}get[Te.planeConvex](){return this.planeConvex}get[Te.boxConvex](){return this.boxConvex}get[Te.sphereHeightfield](){return this.sphereHeightfield}get[Te.boxHeightfield](){return this.boxHeightfield}get[Te.convexHeightfield](){return this.convexHeightfield}get[Te.sphereParticle](){return this.sphereParticle}get[Te.planeParticle](){return this.planeParticle}get[Te.boxParticle](){return this.boxParticle}get[Te.convexParticle](){return this.convexParticle}get[Te.cylinderCylinder](){return this.convexConvex}get[Te.sphereCylinder](){return this.sphereConvex}get[Te.planeCylinder](){return this.planeConvex}get[Te.boxCylinder](){return this.boxConvex}get[Te.convexCylinder](){return this.convexConvex}get[Te.heightfieldCylinder](){return this.heightfieldCylinder}get[Te.particleCylinder](){return this.particleCylinder}get[Te.sphereTrimesh](){return this.sphereTrimesh}get[Te.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new eS,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=t,o.bj=e):o=new Ob(t,e),o.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;o.restitution=l.restitution,o.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(o.restitution=c.restitution*h.restitution),o.si=s||n,o.sj=a||i,o}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,a=t.sj,o=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||n.material,d=a.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(o.frictionGravity||o.gravity).length();let m=n.invMass+i.invMass;m>0&&(m=1/m);const f=this.frictionEquationPool,g=f.length?f.pop():new Od(n,i,u*m),p=f.length?f.pop():new Od(n,i,u*m);return g.bi=p.bi=n,g.bj=p.bj=i,g.minForce=p.minForce=-u*m,g.maxForce=p.maxForce=u*m,g.ri.copy(t.ri),g.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(g.t,p.t),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),p.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),g.enabled=p.enabled=t.enabled,e.push(g,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Ts.setZero(),gr.setZero(),vr.setZero();const s=e.bi;e.bj;for(let o=0;o!==t;o++)e=this.result[this.result.length-1-o],e.bi!==s?(Ts.vadd(e.ni,Ts),gr.vadd(e.ri,gr),vr.vadd(e.rj,vr)):(Ts.vsub(e.ni,Ts),gr.vadd(e.rj,gr),vr.vadd(e.ri,vr));const a=1/t;gr.scale(a,n.ri),vr.scale(a,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Ts.normalize(),Ts.tangents(n.t,i.t)}getContacts(t,e,n,i,s,a,o){this.contactPointPool=s,this.frictionEquationPool=o,this.result=i,this.frictionResult=a;const l=rS,c=aS,h=iS,d=sS;for(let u=0,m=t.length;u!==m;u++){const f=t[u],g=e[u];let p=null;f.material&&g.material&&(p=n.getContactMaterial(f.material,g.material)||null);const _=f.type&bt.KINEMATIC&&g.type&bt.STATIC||f.type&bt.STATIC&&g.type&bt.KINEMATIC||f.type&bt.KINEMATIC&&g.type&bt.KINEMATIC;for(let v=0;v<f.shapes.length;v++){f.quaternion.mult(f.shapeOrientations[v],l),f.quaternion.vmult(f.shapeOffsets[v],h),h.vadd(f.position,h);const y=f.shapes[v];for(let x=0;x<g.shapes.length;x++){g.quaternion.mult(g.shapeOrientations[x],c),g.quaternion.vmult(g.shapeOffsets[x],d),d.vadd(g.position,d);const w=g.shapes[x];if(!(y.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+w.boundingSphereRadius)continue;let T=null;y.material&&w.material&&(T=n.getContactMaterial(y.material,w.material)||null),this.currentContactMaterial=T||p||n.defaultContactMaterial;const S=y.type|w.type,R=this[S];if(R){let M=!1;y.type<w.type?M=R.call(this,y,w,h,d,l,c,f,g,y,w,_):M=R.call(this,w,y,d,h,c,l,g,f,y,w,_),M&&_&&(n.shapeOverlapKeeper.set(y.id,w.id),n.bodyOverlapKeeper.set(f.id,g.id))}}}}}sphereSphere(t,e,n,i,s,a,o,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;const u=this.createContactEquation(o,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(o.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,a,o,l,c,h,d){const u=this.createContactEquation(o,l,t,e,c,h);if(u.ni.set(0,0,1),a.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Mo),u.ni.scale(u.ni.dot(Mo),kd),Mo.vsub(kd,u.rj),-Mo.dot(u.ni)<=t.radius){if(d)return!0;const m=u.ri,f=u.rj;m.vadd(n,m),m.vsub(o.position,m),f.vadd(i,f),f.vsub(l.position,f),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,a,o,l,t,e,d)}sphereBox(t,e,n,i,s,a,o,l,c,h,d){const u=this.v3pool,m=DS;n.vsub(i,bo),e.getSideNormals(m,a);const f=t.radius;let g=!1;const p=NS,_=US,v=FS;let y=null,x=0,w=0,T=0,S=null;for(let N=0,Y=m.length;N!==Y&&g===!1;N++){const z=RS;z.copy(m[N]);const Q=z.length();z.normalize();const ot=bo.dot(z);if(ot<Q+f&&ot>0){const mt=PS,at=LS;mt.copy(m[(N+1)%3]),at.copy(m[(N+2)%3]);const Vt=mt.length(),Z=at.length();mt.normalize(),at.normalize();const st=bo.dot(mt),Et=bo.dot(at);if(st<Vt&&st>-Vt&&Et<Z&&Et>-Z){const ut=Math.abs(ot-Q-f);if((S===null||ut<S)&&(S=ut,w=st,T=Et,y=Q,p.copy(z),_.copy(mt),v.copy(at),x++,d))return!0}}}if(x){g=!0;const N=this.createContactEquation(o,l,t,e,c,h);p.scale(-f,N.ri),N.ni.copy(p),N.ni.negate(N.ni),p.scale(y,p),_.scale(w,_),p.vadd(_,p),v.scale(T,v),p.vadd(v,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(o.position,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}let R=u.get();const M=IS;for(let N=0;N!==2&&!g;N++)for(let Y=0;Y!==2&&!g;Y++)for(let z=0;z!==2&&!g;z++)if(R.set(0,0,0),N?R.vadd(m[0],R):R.vsub(m[0],R),Y?R.vadd(m[1],R):R.vsub(m[1],R),z?R.vadd(m[2],R):R.vsub(m[2],R),i.vadd(R,M),M.vsub(n,M),M.lengthSquared()<f*f){if(d)return!0;g=!0;const Q=this.createContactEquation(o,l,t,e,c,h);Q.ri.copy(M),Q.ri.normalize(),Q.ni.copy(Q.ri),Q.ri.scale(f,Q.ri),Q.rj.copy(R),Q.ri.vadd(n,Q.ri),Q.ri.vsub(o.position,Q.ri),Q.rj.vadd(i,Q.rj),Q.rj.vsub(l.position,Q.rj),this.result.push(Q),this.createFrictionEquationsFromContact(Q,this.frictionResult)}u.release(R),R=null;const b=u.get(),L=u.get(),F=u.get(),P=u.get(),U=u.get(),O=m.length;for(let N=0;N!==O&&!g;N++)for(let Y=0;Y!==O&&!g;Y++)if(N%3!==Y%3){m[Y].cross(m[N],b),b.normalize(),m[N].vadd(m[Y],L),F.copy(n),F.vsub(L,F),F.vsub(i,F);const z=F.dot(b);b.scale(z,P);let Q=0;for(;Q===N%3||Q===Y%3;)Q++;U.copy(n),U.vsub(P,U),U.vsub(L,U),U.vsub(i,U);const ot=Math.abs(z),mt=U.length();if(ot<m[Q].length()&&mt<f){if(d)return!0;g=!0;const at=this.createContactEquation(o,l,t,e,c,h);L.vadd(P,at.rj),at.rj.copy(at.rj),U.negate(at.ni),at.ni.normalize(),at.ri.copy(at.rj),at.ri.vadd(i,at.ri),at.ri.vsub(n,at.ri),at.ri.normalize(),at.ri.scale(f,at.ri),at.ri.vadd(n,at.ri),at.ri.vsub(o.position,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(l.position,at.rj),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult)}}u.release(b,L,F,P,U)}planeBox(t,e,n,i,s,a,o,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,a,o,l,t,e,d)}convexConvex(t,e,n,i,s,a,o,l,c,h,d,u,m){const f=ZS;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,a,f,u,m)){const g=[],p=JS;t.clipAgainstHull(n,s,e,i,a,f,-100,100,g);let _=0;for(let v=0;v!==g.length;v++){if(d)return!0;const y=this.createContactEquation(o,l,t,e,c,h),x=y.ri,w=y.rj;f.negate(y.ni),g[v].normal.negate(p),p.scale(g[v].depth,p),g[v].point.vadd(p,x),w.copy(g[v].point),x.vsub(n,x),w.vsub(i,w),x.vadd(n,x),x.vsub(o.position,x),w.vadd(i,w),w.vsub(l.position,w),this.result.push(y),_++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&_&&this.createFrictionFromAverage(_)}}sphereConvex(t,e,n,i,s,a,o,l,c,h,d){const u=this.v3pool;n.vsub(i,OS);const m=e.faceNormals,f=e.faces,g=e.vertices,p=t.radius;let _=!1;for(let v=0;v!==g.length;v++){const y=g[v],x=VS;a.vmult(y,x),i.vadd(x,x);const w=BS;if(x.vsub(n,w),w.lengthSquared()<p*p){if(d)return!0;_=!0;const T=this.createContactEquation(o,l,t,e,c,h);T.ri.copy(w),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(p,T.ri),x.vsub(i,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(o.position,T.ri),T.rj.vadd(i,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let v=0,y=f.length;v!==y&&_===!1;v++){const x=m[v],w=f[v],T=HS;a.vmult(x,T);const S=GS;a.vmult(g[w[0]],S),S.vadd(i,S);const R=$S;T.scale(-p,R),n.vadd(R,R);const M=WS;R.vsub(S,M);const b=M.dot(T),L=qS;if(n.vsub(S,L),b<0&&L.dot(T)>0){const F=[];for(let P=0,U=w.length;P!==U;P++){const O=u.get();a.vmult(g[w[P]],O),i.vadd(O,O),F.push(O)}if(CS(F,T,n)){if(d)return!0;_=!0;const P=this.createContactEquation(o,l,t,e,c,h);T.scale(-p,P.ri),T.negate(P.ni);const U=u.get();T.scale(-b,U);const O=u.get();T.scale(-p,O),n.vsub(i,P.rj),P.rj.vadd(O,P.rj),P.rj.vadd(U,P.rj),P.rj.vadd(i,P.rj),P.rj.vsub(l.position,P.rj),P.ri.vadd(n,P.ri),P.ri.vsub(o.position,P.ri),u.release(U),u.release(O),this.result.push(P),this.createFrictionEquationsFromContact(P,this.frictionResult);for(let N=0,Y=F.length;N!==Y;N++)u.release(F[N]);return}else for(let P=0;P!==w.length;P++){const U=u.get(),O=u.get();a.vmult(g[w[(P+1)%w.length]],U),a.vmult(g[w[(P+2)%w.length]],O),i.vadd(U,U),i.vadd(O,O);const N=kS;O.vsub(U,N);const Y=zS;N.unit(Y);const z=u.get(),Q=u.get();n.vsub(U,Q);const ot=Q.dot(Y);Y.scale(ot,z),z.vadd(U,z);const mt=u.get();if(z.vsub(n,mt),ot>0&&ot*ot<N.lengthSquared()&&mt.lengthSquared()<p*p){if(d)return!0;const at=this.createContactEquation(o,l,t,e,c,h);z.vsub(i,at.rj),z.vsub(n,at.ni),at.ni.normalize(),at.ni.scale(p,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(l.position,at.rj),at.ri.vadd(n,at.ri),at.ri.vsub(o.position,at.ri),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult);for(let Vt=0,Z=F.length;Vt!==Z;Vt++)u.release(F[Vt]);u.release(U),u.release(O),u.release(z),u.release(mt),u.release(Q);return}u.release(U),u.release(O),u.release(z),u.release(mt),u.release(Q)}for(let P=0,U=F.length;P!==U;P++)u.release(F[P])}}}planeConvex(t,e,n,i,s,a,o,l,c,h,d){const u=XS,m=YS;m.set(0,0,1),s.vmult(m,m);let f=0;const g=jS;for(let p=0;p!==e.vertices.length;p++)if(u.copy(e.vertices[p]),a.vmult(u,u),i.vadd(u,u),u.vsub(n,g),m.dot(g)<=0){if(d)return!0;const v=this.createContactEquation(o,l,t,e,c,h),y=KS;m.scale(m.dot(g),y),u.vsub(y,y),y.vsub(n,v.ri),v.ni.copy(m),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(o.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),f++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&f&&this.createFrictionFromAverage(f)}boxConvex(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}sphereHeightfield(t,e,n,i,s,a,o,l,c,h,d){const u=e.data,m=t.radius,f=e.elementSize,g=h1,p=c1;ce.pointToLocalFrame(i,a,n,p);let _=Math.floor((p.x-m)/f)-1,v=Math.ceil((p.x+m)/f)+1,y=Math.floor((p.y-m)/f)-1,x=Math.ceil((p.y+m)/f)+1;if(v<0||x<0||_>u.length||y>u[0].length)return;_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),_>=u.length&&(_=u.length-1),v>=u.length&&(v=u.length-1),x>=u[0].length&&(x=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);const w=[];e.getRectMinMax(_,y,v,x,w);const T=w[0],S=w[1];if(p.z-m>S||p.z+m<T)return;const R=this.result;for(let M=_;M<v;M++)for(let b=y;b<x;b++){const L=R.length;let F=!1;if(e.getConvexTrianglePillar(M,b,!1),ce.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,g,s,a,o,l,t,e,d)),d&&F||(e.getConvexTrianglePillar(M,b,!0),ce.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,g,s,a,o,l,t,e,d)),d&&F))return!0;if(R.length-L>2)return}}boxHeightfield(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}convexHeightfield(t,e,n,i,s,a,o,l,c,h,d){const u=e.data,m=e.elementSize,f=t.boundingSphereRadius,g=o1,p=l1,_=a1;ce.pointToLocalFrame(i,a,n,_);let v=Math.floor((_.x-f)/m)-1,y=Math.ceil((_.x+f)/m)+1,x=Math.floor((_.y-f)/m)-1,w=Math.ceil((_.y+f)/m)+1;if(y<0||w<0||v>u.length||x>u[0].length)return;v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),w<0&&(w=0),v>=u.length&&(v=u.length-1),y>=u.length&&(y=u.length-1),w>=u[0].length&&(w=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);const T=[];e.getRectMinMax(v,x,y,w,T);const S=T[0],R=T[1];if(!(_.z-f>R||_.z+f<S))for(let M=v;M<y;M++)for(let b=x;b<w;b++){let L=!1;if(e.getConvexTrianglePillar(M,b,!1),ce.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,g,s,a,o,l,null,null,d,p,null)),d&&L||(e.getConvexTrianglePillar(M,b,!0),ce.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,g,s,a,o,l,null,null,d,p,null)),d&&L))return!0}}sphereParticle(t,e,n,i,s,a,o,l,c,h,d){const u=n1;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const f=this.createContactEquation(l,o,e,t,c,h);u.normalize(),f.rj.copy(u),f.rj.scale(t.radius,f.rj),f.ni.copy(u),f.ni.negate(f.ni),f.ri.set(0,0,0),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}planeParticle(t,e,n,i,s,a,o,l,c,h,d){const u=QS;u.set(0,0,1),o.quaternion.vmult(u,u);const m=t1;if(i.vsub(o.position,m),u.dot(m)<=0){if(d)return!0;const g=this.createContactEquation(l,o,e,t,c,h);g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0);const p=e1;u.scale(u.dot(i),p),i.vsub(p,p),g.rj.copy(p),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}boxParticle(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}convexParticle(t,e,n,i,s,a,o,l,c,h,d){let u=-1;const m=s1,f=r1;let g=null;const p=i1;if(p.copy(i),p.vsub(n,p),s.conjugate(zd),zd.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let _=0,v=t.faces.length;_!==v;_++){const y=[t.worldVertices[t.faces[_][0]]],x=t.worldFaceNormals[_];i.vsub(y[0],Bd);const w=-x.dot(Bd);if(g===null||Math.abs(w)<Math.abs(g)){if(d)return!0;g=w,u=_,m.copy(x)}}if(u!==-1){const _=this.createContactEquation(l,o,e,t,c,h);m.scale(g,f),f.vadd(i,f),f.vsub(n,f),_.rj.copy(f),m.negate(_.ni),_.ri.set(0,0,0);const v=_.ri,y=_.rj;v.vadd(i,v),v.vsub(l.position,v),y.vadd(n,y),y.vsub(o.position,y),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,a,o,l,c,h,d){return this.convexHeightfield(e,t,i,n,a,s,l,o,c,h,d)}particleCylinder(t,e,n,i,s,a,o,l,c,h,d){return this.convexParticle(e,t,i,n,a,s,l,o,c,h,d)}sphereTrimesh(t,e,n,i,s,a,o,l,c,h,d){const u=pS,m=mS,f=_S,g=gS,p=vS,_=xS,v=SS,y=fS,x=uS,w=wS;ce.pointToLocalFrame(i,a,n,p);const T=t.radius;v.lowerBound.set(p.x-T,p.y-T,p.z-T),v.upperBound.set(p.x+T,p.y+T,p.z+T),e.getTrianglesInAABB(v,w);const S=dS,R=t.radius*t.radius;for(let P=0;P<w.length;P++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[w[P]*3+U],S),S.vsub(p,x),x.lengthSquared()<=R){if(y.copy(S),ce.pointToWorldFrame(i,a,y,S),S.vsub(n,x),d)return!0;let O=this.createContactEquation(o,l,t,e,c,h);O.ni.copy(x),O.ni.normalize(),O.ri.copy(O.ni),O.ri.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(o.position,O.ri),O.rj.copy(S),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}for(let P=0;P<w.length;P++)for(let U=0;U<3;U++){e.getVertex(e.indices[w[P]*3+U],u),e.getVertex(e.indices[w[P]*3+(U+1)%3],m),m.vsub(u,f),p.vsub(m,_);const O=_.dot(f);p.vsub(u,_);let N=_.dot(f);if(N>0&&O<0&&(p.vsub(u,_),g.copy(f),g.normalize(),N=_.dot(g),g.scale(N,_),_.vadd(u,_),_.distanceTo(p)<t.radius)){if(d)return!0;const z=this.createContactEquation(o,l,t,e,c,h);_.vsub(p,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(o.position,z.ri),ce.pointToWorldFrame(i,a,_,_),_.vsub(l.position,z.rj),ce.vectorToWorldFrame(a,z.ni,z.ni),ce.vectorToWorldFrame(a,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}const M=yS,b=MS,L=bS,F=hS;for(let P=0,U=w.length;P!==U;P++){e.getTriangleVertices(w[P],M,b,L),e.getNormal(w[P],F),p.vsub(M,_);let O=_.dot(F);if(F.scale(O,_),p.vsub(_,_),O=_.distanceTo(p),ze.pointInTriangle(_,M,b,L)&&O<t.radius){if(d)return!0;let N=this.createContactEquation(o,l,t,e,c,h);_.vsub(p,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(o.position,N.ri),ce.pointToWorldFrame(i,a,_,_),_.vsub(l.position,N.rj),ce.vectorToWorldFrame(a,N.ni,N.ni),ce.vectorToWorldFrame(a,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,i,s,a,o,l,c,h,d){const u=new E,m=oS;m.set(0,0,1),s.vmult(m,m);for(let f=0;f<e.vertices.length/3;f++){e.getVertex(f,u);const g=new E;g.copy(u),ce.pointToWorldFrame(i,a,g,u);const p=lS;if(u.vsub(n,p),m.dot(p)<=0){if(d)return!0;const v=this.createContactEquation(o,l,t,e,c,h);v.ni.copy(m);const y=cS;m.scale(p.dot(m),y),u.vsub(y,y),v.ri.copy(y),v.ri.vsub(o.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}}const Ts=new E,gr=new E,vr=new E,iS=new E,sS=new E,rS=new Ve,aS=new Ve,oS=new E,lS=new E,cS=new E,hS=new E,uS=new E;new E;const dS=new E,fS=new E,pS=new E,mS=new E,_S=new E,gS=new E,vS=new E,xS=new E,yS=new E,MS=new E,bS=new E,SS=new Vn,wS=[],Mo=new E,kd=new E,ES=new E,TS=new E,AS=new E;function CS(r,t,e){let n=null;const i=r.length;for(let s=0;s!==i;s++){const a=r[s],o=ES;r[(s+1)%i].vsub(a,o);const l=TS;o.cross(t,l);const c=AS;e.vsub(a,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const bo=new E,RS=new E,PS=new E,LS=new E,DS=[new E,new E,new E,new E,new E,new E],IS=new E,NS=new E,US=new E,FS=new E,OS=new E,kS=new E,zS=new E,BS=new E,VS=new E,HS=new E,GS=new E,$S=new E,WS=new E,qS=new E;new E;new E;const XS=new E,YS=new E,jS=new E,KS=new E,ZS=new E,JS=new E,QS=new E,t1=new E,e1=new E,n1=new E,zd=new Ve,i1=new E;new E;const s1=new E,Bd=new E,r1=new E,a1=new E,o1=new E,l1=[0],c1=new E,h1=new E;class Vd{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let a=i.length-1;a>=s;a--)i[a+1]=i[a];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,a=i.length;let o=0;for(let l=0;l<s;l++){let c=!1;const h=n[l];for(;h>i[o];)o++;c=h===i[o],c||Hd(t,h)}o=0;for(let l=0;l<a;l++){let c=!1;const h=i[l];for(;h>n[o];)o++;c=n[o]===h,c||Hd(e,h)}}}function Hd(r,t){r.push((t&4294901760)>>16,t&65535)}const sc=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`;class u1{constructor(){this.data={keys:[]}}get(t,e){const n=sc(t,e);return this.data[n]}set(t,e,n){const i=sc(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=sc(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class d1 extends Op{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new vb,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Kb,this.constraints=[],this.narrowphase=new nS(this),this.collisionMatrix=new Ad,this.collisionMatrixPrevious=new Ad,this.bodyOverlapKeeper=new Vd,this.shapeOverlapKeeper=new Vd,this.contactmaterials=[],this.contactMaterialTable=new u1,this.defaultMaterial=new ll("default"),this.defaultContactMaterial=new ol(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Yo?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=ze.ALL,n.from=t,n.to=e,n.callback=i,rc.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=ze.ANY,n.from=t,n.to=e,n.result=i,rc.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=ze.CLOSEST,n.from=t,n.to=e,n.result=i,rc.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof bt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const a=i[s];if(a.id===t)return a}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=He.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=He.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(He.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const a=this.accumulator/t;for(let o=0;o!==this.bodies.length;o++){const l=this.bodies[o];l.previousPosition.lerp(l.position,a,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,a,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=g1,i=v1,s=this.bodies.length,a=this.bodies,o=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=bt.DYNAMIC;let u=-1/0;const m=this.constraints,f=_1;l.length();const g=l.x,p=l.y,_=l.z;let v=0;for(c&&(u=He.now()),v=0;v!==s;v++){const P=a[v];if(P.type===d){const U=P.force,O=P.mass;U.x+=O*g,U.y+=O*p,U.z+=O*_}}for(let P=0,U=this.subsystems.length;P!==U;P++)this.subsystems[P].update();c&&(u=He.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=He.now()-u);let y=m.length;for(v=0;v!==y;v++){const P=m[v];if(!P.collideConnected)for(let U=n.length-1;U>=0;U-=1)(P.bodyA===n[U]&&P.bodyB===i[U]||P.bodyB===n[U]&&P.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=He.now());const x=m1,w=e.length;for(v=0;v!==w;v++)x.push(e[v]);e.length=0;const T=this.frictionEquations.length;for(v=0;v!==T;v++)f.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,x,this.frictionEquations,f),c&&(h.narrowphase=He.now()-u),c&&(u=He.now()),v=0;v<this.frictionEquations.length;v++)o.addEquation(this.frictionEquations[v]);const S=e.length;for(let P=0;P!==S;P++){const U=e[P],O=U.bi,N=U.bj,Y=U.si,z=U.sj;let Q;if(O.material&&N.material?Q=this.getContactMaterial(O.material,N.material)||this.defaultContactMaterial:Q=this.defaultContactMaterial,Q.friction,O.material&&N.material&&(O.material.friction>=0&&N.material.friction>=0&&O.material.friction*N.material.friction,O.material.restitution>=0&&N.material.restitution>=0&&(U.restitution=O.material.restitution*N.material.restitution)),o.addEquation(U),O.allowSleep&&O.type===bt.DYNAMIC&&O.sleepState===bt.SLEEPING&&N.sleepState===bt.AWAKE&&N.type!==bt.STATIC){const ot=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),mt=N.sleepSpeedLimit**2;ot>=mt*2&&(O.wakeUpAfterNarrowphase=!0)}if(N.allowSleep&&N.type===bt.DYNAMIC&&N.sleepState===bt.SLEEPING&&O.sleepState===bt.AWAKE&&O.type!==bt.STATIC){const ot=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),mt=O.sleepSpeedLimit**2;ot>=mt*2&&(N.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(O,N,!0),this.collisionMatrixPrevious.get(O,N)||(ua.body=N,ua.contact=U,O.dispatchEvent(ua),ua.body=O,N.dispatchEvent(ua)),this.bodyOverlapKeeper.set(O.id,N.id),this.shapeOverlapKeeper.set(Y.id,z.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=He.now()-u,u=He.now()),v=0;v!==s;v++){const P=a[v];P.wakeUpAfterNarrowphase&&(P.wakeUp(),P.wakeUpAfterNarrowphase=!1)}for(y=m.length,v=0;v!==y;v++){const P=m[v];P.update();for(let U=0,O=P.equations.length;U!==O;U++){const N=P.equations[U];o.addEquation(N)}}o.solve(t,this),c&&(h.solve=He.now()-u),o.removeAllEquations();const R=Math.pow;for(v=0;v!==s;v++){const P=a[v];if(P.type&d){const U=R(1-P.linearDamping,t),O=P.velocity;O.scale(U,O);const N=P.angularVelocity;if(N){const Y=R(1-P.angularDamping,t);N.scale(Y,N)}}}this.dispatchEvent(p1),c&&(u=He.now());const b=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(v=0;v!==s;v++)a[v].integrate(t,b,L);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=He.now()-u),this.stepnumber+=1,this.dispatchEvent(f1);let F=!0;if(this.allowSleep)for(F=!1,v=0;v!==s;v++){const P=a[v];P.sleepTick(this.time),P.sleepState!==bt.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Ri,Pi),t){for(let s=0,a=Ri.length;s<a;s+=2)da.bodyA=this.getBodyById(Ri[s]),da.bodyB=this.getBodyById(Ri[s+1]),this.dispatchEvent(da);da.bodyA=da.bodyB=null}if(e){for(let s=0,a=Pi.length;s<a;s+=2)fa.bodyA=this.getBodyById(Pi[s]),fa.bodyB=this.getBodyById(Pi[s+1]),this.dispatchEvent(fa);fa.bodyA=fa.bodyB=null}Ri.length=Pi.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Ri,Pi),n){for(let s=0,a=Ri.length;s<a;s+=2){const o=this.getShapeById(Ri[s]),l=this.getShapeById(Ri[s+1]);Li.shapeA=o,Li.shapeB=l,o&&(Li.bodyA=o.body),l&&(Li.bodyB=l.body),this.dispatchEvent(Li)}Li.bodyA=Li.bodyB=Li.shapeA=Li.shapeB=null}if(i){for(let s=0,a=Pi.length;s<a;s+=2){const o=this.getShapeById(Pi[s]),l=this.getShapeById(Pi[s+1]);Di.shapeA=o,Di.shapeB=l,o&&(Di.bodyA=o.body),l&&(Di.bodyB=l.body),this.dispatchEvent(Di)}Di.bodyA=Di.bodyB=Di.shapeA=Di.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Vn;const rc=new ze,He=globalThis.performance||{};if(!He.now){let r=Date.now();He.timing&&He.timing.navigationStart&&(r=He.timing.navigationStart),He.now=()=>Date.now()-r}new E;const f1={type:"postStep"},p1={type:"preStep"},ua={type:bt.COLLIDE_EVENT_NAME,body:null,contact:null},m1=[],_1=[],g1=[],v1=[],Ri=[],Pi=[],da={type:"beginContact",bodyA:null,bodyB:null},fa={type:"endContact",bodyA:null,bodyB:null},Li={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Di={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},pa=new $;function $n(r,t,e,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;pa.copy(t),pa[n]=0,pa.normalize();const c=.5*a/(a+o),h=1-pa.angleTo(r)/l;return Math.sign(pa[e])===1?h*c:o/(a+o)+c+c*(1-h)}class x1 extends js{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new $,l=new $,c=new $(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,f=new $,g=.5/i;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(o.fromArray(h,p),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=c.x*Math.sign(o.x)+l.x*s,h[p+1]=c.y*Math.sign(o.y)+l.y*s,h[p+2]=c.z*Math.sign(o.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:f.set(1,0,0),u[_+0]=$n(f,l,"z","y",s,n),u[_+1]=1-$n(f,l,"y","z",s,e);break;case 1:f.set(-1,0,0),u[_+0]=1-$n(f,l,"z","y",s,n),u[_+1]=1-$n(f,l,"y","z",s,e);break;case 2:f.set(0,1,0),u[_+0]=1-$n(f,l,"x","z",s,t),u[_+1]=$n(f,l,"z","x",s,n);break;case 3:f.set(0,-1,0),u[_+0]=1-$n(f,l,"x","z",s,t),u[_+1]=1-$n(f,l,"z","x",s,n);break;case 4:f.set(0,0,1),u[_+0]=1-$n(f,l,"x","y",s,t),u[_+1]=1-$n(f,l,"y","x",s,e);break;case 5:f.set(0,0,-1),u[_+0]=$n(f,l,"x","y",s,t),u[_+1]=1-$n(f,l,"y","x",s,e);break}}}class y1 extends Ip{constructor(){super();const t=new js;t.deleteAttribute("uv");const e=new Fs({side:mn}),n=new Fs,i=new Uo(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new de(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new de(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new de(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new de(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new de(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new de(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new de(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new de(t,xr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const m=new de(t,xr(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const f=new de(t,xr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const g=new de(t,xr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const p=new de(t,xr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const _=new de(t,xr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function xr(r){const t=new Nr;return t.color.setScalar(r),t}const ac=[3,4,1,6,2,5],Gd=[1,0,3,2,5,4],M1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(r=>new E(...r)),be={x0:-3.3,x1:3.3,z0:-1.15,z1:1.15},yr=1/60,$d=2,Wd=1.7,uh=-42,b1="M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z",S1={1:[[128,128]],2:[[70,70],[186,186]],3:[[64,64],[128,128],[192,192]],4:[[70,70],[186,70],[70,186],[186,186]],5:[[64,64],[192,64],[128,128],[64,192],[192,192]],6:[[70,60],[186,60],[70,128],[186,128],[70,196],[186,196]]};function Wp(r){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,256,256);i.addColorStop(0,"#f1e2bf"),i.addColorStop(.55,"#dcc596"),i.addColorStop(1,"#b39463"),n.fillStyle=i,n.fillRect(0,0,256,256);let s=r*9301+7;const a=()=>(s=s*16807%2147483647)/2147483647;for(let l=0;l<40;l++){n.strokeStyle=`rgba(140,110,60,${.04+a()*.08})`,n.lineWidth=1+a()*2,n.beginPath();const c=a()*256;n.moveTo(0,c);for(let h=0;h<=256;h+=16)n.lineTo(h,c+Math.sin(h/30+l)*2.5);n.stroke()}for(let l=0;l<260;l++)n.fillStyle=`rgba(110,80,40,${.05+a()*.09})`,n.beginPath(),n.arc(a()*256,a()*256,a()*1.4+.3,0,7),n.fill();const o=n.createRadialGradient(256/2,256/2,256*.34,256/2,256/2,256*.74);if(o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(90,65,25,.42)"),n.fillStyle=o,n.fillRect(0,0,256,256),r===1){const l=new Path2D(b1),c=6.6;n.save(),n.translate(128-12*c,128-12.4*c),n.scale(c,c),n.save(),n.translate(.28,.28),n.fillStyle="rgba(255,240,205,.85)",n.fill(l,"evenodd"),n.restore(),n.lineJoin="round",n.lineWidth=.45,n.strokeStyle="#1a0d06",n.stroke(l),n.fillStyle="#3a1c0c",n.fill(l,"evenodd"),n.restore()}else for(const[l,c]of S1[r]){n.fillStyle="rgba(255,240,205,.85)",n.beginPath(),n.arc(l+2,c+2,21+1.5,0,7),n.fill();const d=n.createRadialGradient(l-21*.3,c-21*.35,1,l,c,21);d.addColorStop(0,"#120a05"),d.addColorStop(.7,"#2b1709"),d.addColorStop(1,"#5d3c1c"),n.fillStyle=d,n.beginPath(),n.arc(l,c,21,0,7),n.fill(),n.strokeStyle="rgba(20,10,4,.8)",n.lineWidth=2,n.stroke()}return e}const qd={};function qp(r){return qd[r]||(qd[r]=Wp(r).toDataURL("image/png"))}function w1(r){const t=new br(Wp(r));return t.colorSpace=fn,t.anisotropy=8,t}const Xd=[[[.3,0,.3,1],[.3,.25,.75,0],[.3,.5,.75,.25]],[[.25,1,.25,0],[.25,0,.75,.3],[.75,.3,.75,1]],[[.3,0,.3,1],[.3,.3,.7,.5],[.7,.5,.3,.7]],[[.3,0,.3,1],[.3,0,.7,.25],[.3,.3,.7,.55]],[[.3,0,.3,1],[.3,0,.7,.25],[.7,.25,.3,.5],[.3,.5,.7,1]],[[.7,0,.3,.5],[.3,.5,.7,1]],[[.2,0,.8,1],[.8,0,.2,1]],[[.25,0,.25,1],[.75,0,.75,1],[.25,.35,.75,.65]],[[.5,0,.5,1],[.3,.35,.7,.6]],[[.5,0,.5,1],[.5,0,.75,.2],[.5,1,.25,.8]],[[.5,0,.5,1],[.5,.45,.2,0],[.5,.45,.8,0]],[[.7,0,.3,.4],[.3,.4,.7,.6],[.7,.6,.3,1]],[[.5,0,.5,1],[.5,0,.2,.3],[.5,0,.8,.3]],[[.3,0,.3,1],[.3,0,.7,.25],[.7,.25,.3,.5],[.3,.5,.7,.75],[.7,.75,.3,1]],[[.25,0,.25,1],[.75,0,.75,1],[.25,0,.75,.4],[.75,0,.25,.4]],[[.35,0,.35,1],[.35,0,.7,.3]],[[.2,0,.2,1],[.8,0,.8,1],[.2,0,.8,1],[.8,0,.2,1]],[[.5,0,.2,.35],[.5,0,.8,.35],[.2,.35,.8,1],[.8,.35,.2,1]]];function E1(){const e=()=>{const f=document.createElement("canvas");return f.width=f.height=1024,f},n=e(),i=n.getContext("2d"),s=e(),a=s.getContext("2d");let o=77;const l=()=>(o=o*16807%2147483647)/2147483647,c=i.createRadialGradient(512,512,0,512,512,512);c.addColorStop(0,"#3a302a"),c.addColorStop(.75,"#2a221d"),c.addColorStop(1,"#17120f"),i.fillStyle=c,i.fillRect(0,0,1024,1024);for(let f=0;f<2600;f++)i.fillStyle=`rgba(${l()<.5?"0,0,0":"120,100,80"},${.05+l()*.12})`,i.beginPath(),i.arc(l()*1024,l()*1024,.6+l()*2.6,0,7),i.fill();i.lineCap="round";for(let f=0;f<26;f++){let g=l()*1024,p=l()*1024,_=l()*6.28;i.strokeStyle=`rgba(0,0,0,${.25+l()*.3})`,i.lineWidth=.8+l()*1.6,i.beginPath(),i.moveTo(g,p);for(let v=0;v<8;v++)_+=(l()-.5)*1.2,g+=Math.cos(_)*16,p+=Math.sin(_)*16,i.lineTo(g,p);i.stroke()}for(const[f,g]of[[.985,10],[.62,6],[.33,5]])i.strokeStyle="rgba(0,0,0,.45)",i.lineWidth=g,i.beginPath(),i.arc(512,512,f*512,0,7),i.stroke();const h=f=>{f(i,"#d9a54c"),f(a,"#fff")},d=(f,g)=>h((p,_)=>{p.strokeStyle=_,p.lineWidth=g,p.beginPath(),p.arc(512,512,f*512,0,7),p.stroke()});d(.95,5),d(.915,2.2),d(.79,2.2),d(.755,4),d(.6,2),d(.42,2.4),d(.4,1.2),d(.13,2);const u=36;h((f,g)=>{f.strokeStyle=g,f.lineWidth=3.2,f.lineCap="round",f.lineJoin="round";for(let p=0;p<u;p++){const _=p/u*Math.PI*2,v=Xd[p*7%Xd.length],y=.085*512,x=.055*512,w=.853*512;f.save(),f.translate(512+Math.cos(_)*w,512+Math.sin(_)*w),f.rotate(_+Math.PI/2),f.beginPath();for(const[T,S,R,M]of v)f.moveTo((T-.5)*x,(S-.5)*y),f.lineTo((R-.5)*x,(M-.5)*y);f.stroke(),f.restore()}f.lineWidth=2.4,f.beginPath();for(let p=0;p<=7;p++){const _=p*3%7/7*Math.PI*2-Math.PI/2,v=512+Math.cos(_)*.6*512,y=512+Math.sin(_)*.6*512;p?f.lineTo(v,y):f.moveTo(v,y)}f.stroke();for(let p=0;p<7;p++){const _=p/7*Math.PI*2-Math.PI/2;f.beginPath(),f.arc(512+Math.cos(_)*.6*512,512+Math.sin(_)*.6*512,.035*512,0,7),f.stroke()}for(let p=0;p<72;p++){const _=p/72*Math.PI*2,v=p%2?.765:.77;f.lineWidth=1.6,f.beginPath(),f.moveTo(512+Math.cos(_)*v*512,512+Math.sin(_)*v*512),f.lineTo(512+Math.cos(_)*.785*512,512+Math.sin(_)*.785*512),f.stroke()}}),i.globalCompositeOperation="multiply";for(let f=0;f<900;f++)i.fillStyle=`rgba(${90+l()*60},${70+l()*40},${40+l()*30},${.25+l()*.3})`,i.beginPath(),i.arc(l()*1024,l()*1024,2+l()*7,0,7),i.fill();i.globalCompositeOperation="source-over";for(const f of[i,a])f.globalCompositeOperation="destination-in",f.beginPath(),f.arc(512,512,511,0,7),f.fill(),f.globalCompositeOperation="source-over";const m=a.getImageData(0,0,1024,1024);for(let f=0;f<m.data.length;f+=4)m.data[f+3]=255;return a.putImageData(m,0,0),{base:n,lines:s}}const Mr={rx:3.95,rz:1.8};function Yd(){const r=new d1({gravity:new E(0,uh,0),allowSleep:!0});r.defaultContactMaterial.friction=.25,r.defaultContactMaterial.restitution=.4,r.defaultContactMaterial.contactEquationStiffness=5e7,r.defaultContactMaterial.contactEquationRelaxation=3,r.solver.iterations=14;const t=(n,i,s)=>{const a=new bt({mass:0,shape:new Yb});return a.position.set(...n),a.quaternion.setFromAxisAngle(new E(...i),s),r.addBody(a),a};r.ground=t([0,0,0],[1,0,0],-Math.PI/2),t([be.x0,0,0],[0,1,0],Math.PI/2),t([be.x1,0,0],[0,1,0],-Math.PI/2),t([0,0,be.z0],[0,1,0],0),t([0,0,be.z1],[0,1,0],Math.PI);const e=new bt({mass:0,shape:new Ga(new E(.62,6,.55))});return e.position.set(be.x1-.5,0,be.z0+.45),r.addBody(e),r}function jd(){return new bt({mass:1,shape:new Ga(new E(.5,.5,.5)),linearDamping:.02,angularDamping:.04,allowSleep:!0,sleepSpeedLimit:.25,sleepTimeLimit:.2})}function T1(r,t={}){try{return C1(r,t)}catch(e){return console.warn("3D dice unavailable",e),A1(r,t)}}function A1(r,{onLand:t,n:e=3}={}){const n=document.createElement("div");n.id="dice3d",n.className="dice2d",r.appendChild(n);let i="rest",s=[1,2,3],a=Promise.resolve(),o=1,l=1;const c=()=>{n.innerHTML=s.slice(0,e).map(d=>`<img src="${qp(d||1)}" alt="">`).join("")},h=()=>(i="fly",n.classList.add("roll"),a=new Promise(d=>setTimeout(()=>{n.classList.remove("roll"),i="rest",c(),t&&t(),d()},700)),!0);return c(),{resize(d,u){o=d,l=u,n.style.width=d+"px",n.style.height=u+"px",n.style.top="0px"},rest(d){s=d.slice(),i="rest",c()},grab(){return i==="fly"?!1:(i="hold",!0)},move(){},release(){return i!=="hold"?null:h()},throwAuto(){return i==="fly"?null:h()},setResult(d){s=d.slice()},done:()=>a,screenPos:()=>s.slice(0,e).map((d,u)=>({x:o*(u+1)/(e+1),y:l*.5})),visible(d){n.style.opacity=d?"1":"0"},get mode(){return i},get power(){return 0}}}function C1(r,{onClack:t,onLand:e,onPower:n,n:i=3}={}){const s=new FM({alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio||1,2)),s.shadowMap.enabled=!0,s.shadowMap.type=tp,s.toneMapping=np,s.toneMappingExposure=.6,s.outputColorSpace=fn;const a=s.domElement;a.id="dice3d",r.appendChild(a);const o=new Ip,l=new lh(s);o.environment=l.fromScene(new y1,.04).texture;const c=new In(24,1,1,200),h=58*Math.PI/180;o.add(new VM(16773590,1712448,.22));const d=new $M(16768174,2.1);d.position.set(-4,12,6),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40}),d.shadow.radius=4,d.shadow.bias=-.0015,o.add(d);const u=new Uo(11566335,10,24);u.position.set(4,5,-4),o.add(u);const m=new Uo(16751178,12,16,1.5);m.position.set(-3.5,3,3),o.add(m);const f=new de(new Vs(30,30),new zM({opacity:.42}));f.rotation.x=-Math.PI/2,f.position.y=.004,f.receiveShadow=!0,o.add(f);const g=new Wh(.36,.42,48),p=[],_=document.createElement("canvas");_.width=_.height=64;const v=_.getContext("2d"),y=v.createRadialGradient(32,32,0,32,32,32);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(.3,"rgba(255,255,255,.7)"),y.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=y,v.fillRect(0,0,64,64);const x=new br(_);function w(rt,I,W){const k=Math.round(4+6*W);for(let q=0;q<k;q++){const nt=new kM(new Np({map:x,color:14205856,transparent:!0,opacity:.4*(.5+W),depthWrite:!1})),tt=Math.random()*6.28,ht=.6+Math.random()*1.4;nt.position.set(rt+Math.cos(tt)*.3,.08,I+Math.sin(tt)*.3),nt.scale.setScalar(.25),o.add(nt),p.push({m:nt,t:0,life:.55+Math.random()*.35,vx:Math.cos(tt)*ht,vz:Math.sin(tt)*ht,vy:.4+Math.random()*.6,s0:.22+Math.random()*.15,dust:1,o0:nt.material.opacity})}if(W>.62){const q=new de(g,new Nr({color:16764794,transparent:!0,opacity:.8,blending:Ea,depthWrite:!1,side:pi}));q.rotation.x=-Math.PI/2,q.position.set(rt,.03,I),o.add(q),p.push({m:q,t:0,life:.45})}}function T(rt){for(let I=p.length-1;I>=0;I--){const W=p[I];W.t+=rt;const k=Math.min(1,W.t/W.life);W.dust?(W.m.position.x+=W.vx*rt,W.m.position.z+=W.vz*rt,W.m.position.y+=W.vy*rt,W.vx*=.92,W.vz*=.92,W.m.scale.setScalar(W.s0*(1+k*2.2)),W.m.material.opacity=W.o0*(1-k)*(1-k)):(W.m.scale.setScalar(.7+k*2),W.m.material.opacity=.8*(1-k)),k>=1&&(o.remove(W.m),W.m.material.dispose(),p.splice(I,1))}return p.length>0}const S=document.createElement("canvas");S.width=S.height=128;const R=S.getContext("2d"),M=R.createRadialGradient(64,64,10,64,64,64);M.addColorStop(0,"rgba(255,214,120,0)"),M.addColorStop(.55,"rgba(255,200,90,.0)"),M.addColorStop(.72,"rgba(255,205,100,.95)"),M.addColorStop(.8,"rgba(255,170,60,.55)"),M.addColorStop(1,"rgba(255,140,40,0)"),R.fillStyle=M,R.fillRect(0,0,128,128);const b=R.createRadialGradient(64,64,0,64,64,50);b.addColorStop(0,"rgba(255,200,110,.35)"),b.addColorStop(1,"rgba(255,200,110,0)"),R.fillStyle=b,R.fillRect(0,0,128,128);const L=new br(S),F=[];{const{base:rt,lines:I}=E1(),W=new br(rt),k=new br(I);W.colorSpace=fn,W.anisotropy=8,k.anisotropy=8;const q=new Fs({color:3811868,roughness:.6,metalness:.45,emissive:6961680,emissiveIntensity:.7}),nt=new Fs({map:W,roughness:.82,metalness:.15,emissive:16756810,emissiveMap:k,emissiveIntensity:1.6}),tt=new de(new ka(1,1.02,.16,128),[q,nt,q]);tt.scale.set(Mr.rx,1,Mr.rz),tt.position.y=-.08,o.add(tt);const ht=new de(new ka(1.06,1.09,.14,128),new Fs({color:1380365,roughness:.95}));ht.scale.set(Mr.rx,1,Mr.rz),ht.position.y=-.17,o.add(ht),o.userData.dais=tt;const Tt=document.createElement("canvas");Tt.width=Tt.height=512;const te=Tt.getContext("2d"),pt=te.createRadialGradient(256,256,150,256,256,256);pt.addColorStop(0,"rgba(255,170,60,0)"),pt.addColorStop(.62,"rgba(255,175,70,.0)"),pt.addColorStop(.74,"rgba(255,190,90,.95)"),pt.addColorStop(.8,"rgba(255,150,50,.55)"),pt.addColorStop(1,"rgba(200,80,20,0)"),te.fillStyle=pt,te.fillRect(0,0,512,512);const Oe=new de(new Vs(2,2),new Nr({map:new br(Tt),transparent:!0,blending:Ea,depthWrite:!1}));Oe.rotation.x=-Math.PI/2,Oe.scale.set(Mr.rx*1.38,Mr.rz*1.42,1),Oe.position.y=-.2,o.add(Oe);const en=new Uo(16761466,16,11,1.6);en.position.set(0,3.6,1.2),o.add(en)}const P={};for(let rt=1;rt<=6;rt++)P[rt]=new BM({map:w1(rt),roughness:.48,metalness:0,clearcoat:.35,clearcoatRoughness:.4,envMapIntensity:.28});const U=new x1(1,1,1,5,.12),O=new $h(.19,.11,3,1);O.rotateX(Math.PI/2);const N=new Fs({color:14198858,metalness:.95,roughness:.28,envMapIntensity:1.2}),Y=Yd(),z=Array.from({length:i},(rt,I)=>{const W=new de(U,ac.map(nt=>P[nt]));W.castShadow=!0,o.add(W);for(const nt of[-1,1])for(const tt of[-1,1])for(const ht of[-1,1]){const Tt=new de(O,N);Tt.position.set(nt*.43,tt*.43,ht*.43),Tt.lookAt(nt*2,tt*2,ht*2),W.add(Tt)}const k=jd();Y.addBody(k),k.addEventListener("collide",nt=>{const tt=Math.abs(nt.contact.getImpactVelocityAlongNormal());tt>2.2&&t&&t(Math.min(1,tt/14))});const q=new de(new Vs(1.7,1.7),new Nr({map:L,transparent:!0,blending:Ea,depthWrite:!1}));return q.rotation.x=-Math.PI/2,q.position.y=.02,o.add(q),F.push(q),{mesh:W,body:k,map:ac.slice()}}),Q=rt=>{rt.mesh.material=rt.map.map(I=>P[I])};function ot(rt,I,W){const k=rt.map,q=k.indexOf(W);if(q===I)return;const nt=Gd[I],tt=Gd[q],ht=k[I],Tt=k[nt];k[I]=W,k[nt]=7-W,k[q]=ht,k[tt]=Tt,Q(rt)}const mt=rt=>{let I=0,W=-9;return M1.forEach((k,q)=>{const nt=rt.vmult(k).y;nt>W&&(W=nt,I=q)}),I},at=()=>z.forEach(rt=>{rt.mesh.position.copy(rt.body.position),rt.mesh.quaternion.copy(rt.body.quaternion)});let Vt=1,Z=1,st=0;function Et(rt,I,W=0){st=W,Vt=rt,Z=I+W,s.setSize(Vt,Z,!1),a.style.width=Vt+"px",a.style.height=Z+"px",a.style.top=-W+"px",c.aspect=Vt/I;const k=Math.tan(c.fov*Math.PI/360),q=be.x1-be.x0+2.6,nt=(be.z1-be.z0)*Math.sin(h)+1.4,tt=Math.max(q/(2*k*c.aspect),nt/(2*k));c.position.set(0,Math.sin(h)*tt,Math.cos(h)*tt),c.lookAt(0,.25,0),c.aspect=Vt/Z,c.fov=2*Math.atan(k*Z/I)*180/Math.PI,c.setViewOffset(Vt,Z,0,-W/2,Vt,Z),c.updateProjectionMatrix(),c.fov=24,ut()}const ut=()=>{m.intensity=11+Math.sin(performance.now()/160)*1.4,z.forEach((rt,I)=>{const W=F[I],k=rt.mesh.position;W.position.x=k.x,W.position.z=k.z;const q=Math.max(0,1-(k.y-.5)/2.2);W.material.opacity=q*q*.5,W.scale.setScalar(.85+.25*q)}),s.render(o,c)},zt=[[-2.1,.5,.2,.28],[0,.5,-.1,-.3],[2.1,.5,.25,.22]];function Ht(rt=[5,3,6]){Y.gravity.set(0,uh,0),Nt="rest",zt.slice(0,i).forEach(([I,W,k,q],nt)=>{const tt=rt[nt]||1,ht=z[nt];ht.body.position.set(I,W,k),ht.body.velocity.setZero(),ht.body.angularVelocity.setZero(),ht.body.quaternion.setFromAxisAngle(new E(0,1,0),q),ht.map=ac.slice(),ot(ht,2,tt),Q(ht),ht.body.sleep()}),at(),ut()}let Nt="rest",le=new $(0,Wd,0),Zt=null,Se=new $,V=0,Fe=0,Jt=!1;const Qt=new WM,Ut=new Xt,ve=new Ji(new $(0,1,0),-Wd),Pt=new $;function D(rt,I){const W=a.getBoundingClientRect();return Ut.set((rt-W.left)/W.width*2-1,-((I-W.top)/W.height)*2+1),Qt.setFromCamera(Ut,c),Qt.ray.intersectPlane(ve,Pt)?(Pt.x=Math.max(be.x0+1.2,Math.min(be.x1-1.2,Pt.x)),Pt.z=Math.max(be.z0+.4,Math.min(be.z1-.3,Pt.z)),Pt.clone()):null}function A(rt,I){if(Nt==="fly")return!1;Nt="hold",Y.gravity.set(0,0,0),Fe=0,Jt=!1;const W=D(rt,I);return W&&le.copy(W),Zt={p:le.clone(),t:performance.now()},Se.set(0,0,0),z.forEach(k=>{k.body.wakeUp(),k.body.velocity.set(0,9,0)}),Wt(),!0}function X(rt,I){if(Nt!=="hold")return;const W=D(rt,I);if(!W)return;const k=performance.now(),q=Math.max(8,k-Zt.t)/1e3;Fe=Math.min(1.2,Fe+W.distanceTo(Zt.p)/9),Fe>=1&&!Jt&&(Jt=!0,n&&n()),Se.lerp(W.clone().sub(Zt.p).divideScalar(q),.5),Zt={p:W.clone(),t:k},le.copy(W)}const et=[[-.75,0,.12],[.06,.2,-.25],[.8,.05,.16]];function it(rt){z.forEach((I,W)=>{const k=I.body,q=et[W],nt=Math.sin(rt*9+W*2)*.12,tt=160,ht=14;k.applyForce(new E((le.x+q[0]-k.position.x)*tt-k.velocity.x*ht,(le.y+q[1]+nt-k.position.y)*tt-k.velocity.y*ht,(le.z+q[2]-k.position.z)*tt-k.velocity.z*ht));const Tt=k.angularVelocity,te=18+Fe*14,pt=Tt.length()||1;Tt.scale(.85+.15*te/pt,Tt),Tt.x+=(Math.random()-.5)*6,Tt.y+=(Math.random()-.5)*4,Tt.z+=(Math.random()-.5)*6})}let J=null,St=0,gt=null;function xt(){const rt=Yd(),I=z.map(Lt=>{const It=jd();return It.position.copy(Lt.body.position),It.quaternion.copy(Lt.body.quaternion),It.velocity.copy(Lt.body.velocity),It.angularVelocity.copy(Lt.body.angularVelocity),rt.addBody(It),It}),W=[];let k=0,q=[],nt=[];I.forEach((Lt,It)=>Lt.addEventListener("collide",fe=>{const ye=Math.abs(fe.contact.getImpactVelocityAlongNormal());ye>2.2&&q.push([W.length,Math.min(1,ye/18)]),fe.body===rt.ground&&ye>3&&nt.push([W.length,Lt.position.x,Lt.position.z,Math.min(1,ye/16)])}));for(let Lt=0;Lt<600;Lt++){for(let It=0;It<$d;It++)rt.step(yr/$d);if(W.push(I.map(It=>[It.position.x,It.position.y,It.position.z,It.quaternion.x,It.quaternion.y,It.quaternion.z,It.quaternion.w])),I.every(It=>It.velocity.length()<.06&&It.angularVelocity.length()<.1)){if(++k>8)break}else k=0}const tt=W[W.length-1],ht=I.map(Lt=>mt(Lt.quaternion)),Tt=tt.map(Lt=>new $s(Lt[3],Lt[4],Lt[5],Lt[6])),te=Tt.map((Lt,It)=>{const fe=new $(...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]][ht[It]]).applyQuaternion(Lt);return new $s().setFromUnitVectors(fe,new $(0,1,0)).multiply(Lt)}),pt=tt.map(Lt=>[Lt[0],Lt[2]]),Oe=1.5,en=Lt=>{Lt[0]=Math.max(be.x0+.65,Math.min(be.x1-.65,Lt[0])),Lt[1]=Math.max(be.z0+.62,Math.min(be.z1-.62,Lt[1])),Lt[0]>be.x1-1.8&&Lt[1]<be.z0+1.6&&(be.x1-1.8-Lt[0]>Lt[1]-(be.z0+1.6)?Lt[0]=be.x1-1.8:Lt[1]=be.z0+1.6)};pt.forEach(en);for(let Lt=0;Lt<80;Lt++){let It=!1;for(let fe=0;fe<pt.length;fe++)for(let ye=fe+1;ye<pt.length;ye++){let Xe=pt[ye][0]-pt[fe][0],nn=pt[ye][1]-pt[fe][1],Ye=Math.hypot(Xe,nn);if(Ye>=Oe)continue;Ye<.001&&(Xe=ye-fe,nn=0,Ye=Math.abs(Xe));const Qe=(Oe-Ye)/2/Ye+.002;pt[fe][0]-=Xe*Qe,pt[fe][1]-=nn*Qe,pt[ye][0]+=Xe*Qe,pt[ye][1]+=nn*Qe,It=!0}if(pt.forEach(en),!It)break}{let Lt=9;for(let It=0;It<pt.length;It++)for(let fe=It+1;fe<pt.length;fe++)Lt=Math.min(Lt,Math.hypot(pt[It][0]-pt[fe][0],pt[It][1]-pt[fe][1]));if(Lt<Oe-.05){const It=pt.map((Ye,Qe)=>Qe).sort((Ye,Qe)=>pt[Ye][0]-pt[Qe][0]),fe=pt.reduce((Ye,Qe)=>Ye+Qe[0],0)/pt.length,ye=1.7,Xe=(pt.length-1)/2,nn=Math.max(be.x0+.65+ye*Xe,Math.min(be.x1-1.8-ye*Xe,fe));It.forEach((Ye,Qe)=>{pt[Ye][0]=nn+(Qe-Xe)*ye,en(pt[Ye])})}}const Ks=tt.map((Lt,It)=>Math.hypot(pt[It][0]-Lt[0],pt[It][1]-Lt[2])+Math.abs(Lt[1]-.5));if(Tt.some((Lt,It)=>Lt.angleTo(te[It])>.02)||Ks.some(Lt=>Lt>.02)){const Lt=Ks.some(It=>It>.3)?18:10;for(let It=1;It<=Lt;It++){const fe=1-Math.pow(1-It/Lt,3);W.push(tt.map((ye,Xe)=>{const nn=Tt[Xe].clone().slerp(te[Xe],fe),Ye=Math.min(.5,Ks[Xe]*.35)*Math.sin(Math.PI*It/Lt);return[ye[0]+(pt[Xe][0]-ye[0])*fe,Math.max(.5,ye[1]+(.5-ye[1])*fe+Ye),ye[2]+(pt[Xe][1]-ye[2])*fe,nn.x,nn.y,nn.z,nn.w]}))}}return{frames:W,tops:ht,hits:q,floor:nt}}function ne(rt,I,W){Y.gravity.set(0,uh,0);const k=.75+.45*Math.min(1,W);z.forEach(tt=>{const ht=tt.body;ht.velocity.set(rt+(Math.random()-.5)*3*k,1+2*k-Math.random()*3,I+(Math.random()-.5)*2.4*k);const Tt=new E(Math.random()-.5,Math.random()-.5,Math.random()-.5);Tt.normalize(),Tt.scale((30+Math.random()*16)*k,Tt),ht.angularVelocity.copy(Tt)});const q=xt();J=q,St=0,Nt="fly";let nt;return gt=new Promise(tt=>nt=tt),J.res=nt,Wt(),q.tops}function lt(){if(Nt!=="hold")return null;const rt=Se.clone().multiplyScalar(.9),I=Math.hypot(rt.x,rt.z),W=16;if(I>W&&rt.multiplyScalar(W/I),I<5){const k=le.x>0?-1:1;rt.x+=k*(6+Math.random()*3)}return ne(rt.x,rt.z,Fe)}function yt(){if(Nt==="fly")return null;const rt=Math.random()<.5?1:-1;return z.forEach((I,W)=>{I.body.wakeUp(),I.body.position.set(-rt*(2.5-W*.7)+(Math.random()-.5)*.2,1.6+W*.4+Math.random()*.4,(W-1)*.5+(Math.random()-.5)*.2),I.body.quaternion.setFromEuler(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28)}),ne(rt*(10+Math.random()*4),(Math.random()-.5)*3,.9)}function kt(rt){J&&z.forEach((I,W)=>ot(I,J.tops[W],rt[W]))}function Bt(){return z.map(rt=>{const I=rt.mesh.position.clone().project(c);return{x:(I.x+1)/2*Vt,y:(1-I.y)/2*Z-st}})}function Mt(rt){a.style.opacity=rt?"1":"0"}const ie=()=>gt;function Wt(){if(V)return;let rt=0,I=performance.now();const W=k=>{V=0;const q=Math.min(.05,(k-I)/1e3);if(I=k,Nt==="hold"){for(rt+=q;rt>=yr;)it(k/1e3),Y.step(yr),rt-=yr;at(),T(q),ut(),V=requestAnimationFrame(W);return}if(Nt==="fade"){T(q)?(ut(),V=requestAnimationFrame(W)):(Nt="rest",ut());return}if(Nt==="fly"&&J){rt+=q;let nt=Math.floor(rt/yr);for(rt-=nt*yr;nt-- >0&&St<J.frames.length;)J.hits.forEach(([ht,Tt])=>ht===St&&t&&t(Tt)),J.floor.forEach(([ht,Tt,te,pt])=>ht===St&&w(Tt,te,pt)),St++;T(q);const tt=J.frames[Math.min(St,J.frames.length-1)];if(z.forEach((ht,Tt)=>{const te=tt[Tt];ht.mesh.position.set(te[0],te[1],te[2]),ht.mesh.quaternion.set(te[3],te[4],te[5],te[6])}),ut(),St>=J.frames.length){z.forEach((Tt,te)=>{const pt=tt[te];Tt.body.position.set(pt[0],pt[1],pt[2]),Tt.body.quaternion.set(pt[3],pt[4],pt[5],pt[6]),Tt.body.velocity.setZero(),Tt.body.angularVelocity.setZero(),Tt.body.sleep()}),Nt="rest";const ht=J.res;J.res=null,e&&e(),ht&&ht(),p.length&&(Nt="fade",V=requestAnimationFrame(W));return}V=requestAnimationFrame(W);return}};V=requestAnimationFrame(W)}return{resize:Et,rest:Ht,grab:A,move:X,release:lt,throwAuto:yt,setResult:kt,done:ie,screenPos:Bt,visible:Mt,get mode(){return Nt},get power(){return Fe}}}const qt=(r,t=document)=>t.querySelector(r),ma=(r,t=document)=>[...t.querySelectorAll(r)],xn=r=>new Promise(t=>setTimeout(t,r)),oc=r=>`<img class="d3" src="${qp(r)}" alt="${r}">`,R1={atk:"sword",aoe:"swords",def:"shield",heal:"heart",buff:"up",poison:"drop",weak:"down"},As=r=>ai("ui3/"+r);let Ar=null;function cl(r,t,e){Ar&&Ar.destroy(),Ar=new P1(r,t,e),window.__B=Ar}class P1{constructor(t,e,n){this.bid=t,this.onEnd=n,this.v=e,this.bornAt=Date.now(),this.lastE=0,this.busy=!1,this.alive=!0,this.slots=[0,2,1],this.sel=-1,this.cardSel=-1,this.tgt=-1,this.thrown=!1,this.thrownTurn=-1,this.el=document.createElement("div"),this.el.className="battle b3";const i=(s,a)=>`<button class="slot3 s3-${s}" data-s="${a}"><span class="tok" data-s="${a}"></span><b class="s3-l"></b></button>`;this.el.innerHTML=`
      <div class="b3-zone" id="bTop">
        <div class="b3-tbar">
          <span class="b3-ava"><img class="b3-pic" src="${Fi(ft.st.ava)}" onerror="this.remove()"><img class="b3-ring" src="${As("b_ava.png")}"></span>
          <div class="b3-plq"><img src="${As("b_plaque.webp")}"><b id="bRound"></b><small id="bTimer"></small></div>
          <button class="b3-flag" id="bSur"><img src="${As("b_flag.webp")}"></button>
        </div>
        <div class="b3-foes" id="bFoes"></div>
        <div class="b3-allies" id="bAllies"></div>
      </div>
      <div class="b3-pan">
        <div class="b3-tray" id="bTray"><div class="tray-hint" id="bHint"><i class="hand"></i><span>${B("throw_hint")}</span></div></div>
        <button class="b3-rr" id="bRe"><img src="${As("b_reroll.webp")}"><b></b></button>
        <div class="b3-me" id="bMe"></div>
        ${i("attack",0)}${i("defense",1)}${i("resource",2)}
        <div class="b3-hand" id="bHand"></div>
        <button class="b3-act" id="bAct"><b id="bActL"></b></button>
      </div>
      <div class="b-turn" id="bTurn"></div>
      <div class="b-peek" id="bPeek"></div>
      <div class="b-tip" id="bTip"></div>`,document.body.appendChild(this.el),document.body.classList.add("in-battle"),this.D3=T1(qt("#bTray",this.el),{n:3,onClack:s=>Ft.clack(s),onPower:()=>{on("heavy"),this.el.classList.add("pw"),setTimeout(()=>this.el.classList.remove("pw"),500)}}),this.onResize=()=>{const s=qt("#bTray",this.el).getBoundingClientRect();this.D3.resize(Math.max(1,s.width),Math.max(1,s.height),Math.round(s.height*.7))},addEventListener("resize",this.onResize),this.onResize(),this.D3.rest([1,2,3].map(()=>1+Math.floor(Math.random()*6))),this.bindTray(),qt("#bSur",this.el).onclick=()=>this.surrender(),qt("#bAct",this.el).onclick=()=>this.mainAction(),qt("#bRe",this.el).onclick=()=>this.reroll(),this.timer=setInterval(()=>this.tick(),500),this.lastE=e.e,this.D=JSON.parse(JSON.stringify(e.f)),this.render(!0),se.fromTo(this.el,{opacity:0},{opacity:1,duration:.3}),this.after()}destroy(){this.alive=!1,clearInterval(this.timer),removeEventListener("resize",this.onResize),this.el.remove(),document.body.classList.remove("in-battle"),Ar===this&&(Ar=null)}get me(){return this.v.f[this.v.me]}get myTurn(){return this.v.turn===this.v.me&&!this.v.over}foes(){return this.v.f.filter(t=>t.team!==this.me.team)}allies(){return this.v.f.filter(t=>t.team===this.me.team&&t.i!==this.v.me)}fd(t){return this.D[t]}render(t){const e=this.v;qt("#bRound",this.el).textContent=`${B("round")} ${e.round}`,this.renderFoes(),this.renderMe(),this.renderZone(),this.renderHand(),this.renderBtns()}fighterName(t){return t.kind==="mob"?P_(t.mob):t.name}statusHTML(t){return Object.entries(t||{}).filter(([,e])=>e).map(([e,n])=>`<span class="st st-${e}" title="${B("st_"+e)}"><i></i>${e==="boost"?"×2":n}</span>`).join("")}renderFoes(){const t=this.foes(),e=t.length>1,n=t.filter(s=>this.fd(s.i).hp>0);(this.tgt<0||!n.find(s=>s.i===this.tgt))&&(this.tgt=n.length?n.reduce((s,a)=>this.fd(s.i).hp<=this.fd(a.i).hp?s:a).i:-1);const i=qt("#bFoes",this.el);i.className="b3-foes n"+Math.min(3,t.length),i.innerHTML=t.map((s,a)=>{const o=this.fd(s.i),l=s.kind==="mob",c=o.hp<=0,h=l?F_(s.mob):Fi(s.ava),d=l&&!c?`<div class="f3-int it-${s.intent[0]}"><img src="${As("b_intent.webp")}"><i class="ii ii-${R1[s.intent[0]]}"></i>${["atk","aoe","def","heal","poison","buff","weak"].includes(s.intent[0])?`<b>${s.intent[1]}</b>`:""}</div>`:"",u=(o.dice||s.dice||[]).filter(g=>g>0),m=l?"":`<div class="f3-pv">${u.map(g=>oc(g)).join("")}<span class="f3-mh"><i class="mi"></i>${o.mana??s.mana}<i class="hi"></i>${s.nh}</span></div>`,f=e&&s.i===this.tgt&&!c;return`<div class="foe3${l?"":" plr"}${s.boss?" boss":""}${c?" dead":""}${f?" tgt":""}${this.v.turn===s.i?" act":""}" data-i="${s.i}" style="--k:${a}">
        <div class="f3-art"><img src="${h}" onerror="this.remove()"></div>${d}${m}
        <div class="f3-sts">${this.statusHTML(o.st)}</div>
        <div class="f3-name"><img src="${As("b_name.webp")}"><b style="--nf:${this.fighterName(s).length>13?19:this.fighterName(s).length>10?22:25}">${Mn(this.fighterName(s))}</b></div>
        <div class="f3-hp"><img src="${As("b_ehp.webp")}"><i style="width:calc(${Math.max(0,o.hp/s.mx)*438} * var(--q))"></i><span>${Math.max(0,o.hp)} / ${s.mx}</span>${o.arm?`<em>${o.arm}</em>`:""}</div>
      </div>`}).join(""),ma(".foe3",this.el).forEach(s=>s.onclick=()=>{const a=+s.dataset.i;this.fd(a).hp<=0||!e||(this.tgt=a,Ft.tap(),this.renderFoes())})}renderMe(){const t=this.me,e=this.fd(t.i),n=this.myTurn?t.mana:0;qt("#bMe",this.el).innerHTML=`<i class="m3-fill" style="width:calc(${Math.max(0,e.hp/t.mx)*337} * var(--v))"></i><b class="m3-hp">${Math.max(0,e.hp)} / ${t.mx}</b>
      <b class="m3-arm armor">${e.arm}</b><b class="m3-mana mana">${n}</b><div class="m3-sts">${this.statusHTML(e.st)}</div>`,qt("#bAllies",this.el).innerHTML=this.allies().map(i=>{const s=this.fd(i.i);return`<div class="ally3${s.hp<=0?" dead":""}${this.v.turn===i.i?" act":""}" data-i="${i.i}"><span class="a3-ava"><img src="${Fi(i.ava)}" onerror="this.remove()"></span><span class="a3-t"><b>${Mn(i.name)}</b><span class="a3-hp"><i style="width:${Math.max(0,s.hp/i.mx*100)}%"></i></span></span><small>${Math.max(0,s.hp)}</small></div>`}).join("")}renderZone(){const t=this.me,e=this.myTurn,n=e&&this.v.phase==="roll",i=n&&!this.thrown;this.el.classList.toggle("throw",i),qt("#bHint",this.el).style.display=i?"":"none",i&&this.D3.mode==="rest"&&this.restedFor!==this.turnKey()&&(this.D3.rest([0,0,0].map(()=>1+Math.floor(Math.random()*6))),this.restedFor=this.turnKey());const s=t.dice||[1,1,1];this.el.classList.toggle("live",n&&this.thrown),this.el.classList.toggle("used",e&&this.v.phase==="act"),ma(".slot3",this.el).forEach((a,o)=>{const l=qt(".tok",a),c=this.slots[o],h=n&&this.thrown||e&&this.v.phase==="act";l.innerHTML=h?oc(s[c]):"",a.classList.toggle("sel",n&&h&&this.sel===o),a.classList.toggle("has",h),qt(".s3-l",a).innerHTML=h?this.preview(o,s[c]):B(["attack","defense","resource"][o]),a.onclick=()=>this.tapToken(o)})}preview(t,e){const n=this.fd(this.me.i).st||{};if(t===0){let i=e*(n.boost?2:1)+(n.atkplus||0);const s=this.me.dice;return s[0]===s[1]&&s[1]===s[2]&&(i=Math.floor(i*1.5)+2),`${B("attack")} <em>${i}</em>`}return t===1?`${B("defense")} <em>+${e}</em>`:`${B("resource")} <em>+${e}</em>`}renderHand(){const t=this.me,e=t.hand||[],n=this.myTurn?t.mana:0,i=qt("#bHand",this.el),s=e.length,a=(s-1)/2,o=s>1?Math.min(140,660/(s-1)):0;i.innerHTML=e.map((l,c)=>{const h=Ot.cards[l.c],d=this.myTurn&&h.cost<=n&&!this.busy,u=(c-a)*3,m=Math.abs(c-a)*Math.abs(c-a)*4,f=368+(c-a)*o;return`<div class="hc${d?" ok":""}${this.cardSel===c?" sel":""}" data-k="${c}" style="left:calc(${f} * var(--v));--r:${u}deg;--y:${m};--z:${c}">${U_(l.c,{lv:l.lv})}</div>`}).join(""),i.style.setProperty("--n",s),ma(".hc",i).forEach(l=>l.onclick=()=>this.tapCard(+l.dataset.k)),this.renderPeek()}renderPeek(){const t=qt("#bPeek",this.el),e=this.cardSel,n=this.me.hand?.[e];if(e<0||!n){t.classList.remove("on"),t.innerHTML="";return}const i=Ot.cards[n.c],s=this.myTurn&&i.cost<=this.me.mana;t.innerHTML=`<div class="pk-card">${ti(n.c,{lv:n.lv})}</div>
      <div class="pk-act"><button class="btn dim" data-a="x">${B("close")}</button>
      ${this.myTurn?`<button class="btn ${s?"gold":"dim"}" data-a="play" ${s?"":"disabled"}>${B(s?"play_card":"not_enough_mana")}</button>`:""}</div>`,t.classList.add("on"),t.onclick=o=>{o.target===t&&(this.cardSel=-1,this.renderHand())},qt('[data-a="x"]',t).onclick=()=>{this.cardSel=-1,Ft.tap(),this.renderHand()};const a=qt('[data-a="play"]',t);a&&(a.onclick=()=>this.playCard(e))}renderBtns(){const t=this.me,e=this.v,n=qt("#bActL",this.el),i=qt("#bAct",this.el),s=qt("#bRe",this.el);if(s.style.display=this.myTurn&&e.phase==="roll"&&this.thrown&&t.rr>0?"":"none",s.disabled=this.busy,qt("b",s).textContent=t.rr,s.classList.toggle("one",this.sel>=0),i.className="b3-act",queueMicrotask(()=>{const o=n.textContent.length;i.style.setProperty("--fs",o<=8?46:o<=10?37:o<=13?32:27)}),e.over){n.textContent="",i.disabled=!0;return}if(!this.myTurn){const o=e.f[e.turn];n.textContent=o?.team===t.team?B("ally_turn"):B("enemy_turn"),i.disabled=!0,i.classList.add("waiting");return}if(i.disabled=this.busy,e.phase==="roll"&&!this.thrown){n.textContent=B("tap_throw");return}if(e.phase==="roll"){n.textContent=B("commit");return}n.textContent=B("end_turn"),i.classList.add("end")}mainAction(){const t=this.v;if(!(!this.myTurn||this.busy||t.over))return t.phase==="roll"&&!this.thrown?this.autoThrow():t.phase==="roll"?this.commit():this.endTurn()}tick(){const t=this.v,e=qt("#bTimer",this.el);if(!t||t.over||!t.dl){e.textContent="";return}const n=t.f[t.turn];if(!n||n.kind!=="human"){e.textContent="";return}const i=Math.max(0,Math.round(t.dl-Date.now()/1e3+this.skew));e.textContent=i>0?`⌛ ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`:"",e.classList.toggle("low",i<=10)}get skew(){return this._skew??0}bindTray(){const t=qt("#bTray",this.el);let e=!1;t.addEventListener("pointerdown",i=>{this.canThrow()&&(e=!0,t.setPointerCapture(i.pointerId),this.D3.grab(i.clientX,i.clientY),Ft.dice(),qt("#bHint",this.el).style.display="none")}),t.addEventListener("pointermove",i=>{e&&this.D3.move(i.clientX,i.clientY)});const n=()=>{if(!e)return;e=!1,this.D3.release()&&this.landed()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}canThrow(){return this.myTurn&&this.v.phase==="roll"&&!this.thrown&&!this.busy&&this.D3.mode!=="fly"}autoThrow(){this.canThrow()&&(Ft.dice(),qt("#bHint",this.el).style.display="none",this.D3.throwAuto()&&this.landed())}async landed(){this.busy=!0,this.renderBtns(),this.D3.setResult(this.me.dice),await this.D3.done(),this.thrown=!0,this.thrownTurn=this.turnKey(),this.autoSlots(),await this.flyTokens(),this.busy=!1,this.render(),this.tip(2)}turnKey(){return this.v.round+":"+this.v.turn}autoSlots(){const t=this.me.dice,e=[0,1,2].sort((i,s)=>t[s]-t[i]),n=this.fd(this.me.i).hp<this.me.mx*.35;this.slots=n?[e[1],e[0],e[2]]:[e[0],e[2],e[1]]}async flyTokens(){const t=qt("#bTray",this.el).getBoundingClientRect(),e=this.D3.screenPos(),n=[];this.slots.forEach((i,s)=>{const a=qt(`.tok[data-s="${s}"]`,this.el).getBoundingClientRect(),o=document.createElement("div");o.className="flytok",o.innerHTML=oc(this.me.dice[i]),document.body.appendChild(o);const l=a.width;se.set(o,{left:t.left+e[i].x-l/2,top:t.top+e[i].y-l/2,width:l,height:l,rotation:-20+Math.random()*40}),n.push(se.to(o,{left:a.left,top:a.top,rotation:0,duration:.45,delay:.08*s,ease:"power3.inOut",onComplete:()=>o.remove()}))}),await xn(600)}tapToken(t){if(!(!this.myTurn||this.v.phase!=="roll"||!this.thrown||this.busy)){if(Ft.tap(),this.sel<0)this.sel=t;else if(this.sel===t)this.sel=-1;else{const e=this.slots[this.sel];this.slots[this.sel]=this.slots[t],this.slots[t]=e,this.sel=-1,on()}this.renderZone(),this.renderBtns()}}async send(t,e={}){this.busy=!0,this.renderBtns(),this.renderHand();try{const n=await $t("battle/act",{bid:this.bid,op:t,tgt:this.tgt,...e});await this.apply(n)}catch(n){$e(n);try{await this.apply(await $t("battle/get",{bid:this.bid,seq:-9}))}catch{}}this.busy=!1,this.alive&&this.render(),this.after()}async reroll(){if(this.me.rr<=0)return;const t=[!0,!0,!0];this.sel>=0?t[this.slots[this.sel]]=!1:t.fill(!1),this.sel=-1,this.busy=!0,this.renderBtns();let e;try{e=await $t("battle/act",{bid:this.bid,op:"reroll",keep:t})}catch(n){return this.busy=!1,this.render(),$e(n)}Ft.dice(),this.lastE=e.e,this.v=e,this.D=JSON.parse(JSON.stringify(e.f)),this.D3.throwAuto()&&(this.D3.setResult(e.f[e.me].dice),await this.D3.done()),await this.flyTokens(),this.busy=!1,this.render()}commit(){Ft.tap(),on("medium"),this.send("commit",{slots:{a:this.slots[0],d:this.slots[1],r:this.slots[2]}}),this.tip(3)}tapCard(t){Ft.tap(),this.cardSel=this.cardSel===t?-1:t,this.renderHand()}playCard(t){if(!this.me.hand[t])return;this.cardSel=-1;const n=qt(`.hc[data-k="${t}"]`,this.el);n&&se.to(n,{y:-160,scale:1.25,opacity:0,duration:.3}),on("medium"),this.send("play",{k:t})}endTurn(){Ft.tap(),this.cardSel=-1,this.tip(0),this.send("end")}surrender(){if(this.v.over)return;const t=document.createElement("div");t.className="ov confirm",t.innerHTML=`<div class="sh"><h2>${B("surrender_q")}</h2><div class="row"><button class="btn dim" data-n>${B("no")}</button><button class="btn red" data-y>${B("yes")}</button></div></div>`,document.body.appendChild(t),t.onclick=e=>{(e.target===t||e.target.closest("[data-n]"))&&t.remove()},qt("[data-y]",t).onclick=()=>{t.remove(),this.send("surrender")}}async apply(t){if(!this.alive)return;this._skew=t.now-Date.now()/1e3;const e=(t.ev||[]).filter(i=>i.e>this.lastE),n=this.turnKey();this.v={...this.v,f:this.v.f.map(i=>({...i,...t.f[i.i]||{}}))};for(const i of e){if(!this.alive)return;await this.play(i,t)}this.lastE=t.e,this.v=t,this.D=JSON.parse(JSON.stringify(t.f)),(this.thrownTurn!==this.turnKey()||t.phase!=="roll")&&(this.thrown=!1),this.turnKey()!==n&&this.myTurn&&this.turnBanner(B("your_turn")),this.render(),t.over&&this.finish(t)}async after(){for(;this.alive&&!this.v.over&&!this.myTurn;)try{const t=await $t("battle/get",{bid:this.bid,seq:this.v.seq});if(!this.alive)return;await this.apply(t)}catch{await xn(1500)}this.alive&&this.myTurn&&this.v.phase==="roll"&&!this.thrown&&this.tip(1)}fEl(t){return this.el.querySelector(`.foe3[data-i="${t}"], .ally3[data-i="${t}"]`)||(t===this.v.me?qt("#bMe",this.el):null)}float(t,e,n){const i=this.fEl(t);if(!i)return;const s=i.getBoundingClientRect(),a=document.createElement("div");a.className="fnum "+n,a.textContent=e,document.body.appendChild(a),se.set(a,{left:s.left+s.width/2,top:s.top+s.height*(t===this.v.me?.1:.4)}),se.fromTo(a,{y:0,scale:.6,opacity:0},{y:-50,scale:1,opacity:1,duration:.35,ease:"back.out(2)"}),se.to(a,{opacity:0,y:-80,delay:.7,duration:.35,onComplete:()=>a.remove()})}shake(t,e=1){const n=this.fEl(t);n&&(se.fromTo(n,{x:0},{x:0,duration:.4,ease:"none",keyframes:{x:[0,-8*e,7*e,-5*e,3*e,0]}}),n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit"))}lunge(t){const e=this.fEl(t);if(!e)return;const n=this.D[t].team!==this.me.team;se.fromTo(e,{y:0,scale:1},{y:n?26:-18,scale:1.06,duration:.16,yoyo:!0,repeat:1,ease:"power2.in"})}showPlayed(t,e,n){const i=document.createElement("div");i.className="played",i.innerHTML=`<small>${Mn(this.fighterName(this.v.f[t]))} ${B("opp_played")}</small>${ti(e,{lv:n})}`,this.el.appendChild(i),se.fromTo(i,{scale:.5,opacity:0,y:-40},{scale:1,opacity:1,y:0,duration:.3,ease:"back.out(1.7)"}),se.to(i,{opacity:0,scale:.8,delay:1.1,duration:.25,onComplete:()=>i.remove()})}async play(t,e){const n=this.D,i=this.v.me;switch(t.t){case"turn":{t.i!==i&&(this.v.turn=t.i,this.renderFoes(),this.renderBtns()),await xn(t.i===i?50:250);break}case"roll":{t.i!==i&&(n[t.i].dice=t.dice,this.renderFoes(),Ft.dice(),await xn(450));break}case"commit":{t.i===i?t.fate&&(this.turnBanner(B("fate"),"fate"),Ft.big()):(this.lunge(t.i),await xn(200));break}case"card":{t.i!==i?(this.showPlayed(t.i,t.c,t.lv),Ft.hop(),await xn(900)):(Ft.hop(),await xn(150)),n[t.i].mana=t.mana;break}case"intent":{this.lunge(t.i),await xn(220);break}case"dmg":case"poison":case"self":{const s=n[t.d];s.hp=t.hp,s.arm=t.arm,(t.n||t.bl)&&(t.t==="dmg"?(Ft.boom(),t.d===i&&on("heavy")):Ft.fail(),this.shake(t.d,t.n>10?1.6:1),t.bl&&this.float(t.d,"🛡"+t.bl,"bl"),t.n&&setTimeout(()=>this.float(t.d,"-"+t.n,t.t==="poison"?"po":"dm"),t.bl?180:0),t.d===i&&t.n&&(this.el.classList.remove("hurt"),this.el.offsetWidth,this.el.classList.add("hurt"))),this.renderFoes(),this.renderMe(),await xn(380);break}case"heal":{n[t.d].hp=t.hp,this.float(t.d,"+"+t.n,"he"),Ft.build(),this.renderFoes(),this.renderMe(),await xn(300);break}case"arm":{n[t.d].arm=t.arm,this.float(t.d,"+"+t.n+"🛡","bl"),Ft.shield(),this.renderFoes(),this.renderMe(),await xn(260);break}case"st":{n[t.d].st={...n[t.d].st||{}},t.k==="cleanse"?(delete n[t.d].st.poison,delete n[t.d].st.weak):n[t.d].st[t.k]=t.n,this.float(t.d,B("st_"+t.k)||"✦","st"),this.renderFoes(),this.renderMe(),await xn(260);break}case"mana":{n[t.i].mana=t.n,t.i===i&&(this.me.mana=t.n,this.renderMe(),this.manaPop());break}case"die":{const s=this.fEl(t.d);s&&(s.classList.add("dying"),Ft.boom()),await xn(500);break}}}manaPop(){const t=qt("#bMe .m3-mana",this.el);t&&se.fromTo(t,{scale:1.4},{scale:1,duration:.35,ease:"back.out(3)"})}turnBanner(t,e=""){const n=qt("#bTurn",this.el);n.className="b-turn on "+e,n.textContent=t,se.fromTo(n,{scale:.7,opacity:0},{scale:1,opacity:1,duration:.3,ease:"back.out(2)"}),se.to(n,{opacity:0,delay:1,duration:.3,onComplete:()=>n.className="b-turn"})}tip(t){const e=qt("#bTip",this.el);if(!t||ft.st.tut>=4){e.classList.remove("on");return}t<=ft.st.tut||(e.innerHTML=`<p>${B("tut"+t)}</p><button>${B("ok")}</button>`,e.classList.add("on"),qt("button",e).onclick=()=>{e.classList.remove("on"),ft.st.tut=t,$t("tut",{t}).catch(()=>{})})}finish(t){if(this.done)return;this.done=!0;const e=t.over.win===this.me.team;setTimeout(async()=>{let n=t.rw;for(let f=0;!n&&f<4;f++){await xn(500);try{n=(await $t("battle/get",{bid:this.bid,seq:-9})).rw}catch{}}n=n||{};let i=ft.st;try{i=await $t("state"),Tn(i)}catch{}if(e?Ft.big():Ft.fail(),on(e?"heavy":"light"),Ke()==="ru")return this.finishR4(t,e,n,i,n.got?.[0]);const s=Ot.ranks,a=i.rank,o=s[a+1],l=s[a][0],c=o?Math.max(0,Math.min(100,(i.rating-l)/(o[0]-l)*100)):100,h=n.got?.[0],d=Ke()==="ru",u=document.createElement("div");u.className="result "+(e?"win":"lose"),u.innerHTML=`<div class="rs-rays"></div><div class="rs-in">
        ${e&&d?`<img class="rs-title" src="${Ge("title_win_ru.png")}">`:`<small class="rs-over">${B("match_over")}</small><h1>${B(e?"victory":"defeat")}</h1><p class="rs-sub">${B(e?"win_sub":"lose_sub")}</p>`}
        ${t.mode==="boss"&&n.dmg!=null?`<p class="rs-sub">${B("boss_hp")}: −${n.dmg}</p>`:""}
        <div class="rs-ph"><i>◆</i>${B(e?"win_rewards":"rewards")}<i>◆</i></div>
        <div class="rs-pan">
          <div class="rp gold"><img src="${Ge("rw_gold.png")}"><b>+${n.gold||0}</b><small>${B("gold")}</small></div>
          <div class="rp xp"><img src="${Ge("rw_xp.png")}"><b>+${n.xp||0}</b><small>${B("xp")}</small></div>
        </div>
        ${e&&i.streak>1?`<p class="rs-streak">🔥 ${B("streak")}: ×${i.streak}</p>`:""}
        ${h?`<div class="rs-new">${d?`<img class="rs-ribbon" src="${Ge("ribbon_newcard_ru.png")}">`:`<div class="ribbon">${B("new_card")}</div>`}<div class="rs-card">${ti(h,{lv:i.cards[h]?.lv})}</div></div>`:""}
        ${n.rating!=null?`<div class="rs-rank"><div class="rr-l"><i class="rk big rk${a}"></i><small>${Ot.ranks[a][2]}</small></div>
          <div class="rr-m"><b>${i.rating}</b><small>${B("pts")}</small><span class="rr-d ${n.rating>=0?"up":"dn"}">${n.rating>=0?"+":""}${n.rating}</span>
          <div class="pbar"><i style="width:${c}%"></i></div>${o?`<small class="rr-to">${B("to_rank",{r:o[2],n:o[0]-i.rating})}</small>`:""}</div>
          ${o?`<div class="rr-l dim"><i class="rk big rk${a+1}"></i><small>${o[2]}</small></div>`:""}</div>`:""}
        <div class="rs-btns"><button class="imgbtn" id="rsAgain"><img src="${Ge("btn_again"+(d?"_ru":"")+".png")}">${d?"":`<b class="ib-r">${B("again")}</b>`}</button><button class="imgbtn" id="rsOk"><img src="${Ge("btn_menu"+(d?"_ru":"")+".png")}">${d?"":`<b class="ib-r">${B("to_menu")}</b>`}</button></div></div>`,document.body.appendChild(u),se.fromTo(qt("h1",u),{scale:2.2,opacity:0},{scale:1,opacity:1,duration:.55,ease:"back.out(1.6)"}),se.fromTo(ma(".rs-in > *:not(h1)",u),{y:20,opacity:0},{y:0,opacity:1,duration:.35,stagger:.07,delay:.25});const m=f=>{u.remove(),this.destroy(),this.onEnd&&this.onEnd(t,f)};qt("#rsOk",u).onclick=()=>m(!1),qt("#rsAgain",u).onclick=()=>m(!0)},700)}finishR4(t,e,n,i,s){const a=(M,b,L,F)=>`left:calc(${M} * var(--u));top:calc(${b} * var(--u));width:calc(${L} * var(--u));height:calc(${F} * var(--u))`,o=M=>`/art/r/${M}?v=${Yr}`,l=M=>String(Math.round(+M||0)).replace(/\B(?=(\d{3})+(?!\d))/g," "),c=(M,b,L,F)=>{const P=M%10,U=M%100;return P===1&&U!==11?b:P>=2&&P<=4&&(U<10||U>=20)?L:F},h=Ot.ranks,d=i.rank,u=h[d+1],m=h[d][0],f=M=>h[M]?.[1]||"",g=u?Math.max(0,Math.min(1,(i.rating-m)/(u[0]-m))):1,p=Math.max(0,Math.round((Date.now()-(this.bornAt||Date.now()))/1e3)),_=`${String(Math.floor(p/60)).padStart(2,"0")}:${String(p%60).padStart(2,"0")}`,v=s&&i.cards[s],y=s&&Ot.cards[s]?.r,x=s?v?.n>1?`КАРТА ×${v.n}`:"НОВАЯ КАРТА!":"КАРТА НЕ ВЫПАЛА",w=t.mode==="boss"&&n.dmg!=null?`Урон боссу: −${n.dmg}`:e?"Соперник повержен • Победа одержана!":"Судьба отвернулась • Попробуй ещё раз",T=n.rating,S=document.createElement("div");S.className="rs4 "+(e?"win":"lose"),S.innerHTML=`<div class="rs4-s"><img class="rs4-bg" src="${o(e?"rs_win.webp":"rs_lose.webp")}" alt="">
      <span class="rs4-ava" style="${a(40,28,116,116)}"><img src="${Fi(i.ava)}" onerror="this.remove()"></span>
      <b class="rs4-name" style="${a(226,34,300,34)}">${Mn(i.name)}</b>
      <b class="rs4-lv" style="${a(66,154,82,34)}">LVL ${i.lvl}</b>
      <b class="rs4-num" style="${a(752,28,70,40)}">${Aa(l(i.gems),70,30)}</b>
      <b class="rs4-num" style="${a(926,28,112,40)}">${Aa(l(i.gold),112,30)}</b>
      ${e?"":`<i class="rs4-plate" style="${a(150,170,852,250)}"></i><h1 class="rs4-h" style="${a(150,210,852,170)}">Поражение</h1>`}
      <p class="rs4-sub" style="${a(300,414,552,42)}">${w}</p>
      <p class="rs4-ph" style="${a(400,512,352,40)}">${e?"НАГРАДЫ ЗА ПОБЕДУ":"НАГРАДЫ"}</p>
      <b class="rs4-rw g" style="${a(220,698,274,76)}">+${l(n.gold||0)}</b>
      <b class="rs4-rw x" style="${a(640,698,274,76)}">+${l(n.xp||0)}</b>
      <p class="rs4-pill fire" style="${a(306,824,182,36)}">${e?`Серия побед: ×${Math.max(1,i.streak||1)}`:"Серия прервана"}</p>
      <p class="rs4-pill" style="${a(686,824,200,36)}">Время матча: ${_}</p>
      <p class="rs4-sm" style="${a(430,878,292,34)}">${s?B("r_"+y).toUpperCase()+" КАРТА":""}</p>
      <b class="rs4-rib" style="${a(392,922,368,66)};--fs:${Math.min(54,Math.floor(540/x.length))}">${x}</b>
      <div class="rs4-card" style="${a(401,1e3,350,504)}">${s?ti(s,{lv:v?.lv}):'<div class="rs4-q"><b>?</b></div>'}</div>
      ${s?`<p class="rs4-added" style="${a(380,1526,392,40)}">Карта добавлена в коллекцию<i>✓</i></p>`:""}
      <b class="rs4-rt" style="${a(470,1610,212,70)}">${l(i.rating)}</b>
      <p class="rs4-rk" style="${a(236,1694,180,36)}">${f(d)}</p>
      ${u?`<p class="rs4-rk" style="${a(726,1694,180,36)}">${f(d+1)}</p>`:""}
      ${T!=null?`<b class="rs4-dr${T<0?" dn":""}" style="${a(864,1574,66,34)}">${T>=0?"+":"−"}${Math.abs(T)}</b>`:""}
      <i class="rs4-bar" style="${a(228,1743,Math.max(22,694*g),22)}"></i>
      <i class="rs4-knob" style="left:calc(${228+694*g-22} * var(--u));top:calc(1732 * var(--u))"></i>
      <p class="rs4-lo" style="${a(212,1780,124,30)}">${l(i.rating)}</p>
      ${u?`<p class="rs4-hi" style="${a(812,1780,124,30)}">${l(u[0])}</p>
      <p class="rs4-to" style="${a(340,1778,472,34)}">До ранга «${f(d+1)}» осталось ${u[0]-i.rating} ${c(u[0]-i.rating,"очко","очка","очков")}</p>`:""}
      <p class="rs4-ft" style="${a(372,1998,440,32)}">Кости Судьбы • Сезон: ${B("season_name")}</p>
      <button class="rs4-hit" id="rsAgain" style="${a(178,1852,386,130)}" aria-label="${B("again")}"></button>
      <button class="rs4-hit" id="rsOk" style="${a(632,1852,334,130)}" aria-label="${B("to_menu")}"></button>
    </div>`,document.body.appendChild(S),se.fromTo(S,{opacity:0},{opacity:1,duration:.3}),se.fromTo(qt(".rs4-h",S)||qt(".rs4-sub",S),{scale:1.8,opacity:0},{scale:1,opacity:1,duration:.55,ease:"back.out(1.6)"}),se.fromTo(ma(".rs4-rw",S),{scale:.4,opacity:0},{scale:1,opacity:1,duration:.45,delay:.3,stagger:.1,ease:"back.out(2)"}),se.fromTo(qt(".rs4-card",S),{scale:.5,opacity:0,y:40},{scale:1,opacity:1,y:0,duration:.55,delay:.55,ease:"back.out(1.5)"}),se.fromTo([qt(".rs4-bar",S),qt(".rs4-knob",S)],{opacity:0},{opacity:1,duration:.4,delay:.8});const R=M=>{S.remove(),this.destroy(),this.onEnd&&this.onEnd(t,M)};qt("#rsOk",S).onclick=()=>R(!1),qt("#rsAgain",S).onclick=()=>R(!0)}}window.__AV=Yr;const an=window.Telegram?.WebApp,dt=(r,t=document)=>t.querySelector(r),Ne=(r,t=document)=>[...t.querySelectorAll(r)],Kd=new URLSearchParams(location.search),So=an?.initDataUnsafe?.start_param||"",ft={st:null,tab:"home",deckEdit:null,filter:{s:"",r:"",q:""},ctab:"col",stab:"pass"};function L1(){if(an?.initData)return{init:an.initData};let r="";try{r=localStorage.getItem("ks_g")||""}catch{}return{g:r}}const D1=r=>new Promise(t=>setTimeout(t,r));async function Kh(r,t,e=8,n=[502,503]){for(let i=0;;i++){try{const s=await fetch(r,t);if(!n.includes(s.status)||i>=e)return s}catch(s){if(i>=e)throw s}await D1(Math.min(3e3,400*(i+1)))}}async function $t(r,t={},e=!1){const n=await Kh("/api/"+r,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L1(),...t})},r.startsWith("battle/get")?2:8,e?[500,502,503,504]:[502,503]);if(n.status===401&&!an?.initData)return await dh(),$t(r,t);const i=await n.json().catch(()=>({}));if(!n.ok){const s=new Error(i.detail||"err");throw s.code=i.detail,s}return i}async function dh(){const t=await(await Kh("/api/guest",{method:"POST"},8,[500,502,503,504])).json();try{localStorage.setItem("ks_g",t.g)}catch{}}function Tn(r){r&&(ft.st=r,Ws())}function hn(r){const t=dt("#toast");t.textContent=r,t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),2200)}function $e(r){const t={energy:B("no_energy"),money:B("no_money"),guest:B("guest_buy")}[r?.code];hn(t||B("err"))}const on=r=>{try{an?.HapticFeedback?.impactOccurred(r||"light")}catch{}},jo=r=>(r=+r||0,r>=1e6?(r/1e6).toFixed(1).replace(".0","")+"M":r>=1e4?(r/1e3).toFixed(1).replace(".0","")+"K":""+r),ii={gold:'<i class="ico gold"></i>',gems:'<i class="ico gem"></i>',energy:'<i class="ico en"></i>',xp:'<i class="ico xp"></i>'},Zd=r=>Ot.ranks?.[r]?.[Ke()==="ru"?1:2]||"",Ge=r=>ai("ui2/"+r),Sr=r=>ai("ui3/"+r);function Ws(){const r=ft.st;if(!r)return;const t=Math.max(2,Math.min(100,(r.xp-r.xp0)/Math.max(1,r.xp1-r.xp0)*100));dt("#hdr").innerHTML=`
    <button class="h3-ava" id="bMe"><img class="h3-pic" src="${Fi(r.ava)}" onerror="this.remove()"><img class="h3-frame" src="${Sr("avaframe.png")}"><b class="h3-lv">${r.lvl}</b></button>
    <b class="h3-name">${Mn(r.name)}</b>
    <span class="h3-xp"><i style="width:calc(${t*2.28} * var(--v))"></i><img src="${Sr("xpbar.webp")}"></span>
    <button class="h3-pill gold" data-go="shop"><img src="${Sr("pill_gold.webp")}"><b>${jo(r.gold)}</b></button>
    <button class="h3-pill gem" data-go="gems"><img src="${Sr("pill_gem.webp")}"><b>${jo(r.gems)}</b></button>
    <button class="h3-pill en" id="bEn"><img src="${Sr("pill_en.webp")}"><b>${r.energy}</b></button>`,dt("#bMe").onclick=()=>{Ft.tap(),De("top")},Ne("#hdr [data-go]").forEach(s=>s.onclick=()=>{Ft.tap(),ft.stab="shop",De("shop"),s.dataset.go==="gems"&&setTimeout(()=>dt("#gemsBlock")?.scrollIntoView({behavior:"smooth"}),80)}),dt("#bEn").onclick=()=>hn(r.energy>=r.emax?`${B("energy")}: ${r.energy}/${r.emax}`:`${B("energy")}: ${r.energy}/${r.emax} · ${B("next_energy")} ${Math.floor(r.enext/60)}:${String(r.enext%60).padStart(2,"0")}`),Ne("#tabs [data-t]").forEach(s=>s.classList.toggle("on",s.dataset.t===ft.tab));const e=(s,a)=>{const o=dt(`#tabs [data-t="${s}"] .dot`);o&&(o.style.display=a?"block":"none")},n=r.pass,i=Array.from({length:n.lv},(s,a)=>a+1).some(s=>!n.f.includes(s)||n.prem&&!n.p.includes(s));e("shop",i||!r.shop.bought.includes("free")),e("cards",(r.new||[]).length),e("top",r.mail||r.daily.can),document.body.classList.toggle("lang-ru",Ke()==="ru")}const Mn=r=>(r??"").toString().replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function De(r){ft.tab=r,dt("#app").className="pg-"+r,Ne("#tabs button").forEach(e=>e.classList.toggle("on",e.dataset.t===r));const t=dt("#main");t.scrollTop=0,{home:U1,cards:Ma,shop:Jp,top:em}[r](),se.fromTo("#main > *",{opacity:0,y:8},{opacity:1,y:0,duration:.25,stagger:.03,clearProps:"all"})}const I1=()=>Ke()==="ru",_i=r=>"/art/r/"+r+"?v="+Yr,N1=(r,t,e,n,i)=>`left:calc(${r} * var(--u));top:calc(${t-i} * var(--u));width:calc(${e} * var(--u));height:calc(${n} * var(--u))`;function Ko(){const r=new Date,t=new Date(r);t.setHours(24,0,0,0);const e=Math.max(0,Math.floor((t-r)/1e3)),n=i=>String(i).padStart(2,"0");return`${n(Math.floor(e/3600))}:${n(Math.floor(e/60)%60)}:${n(e%60)}`}const is=r=>String(Math.round(+r||0)).replace(/\B(?=(\d{3})+(?!\d))/g," "),Aa=(r,t,e)=>`<span style="font-size:calc(${Math.min(e,Math.floor(t/(String(r).length*.6)))} * var(--u))">${r}</span>`;function U1(){const r=ft.st,t=r.boss,e=Math.max(0,Math.min(1,(r.xp-r.xp0)/Math.max(1,r.xp1-r.xp0))),n=(c,h,d,u,m,f,g,p)=>{const[_,...v]=(p||"button").split(" ");return`<${_} ${v.join(" ")} class="${f}" style="${N1(h,d,u,m,c)}">${g||""}</${_}>`},i=(...c)=>n(0,...c),s=(...c)=>n(1080,...c),a=(c,h,d,u,m,f)=>`<button class="${m}" style="left:calc(${c} * var(--u));top:calc(var(--at) + ${(h-200)/1060} * var(--ah));width:calc(${d} * var(--u));height:calc(${u} * var(--u))">${f}</button>`,o=!r.shop.bought.includes("free");dt("#main").innerHTML=`<section class="r1">
    <div class="r1-mid"><img class="r1-art" src="${_i("home_art.webp")}" alt="">
      ${a(1016,574,130,142,"r1-ab r1-mail",`<img src="${_i("home_mail.webp")}" alt="">${r.mail?`<em>${r.mail>9?"9+":r.mail}</em>`:""}`)}
      ${a(1016,728,130,122,"r1-ab r1-gift",`<img src="${_i("home_gift.webp")}" alt="">${o?'<i class="r1-gdot"></i>':""}`)}
    </div>
    <div class="r1-top"><img class="r1-bg" src="${_i("home_top.webp")}" alt="">
      ${i(33,38,124,124,"r1-ava",`<img src="${Fi(r.ava)}" onerror="this.parentNode.remove()" alt="">`,"span")}
      ${i(205,50,258,52,"r1-name",Mn(r.name),"b")}
      ${i(470,55,90,42,"r1-vip",`VIP ${r.vip||0}`,"b")}
      ${i(211,118,Math.max(6,345*e),16,"r1-xpf","","i")}
      ${i(206,146,180,38,"r1-lv",`Ур. ${r.lvl}`,"b")}
      ${i(300,146,258,38,"r1-xpt",`${is(r.xp-r.xp0)} / ${is(r.xp1-r.xp0)} XP`,"b")}
      ${i(684,46,120,68,"r1-num",Aa(is(r.gold),120,34),"b")}
      ${i(954,46,108,68,"r1-num",Aa(is(r.gems),108,34),"b")}
      ${i(674,137,130,55,"r1-num",Aa(`${r.energy}/${r.emax}`,130,34),"b")}
      ${i(0,0,192,200,"r1-hit","",'button id="hMe"')}
      ${i(618,40,250,80,"r1-hit","",'button data-sh="gold"')}
      ${i(880,40,252,80,"r1-hit","",'button data-sh="gems"')}
      ${i(618,132,186,64,"r1-hit","",'button id="hEn"')}
      ${i(804,132,62,64,"r1-hit","",'button data-sh="gold"')}
      ${i(1030,128,100,80,"r1-hit","",'button id="hSet"')}
    </div>
    <div class="r1-bot"><img class="r1-bg" src="${_i("home_bot.webp")}" alt="">
      ${s(650,1175,482,137,"r1-hit","",'button id="hEv"')}
      ${s(968,1270,150,38,"r1-tm",Ko(),'b id="hTm"')}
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
      ${Xp()?s(835,2310,30,30,"r1-dot","","i"):""}
    </div>
  </section>`;const l=(c,h)=>Ne(c).forEach(d=>d.onclick=u=>{Ft.tap(),on(),h(d,u)});l("#hMe",()=>De("top")),l("[data-sh]",c=>{ft.stab="shop",De("shop"),c.dataset.sh==="gems"&&setTimeout(()=>dt("#gemsBlock")?.scrollIntoView({behavior:"smooth"}),80)}),l("#hEn",()=>hn(r.energy>=r.emax?`${B("energy")}: ${r.energy}/${r.emax}`:`${B("energy")}: ${r.energy}/${r.emax} · ${B("next_energy")} ${Math.floor(r.enext/60)}:${String(r.enext%60).padStart(2,"0")}`)),l("#hSet",()=>Zp()),l(".r1-mail",()=>Kp()),l(".r1-gift",()=>{ft.stab="shop",De("shop")}),l("#hEv",()=>Xr()),l("#hPlay",()=>r.active?za(r.active):ph()),l("#hNavPlay",()=>r.active?za(r.active):hs("quick")),l("#hDaily",()=>jp()),l("[data-nav]",c=>{c.dataset.nav==="cards"&&(ft.ctab="col"),c.dataset.nav!=="home"&&De(c.dataset.nav)}),l("[data-m]",c=>{const h=c.dataset.m;if(h==="duel")return ph();if(h==="team")return Zo();if(h==="boss")return t.dead?hn(B("boss_dead")):hs("boss");if(h==="quick")return hs("quick")}),clearInterval(ft.hT),ft.hT=setInterval(()=>{const c=dt("#hTm");c?c.textContent=Ko():clearInterval(ft.hT)},1e3)}function Xp(){const r=ft.st,t=r.pass;return Array.from({length:t.lv},(e,n)=>n+1).some(e=>!t.f.includes(e)||t.prem&&!t.p.includes(e))||!r.shop.bought.includes("free")}async function hs(r){try{on("medium");const t=await $t("battle/start",{mode:r});cl(t.bid,t.b,hl)}catch(t){$e(t)}}async function za(r){try{const t=await $t("battle/get",{bid:r,seq:-9});cl(r,t,hl)}catch(t){$e(t),Zh()}}async function hl(r,t){if(await Zh(),r?.mode==="maze"&&ft.st.maze)return Xr();if(!t)return;const e=r?.mode;if(e==="duel")return ph();if(e==="team")return Zo();if(e==="maze")return Xr();hs(e==="boss"&&!ft.st.boss.dead&&ft.st.boss.tries<3?"boss":"quick")}async function Zh(){try{Tn(await $t("state")),ft.tab&&De(ft.tab)}catch{}}function _s(r,t=""){const e=document.createElement("div");e.className="ov "+t,e.innerHTML=`<div class="sh">${r}</div>`,document.body.appendChild(e);const n=()=>{se.to(e,{opacity:0,duration:.18,onComplete:()=>e.remove()})};return e.addEventListener("click",i=>{(i.target===e||i.target.closest("[data-x]"))&&(Ft.tap(),n())}),se.fromTo(e.querySelector(".sh"),{y:40,opacity:0},{y:0,opacity:1,duration:.28,ease:"power3.out"}),e.close=n,e}const qr=(r,t="")=>`<div class="sh-h"><div><h2>${r}</h2>${t?`<p>${t}</p>`:""}</div><button class="x" data-x>×</button></div>`;function Yp(r){if(!r)return"";const t=[];return r.gold&&t.push(`<span>${ii.gold}<b>+${jo(r.gold)}</b></span>`),r.gems&&t.push(`<span>${ii.gems}<b>+${r.gems}</b></span>`),r.energy&&t.push(`<span>${ii.energy}<b>+${r.energy}</b></span>`),r.xp&&t.push(`<span>${ii.xp}<b>+${r.xp}</b></span>`),r.pack&&t.push(`<span class="pk"><img src="${ai("ui/pack_"+r.pack+".webp")}" onerror="this.remove()"><b>${B("p_"+r.pack)}</b></span>`),`<div class="rw">${t.join("")}</div>`}async function jp(){const r=ft.st,t=r.daily.n,e=r.daily.can,n=e?t%7:(t-1+7)%7,i=_s(qr(B("daily"))+`<div class="days">${Ot.daily.map((s,a)=>`<div class="dd${a<n||!e&&a===n?" got":""}${e&&a===n?" now":""}">
      <small>${B("day")} ${a+1}</small>${Yp(s)}</div>`).join("")}</div>
      <button class="btn gold wide" id="bTake" ${e?"":"disabled"}>${B(e?"take":"claimed")}</button>`);dt("#bTake",i).onclick=async()=>{try{const s=await $t("daily");Tn(s.st),Ft.big(),i.close(),s.got?.length?qs(s.got):hn("+"),De(ft.tab)}catch(s){$e(s)}}}async function Kp(){const r=await $t("mail").catch(()=>({rows:[]})),t=n=>{const i=(n||"").split("|");return Ke()==="en"&&i[1]?i[1]:i[0]},e=_s(qr(B("mail"))+(r.rows.length?r.rows.map(n=>`<div class="mail${n.claimed?" done":""}">
      <div><b>${Mn(t(n.title))}</b><p>${Mn(t(n.text))}</p>${Yp(n.att)}</div>
      ${Object.keys(n.att||{}).length?`<button class="btn ${n.claimed?"dim":"gold"}" data-id="${n.id}" ${n.claimed?"disabled":""}>${n.claimed?B("claimed"):B("take")}</button>`:""}
    </div>`).join(""):`<p class="empty">${B("mail_empty")}</p>`));Ne("[data-id]",e).forEach(n=>n.onclick=async()=>{try{const i=await $t("mail/claim",{id:+n.dataset.id});Tn(i.st),Ft.coin(),n.disabled=!0,n.textContent=B("claimed"),n.className="btn dim",i.got?.length&&qs(i.got),De(ft.tab)}catch(i){$e(i)}})}function F1(r,t){const e=`https://t.me/share/url?url=${encodeURIComponent(r)}&text=${encodeURIComponent(t)}`;an?.openTelegramLink?an.openTelegramLink(e):navigator.share?navigator.share({url:r,text:t}).catch(()=>{}):(navigator.clipboard?.writeText(r),hn(B("copied")))}function Zp(){const r=_s(qr(B("settings"))+`
    <div class="set"><span>${B("language")}</span><div class="seg"><button data-l="ru" class="${Ke()==="ru"?"on":""}">Русский</button><button data-l="en" class="${Ke()==="en"?"on":""}">English</button></div></div>
    <div class="set"><span>${B("sound")}</span><div class="seg"><button data-s="1" class="${Mu()?"on":""}">${B("on")}</button><button data-s="0" class="${Mu()?"":"on"}">${B("off")}</button></div></div>
    <div class="set col"><span>${B("promo")}</span><div class="row"><input id="iPromo" maxlength="24" autocomplete="off"><button class="btn gold" id="bPromo">${B("apply")}</button></div></div>
    <p class="ver">v${ft.st.v}</p>`);Ne("[data-l]",r).forEach(t=>t.onclick=async()=>{jf(t.dataset.l),$t("lang",{l:t.dataset.l}).catch(()=>{}),r.close(),nm(),De(ft.tab)}),Ne("[data-s]",r).forEach(t=>t.onclick=()=>{O_(t.dataset.s==="1"),Ne("[data-s]",r).forEach(e=>e.classList.toggle("on",e===t))}),dt("#bPromo",r).onclick=async()=>{try{const t=await $t("promo",{code:dt("#iPromo",r).value});Tn(t.st),Ft.big(),r.close(),t.got?.length?qs(t.got):hn("✓"),De(ft.tab)}catch{hn(B("err"))}}}const O1=[[28,214],[230,448],[460,646],[662,879],[894,1138]],k1=[170,412,614,851,1106],z1=[212,355,503,654,806],wo=["","C","R","E","L"],lc=["","k","b","r","s"],Jd=["rar","cost","name"];function ya(){const r=ft.st,t=r.cards,e=Object.keys(Ot.cards),n=ft.filter,i=(n.q||"").toLowerCase(),s=e.filter(x=>t[x]).length,a=s/Math.max(1,e.length),o=r.deck,l=new Set(r.new||[]),c=x=>e.filter(w=>!x||Ot.cards[w].r===x).length,h=x=>t[x]&&t[x].lv<5&&t[x].n-1>=Ot.up_copies[t[x].lv],d=ft.sortm||"rar",u=x=>"CREL".indexOf(Ot.cards[x].r),m=e.filter(x=>(!n.s||Ot.cards[x].suit===n.s)&&(!n.r||Ot.cards[x].r===n.r)&&(!i||as(x).toLowerCase().includes(i))).sort((x,w)=>!!t[w]-!!t[x]||(d==="cost"?Ot.cards[x].cost-Ot.cards[w].cost||u(x)-u(w):d==="name"?as(x).localeCompare(as(w),"ru"):u(x)-u(w)||Ot.cards[x].cost-Ot.cards[w].cost)),f=(x,w,T,S)=>`left:calc(${x} * var(--u));top:calc(${w} * var(--u));width:calc(${T} * var(--u));height:calc(${S} * var(--u))`,g=265,p=775*a;dt("#main").innerHTML=`<section class="r2"><div class="r2-sc" id="r2sc">
    <div class="r2-top"><img class="r2-bg" src="${_i("coll_top.webp")}" alt="">
      <button class="r2-hit" id="r2Back" style="${f(10,6,92,110)}" aria-label="back"></button>
      <b class="r2-sub" style="${f(400,73,286,34)}">${s} / ${e.length} собрано</b>
      <b class="r2-num" style="${f(786,24,90,36)}">${is(r.gold)}</b>
      <b class="r2-num" style="${f(786,75,90,36)}">${is(r.gems)}</b>
      <b class="r2-num" style="${f(997,75,88,36)}">${r.energy}</b>
      <button class="r2-hit" data-sh="gold" style="${f(735,18,192,48)}"></button>
      <button class="r2-hit" data-sh="gems" style="${f(940,18,192,48)}"></button>
      <button class="r2-hit" data-sh="gems" style="${f(735,70,192,48)}"></button>
      <button class="r2-hit" id="r2En" style="${f(940,70,192,48)}"></button>
      <input class="r2-q" id="iQ" style="${f(105,148,913,56)}" placeholder="Поиск карты, героя или масти..." value="${Mn(n.q||"")}" autocomplete="off" enterkeyhint="search">
      <button class="r2-hit" id="r2Sort2" style="${f(1042,138,84,70)}" aria-label="sort"></button>
      ${O1.map(([x,w],T)=>`<button class="r2-chip" data-fr="${wo[T]}" style="${f(x,236,w-x,80)}">${n.r===wo[T]?`<img src="${_i("chip_a"+T+".webp")}" alt="">`:""}</button>
        <b class="r2-cnt${n.r===wo[T]?" on":""}" style="${f(k1[T]-26,259,52,36)}">${c(wo[T])}</b>`).join("")}
      ${z1.map((x,w)=>`<button class="r2-suit${n.s===lc[w]?" on":""}" data-fs="${lc[w]}" style="${f(x-70,336,140,148)}"><i class="r2-ring"></i>${n.s===lc[w]?`<img src="${_i("suit_l"+w+".webp")}" alt="">`:""}</button>`).join("")}
      <button class="r2-hit" id="r2Sort" style="${f(906,380,220,60)}" aria-label="sort"></button>
      <i class="r2-fill" style="${f(g,512,Math.max(0,p),26)}"></i>
      <img class="r2-die" src="${_i("pdie.webp")}" style="${f(g+p-27,500,54,48)}" alt="">
      <b class="r2-pct" style="${f(1074,508,74,32)}">${Math.round(a*100)}%</b>
    </div>
    <div class="cgrid r2-grid">${m.map(x=>ti(x,{lv:t[x]?.lv,n:t[x]?.n,locked:!t[x],isNew:l.has(x),inDeck:o.includes(x),up:h(x)})).join("")||'<p class="empty">—</p>'}</div>
  </div>
  <div class="r2-bot"><img class="r2-bg" src="${_i("coll_bot.webp")}" alt="">
    <button class="r2-hit" id="bDeckMode" style="${f(312,12,488,72)}"></button>
    <button class="r2-hit" id="r2Deck" style="${f(30,96,200,130)}"></button>
    <button class="r2-hit" style="${f(250,96,200,130)}"></button>
    <button class="r2-hit" id="r2Play" style="${f(474,86,132,140)}"></button>
    <button class="r2-hit" data-nav="shop" style="${f(670,96,200,130)}"></button>
    <button class="r2-hit" data-nav="top" style="${f(890,96,220,130)}"></button>
    ${Xp()?`<i class="r2-dot" style="${f(790,108,26,26)}"></i>`:""}
  </div></section>`;const _=(x,w)=>Ne(x).forEach(T=>T.onclick=S=>{Ft.tap(),on(),w(T,S)});_("#r2Back",()=>De("home")),_("[data-sh]",x=>{ft.stab="shop",De("shop"),x.dataset.sh==="gems"&&setTimeout(()=>dt("#gemsBlock")?.scrollIntoView({behavior:"smooth"}),80)}),_("#r2En",()=>hn(`${B("energy")}: ${r.energy}/${r.emax}`)),_("[data-fr]",x=>{n.r=x.dataset.fr,ya()}),_("[data-fs]",x=>{n.s=x.dataset.fs,ya()}),_("#r2Sort,#r2Sort2",()=>{ft.sortm=Jd[(Jd.indexOf(d)+1)%3],hn({rar:"Сортировка: по редкости",cost:"Сортировка: по стоимости",name:"Сортировка: по имени"}[ft.sortm]),ya()}),_("#bDeckMode,#r2Deck",()=>{ft.ctab="deck",De("cards")}),_("#r2Play",()=>r.active?za(r.active):hs("quick")),_("[data-nav]",x=>De(x.dataset.nav));const v=dt("#iQ");let y;v.oninput=()=>{clearTimeout(y),y=setTimeout(()=>{n.q=v.value;const x=dt("#r2sc").scrollTop;ya(),dt("#r2sc").scrollTop=x;const w=dt("#iQ");w.focus(),w.setSelectionRange(99,99)},250)},Ne(".r2-grid .card[data-c]").forEach(x=>x.onclick=()=>{Ft.tap(),Jh(x.dataset.c)}),l.size&&$t("seen").then(()=>{ft.st.new=[],Ws()}).catch(()=>{})}function Ma(){const r=ft.ctab!=="deck"&&I1();if(dt("#app").classList.toggle("r2on",r),r)return ya();const t=ft.st,e=t.cards,n=Object.keys(Ot.cards),i=n.filter(f=>e[f]).length,s=ft.deckEdit||t.deck,a=ft.filter,o=(a.q||"").toLowerCase(),l=f=>n.filter(g=>!f||Ot.cards[g].r===f).length,c=n.filter(f=>(!a.s||f[0]===a.s)&&(!a.r||Ot.cards[f].r===a.r)&&(!o||as(f).toLowerCase().includes(o))).sort((f,g)=>!!e[g]-!!e[f]||"CREL".indexOf(Ot.cards[f].r)-"CREL".indexOf(Ot.cards[g].r)||Ot.cards[f].cost-Ot.cards[g].cost),h=f=>e[f]&&e[f].lv<5&&e[f].n-1>=Ot.up_copies[e[f].lv],d=new Set(t.new||[]),u=ft.ctab==="deck";dt("#main").innerHTML=`
    <div class="ptitle"><b>${B(u?"deck":"collection_t")}</b><i></i></div>
    <p class="plaque-sub">${u?`${s.length}/12 · ${B("deck_need")}`:`${i} / ${n.length} ${B("collected")}`}</p>
    ${u?`
    <div class="cgrid deck">${s.map(f=>ti(f,{lv:e[f]?.lv,inDeck:!0})).join("")}${Array.from({length:Math.max(0,12-s.length)},()=>'<div class="card empty"></div>').join("")}</div>
    <h3 class="sub">${B("collection")}</h3>
    <div class="cgrid">${n.filter(f=>e[f]&&!s.includes(f)).map(f=>ti(f,{lv:e[f].lv,n:e[f].n})).join("")}</div>
    <div class="dock"><button class="btn dim" id="bBack">${B("back")}</button><button class="btn gold" id="bSaveDeck" ${ft.deckEdit&&s.length===12?"":"disabled"}>${B("save_deck")}</button></div>`:`
    <label class="search"><i></i><input id="iQ" placeholder="${B("search_ph")}" value="${Mn(a.q||"")}" autocomplete="off"></label>
    <div class="chips">${["","C","R","E","L"].map(f=>`<button data-fr="${f}" class="r${f} ${a.r===f?"on":""}"><i></i>${B(f?"r_"+f:"all")}<em>${l(f)}</em></button>`).join("")}</div>
    <div class="suits"><span>${B("suits")}:</span>${["","k","b","r","s"].map(f=>`<button data-fs="${f}" class="sb${a.s===f?" on":""}"><img src="${Ge("suit_"+(f||"all")+".png")}"><small>${B(f?"s_"+f:"all")}</small></button>`).join("")}</div>
    <div class="prog"><span>${B("progress_c")}</span><div class="pbar"><i style="width:${i/n.length*100}%"></i><span class="pb-die" style="left:calc(${i/n.length*100}% - 12px)"></span></div><b>${Math.round(i/n.length*100)}%</b></div>
    <div class="cgrid">${c.map(f=>ti(f,{lv:e[f]?.lv,n:e[f]?.n,locked:!e[f],isNew:d.has(f),inDeck:s.includes(f),up:h(f)})).join("")||'<p class="empty">—</p>'}</div>
    <div class="dock"><button class="imgbtn deckbtn" id="bDeckMode"><img src="${Ge("btn_deck"+(Ke()==="ru"?"_ru":"")+".png")}">${Ke()==="ru"?"":`<b>${B("make_deck")}</b>`}</button></div>`}`,Ne("[data-fs]").forEach(f=>f.onclick=()=>{a.s=f.dataset.fs,Ft.tap(),Ma()}),Ne("[data-fr]").forEach(f=>f.onclick=()=>{a.r=f.dataset.fr,Ft.tap(),Ma()});const m=dt("#iQ");if(m){let f;m.oninput=()=>{clearTimeout(f),f=setTimeout(()=>{a.q=m.value,Ma();const g=dt("#iQ");g.focus(),g.setSelectionRange(99,99)},250)}}Ne(".cgrid .card[data-c]").forEach(f=>f.onclick=()=>{Ft.tap(),Jh(f.dataset.c)}),dt("#bDeckMode")&&(dt("#bDeckMode").onclick=()=>{ft.ctab="deck",Ft.tap(),De("cards")}),dt("#bBack")&&(dt("#bBack").onclick=()=>{ft.ctab="col",ft.deckEdit=null,De("cards")}),dt("#bSaveDeck")&&(dt("#bSaveDeck").onclick=async()=>{try{Tn(await $t("deck",{deck:ft.deckEdit})),ft.deckEdit=null,Ft.build(),hn("✓"),Ma()}catch(f){$e(f)}}),d.size&&!u&&$t("seen").then(()=>{ft.st.new=[],Ws()}).catch(()=>{})}function Jh(r){const t=ft.st,e=t.cards[r],n=ft.deckEdit||t.deck,i=n.includes(r),s=e?.lv||1,a=e&&s<5?Ot.up_copies[s]:0,o=e&&s<5?Ot.up_gold[s]:0,l=_s(`<button class="x float" data-x>×</button><div class="cd">${ti(r,{lv:s,locked:!e})}</div>
    ${e?`
    <div class="cd-lv"><span>${B("level")} ${s}/5</span>${s<5?`<div class="pbar"><i style="width:${Math.min(100,(e.n-1)/a*100)}%"></i></div><small>${B("copies")}: ${e.n-1}/${a}</small>`:`<small>${B("max_lv")}</small>`}</div>
    ${s<5?`<div class="cd-next"><small>${B("level")} ${s+1}:</small> ${nl(r,s+1).map(([c,h])=>B("e_"+c,{n:h})).join(". ")}</div>`:""}
    <div class="cd-act">
      ${s<5?`<button class="btn gold" id="bUp" ${e.n-1>=a&&t.gold>=o?"":"disabled"}>${B("upgrade")} · ${ii.gold}${o}</button>`:""}
      <button class="btn ${i?"dim":"blue"}" id="bDeck">${B(i?"remove_deck":"add_deck")}</button>
      <button class="btn dim" id="bAva">${B("make_ava")}</button>
    </div>`:`<p class="empty">${B("locked")}</p>`}`,"cardsheet");e&&(dt("#bUp")&&(dt("#bUp").onclick=async()=>{try{Tn(await $t("upgrade",{c:r})),Ft.big(),on("heavy"),l.close(),De("cards"),setTimeout(()=>Jh(r),200)}catch(c){$e(c)}}),dt("#bDeck").onclick=()=>{const c=(ft.deckEdit||t.deck).slice();if(i)c.splice(c.indexOf(r),1);else{if(c.length>=12)return hn(B("deck_full"));c.push(r)}ft.deckEdit=c,l.close(),De("cards")},dt("#bAva").onclick=async()=>{try{Tn(await $t("ava",{c:r})),l.close(),hn("✓")}catch(c){$e(c)}})}const B1={C:"got_c",R:"got_r",E:"got_e",L:"got_l"};function qs(r,t){if(!r?.length)return;if(Ke()==="ru")return q1(r,t);const e=r.map((l,c)=>[l,c]).sort((l,c)=>"CREL".indexOf(Ot.cards[l[0]].r)-"CREL".indexOf(Ot.cards[c[0]].r)).map(l=>l[0]),n=document.createElement("div");n.className="packov",n.innerHTML=`<div class="pk-rays"></div><div class="pk-top"><div class="plaque"><span>${B("pack_open")}</span></div></div>
    <div class="pk-stage">
      ${t?`<button class="pk-box" id="pkBox">${Ke()==="ru"?`<img class="pack-art fate" src="${Ge("pack_fate.png")}">`:Y1(t)}<small>${B("tap_open")}</small></button>`:""}
      <div class="pk-reveal" id="pkRev"></div>
    </div>
    <div class="pk-bot" id="pkBot" style="opacity:0"><button class="imgbtn takeall" id="pkAll"><img src="${Ge("btn_takeall"+(Ke()==="ru"?"_ru":"")+".png")}">${Ke()==="ru"?"":`<b class="ib-d">${B("take_all")}</b>`}</button>
      <p class="pk-n">✓ ${B("cards_added",{n:r.length})}</p><p class="pk-pg" id="pkPg"></p></div>`,document.body.appendChild(n);let i=-1;const s=()=>{if(i++,i>=e.length)return a();const l=e[i],c=Ot.cards[l].r,h=ft.st.cards[l],d=Ot.odds?.[c];dt("#pkRev",n).innerHTML=`<h2 class="pk-h r-${c}">${B(B1[c])}</h2><p class="pk-sub">${B("r_"+c)}${d?` · ${B("chance")} ${d}%`:""}</p>
      <div class="pk-fan">${e.length>1?'<i class="fb l"></i><i class="fb r"></i>':""}<div class="pk-card r-${c}">${ti(l,{lv:h?.lv,isNew:h?.n===1})}</div></div>`,dt("#pkPg",n).innerHTML=`${i+1} / ${e.length}${e.length>1?` · ${B("tap_next")}`:""}`,n.className="packov rr-"+c,se.fromTo(dt(".pk-card",n),{rotationY:180,scale:.6,opacity:0},{rotationY:0,scale:1,opacity:1,duration:.6,ease:"back.out(1.4)"}),se.fromTo(dt(".pk-h",n),{scale:1.6,opacity:0},{scale:1,opacity:1,duration:.45,delay:.15,ease:"back.out(2)"}),c==="E"||c==="L"?(Ft.big(),on("heavy")):Ft.hop()},a=()=>{se.to(n,{opacity:0,duration:.2,onComplete:()=>n.remove()}),Ws()},o=()=>{se.to("#pkBot",{opacity:1,duration:.3}),s()};if(dt("#pkRev",n).onclick=()=>s(),dt("#pkAll",n).onclick=a,t){const l=dt("#pkBox",n);se.fromTo(l,{scale:.6,opacity:0},{scale:1,opacity:1,duration:.5,ease:"back.out(1.7)"}),se.to(dt(".pack-art",l),{rotation:2.5,yoyo:!0,repeat:-1,duration:.14,ease:"sine.inOut",delay:.5}),l.onclick=()=>{Ft.boom(),on("heavy"),se.to(l,{scale:1.5,opacity:0,duration:.35,onComplete:()=>{l.remove(),o()}})}}else o()}const V1=[395,483,577,669,758],H1=["dmg","pierce","aoe","exec","atkplus","poison","poisonall","weak"],G1=["arm","heal","teamarm","life","cleanse"],$1=["mana","draw","dice","reroll","fate","boost"],W1=(r,t,e,n)=>{const i=r%10,s=r%100;return i===1&&s!==11?t:i>=2&&i<=4&&(s<10||s>=20)?e:n};function q1(r,t){const e=ft.st,n=r.length,i=Object.keys(Ot.cards),s=r.map((g,p)=>[g,p]).sort((g,p)=>"CREL".indexOf(Ot.cards[p[0]].r)-"CREL".indexOf(Ot.cards[g[0]].r)||g[1]-p[1]).map(g=>g[0]),a=g=>`/art/r/${g}?v=${Yr}`,o=(g,p,_,v)=>`left:calc(${g} * var(--u));top:calc(${p} * var(--u));width:calc(${_} * var(--u));height:calc(${v} * var(--u))`,l=document.createElement("div");l.className="pk3";const c=n>5?Math.min(88,380/(n-1)):0,h=g=>n<=5?V1[g+Math.floor((5-n)/2)]+((5-n)%2?44:0):577-(n-1)*c/2+g*c,d=t&&{small:"Малый пак",big:"Большой пак",epic:"Эпический пак",legend:"Легендарный пак"}[t]||"";l.innerHTML=`<div class="pk3-s"><img class="pk3-bg" src="${a("pk_bg.webp")}" alt="">
    <b class="pk3-num" style="${o(590,30,116,36)}">${is(e.gold)}</b>
    <b class="pk3-num" style="${o(790,30,82,36)}">${is(e.gems)}</b>
    <b class="pk3-num" style="${o(990,30,74,36)}">${e.energy}</b>
    <h2 class="pk3-h" id="pk3H" style="${o(150,250,852,92)}"></h2>
    <p class="pk3-pill" id="pk3Pill" style="${o(352,336,372,36)}"></p>
    <div class="pk3-card" id="pk3Card" style="${o(300,386,556,880)}"></div>
    <p class="pk3-pack" style="${o(395,1606,270,40)}">${d?`${d.toUpperCase()} • ×${n}`:`×${n}`}</p>
    <button class="pk3-hit" id="pk3All" style="${o(236,1686,680,104)}" aria-label="${B("take_all")}"></button>
    <p class="pk3-added" style="${o(280,1826,592,34)}"><i>✓</i>${n} ${W1(n,"карта","карты","карт")} ${n===1?"добавлена":"добавлено"} в коллекцию</p>
    <div class="pk3-dots">${s.map((g,p)=>`<i class="pk3-d" style="left:calc(${h(p)} * var(--u))"></i>`).join("")}</div>
    <p class="pk3-pg" id="pk3Pg" style="${o(500,1926,152,30)}"></p>
  </div>`,document.body.appendChild(l);let u=-1;const m=()=>{if(u++,u>=s.length)return f();const g=s[u],p=Ot.cards[g],_=p.r,v=e.cards[g],y=v?.lv||1,x=Ot.odds?.[_],w=nl(g,y),T=F=>w.filter(([P])=>F.includes(P)).reduce((P,[,U])=>P+(+U||0),0),S=[T(H1),T(G1),T($1)],R=i.indexOf(g)+1,M=v?.n===1,b=dt("#pk3H",l);b.className="pk3-h r-"+_,b.textContent=B("got_"+_.toLowerCase()),dt("#pk3Pill",l).textContent=`${B("r_"+_).toUpperCase()}${x?` • ШАНС ${x}%`:""}`;const L=dt("#pk3Card",l);L.className="pk3-card r-"+_,L.innerHTML=`<div class="pk3-art"><img src="${ai("cards/"+g+".webp")}" alt="" onerror="this.remove()"></div>
      <img class="pk3-fr" src="${a("pk_frame.webp")}" alt="">
      <b class="pk3-rib">${B("r_"+_).toUpperCase()}</b>
      <b class="pk3-cost">${p.cost}</b>
      <b class="pk3-new">${M?"НОВАЯ":"×"+(v?.n||1)}</b>
      <b class="pk3-name" style="--fs:${Math.min(46,Math.floor(600/Math.max(1,as(g).length)))}">${as(g)}</b>
      <p class="pk3-type">${R_(p.suit)}<span>${B("s_"+p.suit).toUpperCase()} • УРОВЕНЬ ${y}</span></p>
      ${S.map((F,P)=>`<b class="pk3-sv" style="left:calc(${[448,602,758][P]-300} * var(--u))">${F}</b><i class="pk3-bar b${P}" style="left:calc(${[390,544,699][P]-300} * var(--u));width:calc(${[94,96,100][P]} * var(--u))"><i style="width:${Math.min(100,F/12*100)}%"></i></i>`).join("")}
      <b class="pk3-ab">Эффект карты</b>
      <p class="pk3-desc">${Zf(g,y)||"—"}</p>
      <div class="pk3-stars">${[0,1,2,3,4].map(F=>`<img src="${a("pk_star.webp")}" class="${F<y?"on":""}" alt="">`).join("")}</div>
      <b class="pk3-no">№ ${String(R).padStart(3,"0")}/${i.length}</b>`,Ne(".pk3-d",l).forEach((F,P)=>F.classList.toggle("on",P===u)),dt("#pk3Pg",l).textContent=`${u+1} / ${n}`,se.fromTo(L,{scale:.55,y:60,opacity:0,rotation:-4},{scale:1,y:0,opacity:1,rotation:0,duration:.55,ease:"back.out(1.5)"}),se.fromTo([b,dt("#pk3Pill",l)],{scale:1.5,opacity:0},{scale:1,opacity:1,duration:.4,delay:.12,ease:"back.out(2)",stagger:.06}),_==="E"||_==="L"?(Ft.big(),on("heavy")):Ft.hop()},f=()=>{se.to(l,{opacity:0,duration:.2,onComplete:()=>l.remove()}),Ws()};dt("#pk3All",l).onclick=g=>{g.stopPropagation(),Ft.tap(),f()},l.onclick=()=>m(),se.fromTo(l,{opacity:0},{opacity:1,duration:.25}),Ft.boom(),on("heavy"),m()}const X1={small:"k8",big:"r10",epic:"s11",legend:"k12"};function Y1(r){return`<span class="pack-art p-${r}"><i class="pa-b"></i><i class="pa-b b2"></i><span class="pa-f"><img src="${ai("cards/"+X1[r]+".webp")}" onerror="this.remove()"><b>${B("p_"+r)}</b><i class="pa-d"></i></span></span>`}function Jp(){ft.st.shop,dt("#main").innerHTML=`<div class="seg big top-tabs"><button data-st="pass" class="${ft.stab==="pass"?"on":""}"><i class="ti ti-pass"></i>${B("pass_title")}</button><button data-st="shop" class="${ft.stab==="shop"?"on":""}"><i class="ti ti-shop"></i>${B("shop")}</button></div><div id="stBody"></div>`,Ne("[data-st]").forEach(t=>t.onclick=()=>{ft.stab=t.dataset.st,Ft.tap(),Jp()}),ft.stab==="pass"?tm():fh()}function fh(){const r=ft.st,t=r.shop,e=dt("#stBody"),n=s=>{const a=t.bought.includes(s.k),o=s.card?`<div class="of-card">${ti(s.card,{lv:r.cards[s.card]?.lv})}<em>×${s.n}</em></div>`:s.energy?`<div class="of-ico"><i class="ico en xl"></i><b>+${s.energy}</b></div>`:`<div class="of-ico"><i class="ico chest xl"></i><b>+${s.gold}</b></div>`,l=s.cur==="free"?B("free"):`${s.cur==="gold"?ii.gold:ii.gems}${s.price}`;return`<button class="offer${a?" done":""}${s.cur==="free"?" free":""}" data-of="${s.k}" ${a?"disabled":""}>${o}<span class="pr">${a?B("bought"):l}</span></button>`},i={small:"",big:"tag_hit",epic:"tag_epic",legend:"tag_best"};e.innerHTML=`
    <div class="sec-h"><i class="ico chest"></i><span>${B("packs")}</span></div>
    <div class="packs">${Object.entries(Ot.packs).map(([s,a])=>`<button class="pack p-${s}" data-p="${s}">${i[s]?`<em class="ptag">${B(i[s])}</em>`:""}
      <img class="pk-img2" src="${Ge("pack_"+s+".png")}"><span class="pk-tx"><b>${B("p_"+s)}</b><small>${B("p_"+s+"_d")}</small><span class="pr ${a.cur}">${a.cur==="gold"?ii.gold:ii.gems}${a.price}</span></span></button>`).join("")}</div>
    <div class="sec-h"><i class="ico clock"></i><span>${B("daily_offers")}</span><em><i class="ico clock"></i><b id="shT">${Ko()}</b></em></div>
    <div class="offers">${t.offers.map(n).join("")}</div>
    <div class="sec-h" id="gemsBlock"><i class="ico gem"></i><span>${B("gems_for_stars")}</span></div>
    <div class="gemsrow">${Object.entries(Ot.stars).filter(([s])=>s!=="pass").map(([s,a])=>`<button class="gpack${a.best?" best":""}" data-sk="${s}">
      ${a.best?`<em>${B("best")}</em>`:""}<i class="ico gem xl g${s}"></i><b>${a.gems}</b><span class="pr"><i class="ico star"></i>${a.stars}</span></button>`).join("")}</div>`,clearInterval(ft.shT),ft.shT=setInterval(()=>{const s=dt("#shT");s?s.textContent=Ko():clearInterval(ft.shT)},1e3),Ne("[data-p]").forEach(s=>s.onclick=async()=>{const a=s.dataset.p,o=Ot.packs[a];if(r[o.cur]<o.price)return hn(B("no_money"));try{const l=await $t("pack",{p:a});Tn(l.st),qs(l.got,a),fh()}catch(l){$e(l)}}),Ne("[data-of]").forEach(s=>s.onclick=async()=>{try{const a=await $t("shop",{k:s.dataset.of});Tn(a.st),Ft.coin(),a.got?.length&&qs(a.got),fh()}catch(a){$e(a)}}),Ne("[data-sk]").forEach(s=>s.onclick=()=>Qp(s.dataset.sk))}async function Qp(r){if(!an?.initData)return hn(B("guest_buy"));try{const t=await $t("buy",{item:r});an.openInvoice(t.url,async e=>{if(e==="paid"){Ft.big();for(let n=0;n<6;n++)await new Promise(i=>setTimeout(i,1200)),await Zh()}})}catch(t){$e(t)}}function tm(){const r=ft.st,t=r.pass,e=Ot.pass,n=dt("#stBody"),i=Ke()==="ru",s=t.lv>=e.lv?e.xp:t.xp-t.lv*e.xp,a=u=>u.pack?`<img class="pi-pack" src="${Ge("pack_"+u.pack+".png")}">`:u.gems?`<img src="${Ge("gem_on.png")}">`:`<img src="${Ge("rw_gold.png")}">`,o=u=>u.pack?B("p_"+u.pack):u.gems?`${u.gems} ${B("gems").toLowerCase()}`:`${jo(u.gold)} ${B("gold").toLowerCase()}`,l=(u,m,f)=>{const g=(f?t.p:t.f).includes(m),p=m<=t.lv,_=f&&!t.prem,v=p&&!g&&!_;return Math.max(1,t.lv),`<button class="pc${g?" got":""}${v?" can":""}${_?" lock":""}${f?" prem":""}" data-lv="${m}" data-pr="${f?1:0}" ${v?"":"disabled"}>
      <span class="pc-i">${a(u)}</span><b>${o(u)}</b>${g?'<i class="ck"></i>':_?'<i class="lk"></i>':""}${v?`<em>${B("claim")}</em>`:""}</button>`},c=Math.max(1,Math.ceil((new Date(Date.UTC(new Date().getUTCFullYear(),new Date().getUTCMonth()+1,1))-Date.now())/864e5));n.innerHTML=`
    <section class="season2"><img src="${Ge("season_banner.webp")}"><span class="sz-chip"><i class="ico clock"></i>${B("days_left",{n:c})}</span></section>
    <div class="pl-row"><span>${B("pass_level")}:</span><b class="pl-n">${t.lv}</b><div class="pbar"><i style="width:${s/e.xp*100}%"></i><span>${t.lv>=e.lv?"MAX":`${s} / ${e.xp} XP`}</span></div></div>
    <div class="ptrack2">
      <div class="pt-lbls"><span class="lb"><img src="${Ge("lbl_free_ru.png")}">${i?"":`<b>${B("pass_free")}</b>`}</span><span class="lb"><img src="${Ge("lbl_prem_ru.png")}">${i?"":`<b>${B("pass_prem")}</b>`}</span></div>
      <div class="pt-scroll">${e.f.map((u,m)=>`<div class="pt-col${m+1<=t.lv?" reached":""}${m+1===Math.max(1,t.lv)?" here":""}"><span class="pt-n"><b>${m+1}</b></span>${l(u,m+1,0)}${l(e.p[m],m+1,1)}</div>`).join("")}</div>
    </div>
    ${t.prem?`<div class="prem-on"><i class="ico crown"></i>${B("prem_active")}</div>`:`<button class="prem2" id="bPrem"><img src="${Ge("prem_icon.png")}"><span class="grow"><b>${B("prem_title")}</b><small>${B("prem_d")}</small></span><span class="btn gold sm">${B("activate")} <i class="ico star"></i>${Ot.stars.pass.stars}</span></button>`}`,dt("#bPrem")&&(dt("#bPrem").onclick=()=>Qp("pass")),Ne(".pc[data-lv]").forEach(u=>u.onclick=async()=>{try{const m=await $t("pass/claim",{lv:+u.dataset.lv,prem:+u.dataset.pr});Tn(m.st),Ft.coin(),m.got?.length&&qs(m.got,m.rw.pack),tm()}catch(m){$e(m)}});const h=dt(".pt-scroll"),d=dt(".pc.can")||dt(".pt-col.here");h&&d&&t.lv>2&&(h.scrollLeft=Math.max(0,(d.closest(".pt-col")||d).offsetLeft-60))}let Eo="all";async function em(){const r=ft.st,t=r.wins+r.losses?Math.round(r.wins/(r.wins+r.losses)*100):0;dt("#main").innerHTML=`<div class="ptitle"><b>${B("profile")}</b><i></i></div>
    <div class="prof2"><span class="h-ava big"><img class="h-pic" src="${Fi(r.ava)}" onerror="this.remove()"><img class="h-frame" src="${Ge("avaframe.png")}"></span>
      <div class="grow"><b>${Mn(r.name)}</b><small><i class="rk rk${r.rank}"></i>${Zd(r.rank)} · ${r.rating}</small></div></div>
    <div class="pact"><button id="pMail">${B("mail")}${r.mail?`<em>${r.mail}</em>`:""}</button><button id="pDaily">${B("daily")}${r.daily.can?'<i class="rdot"></i>':""}</button><button id="pMaze">${B("maze")}</button><button id="bSet2">${B("settings")}</button></div>
    <div class="stats"><div><b>${r.lvl}</b><small>${B("level")}</small></div><div><b>${r.wins}</b><small>${B("victory")}</small></div><div><b>${t}%</b><small>WR</small></div><div><b>${Object.keys(r.cards).length}/45</b><small>${B("cards")}</small></div></div>
    <div class="ptitle sm"><b>${B("top")}</b><i></i></div><div class="seg big"><button data-sc="all" class="${Eo==="all"?"on":""}">${B("world")}</button><button data-sc="friends" class="${Eo==="friends"?"on":""}">${B("friends")}</button></div><div id="tl" class="tl"><div class="spin"></div></div>`,Ne("[data-sc]").forEach(n=>n.onclick=()=>{Eo=n.dataset.sc,em()}),dt("#bSet2").onclick=Zp,dt("#pMail").onclick=Kp,dt("#pDaily").onclick=jp,dt("#pMaze").onclick=()=>Xr();const e=await $t("top",{scope:Eo}).catch(()=>({rows:[],pos:0}));ft.tab==="top"&&(dt("#tl").innerHTML=`<div class="mypos"><span>${B("you")}</span><b>${e.pos} ${B("place")}</b><span><i class="rk rk${ft.st.rank}"></i>${ft.st.rating}</span></div>`+(e.rows.length?e.rows.map((n,i)=>`<div class="lrow${n.id===ft.st.uid?" me":""}"><span class="pos pz${i+1}">${i+1}</span>
      <span class="ava sm"><img src="${Fi(n.ava)}" onerror="this.remove()"><em>${n.lvl}</em></span>
      <span class="grow"><b>${Mn(n.name)}</b><small><i class="rk rk${n.rank}"></i>${Zd(n.rank)}</small></span><span class="rt">${n.rating}</span></div>`).join(""):`<p class="empty">${B("no_friends")}</p>`))}async function ph(){if(ft.st.energy<Ot.modes.duel.energy)return hn(B("no_energy"));let r=!1;const t=_s(`<div class="search-mm"><div class="ring"><span class="ava lg"><img src="${Fi(ft.st.ava)}" onerror="this.remove()"></span><i></i><i></i></div>
    <h2>${B("searching")}</h2><p>${B("searching_d")}</p><b id="sLeft">15</b><button class="btn dim wide" id="sCancel">${B("cancel")}</button></div>`,"searchov");t.querySelector(".sh").addEventListener("click",e=>e.stopPropagation()),dt("#sCancel",t).onclick=()=>{r=!0,$t("mm/cancel").catch(()=>{}),t.close()};try{let e=await $t("mm/join");for(;!r&&!e.bid;){if(await new Promise(i=>setTimeout(i,1e3)),r)return;e=await $t("mm/poll"),e.gone&&(e=await $t("mm/join")),e.left!=null&&dt("#sLeft",t)&&(dt("#sLeft",t).textContent=Math.max(0,e.left))}if(r)return;Ft.big(),on("heavy"),dt("h2",t).textContent=B("found");const n=await $t("battle/get",{bid:e.bid,seq:-9});setTimeout(()=>{t.remove(),cl(e.bid,n,hl)},600)}catch(e){t.close(),$e(e)}}async function Zo(r){let t;try{t=r?await $t("room/join",{code:r}):await $t("room/create")}catch(o){return $e(o)}let e=!0;const n=_s(qr(B("team"),B("vs_pair"))+'<div id="rmBody"></div>',"roomov"),i=()=>t.host.id===ft.st.uid,s=()=>{const o=(l,c)=>`<div class="rslot${l?" on":""}"><span class="ava lg">${l?`<b>${Mn(l.name?.[0]||"?")}</b>`:'<i class="dots"></i>'}</span><b>${l?Mn(l.name):B("waiting_friend")}</b><small>${c}</small></div>`;dt("#rmBody",n).innerHTML=`<div class="rslots">${o(t.host,B("host"))}<span class="vs">+</span>${o(t.guest,B("guest"))}</div>
      <div class="rcode"><small>${B("code")}</small><b>${t.code}</b></div>
      ${i()?`<p class="hint">${B("room_d")}</p><div class="invite"><button class="btn blue" id="rShare">${B("share")}</button>
        <button class="btn gold" id="rStart" ${t.guest?"":"disabled"}>${B("start")} · ${ii.energy}${Ot.modes.team.energy}</button></div>`:`<p class="hint">${B("waiting_host")}</p>`}`,dt("#rShare",n)&&(dt("#rShare",n).onclick=()=>F1(t.link||t.url,`${B("team")} — ${B("code")} ${t.code}`)),dt("#rStart",n)&&(dt("#rStart",n).onclick=async()=>{try{t=await $t("room/start",{code:t.code})}catch(l){$e(l)}})};s();const a=n.close;for(n.close=()=>{e=!1,t.bid||$t("room/leave",{code:t.code}).catch(()=>{}),a()},n.addEventListener("click",o=>{(o.target===n||o.target.closest("[data-x]"))&&(e=!1)});e&&document.body.contains(n);){if(await new Promise(o=>setTimeout(o,1200)),!e){$t("room/leave",{code:t.code}).catch(()=>{});break}try{const o=await $t("room/poll",{code:t.code});if(o.gone){n.close();break}const l=!!o.guest!=!!t.guest;if(t=o,l&&(Ft.hop(),s()),o.bid){e=!1;const c=await $t("battle/get",{bid:o.bid,seq:-9});n.remove(),cl(o.bid,c,hl);break}}catch{}}}async function Xr(){const r=ft.st,t=r.maze;if(!t){const i=_s(qr(B("maze"),B("maze_d"))+`<div class="maze-intro"><div class="mz-path">${Array.from({length:6},(s,a)=>`<i class="${a===5?"boss":""}"></i>`).join("<s></s>")}</div>
      <button class="btn gold wide" id="mzGo">${B("maze_start")} · ${ii.energy}${Ot.modes.maze.energy}</button></div>`);dt("#mzGo",i).onclick=async()=>{try{Tn(await $t("maze/start")),i.close(),Xr()}catch(s){$e(s)}};return}const e=i=>B("g_"+i.k,{n:i.n}),n=_s(qr(B("maze"),B("maze_step",{n:t.step+1}))+`
    <div class="mz-path">${Array.from({length:6},(i,s)=>`<i class="${s<t.step?"done":s===t.step?"now":""}${s===5?" boss":""}"></i>`).join("<s></s>")}</div>
    <div class="mz-hp"><span>${B("hp")}</span><div class="hpbar"><i style="width:${t.hp/t.mx*100}%"></i></div><b>${t.hp}/${t.mx}</b></div>
    ${t.pick?`<h3 class="sub">${B("maze_pick")}</h3><div class="gifts">${t.pick.map(i=>`<button class="gift g-${i.k}" data-g="${i.k}"><i></i><b>${e(i)}</b></button>`).join("")}</div>`:`<button class="btn gold wide" id="mzNext">${B("maze_go")}</button>`}
    <button class="btn dim wide" id="mzQuit">${B("maze_quit")}</button>`);Ne("[data-g]",n).forEach(i=>i.onclick=async()=>{try{Tn(await $t("maze/pick",{k:i.dataset.g})),Ft.coin(),n.remove(),Xr()}catch(s){$e(s)}}),dt("#mzNext",n)&&(dt("#mzNext",n).onclick=()=>{n.remove(),hs("maze")}),dt("#mzQuit",n).onclick=async()=>{try{Tn(await $t("maze/quit")),n.close(),De("home")}catch(i){$e(i)}}}function nm(){const r=(t,e)=>`<button class="n3 n3-${t}" data-t="${t}"><span>${B(e)}</span><i class="dot"></i></button>`;dt("#tabs").innerHTML=`<img class="n3-bg" src="${Sr("navbar.webp")}">`+r("home","home")+r("cards","collection")+'<button class="n3-play" id="tPlay"></button>'+r("shop","shop")+r("top","profile"),Ne("#tabs [data-t]").forEach(t=>t.onclick=()=>{Ft.tap(),on(),t.dataset.t==="cards"&&(ft.ctab="col"),De(t.dataset.t)}),dt("#tPlay").onclick=()=>{Ft.tap(),ft.st?.active?za(ft.st.active):hs("quick")},document.title="Dreadroll"}async function j1(){if(an){an.ready(),an.expand();try{an.setHeaderColor("#0b090d"),an.setBackgroundColor("#0b090d"),an.disableVerticalSwipes?.()}catch{}}A_();const r=await Kh("/api/content",{cache:"no-store"},8,[500,502,503,504]).then(i=>i.json());Object.assign(Ot,r);const t=Kd.get("ref")||(So.startsWith("ref_")?So.slice(4):""),e=Kd.get("room")||(So.startsWith("room_")?So.slice(5):"");if(!an?.initData)try{localStorage.getItem("ks_g")||await dh()}catch{await dh()}const n=await $t("state",{ref:t},!0);n.ul&&jf(n.ul),ft.st=n,nm(),Ws(),De("home"),dt("#boot").classList.add("gone"),setTimeout(()=>dt("#boot")?.remove(),600),e?Zo(e):n.active&&za(n.active),setInterval(()=>{!document.hidden&&!document.querySelector(".battle")&&$t("state").then(i=>{ft.st=i,Ws()}).catch(()=>{})},6e4),window.__ks={S:ft,go:De,api:$t,startBattle:hs,showCards:qs,openRoom:Zo}}j1().catch(r=>{console.error(r),window.__E?.unshift((r?.code?r.code+": ":"")+(r?.message||r)),window.__diag?window.__diag(r?.code==="bad initData"||r?.code==="expired"?"вход через Telegram не прошёл проверку":"ошибка запуска"):dt("#boot").innerHTML=`<p>${B("err")}</p><button onclick="location.reload()">↻</button>`});
