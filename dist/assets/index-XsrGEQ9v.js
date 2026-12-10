(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();function yi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function bd(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var Sn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Kr={duration:.5,overwrite:!1,delay:0},zc,ke,ye,Un=1e8,ce=1/Un,Dl=Math.PI*2,Ap=Dl/4,Cp=0,Sd=Math.sqrt,Rp=Math.cos,Pp=Math.sin,Be=function(t){return typeof t=="string"},Te=function(t){return typeof t=="function"},Ti=function(t){return typeof t=="number"},Bc=function(t){return typeof t>"u"},ri=function(t){return typeof t=="object"},an=function(t){return t!==!1},kc=function(){return typeof window<"u"},ga=function(t){return Te(t)||Be(t)},Ed=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Xe=Array.isArray,Lp=/random\([^)]+\)/g,Dp=/,\s*/g,Lh=/(?:-?\.?\d|\.)+/gi,wd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Zs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Fo=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Td=/[+-]=-?[.\d]+/,Ip=/[^,'"\[\]\s]+/gi,Np=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Se,Jn,Il,Vc,Tn={},ro={},Ad,Cd=function(t){return(ro=lr(t,Tn))&&un},Hc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Zr=function(t,e){return!e&&console.warn(t)},Rd=function(t,e){return t&&(Tn[t]=e)&&ro&&(ro[t]=e)||Tn},Jr=function(){return 0},Up={suppressEvents:!0,isStart:!0,kill:!1},ja={suppressEvents:!0,kill:!1},Fp={suppressEvents:!0},Gc={},qi=[],Nl={},Pd,vn={},Oo={},Dh=30,Ka=[],Wc="",$c=function(t){var e=t[0],n,i;if(ri(e)||Te(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Ka.length;i--&&!Ka[i].targetTest(e););n=Ka[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Jd(t[i],n)))||t.splice(i,1);return t},ys=function(t){return t._gsap||$c(Fn(t))[0]._gsap},Ld=function(t,e,n){return(n=t[e])&&Te(n)?t[e]():Bc(n)&&t.getAttribute&&t.getAttribute(e)||n},on=function(t,e){return(t=t.split(",")).forEach(e)||t},Ae=function(t){return Math.round(t*1e5)/1e5||0},be=function(t){return Math.round(t*1e7)/1e7||0},nr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Op=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},ao=function(){var t=qi.length,e=qi.slice(0),n,i;for(Nl={},qi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},qc=function(t){return!!(t._initted||t._startAt||t.add)},Dd=function(t,e,n,i){qi.length&&!ke&&ao(),t.render(e,n,!!(ke&&e<0&&qc(t))),qi.length&&!ke&&ao()},Id=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Ip).length<2?e:Be(t)?t.trim():t},Nd=function(t){return t},An=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},zp=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},lr=function(t,e){for(var n in e)t[n]=e[n];return t},Ih=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ri(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},oo=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},$r=function(t){var e=t.parent||Se,n=t.keyframes?zp(Xe(t.keyframes)):An;if(an(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Bp=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Ud=function(t,e,n,i,s){var a=t[i],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},bo=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,a=e._next;s?s._next=a:t[n]===e&&(t[n]=a),a?a._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Ki=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ms=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},kp=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Ul=function(t,e,n,i){return t._startAt&&(ke?t._startAt.revert(ja):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Vp=function r(t){return!t||t._ts&&r(t.parent)},Nh=function(t){return t._repeat?cr(t._tTime,t=t.duration()+t._rDelay)*t:0},cr=function(t,e){var n=Math.floor(t=be(t/e));return t&&n===t?n-1:n},lo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},So=function(t){return t._end=be(t._start+(t._tDur/Math.abs(t._ts||t._rts||ce)||0))},Eo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=be(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),So(t),n._dirty||Ms(n,t)),t},Fd=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=lo(t.rawTime(),e),(!e._dur||ca(0,e.totalDuration(),n)-e._tTime>ce)&&e.render(n,!0)),Ms(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ce}},ti=function(t,e,n,i){return e.parent&&Ki(e),e._start=be((Ti(n)?n:!n&&co(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Se?Dn(t,n,e):t._time)+e._delay),e._end=be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Ud(t,e,"_first","_last",t._sort?"_start":0),co(e)||(t._recent=e),i||Fd(t,e),t._ts<0&&Eo(t,t._tTime),t},Od=function(t,e){return(Tn.ScrollTrigger||Hc("scrollTrigger",e))&&Tn.ScrollTrigger.create(e,t)},zd=function(t,e,n,i,s){if(Yc(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!ke&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Pd!==yn.frame)return qi.push(t),t._lazy=[s,i],1},Hp=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},co=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Gp=function(t,e,n,i){var s=t.ratio,a=e<0||!e&&(!t._start&&Hp(t)&&!(!t._initted&&co(t))||(t._ts<0||t._dp._ts<0)&&!co(t))?0:1,o=t._rDelay,l=0,c,h,d;if(o&&t._repeat&&(l=ca(0,t._tDur,e),h=cr(l,o),t._yoyo&&h&1&&(a=1-a),h!==cr(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||ke||i||t._zTime===ce||!e&&t._zTime){if(!t._initted&&zd(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?ce:0),n||(n=e&&!d),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Ul(t,e,n,!0),t._onUpdate&&!n&&Mn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Mn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Ki(t,1),!n&&!ke&&(Mn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Wp=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},hr=function(t,e,n,i){var s=t._repeat,a=be(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:be(a*(s+1)+t._rDelay*s):a,o>0&&!i&&Eo(t,t._tTime=t._tDur*o),t.parent&&So(t),n||Ms(t.parent,t),t},Uh=function(t){return t instanceof sn?Ms(t):hr(t,t._dur)},$p={_start:0,endTime:Jr,totalDuration:Jr},Dn=function r(t,e,n){var i=t.labels,s=t._recent||$p,a=t.duration()>=Un?s.endTime(!1):t._dur,o,l,c;return Be(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Xe(n)?n[0]:n).totalDuration()),o>1?r(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},qr=function(t,e,n){var i=Ti(e[1]),s=(i?2:1)+(t<2?0:1),a=e[s],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=an(l.vars.inherit)&&l.parent;a.immediateRender=an(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new Pe(e[0],a,e[s+1])},es=function(t,e){return t||t===0?e(t):e},ca=function(t,e,n){return n<t?t:n>e?e:n},qe=function(t,e){return!Be(t)||!(e=Np.exec(t))?"":e[1]},qp=function(t,e,n){return es(n,function(i){return ca(t,e,i)})},Fl=[].slice,Bd=function(t,e){return t&&ri(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ri(t[0]))&&!t.nodeType&&t!==Jn},Xp=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Be(i)&&!e||Bd(i,1)?(s=n).push.apply(s,Fn(i)):n.push(i)})||n},Fn=function(t,e,n){return ye&&!e&&ye.selector?ye.selector(t):Be(t)&&!n&&(Il||!ur())?Fl.call((e||Vc).querySelectorAll(t),0):Xe(t)?Xp(t,n):Bd(t)?Fl.call(t,0):t?[t]:[]},Ol=function(t){return t=Fn(t)[0]||Zr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Fn(e,n.querySelectorAll?n:n===t?Zr("Invalid scope")||Vc.createElement("div"):t)}},kd=function(t){return t.sort(function(){return .5-Math.random()})},Vd=function(t){if(Te(t))return t;var e=ri(t)?t:{each:t},n=bs(e.ease),i=e.from||0,s=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,d=i;return Be(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],d=i[1]),function(u,f,_){var g=(_||e).length,m=a[g],p,v,y,x,T,A,w,R,b;if(!m){if(b=e.grid==="auto"?0:(e.grid||[1,Un])[1],!b){for(w=-Un;w<(w=_[b++].getBoundingClientRect().left)&&b<g;);b<g&&b--}for(m=a[g]=[],p=l?Math.min(b,g)*h-.5:i%b,v=b===Un?0:l?g*d/b-.5:i/b|0,w=0,R=Un,A=0;A<g;A++)y=A%b-p,x=v-(A/b|0),m[A]=T=c?Math.abs(c==="y"?x:y):Sd(y*y+x*x),T>w&&(w=T),T<R&&(R=T);i==="random"&&kd(m),m.max=w-R,m.min=R,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(b>g?g-1:c?c==="y"?g/b:b:Math.max(b,g/b))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=qe(e.amount||e.each)||0,n=n&&g<0?am(n):n}return g=(m[u]-m.min)/m.max||0,be(m.b+(n?n(g):g)*m.v)+m.u}},zl=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=be(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ti(n)?0:qe(n))}},Hd=function(t,e){var n=Xe(t),i,s;return!n&&ri(t)&&(i=n=t.radius||Un,t.values?(t=Fn(t.values),(s=!Ti(t[0]))&&(i*=i)):t=zl(t.increment)),es(e,n?Te(t)?function(a){return s=t(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Un,h=0,d=t.length,u,f;d--;)s?(u=t[d].x-o,f=t[d].y-l,u=u*u+f*f):u=Math.abs(t[d]-o),u<c&&(c=u,h=d);return h=!i||c<=i?t[h]:a,s||h===a||Ti(a)?h:h+qe(a)}:zl(t))},Gd=function(t,e,n,i){return es(Xe(t)?!e:n===!0?!!(n=0):!i,function(){return Xe(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Yp=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,a){return a(s)},i)}},jp=function(t,e){return function(n){return t(parseFloat(n))+(e||qe(n))}},Kp=function(t,e,n){return $d(t,e,0,1,n)},Wd=function(t,e,n){return es(n,function(i){return t[~~e(i)]})},Zp=function r(t,e,n){var i=e-t;return Xe(t)?Wd(t,r(0,t.length),e):es(n,function(s){return(i+(s-t)%i)%i+t})},Jp=function r(t,e,n){var i=e-t,s=i*2;return Xe(t)?Wd(t,r(0,t.length-1),e):es(n,function(a){return a=(s+(a-t)%s)%s||0,t+(a>i?s-a:a)})},Qr=function(t){return t.replace(Lp,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Dp);return Gd(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},$d=function(t,e,n,i,s){var a=e-t,o=i-n;return es(s,function(l){return n+((l-t)/a*o||0)})},Qp=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var a=Be(t),o={},l,c,h,d,u;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(Xe(t)&&!Xe(e)){for(h=[],d=t.length,u=d-2,c=1;c<d;c++)h.push(r(t[c-1],t[c]));d--,s=function(_){_*=d;var g=Math.min(u,~~_);return h[g](_-g)},n=e}else i||(t=lr(Xe(t)?[]:{},t));if(!h){for(l in e)Xc.call(o,t,l,"get",e[l]);s=function(_){return Zc(_,o)||(a?t.p:t)}}}return es(n,s)},Fh=function(t,e,n){var i=t.labels,s=Un,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Mn=function(t,e,n){var i=t.vars,s=i[e],a=ye,o=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&qi.length&&ao(),o&&(ye=o),h=l?s.apply(c,l):s.call(c),ye=a,h},kr=function(t){return Ki(t),t.scrollTrigger&&t.scrollTrigger.kill(!!ke),t.progress()<1&&Mn(t,"onInterrupt"),t},Js,qd=[],Xd=function(t){if(t)if(t=!t.name&&t.default||t,kc()||t.headless){var e=t.name,n=Te(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Jr,render:Zc,add:Xc,kill:_m,modifier:mm,rawVars:0},a={targetTest:0,get:0,getSetter:Kc,aliases:{},register:0};if(ur(),t!==i){if(vn[e])return;An(i,An(oo(t,s),a)),lr(i.prototype,lr(s,oo(t,a))),vn[i.prop=e]=i,t.targetTest&&(Ka.push(i),Gc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Rd(e,i),t.register&&t.register(un,i,ln)}else qd.push(t)},de=255,Vr={aqua:[0,de,de],lime:[0,de,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,de],navy:[0,0,128],white:[de,de,de],olive:[128,128,0],yellow:[de,de,0],orange:[de,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[de,0,0],pink:[de,192,203],cyan:[0,de,de],transparent:[de,de,de,0]},zo=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*de+.5|0},Yd=function(t,e,n){var i=t?Ti(t)?[t>>16,t>>8&de,t&de]:0:Vr.black,s,a,o,l,c,h,d,u,f,_;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Vr[t])i=Vr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&de,i&de,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&de,t&de]}else if(t.substr(0,3)==="hsl"){if(i=_=t.match(Lh),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,s=h*2-a,i.length>3&&(i[3]*=1),i[0]=zo(l+1/3,s,a),i[1]=zo(l,s,a),i[2]=zo(l-1/3,s,a);else if(~t.indexOf("="))return i=t.match(wd),n&&i.length<4&&(i[3]=1),i}else i=t.match(Lh)||Vr.transparent;i=i.map(Number)}return e&&!_&&(s=i[0]/de,a=i[1]/de,o=i[2]/de,d=Math.max(s,a,o),u=Math.min(s,a,o),h=(d+u)/2,d===u?l=c=0:(f=d-u,c=h>.5?f/(2-d-u):f/(d+u),l=d===s?(a-o)/f+(a<o?6:0):d===a?(o-s)/f+2:(s-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},jd=function(t){var e=[],n=[],i=-1;return t.split(Xi).forEach(function(s){var a=s.match(Zs)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},Oh=function(t,e,n){var i="",s=(t+i).match(Xi),a=e?"hsla(":"rgba(",o=0,l,c,h,d;if(!s)return t;if(s=s.map(function(u){return(u=Yd(u,e,1))&&a+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=jd(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Xi,"1").split(Zs),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(Xi),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Xi=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Vr)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),tm=/hsl[a]?\(/,Kd=function(t){var e=t.join(" "),n;if(Xi.lastIndex=0,Xi.test(e))return n=tm.test(e),t[1]=Oh(t[1],n),t[0]=Oh(t[0],n,jd(t[1])),!0},ta,yn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,h,d,u,f,_=function g(m){var p=r()-i,v=m===!0,y,x,T,A;if((p>t||p<0)&&(n+=p-e),i+=p,T=i-n,y=T-a,(y>0||v)&&(A=++d.frame,u=T-d.time*1e3,d.time=T=T/1e3,a+=y+(y>=s?0:s-y),x=1),v||(l=c(g)),x)for(f=0;f<o.length;f++)o[f](T,u,A,m)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return u/(1e3/(m||60))},wake:function(){Ad&&(!Il&&kc()&&(Jn=Il=window,Vc=Jn.document||{},Tn.gsap=un,(Jn.gsapVersions||(Jn.gsapVersions=[])).push(un.version),Cd(ro||Jn.GreenSockGlobals||!Jn.gsap&&Jn||{}),qd.forEach(Xd)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,a-d.time*1e3+1|0)},ta=1,_(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),ta=0,c=Jr},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),a=d.time*1e3+s},add:function(m,p,v){var y=p?function(x,T,A,w){m(x,T,A,w),d.remove(y)}:m;return d.remove(m),o[v?"unshift":"push"](y),ur(),y},remove:function(m,p){~(p=o.indexOf(m))&&o.splice(p,1)&&f>=p&&f--},_listeners:o},d})(),ur=function(){return!ta&&yn.wake()},Jt={},em=/^[\d.\-M][\d.\-,\s]/,nm=/["']/g,im=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(nm,"").trim():+c,i=l.substr(o+1).trim();return e},sm=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},rm=function(t){var e=(t+"").split("("),n=Jt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[im(e[1])]:sm(t).split(",").map(Id)):Jt._CE&&em.test(t)?Jt._CE("",t):n},am=function(t){return function(e){return 1-t(1-e)}},bs=function(t,e){return t&&(Te(t)?t:Jt[t]||rm(t))||e},Rs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},a;return on(t,function(o){Jt[o]=Tn[o]=s,Jt[a=o.toLowerCase()]=n;for(var l in s)Jt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Jt[o+"."+l]=s[l]}),s},Zd=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Bo=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),a=s/Dl*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*Pp((h-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Zd(o);return s=Dl/s,l.config=function(c,h){return r(t,c,h)},l},ko=function r(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Zd(n);return i.config=function(s){return r(t,s)},i};on("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Rs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Jt.Linear.easeNone=Jt.none=Jt.Linear.easeIn;Rs("Elastic",Bo("in"),Bo("out"),Bo());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?r*o*o:o<n?r*Math.pow(o-1.5/t,2)+.75:o<i?r*(o-=2.25/t)*o+.9375:r*Math.pow(o-2.625/t,2)+.984375};Rs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Rs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Rs("Circ",function(r){return-(Sd(1-r*r)-1)});Rs("Sine",function(r){return r===1?1:-Rp(r*Ap)+1});Rs("Back",ko("in"),ko("out"),ko());Jt.SteppedEase=Jt.steps=Tn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,a=1-ce;return function(o){return((i*ca(0,a,o)|0)+s)*n}}};Kr.ease=Jt["quad.out"];on("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Wc+=r+","+r+"Params,"});var Jd=function(t,e){this.id=Cp++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Ld,this.set=e?e.getSetter:Kc},ea=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,hr(this,+e.duration,1,1),this.data=e.data,ye&&(this._ctx=ye,ye.data.push(this)),ta||yn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,hr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ur(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Eo(this,n),!s._dp||s.parent||Fd(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ti(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ce||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Dd(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Nh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Nh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?cr(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ce?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?lo(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ce?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(ca(-Math.abs(this._delay),o,s),i!==!1),So(this),kp(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ur(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==ce,a;if(s)for(this._tTime-=ce,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+ce){s=!1;break}a=a._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=be(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ti(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(an(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?lo(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Fp);var i=ke;return ke=n,qc(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),ke=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Uh(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Uh(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Dn(this,n),an(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,an(i)),this._dur||(this._zTime=-ce),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ce:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ce,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-ce)},t.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Te(n)?n:Nd,l=function(){var h=i.then;i.then=null,s&&s(),Te(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){kr(this)},r})();An(ea.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ce,_prom:0,_ps:!1,_rts:1});var sn=(function(r){bd(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=an(n.sortChildren),Se&&ti(n.parent||Se,yi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Od(yi(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,a){return qr(0,arguments,this),this},e.from=function(i,s,a){return qr(1,arguments,this),this},e.fromTo=function(i,s,a,o){return qr(2,arguments,this),this},e.set=function(i,s,a){return s.duration=0,s.parent=this,$r(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Pe(i,s,Dn(this,a),1),this},e.call=function(i,s,a){return ti(this,Pe.delayedCall(0,i,s),a)},e.staggerTo=function(i,s,a,o,l,c,h){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Pe(i,a,Dn(this,l)),this},e.staggerFrom=function(i,s,a,o,l,c,h){return a.runBackwards=1,$r(a).immediateRender=an(a.immediateRender),this.staggerTo(i,s,a,o,l,c,h)},e.staggerFromTo=function(i,s,a,o,l,c,h,d){return o.startAt=a,$r(o).immediateRender=an(o.immediateRender),this.staggerTo(i,s,o,l,c,h,d)},e.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:be(i),d=this._zTime<0!=i<0&&(this._initted||!c),u,f,_,g,m,p,v,y,x,T,A,w;if(this!==Se&&h>l&&i>=0&&(h=l),h!==this._tTime||a||d){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),u=h,x=this._start,y=this._ts,p=!y,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,a);if(u=be(h%m),h===l?(g=this._repeat,u=c):(T=be(h/m),g=~~T,g&&g===T&&(u=c,g--),u>c&&(u=c)),T=cr(this._tTime,m),!o&&this._tTime&&T!==g&&this._tTime-T*m-this._dur<=0&&(T=g),A&&g&1&&(u=c-u,w=1),g!==T&&!this._lock){var R=A&&T&1,b=R===(A&&g&1);if(g<T&&(R=!R),o=R?0:h%c?c:h,this._lock=1,this.render(o||(w?0:be(g*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&Mn(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,T=g),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,o=R?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Wp(this,be(o),be(u)),v&&(h-=u-(u=v._start))),this._tTime=h,this._time=u,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!s&&!T&&(Mn(this,"onStart"),this._tTime!==h))return this;if(u>=o&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||u>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(u-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(u-f._start)*f._ts,s,a),u!==this._time||!this._ts&&!p){v=0,_&&(h+=this._zTime=-ce);break}}f=_}else{f=this._last;for(var M=i<0?i:u;f;){if(_=f._prev,(f._act||M<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(M-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(M-f._start)*f._ts,s,a||ke&&qc(f)),u!==this._time||!this._ts&&!p){v=0,_&&(h+=this._zTime=M?-ce:ce);break}}f=_}}if(v&&!s&&(this.pause(),v.render(u>=o?0:-ce)._zTime=u>=o?1:-1,this._ts))return this._start=x,So(this),this.render(i,s,a);this._onUpdate&&!s&&Mn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Ki(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(Mn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var a=this;if(Ti(s)||(s=Dn(this,s,i)),!(i instanceof ea)){if(Xe(i))return i.forEach(function(o){return a.add(o,s)}),this;if(Be(i))return this.addLabel(i,s);if(Te(i))i=Pe.delayedCall(0,i);else return this}return this!==i?ti(this,i,s):this},e.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Un);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Pe?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},e.remove=function(i){return Be(i)?this.removeLabel(i):Te(i)?this.killTweensOf(i):(i.parent===this&&bo(this,i),i===this._recent&&(this._recent=this._last),Ms(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=be(yn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Dn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,a){var o=Pe.delayedCall(0,s||Jr,a);return o.data="isPause",this._hasPause=1,ti(this,o,Dn(this,i))},e.removePause=function(i){var s=this._first;for(i=Dn(this,i);s;)s._start===i&&s.data==="isPause"&&Ki(s),s=s._next},e.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Gi!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var a=[],o=Fn(i),l=this._first,c=Ti(s),h;l;)l instanceof Pe?Op(l._targets,o)&&(c?(!Gi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(h=l.getTweensOf(o,s)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,s){s=s||{};var a=this,o=Dn(a,i),l=s,c=l.startAt,h=l.onStart,d=l.onStartParams,u=l.immediateRender,f,_=Pe.to(a,An({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||ce,onStart:function(){if(a.pause(),!f){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());_._dur!==m&&hr(_,m,0,1).render(_._time,!0,!0),f=1}h&&h.apply(_,d||[])}},s));return u?_.render(0):_},e.tweenFromTo=function(i,s,a){return this.tweenTo(s,An({startAt:{time:Dn(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Fh(this,Dn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Fh(this,Dn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ce)},e.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=be(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return Ms(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ms(this)},e.totalDuration=function(i){var s=0,a=this,o=a._last,l=Un,c,h,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,ti(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=be(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;hr(a,a===Se&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(Se._ts&&(Dd(Se,lo(i,Se)),Pd=yn.frame),yn.frame>=Dh){Dh+=Sn.autoSleep||120;var s=Se._first;if((!s||!s._ts)&&Sn.autoSleep&&yn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||yn.sleep()}}},t})(ea);An(sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var om=function(t,e,n,i,s,a,o){var l=new ln(this._pt,t,e,0,1,sf,null,s),c=0,h=0,d,u,f,_,g,m,p,v;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=Qr(i)),a&&(v=[n,i],a(v,t,e),n=v[0],i=v[1]),u=n.match(Fo)||[];d=Fo.exec(i);)_=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==u[h++]&&(m=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:_.charAt(1)==="="?nr(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=Fo.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Td.test(i)||p)&&(l.e=0),this._pt=l,l},Xc=function(t,e,n,i,s,a,o,l,c,h){Te(i)&&(i=i(s||0,t,a));var d=t[e],u=n!=="get"?n:Te(d)?c?t[e.indexOf("set")||!Te(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=Te(d)?c?dm:ef:jc,_;if(Be(i)&&(~i.indexOf("random(")&&(i=Qr(i)),i.charAt(1)==="="&&(_=nr(u,i)+(qe(u)||0),(_||_===0)&&(i=_))),!h||u!==i||Bl)return!isNaN(u*i)&&i!==""?(_=new ln(this._pt,t,e,+u||0,i-(u||0),typeof d=="boolean"?pm:nf,0,f),c&&(_.fp=c),o&&_.modifier(o,this,t),this._pt=_):(!d&&!(e in t)&&Hc(e,i),om.call(this,t,e,u,i,f,l||Sn.stringFilter,c))},lm=function(t,e,n,i,s){if(Te(t)&&(t=Xr(t,s,e,n,i)),!ri(t)||t.style&&t.nodeType||Xe(t)||Ed(t))return Be(t)?Xr(t,s,e,n,i):t;var a={},o;for(o in t)a[o]=Xr(t[o],s,e,n,i);return a},Qd=function(t,e,n,i,s,a){var o,l,c,h;if(vn[t]&&(o=new vn[t]).init(s,o.rawVars?e[t]:lm(e[t],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new ln(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==Js))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Gi,Bl,Yc=function r(t,e,n){var i=t.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,u=i.keyframes,f=i.autoRevert,_=t._dur,g=t._startAt,m=t._targets,p=t.parent,v=p&&p.data==="nested"?p.vars.targets:m,y=t._overwrite==="auto"&&!zc,x=t.timeline,T=i.easeReverse||d,A,w,R,b,M,D,z,L,U,O,I,q,B;if(x&&(!u||!s)&&(s="none"),t._ease=bs(s,Kr.ease),t._rEase=T&&(bs(T)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||u&&!i.stagger){if(L=m[0]?ys(m[0]).harness:0,q=L&&i[L.prop],A=oo(i,Gc),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!f?g.render(-1,!0):g.revert(h&&_?ja:Up),g._lazy=0),a){if(Ki(t._startAt=Pe.set(m,An({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&an(l),startAt:null,delay:0,onUpdate:c&&function(){return Mn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ke||!o&&!f)&&t._startAt.revert(ja),o&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&_&&!g){if(e&&(o=!1),R=An({overwrite:!1,data:"isFromStart",lazy:o&&!g&&an(l),immediateRender:o,stagger:0,parent:p},A),q&&(R[L.prop]=q),Ki(t._startAt=Pe.set(m,R)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ke?t._startAt.revert(ja):t._startAt.render(-1,!0)),t._zTime=e,!o)r(t._startAt,ce,ce);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&an(l)||l&&!_,w=0;w<m.length;w++){if(M=m[w],z=M._gsap||$c(m)[w]._gsap,t._ptLookup[w]=O={},Nl[z.id]&&qi.length&&ao(),I=v===m?w:v.indexOf(M),L&&(U=new L).init(M,q||A,t,I,v)!==!1&&(t._pt=b=new ln(t._pt,M,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(J){O[J]=b}),U.priority&&(D=1)),!L||q)for(R in A)vn[R]&&(U=Qd(R,A,t,I,M,v))?U.priority&&(D=1):O[R]=b=Xc.call(t,M,R,"get",A[R],I,v,0,i.stringFilter);t._op&&t._op[w]&&t.kill(M,t._op[w]),y&&t._pt&&(Gi=t,Se.killTweensOf(M,O,t.globalTime(e)),B=!t.parent,Gi=0),t._pt&&l&&(Nl[z.id]=1)}D&&rf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!B,u&&e<=0&&x.render(Un,!0,!0)},cm=function(t,e,n,i,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,u,f;if(!c)for(c=t._ptCache[e]=[],u=t._ptLookup,f=t._targets.length;f--;){if(h=u[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Bl=1,t.vars[e]="+=0",Yc(t,o),Bl=0,l?Zr(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)d=c[f],h=d._pt||d,h.s=(i||i===0)&&!s?i:h.s+(i||0)+a*h.c,h.c=n-h.s,d.e&&(d.e=Ae(n)+qe(d.e)),d.b&&(d.b=h.s+qe(d.b))},hm=function(t,e){var n=t[0]?ys(t[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return e;s=lr({},e);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},um=function(t,e,n,i){var s=e.ease||i||"power1.inOut",a,o;if(Xe(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},Xr=function(t,e,n,i,s){return Te(t)?t.call(e,n,i,s):Be(t)&&~t.indexOf("random(")?Qr(t):t},ho=Wc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",tf={};on(ho+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return tf[r]=1});ho=ho.split(",");var Pe=(function(r){bd(t,r);function t(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:$r(i))||this;var l=o.vars,c=l.duration,h=l.delay,d=l.immediateRender,u=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=i.parent||Se,v=(Xe(n)||Ed(n)?Ti(n[0]):"length"in i)?[n]:Fn(n),y,x,T,A,w,R,b,M;if(o._targets=v.length?$c(v):Zr("GSAP target "+n+" not found. https://gsap.com",!Sn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,_||u||ga(c)||ga(h)){i=o.vars;var D=i.easeReverse||i.yoyoEase;if(y=o.timeline=new sn({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:v}),y.kill(),y.parent=y._dp=yi(o),y._start=0,u||ga(c)||ga(h)){if(A=v.length,b=u&&Vd(u),ri(u))for(w in u)~ho.indexOf(w)&&(M||(M={}),M[w]=u[w]);for(x=0;x<A;x++)T=oo(i,tf),T.stagger=0,D&&(T.easeReverse=D),M&&lr(T,M),R=v[x],T.duration=+Xr(c,yi(o),x,R,v),T.delay=(+Xr(h,yi(o),x,R,v)||0)-o._delay,!u&&A===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),y.to(R,T,b?b(x,R,v):0),y._ease=Jt.none;y.duration()?c=h=0:o.timeline=0}else if(_){$r(An(y.vars.defaults,{ease:"none"})),y._ease=bs(_.ease||i.ease||"none");var z=0,L,U,O;if(Xe(_))_.forEach(function(I){return y.to(v,I,">")}),y.duration();else{T={};for(w in _)w==="ease"||w==="easeEach"||um(w,_[w],T,_.easeEach);for(w in T)for(L=T[w].sort(function(I,q){return I.t-q.t}),z=0,x=0;x<L.length;x++)U=L[x],O={ease:U.e,duration:(U.t-(x?L[x-1].t:0))/100*c},O[w]=U.v,y.to(v,O,z),z+=O.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return f===!0&&!zc&&(Gi=yi(o),Se.killTweensOf(v),Gi=0),ti(p,yi(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!_&&o._start===be(p._time)&&an(d)&&Vp(yi(o))&&p.data!=="nested")&&(o._tTime=-ce,o.render(Math.max(0,-h)||0)),m&&Od(yi(o),m),o}var e=t.prototype;return e.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-ce&&!h?l:i<ce?0:i,u,f,_,g,m,p,v,y;if(!c)Gp(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=d,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,s,a);if(u=be(d%g),d===l?(_=this._repeat,u=c):(m=be(d/g),_=~~m,_&&_===m?(u=c,_--):u>c&&(u=c)),p=this._yoyo&&_&1,p&&(u=c-u),m=cr(this._tTime,g),u===o&&!a&&this._initted&&_===m)return this._tTime=d,this;_!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&u!==g&&this._initted&&(this._lock=a=1,this.render(be(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(zd(this,h?i:u,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var x=u<o;if(x!==this._inv){var T=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(x?-1:1)/T:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(u/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!m&&(Mn(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(u/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&Ul(this,i,s,a),Mn(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&Mn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&Ul(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Ki(this,1),!s&&!(h&&!o)&&(d||o||p)&&(Mn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,a,o,l){ta||yn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Yc(this,c),h=this._ease(c/this._dur),cm(this,i,s,a,o,h,c,l)?this.resetTo(i,s,a,o,1):(Eo(this,0),this.parent||Ud(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?kr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ke),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Gi&&Gi.vars.overwrite!==!0)._first||kr(this),this.parent&&a!==this.timeline.totalDuration()&&hr(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Fn(i):o,c=this._ptLookup,h=this._pt,d,u,f,_,g,m,p;if((!s||s==="all")&&Bp(o,l))return s==="all"&&(this._pt=0),kr(this);for(d=this._op=this._op||[],s!=="all"&&(Be(s)&&(g={},on(s,function(v){return g[v]=1}),s=g),s=hm(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){u=c[p],s==="all"?(d[p]=s,_=u,f={}):(f=d[p]=d[p]||{},_=s);for(g in _)m=u&&u[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&bo(this,m,"_pt"),delete u[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&kr(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return qr(1,arguments)},t.delayedCall=function(i,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,s,a){return qr(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,a){return Se.killTweensOf(i,s,a)},t})(ea);An(Pe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});on("staggerTo,staggerFrom,staggerFromTo",function(r){Pe[r]=function(){var t=new sn,e=Fl.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var jc=function(t,e,n){return t[e]=n},ef=function(t,e,n){return t[e](n)},dm=function(t,e,n,i){return t[e](i.fp,n)},fm=function(t,e,n){return t.setAttribute(e,n)},Kc=function(t,e){return Te(t[e])?ef:Bc(t[e])&&t.setAttribute?fm:jc},nf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},pm=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},sf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Zc=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},mm=function(t,e,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(t,e,n),s=a},_m=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?bo(this,e,"_pt"):e.dep||(n=1),e=i;return!n},gm=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},rf=function(t){for(var e=t._pt,n,i,s,a;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=s},ln=(function(){function r(e,n,i,s,a,o,l,c,h){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||nf,this.d=l||this,this.set=c||jc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=gm,this.m=n,this.mt=s,this.tween=i},r})();on(Wc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Gc[r]=1});Tn.TweenMax=Tn.TweenLite=Pe;Tn.TimelineLite=Tn.TimelineMax=sn;Se=new sn({sortChildren:!1,defaults:Kr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Sn.stringFilter=Kd;var Ss=[],Za={},vm=[],zh=0,xm=0,Vo=function(t){return(Za[t]||vm).map(function(e){return e()})},na=function(){var t=Date.now(),e=[];t-zh>2&&(Vo("matchMediaInit"),Ss.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Jn.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),Vo("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),zh=t,Vo("matchMedia"))},af=(function(){function r(e,n){this.selector=n&&Ol(n),this.data=[],this._r=[],this.isReverted=!1,this.id=xm++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Te(n)&&(s=i,i=n,n=Te);var a=this,o=function(){var c=ye,h=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=Ol(s)),ye=a,d=i.apply(a,arguments),Te(d)&&a._r.push(d),ye=c,a.selector=h,a.isReverted=!1,d};return a.last=o,n===Te?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=ye;ye=null,n(this),ye=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Pe&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof sn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Pe)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Ss.length;a--;)Ss[a].id===this.id&&Ss.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(na):o.removeEventListener("change",na)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),ym=(function(){function r(e){this.contexts=[],this.scope=e,ye&&ye.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){ri(n)||(n={matches:n});var a=new af(0,s||this.scope),o=a.conditions={},l,c,h;ye&&!a.selector&&(a.selector=ye.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=Jn.matchMedia(n[c]),l&&(Ss.indexOf(a)<0&&Ss.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(na):l.addEventListener("change",na),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(d){return a.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),uo={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Xd(i)})},timeline:function(t){return new sn(t)},getTweensOf:function(t,e){return Se.getTweensOf(t,e)},getProperty:function(t,e,n,i){Be(t)&&(t=Fn(t)[0]);var s=ys(t||{}).get,a=n?Nd:Id;return n==="native"&&(n=""),t&&(e?a((vn[e]&&vn[e].get||s)(t,e,n,i)):function(o,l,c){return a((vn[o]&&vn[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Fn(t),t.length>1){var i=t.map(function(h){return un.quickSetter(h,e,n)}),s=i.length;return function(h){for(var d=s;d--;)i[d](h)}}t=t[0]||{};var a=vn[e],o=ys(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var d=new a;Js._pt=0,d.init(t,n?h+n:h,Js,0,[t]),d.render(1,d),Js._pt&&Zc(1,Js)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=un.to(t,An((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return s.resetTo(e,l,c,h)};return a.tween=s,a},isTweening:function(t){return Se.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=bs(t.ease,Kr.ease)),Ih(Kr,t||{})},config:function(t){return Ih(Sn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!vn[o]&&!Tn[o]&&Zr(e+" effect requires "+o+" plugin.")}),Oo[e]=function(o,l,c){return n(Fn(o),An(l||{},s),c)},a&&(sn.prototype[e]=function(o,l,c){return this.add(Oo[e](o,ri(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Jt[t]=bs(e)},parseEase:function(t,e){return arguments.length?bs(t,e):Jt},getById:function(t){return Se.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new sn(t),i,s;for(n.smoothChildTiming=an(t.smoothChildTiming),Se.remove(n),n._dp=0,n._time=n._tTime=Se._time,i=Se._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Pe&&i.vars.onComplete===i._targets[0]))&&ti(n,i,i._start-i._delay),i=s;return ti(Se,n,0),n},context:function(t,e){return t?new af(t,e):ye},matchMedia:function(t){return new ym(t)},matchMediaRefresh:function(){return Ss.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||na()},addEventListener:function(t,e){var n=Za[t]||(Za[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Za[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Zp,wrapYoyo:Jp,distribute:Vd,random:Gd,snap:Hd,normalize:Kp,getUnit:qe,clamp:qp,splitColor:Yd,toArray:Fn,selector:Ol,mapRange:$d,pipe:Yp,unitize:jp,interpolate:Qp,shuffle:kd},install:Cd,effects:Oo,ticker:yn,updateRoot:sn.updateRoot,plugins:vn,globalTimeline:Se,core:{PropTween:ln,globals:Rd,Tween:Pe,Timeline:sn,Animation:ea,getCache:ys,_removeLinkedListItem:bo,reverting:function(){return ke},context:function(t){return t&&ye&&(ye.data.push(t),t._ctx=ye),ye},suppressOverwrites:function(t){return zc=t}}};on("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return uo[r]=Pe[r]});yn.add(sn.updateRoot);Js=uo.to({},{duration:0});var Mm=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},bm=function(t,e){var n=t._targets,i,s,a;for(i in e)for(s=n.length;s--;)a=t._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=Mm(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[s],i))},Ho=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(Be(s)&&(l={},on(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}bm(o,s)}}}},un=uo.registerPlugin({name:"attr",init:function(t,e,n,i,s){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)ke?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Ho("roundProps",zl),Ho("modifiers"),Ho("snap",Hd))||uo;Pe.version=sn.version=un.version="3.15.1";Ad=1;kc()&&ur();Jt.Power0;Jt.Power1;Jt.Power2;Jt.Power3;Jt.Power4;Jt.Linear;Jt.Quad;Jt.Cubic;Jt.Quart;Jt.Quint;Jt.Strong;Jt.Elastic;Jt.Back;Jt.SteppedEase;Jt.Bounce;Jt.Sine;Jt.Expo;Jt.Circ;var Bh,Wi,ir,Jc,gs,kh,Qc,Sm=function(){return typeof window<"u"},Ai={},ds=180/Math.PI,sr=Math.PI/180,Ds=Math.atan2,Vh=1e8,th=/([A-Z])/g,Em=/(left|right|width|margin|padding|x)/i,wm=/[\s,\(]\S/,ni={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},kl=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Tm=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Am=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Cm=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Rm=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},of=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},lf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Pm=function(t,e,n){return t.style[e]=n},Lm=function(t,e,n){return t.style.setProperty(e,n)},Dm=function(t,e,n){return t._gsap[e]=n},Im=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Nm=function(t,e,n,i,s){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},Um=function(t,e,n,i,s){var a=t._gsap;a[e]=n,a.renderTransform(s,a)},Ee="transform",cn=Ee+"Origin",Fm=function r(t,e){var n=this,i=this.target,s=i.style,a=i._gsap;if(t in Ai&&s){if(this.tfm=this.tfm||{},t!=="transform")t=ni[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Mi(i,o)}):this.tfm[t]=a.x?a[t]:Mi(i,t),t===cn&&(this.tfm.zOrigin=a.zOrigin);else return ni.transform.split(",").forEach(function(o){return r.call(n,o,e)});if(this.props.indexOf(Ee)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(cn,e,"")),t=Ee}(s||e)&&this.props.push(t,e,s[t])},cf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Om=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(th,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Qc(),(!s||!s.isStart)&&!n[Ee]&&(cf(n),i.zOrigin&&n[cn]&&(n[cn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},hf=function(t,e){var n={target:t,props:[],revert:Om,save:Fm};return t._gsap||un.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},uf,Vl=function(t,e){var n=Wi.createElementNS?Wi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Wi.createElement(t);return n&&n.style?n:Wi.createElement(t)},bn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(th,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,dr(e)||e,1)||""},Hh="O,Moz,ms,Ms,Webkit".split(","),dr=function(t,e,n){var i=e||gs,s=i.style,a=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(Hh[a]+t in s););return a<0?null:(a===3?"ms":a>=0?Hh[a]:"")+t},Hl=function(){Sm()&&window.document&&(Bh=window,Wi=Bh.document,ir=Wi.documentElement,gs=Vl("div")||{style:{}},Vl("div"),Ee=dr(Ee),cn=Ee+"Origin",gs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",uf=!!dr("perspective"),Qc=un.core.reverting,Jc=1)},Gh=function(t){var e=t.ownerSVGElement,n=Vl("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ir.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ir.removeChild(n),s},Wh=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},df=function(t){var e,n;try{e=t.getBBox()}catch{e=Gh(t),n=1}return e&&(e.width||e.height)||n||(e=Gh(t)),e&&!e.width&&!e.x&&!e.y?{x:+Wh(t,["x","cx","x1"])||0,y:+Wh(t,["y","cy","y1"])||0,width:0,height:0}:e},ff=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&df(t))},Zi=function(t,e){if(e){var n=t.style,i;e in Ai&&e!==cn&&(e=Ee),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(th,"-$1").toLowerCase())):n.removeAttribute(e)}},$i=function(t,e,n,i,s,a){var o=new ln(t._pt,e,n,0,1,a?lf:of);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},$h={deg:1,rad:1,turn:1},zm={grid:1,flex:1},Ji=function r(t,e,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=gs.style,l=Em.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,u=i==="px",f=i==="%",_,g,m,p;if(i===a||!s||$h[i]||$h[a])return s;if(a!=="px"&&!u&&(s=r(t,e,n,"px")),p=t.getCTM&&ff(t),(f||a==="%")&&(Ai[e]||~e.indexOf("adius")))return _=p?t.getBBox()[l?"width":"height"]:t[h],Ae(f?s/_*d:s/100*_);if(o[l?"width":"height"]=d+(u?a:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Wi||!g.appendChild)&&(g=Wi.body),m=g._gsap,m&&f&&m.width&&l&&m.time===yn.time&&!m.uncache)return Ae(s/m.width*d);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+i,_=t[h],v?t.style[e]=v:Zi(t,e)}else(f||a==="%")&&!zm[bn(g,"display")]&&(o.position=bn(t,"position")),g===t&&(o.position="static"),g.appendChild(gs),_=gs[h],g.removeChild(gs),o.position="absolute";return l&&f&&(m=ys(g),m.time=yn.time,m.width=g[h]),Ae(u?_*s/d:_&&s?d/_*s:0)},Mi=function(t,e,n,i){var s;return Jc||Hl(),e in ni&&e!=="transform"&&(e=ni[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ai[e]&&e!=="transform"?(s=sa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:po(bn(t,cn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=fo[e]&&fo[e](t,e,n)||bn(t,e)||Ld(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Ji(t,e,s,n)+n:s},Bm=function(t,e,n,i){if(!n||n==="none"){var s=dr(e,t,1),a=s&&bn(t,s,1);a&&a!==n?(e=s,n=a):e==="borderColor"&&(n=bn(t,"borderTopColor"))}var o=new ln(this._pt,t.style,e,0,1,sf),l=0,c=0,h,d,u,f,_,g,m,p,v,y,x,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=bn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=bn(t,e)||i,g?t.style[e]=g:Zi(t,e)),h=[n,i],Kd(h),n=h[0],i=h[1],u=n.match(Zs)||[],T=i.match(Zs)||[],T.length){for(;d=Zs.exec(i);)m=d[0],v=i.substring(l,d.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),m!==(g=u[c++]||"")&&(f=parseFloat(g)||0,x=g.substr((f+"").length),m.charAt(1)==="="&&(m=nr(f,m)+x),p=parseFloat(m),y=m.substr((p+"").length),l=Zs.lastIndex-y.length,y||(y=y||Sn.units[e]||x,l===i.length&&(i+=y,o.e+=y)),x!==y&&(f=Ji(t,e,g,y)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:f,c:p-f,m:_&&_<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?lf:of;return Td.test(i)&&(o.e=0),this._pt=o,o},qh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},km=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=qh[n]||n,e[1]=qh[i]||i,e.join(" ")},Vm=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Ai[o]&&(l=1,o=o==="transformOrigin"?cn:Ee),Zi(n,o);l&&(Zi(n,Ee),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",sa(n,1),a.uncache=1,cf(i)))}},fo={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var a=t._pt=new ln(t._pt,e,n,0,0,Vm);return a.u=i,a.pr=-10,a.tween=s,t._props.push(n),1}}},ia=[1,0,0,1,0,0],pf={},mf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Xh=function(t){var e=bn(t,Ee);return mf(e)?ia:e.substr(7).match(wd).map(Ae)},eh=function(t,e){var n=t._gsap||ys(t),i=t.style,s=Xh(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ia:s):(s===ia&&!t.offsetParent&&t!==ir&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,ir.appendChild(t)),s=Xh(t),l?i.display=l:Zi(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):ir.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Gl=function(t,e,n,i,s,a){var o=t._gsap,l=s||eh(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,d=o.xOffset||0,u=o.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],v=l[5],y=e.split(" "),x=parseFloat(y[0])||0,T=parseFloat(y[1])||0,A,w,R,b;n?l!==ia&&(w=f*m-_*g)&&(R=x*(m/w)+T*(-g/w)+(g*v-m*p)/w,b=x*(-_/w)+T*(f/w)-(f*v-_*p)/w,x=R,T=b):(A=df(t),x=A.x+(~y[0].indexOf("%")?x/100*A.width:x),T=A.y+(~(y[1]||y[0]).indexOf("%")?T/100*A.height:T)),i||i!==!1&&o.smooth?(p=x-c,v=T-h,o.xOffset=d+(p*f+v*g)-p,o.yOffset=u+(p*_+v*m)-v):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=T,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[cn]="0px 0px",a&&($i(a,o,"xOrigin",c,x),$i(a,o,"yOrigin",h,T),$i(a,o,"xOffset",d,o.xOffset),$i(a,o,"yOffset",u,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+T)},sa=function(t,e){var n=t._gsap||new Jd(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=bn(t,cn)||"0",h,d,u,f,_,g,m,p,v,y,x,T,A,w,R,b,M,D,z,L,U,O,I,q,B,J,lt,pt,at,qt,K,nt;return h=d=u=g=m=p=v=y=x=0,f=_=1,n.svg=!!(t.getCTM&&ff(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ee]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ee]!=="none"?l[Ee]:"")),i.scale=i.rotate=i.translate="none"),w=eh(t,n.svg),n.svg&&(n.uncache?(B=t.getBBox(),c=n.xOrigin-B.x+"px "+(n.yOrigin-B.y)+"px",q=""):q=!e&&t.getAttribute("data-svg-origin"),Gl(t,q||c,!!q||n.originIsAbsolute,n.smooth!==!1,w)),T=n.xOrigin||0,A=n.yOrigin||0,w!==ia&&(D=w[0],z=w[1],L=w[2],U=w[3],h=O=w[4],d=I=w[5],w.length===6?(f=Math.sqrt(D*D+z*z),_=Math.sqrt(U*U+L*L),g=D||z?Ds(z,D)*ds:0,v=L||U?Ds(L,U)*ds+g:0,v&&(_*=Math.abs(Math.cos(v*sr))),n.svg&&(h-=T-(T*D+A*L),d-=A-(T*z+A*U))):(nt=w[6],qt=w[7],lt=w[8],pt=w[9],at=w[10],K=w[11],h=w[12],d=w[13],u=w[14],R=Ds(nt,at),m=R*ds,R&&(b=Math.cos(-R),M=Math.sin(-R),q=O*b+lt*M,B=I*b+pt*M,J=nt*b+at*M,lt=O*-M+lt*b,pt=I*-M+pt*b,at=nt*-M+at*b,K=qt*-M+K*b,O=q,I=B,nt=J),R=Ds(-L,at),p=R*ds,R&&(b=Math.cos(-R),M=Math.sin(-R),q=D*b-lt*M,B=z*b-pt*M,J=L*b-at*M,K=U*M+K*b,D=q,z=B,L=J),R=Ds(z,D),g=R*ds,R&&(b=Math.cos(R),M=Math.sin(R),q=D*b+z*M,B=O*b+I*M,z=z*b-D*M,I=I*b-O*M,D=q,O=B),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=Ae(Math.sqrt(D*D+z*z+L*L)),_=Ae(Math.sqrt(I*I+nt*nt)),R=Ds(O,I),v=Math.abs(R)>2e-4?R*ds:0,x=K?1/(K<0?-K:K):0),n.svg&&(q=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!mf(bn(t,Ee)),q&&t.setAttribute("transform",q))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=u+a,n.scaleX=Ae(f),n.scaleY=Ae(_),n.rotation=Ae(g)+o,n.rotationX=Ae(m)+o,n.rotationY=Ae(p)+o,n.skewX=v+o,n.skewY=y+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[cn]=po(c)),n.xOffset=n.yOffset=0,n.force3D=Sn.force3D,n.renderTransform=n.svg?Gm:uf?_f:Hm,n.uncache=0,n},po=function(t){return(t=t.split(" "))[0]+" "+t[1]},Go=function(t,e,n){var i=qe(e);return Ae(parseFloat(e)+parseFloat(Ji(t,"x",n+"px",i)))+i},Hm=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,_f(t,e)},is="0deg",Ar="0px",ss=") ",_f=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,u=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,v=n.target,y=n.zOrigin,x="",T=p==="auto"&&t&&t!==1||p===!0;if(y&&(d!==is||h!==is)){var A=parseFloat(h)*sr,w=Math.sin(A),R=Math.cos(A),b;A=parseFloat(d)*sr,b=Math.cos(A),a=Go(v,a,w*b*-y),o=Go(v,o,-Math.sin(A)*-y),l=Go(v,l,R*b*-y+y)}m!==Ar&&(x+="perspective("+m+ss),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(T||a!==Ar||o!==Ar||l!==Ar)&&(x+=l!==Ar||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ss),c!==is&&(x+="rotate("+c+ss),h!==is&&(x+="rotateY("+h+ss),d!==is&&(x+="rotateX("+d+ss),(u!==is||f!==is)&&(x+="skew("+u+", "+f+ss),(_!==1||g!==1)&&(x+="scale("+_+", "+g+ss),v.style[Ee]=x||"translate(0, 0)"},Gm=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,u=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,v=n.forceCSS,y=parseFloat(a),x=parseFloat(o),T,A,w,R,b;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=sr,c*=sr,T=Math.cos(l)*d,A=Math.sin(l)*d,w=Math.sin(l-c)*-u,R=Math.cos(l-c)*u,c&&(h*=sr,b=Math.tan(c-h),b=Math.sqrt(1+b*b),w*=b,R*=b,h&&(b=Math.tan(h),b=Math.sqrt(1+b*b),T*=b,A*=b)),T=Ae(T),A=Ae(A),w=Ae(w),R=Ae(R)):(T=d,R=u,A=w=0),(y&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(y=Ji(f,"x",a,"px"),x=Ji(f,"y",o,"px")),(_||g||m||p)&&(y=Ae(y+_-(_*T+g*w)+m),x=Ae(x+g-(_*A+g*R)+p)),(i||s)&&(b=f.getBBox(),y=Ae(y+i/100*b.width),x=Ae(x+s/100*b.height)),b="matrix("+T+","+A+","+w+","+R+","+y+","+x+")",f.setAttribute("transform",b),v&&(f.style[Ee]=b)},Wm=function(t,e,n,i,s){var a=360,o=Be(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ds:1),c=l-i,h=i+c+"deg",d,u;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Vh)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Vh)%a-~~(c/a)*a)),t._pt=u=new ln(t._pt,e,n,i,c,Tm),u.e=h,u.u="deg",t._props.push(n),u},Yh=function(t,e){for(var n in e)t[n]=e[n];return t},$m=function(t,e,n){var i=Yh({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,d,u,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ee]=e,o=sa(n,1),Zi(n,Ee),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ee],a[Ee]=e,o=sa(n,1),a[Ee]=c);for(l in Ai)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(f=qe(c),_=qe(h),d=f!==_?Ji(n,l,c,_):parseFloat(c),u=parseFloat(h),t._pt=new ln(t._pt,o,l,d,u-d,kl),t._pt.u=_||0,t._props.push(l));Yh(o,i)};on("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",a=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?r+o:"border"+o+r});fo[t>1?"border"+r:r]=function(o,l,c,h,d){var u,f;if(arguments.length<4)return u=a.map(function(_){return Mi(o,_,c)}),f=u.join(" "),f.split(u[0]).length===5?u[0]:f;u=(h+"").split(" "),f={},a.forEach(function(_,g){return f[_]=u[g]=u[g]||u[(g-1)/2|0]}),o.init(l,f,d)}});var gf={name:"css",register:Hl,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var a=this._props,o=t.style,l=n.vars.startAt,c,h,d,u,f,_,g,m,p,v,y,x,T,A,w,R,b;Jc||Hl(),this.styles=this.styles||hf(t),R=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(vn[g]&&Qd(g,e,n,i,t,s)))){if(f=typeof h,_=fo[g],f==="function"&&(h=h.call(n,i,t,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=Qr(h)),_)_(this,t,g,h,n)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Xi.lastIndex=0,Xi.test(c)||(m=qe(c),p=qe(h),p?m!==p&&(c=Ji(t,g,c,p)+p):m&&(h+=m)),this.add(o,"setProperty",c,h,i,s,0,0,g),a.push(g),R.push(g,0,o[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],Be(c)&&~c.indexOf("random(")&&(c=Qr(c)),qe(c+"")||c==="auto"||(c+=Sn.units[g]||qe(Mi(t,g))||""),(c+"").charAt(1)==="="&&(c=Mi(t,g))):c=Mi(t,g),u=parseFloat(c),v=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),d=parseFloat(h),g in ni&&(g==="autoAlpha"&&(u===1&&Mi(t,"visibility")==="hidden"&&d&&(u=0),R.push("visibility",0,o.visibility),$i(this,o,"visibility",u?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=ni[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in Ai,y){if(this.styles.save(g),b=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=bn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var M=t.style.perspective;t.style.perspective=h,h=bn(t,"perspective"),M?t.style.perspective=M:Zi(t,"perspective")}d=parseFloat(h)}if(x||(T=t._gsap,T.renderTransform&&!e.parseTransform||sa(t,e.parseTransform),A=e.smoothOrigin!==!1&&T.smooth,x=this._pt=new ln(this._pt,o,Ee,0,1,T.renderTransform,T,0,-1),x.dep=1),g==="scale")this._pt=new ln(this._pt,T,"scaleY",T.scaleY,(v?nr(T.scaleY,v+d):d)-T.scaleY||0,kl),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){R.push(cn,0,o[cn]),h=km(h),T.svg?Gl(t,h,0,A,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==T.zOrigin&&$i(this,T,"zOrigin",T.zOrigin,p),$i(this,o,g,po(c),po(h)));continue}else if(g==="svgOrigin"){Gl(t,h,1,A,0,this);continue}else if(g in pf){Wm(this,T,g,u,v?nr(u,v+h):h);continue}else if(g==="smoothOrigin"){$i(this,T,"smooth",T.smooth,h);continue}else if(g==="force3D"){T[g]=h;continue}else if(g==="transform"){$m(this,h,t);continue}}else g in o||(g=dr(g)||g);if(y||(d||d===0)&&(u||u===0)&&!wm.test(h)&&g in o)m=(c+"").substr((u+"").length),d||(d=0),p=qe(h)||(g in Sn.units?Sn.units[g]:m),m!==p&&(u=Ji(t,g,c,p)),this._pt=new ln(this._pt,y?T:o,g,u,(v?nr(u,v+d):d)-u,!y&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?Rm:kl),this._pt.u=p||0,y&&b!==h?(this._pt.b=c,this._pt.e=b,this._pt.r=Cm):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Am);else if(g in o)Bm.call(this,t,g,c,v?v+h:h);else if(g in t)this.add(t,g,c||t[g],v?v+h:h,i,s);else if(g!=="parseTransform"){Hc(g,h);continue}y||(g in o?R.push(g,0,o[g]):typeof t[g]=="function"?R.push(g,2,t[g]()):R.push(g,1,c||t[g])),a.push(g)}}w&&rf(this)},render:function(t,e){if(e.tween._time||!Qc())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Mi,aliases:ni,getSetter:function(t,e,n){var i=ni[e];return i&&i.indexOf(",")<0&&(e=i),e in Ai&&e!==cn&&(t._gsap.x||Mi(t,"x"))?n&&kh===n?e==="scale"?Im:Dm:(kh=n||{})&&(e==="scale"?Nm:Um):t.style&&!Bc(t.style[e])?Pm:~e.indexOf("-")?Lm:Kc(t,e)},core:{_removeProperty:Zi,_getMatrix:eh}};un.utils.checkPrefix=dr;un.core.getStyleSaver=hf;(function(r,t,e,n){var i=on(r+","+t+","+e,function(s){Ai[s]=1});on(t,function(s){Sn.units[s]="deg",pf[s]=1}),ni[i[13]]=r+","+t,on(n,function(s){var a=s.split(":");ni[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");on("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Sn.units[r]="px"});un.registerPlugin(gf);var fe=un.registerPlugin(gf)||un;fe.core.Tween;const qm={profile:"Профиль",progress_c:"Прогресс коллекции",tagline:"Кости · Карты · Судьба",resume_hint:"Бой ещё идёт",play_hint:"Нажмите, чтобы начать матч",daily_d:"Заберите бонус судьбы",daily_done:"Возвращайтесь завтра",collection_t:"Коллекция карт",collected:"собрано",search_ph:"Поиск карты…",suits:"Масти",make_deck:"Создать колоду",pack_open:"Открытие пака",take_all:"Забрать все",cards_added:"Карт добавлено в коллекцию: {n}",tap_next:"нажмите, чтобы продолжить",chance:"шанс",got_c:"Простая карта",got_r:"Редкая карта!",got_e:"Эпическая карта!",got_l:"Легендарная карта!",tag_hit:"Хит",tag_epic:"Выгодно",tag_best:"Новинка",refresh_in:"Обновление через",season_name:"FATE",days_left:"Осталось: {n} дн.",pass_level:"Уровень пропуска",prem_active:"Премиум-пропуск активен",prem_title:"Премиум-пропуск",prem_d:"Все награды премиум-ряда, 30 уровней",activate:"Активировать",xp:"опыта",match_over:"Матч завершён",win_sub:"Соперник повержен",lose_sub:"Судьба отвернулась",win_rewards:"Награды за победу",streak:"Серия побед",new_card:"Новая карта!",again:"Ещё раз",to_menu:"В меню",your_hand:"Твоя рука",help:"Помощь",pts:"очков рейтинга",to_rank:"До ранга «{r}» осталось {n}",title:"Dreadroll",play:"В бой",play_card:"Разыграть",waiting_host:"Ждём, когда создатель начнёт бой",home:"Главная",cards:"Карты",shop:"Магазин",pass:"Пропуск",top:"Рейтинг",quick:"Quick Battle",quick_d:"Случайная партия",duel:"Duel",duel_d:"1 на 1 · Рейтинг",team:"2 vs 2",team_d:"Кооператив с другом",boss:"Daily Boss",boss_d:"Награды ×2",maze:"Dark Labyrinth",maze_d:"6 залов, одна жизнь",event:"Событие",energy:"Энергия",gold:"Золото",gems:"Кристаллы",lvl:"Ур.",rank:"Ранг",rating:"Рейтинг",season:"Сезон",no_energy:"Не хватает энергии",no_money:"Не хватает средств",next_energy:"Следующая через",attack:"Атака",defense:"Защита",resource:"Ресурс",mana:"Мана",armor:"Броня",hp:"Здоровье",throw_hint:"Потряси и брось кости",tap_throw:"Бросить",reroll:"Перебросить",reroll_sel:"Перебросить ({n})",commit:"Применить",end_turn:"Конец хода",your_turn:"Твой ход",enemy_turn:"Ход противника",ally_turn:"Ход союзника",swap_hint:"Нажми на две кости, чтобы поменять их местами",cards_hint:"Разыгрывай карты за ману",not_enough_mana:"Не хватает маны",pick_target:"Цель",fate:"Судьба! ×1.5",victory:"Победа",defeat:"Поражение",rewards:"Награды",continue:"Продолжить",surrender:"Сдаться",surrender_q:"Сдаться и покинуть бой?",yes:"Да",no:"Нет",close:"Закрыть",back:"Назад",ok:"Понятно",collection:"Коллекция",deck:"Колода",all:"Все",progress:"Собрано",copies:"Копии",level:"Уровень",upgrade:"Улучшить",max_lv:"Максимальный уровень",in_deck:"В колоде",add_deck:"В колоду",remove_deck:"Убрать",deck_full:"В колоде уже 12 карт",deck_need:"Нужно ровно 12 карт",save_deck:"Сохранить колоду",make_ava:"Сделать аватаром",locked:"Не найдена",new:"Новая",r_C:"Простая",r_R:"Редкая",r_E:"Эпическая",r_L:"Легендарная",s_k:"Bones",s_b:"Blood",s_r:"Runes",s_s:"Shadows",packs:"Наборы карт",p_small:"Small Pack",p_big:"Big Pack",p_epic:"Epic Pack",p_legend:"Legendary Pack",p_small_d:"3 карты",p_big_d:"10 карт, эпическая гарантирована",p_epic_d:"5 карт, эпическая гарантирована",p_legend_d:"10 карт, легендарная гарантирована",open:"Открыть",tap_open:"Нажми, чтобы открыть",daily_offers:"Предложения дня",buy:"Купить",bought:"Куплено",free:"Бесплатно",take:"Забрать",gems_for_stars:"Кристаллы",best:"Выгодно",energy_pack:"Энергия",pass_title:"Battle Pass",pass_free:"Бесплатно",pass_prem:"Премиум",pass_buy:"Открыть премиум",pass_xp:"Опыт пропуска",claim:"Забрать",claimed:"Получено",daily:"Ежедневная награда",day:"День",mail:"Почта",mail_empty:"Писем пока нет",settings:"Настройки",language:"Язык",sound:"Звук",on:"Вкл",off:"Выкл",promo:"Промокод",apply:"Применить",friends:"Друзья",invite:"Позвать друга",invite_d:"Вам обоим — 30 кристаллов и набор",copy:"Скопировать",copied:"Скопировано",world:"Мир",you:"Ты",place:"место",online:"в сети",no_friends:"Позови друзей — сражайтесь вместе 2 vs 2",searching:"Ищем соперника",searching_d:"Если живой игрок не найдётся, сразишься с тенью игрока",cancel:"Отмена",found:"Соперник найден",room:"Комната",room_d:"Отправь другу ссылку — когда он зайдёт, начинайте бой",waiting_friend:"Ждём друга…",start:"Начать",share:"Отправить другу",join_room:"Войти в комнату",code:"Код",host:"Создатель",guest:"Друг",vs_pair:"Против вас — пара сильных теней",boss_tries:"Ежедневный рейд · {n}/3",boss_dead:"Босс повержен — новый завтра",boss_hp:"Здоровье босса",maze_step:"Зал {n} из 6",maze_pick:"Выбери дар",maze_go:"В следующий зал",maze_quit:"Покинуть лабиринт",maze_start:"Войти в лабиринт",g_heal:"Исцеление +{n}",g_max:"Здоровье макс. +{n}",g_gold:"Золото +{n}",g_arm:"Броня в начале боя +{n}",g_dice:"Кости +{n} в начале боя",intent_atk:"Атакует",intent_def:"Защищается",intent_heal:"Лечится",intent_buff:"Усиливается",intent_poison:"Отравляет",intent_weak:"Ослабляет",intent_aoe:"Бьёт всех",st_poison:"Яд",st_weak:"Слабость",st_boost:"Ярость",st_atkplus:"Сила",st_dice:"Удача",st_buff:"Мощь",e_dmg:"Урон {n}",e_pierce:"Урон {n} сквозь броню",e_aoe:"Урон {n} всем врагам",e_arm:"Броня {n}",e_heal:"Лечение {n}",e_mana:"Мана +{n}",e_draw:"Взять карт: {n}",e_poison:"Яд {n}",e_poisonall:"Яд {n} всем",e_weak:"Слабость {n} х.",e_boost:"Атака ×2 в этот ход",e_atkplus:"Атака +{n}",e_dice:"Кости +{n}",e_reroll:"Переброс +{n}",e_self:"Потеря {n} здоровья",e_life:"Вампиризм",e_teamarm:"Броня {n} союзникам",e_fate:"Урон: сумма костей ×{n}",e_exec:"Урон {n}, ×2 по раненым",e_cleanse:"Снять яд и слабость",tut1:"Брось кости: потряси их пальцем и отпусти.",tut2:"Кость в Атаке — урон, в Защите — броня, в Ресурсе — мана для карт. Нажми две кости, чтобы поменять местами.",tut3:"Нажми «Применить», затем разыгрывай карты за ману.",tut4:"Когда закончишь — «Конец хода». Противник покажет намерение заранее.",guest_buy:"Покупки доступны в Telegram",err:"Ошибка, попробуй ещё раз",turn_timer:"с",rank_up:"Новый ранг",lvl_up:"Новый уровень",vs:"против",ghost:"тень",live:"вживую",round:"Раунд",deck_cards:"в колоде",disc:"сброс",opp_played:"разыгрывает"},jh={profile:"Profile",progress_c:"Collection progress",tagline:"Dice · Cards · Fate",resume_hint:"Your battle is still on",play_hint:"Tap to start a match",daily_d:"Claim your bonus of fate",daily_done:"Come back tomorrow",collection_t:"Card Collection",collected:"collected",search_ph:"Search cards…",suits:"Suits",make_deck:"Build deck",pack_open:"Pack Opening",take_all:"Take all",cards_added:"{n} cards added to collection",tap_next:"tap to continue",chance:"chance",got_c:"Common card",got_r:"Rare card!",got_e:"Epic card!",got_l:"Legendary card!",tag_hit:"Hit",tag_epic:"Value",tag_best:"New",refresh_in:"Refresh in",season_name:"FATE",days_left:"{n} days left",pass_level:"Pass level",prem_active:"Premium pass active",prem_title:"Premium Pass",prem_d:"All premium rewards, 30 levels",activate:"Activate",xp:"XP",match_over:"Match over",win_sub:"Your foe has fallen",lose_sub:"Fate turned away",win_rewards:"Victory rewards",streak:"Win streak",new_card:"New card!",again:"Play again",to_menu:"Menu",your_hand:"Your hand",help:"Help",pts:"rating points",to_rank:"{n} to {r}",title:"Dreadroll",play:"Battle",play_card:"Play",waiting_host:"Waiting for the host to start",home:"Home",cards:"Cards",shop:"Shop",pass:"Pass",top:"Ranking",quick:"Quick Battle",quick_d:"Random match",duel:"Duel",duel_d:"1 vs 1 · Ranked",team:"2 vs 2",team_d:"Co-op with a friend",boss:"Daily Boss",boss_d:"Rewards ×2",maze:"Dark Labyrinth",maze_d:"6 halls, one life",event:"Event",energy:"Energy",gold:"Gold",gems:"Gems",lvl:"Lv.",rank:"Rank",rating:"Rating",season:"Season",no_energy:"Not enough energy",no_money:"Not enough funds",next_energy:"Next in",attack:"Attack",defense:"Defense",resource:"Resource",mana:"Mana",armor:"Armor",hp:"Health",throw_hint:"Shake and throw the dice",tap_throw:"Throw",reroll:"Reroll",reroll_sel:"Reroll ({n})",commit:"Apply",end_turn:"End turn",your_turn:"Your turn",enemy_turn:"Enemy turn",ally_turn:"Ally turn",swap_hint:"Tap two dice to swap them",cards_hint:"Play cards with mana",not_enough_mana:"Not enough mana",pick_target:"Target",fate:"Fate! ×1.5",victory:"Victory",defeat:"Defeat",rewards:"Rewards",continue:"Continue",surrender:"Surrender",surrender_q:"Surrender and leave the battle?",yes:"Yes",no:"No",close:"Close",back:"Back",ok:"Got it",collection:"Collection",deck:"Deck",all:"All",progress:"Collected",copies:"Copies",level:"Level",upgrade:"Upgrade",max_lv:"Max level",in_deck:"In deck",add_deck:"Add to deck",remove_deck:"Remove",deck_full:"Deck already has 12 cards",deck_need:"Deck needs exactly 12 cards",save_deck:"Save deck",make_ava:"Set as avatar",locked:"Not found",new:"New",r_C:"Common",r_R:"Rare",r_E:"Epic",r_L:"Legendary",s_k:"Bones",s_b:"Blood",s_r:"Runes",s_s:"Shadows",packs:"Card packs",p_small:"Small Pack",p_big:"Big Pack",p_epic:"Epic Pack",p_legend:"Legendary Pack",p_small_d:"3 cards",p_big_d:"10 cards, epic guaranteed",p_epic_d:"5 cards, epic guaranteed",p_legend_d:"10 cards, legendary guaranteed",open:"Open",tap_open:"Tap to open",daily_offers:"Daily offers",buy:"Buy",bought:"Bought",free:"Free",take:"Take",gems_for_stars:"Gems",best:"Best value",energy_pack:"Energy",pass_title:"Battle Pass",pass_free:"Free",pass_prem:"Premium",pass_buy:"Unlock premium",pass_xp:"Pass XP",claim:"Claim",claimed:"Claimed",daily:"Daily reward",day:"Day",mail:"Mail",mail_empty:"No mail yet",settings:"Settings",language:"Language",sound:"Sound",on:"On",off:"Off",promo:"Promo code",apply:"Apply",friends:"Friends",invite:"Invite a friend",invite_d:"You both get 30 gems and a pack",copy:"Copy",copied:"Copied",world:"World",you:"You",place:"place",online:"online",no_friends:"Invite friends and fight together 2 vs 2",searching:"Searching for an opponent",searching_d:"If no live player is found, you will fight a player’s shadow",cancel:"Cancel",found:"Opponent found",room:"Room",room_d:"Send the link to a friend — start once they join",waiting_friend:"Waiting for your friend…",start:"Start",share:"Send to a friend",join_room:"Join room",code:"Code",host:"Host",guest:"Friend",vs_pair:"You face a pair of strong shadows",boss_tries:"Daily raid · {n}/3",boss_dead:"Boss defeated — a new one tomorrow",boss_hp:"Boss health",maze_step:"Hall {n} of 6",maze_pick:"Choose a gift",maze_go:"Next hall",maze_quit:"Leave the labyrinth",maze_start:"Enter the labyrinth",g_heal:"Heal +{n}",g_max:"Max health +{n}",g_gold:"Gold +{n}",g_arm:"Armor at battle start +{n}",g_dice:"Dice +{n} at battle start",intent_atk:"Attacks",intent_def:"Defends",intent_heal:"Heals",intent_buff:"Grows stronger",intent_poison:"Poisons",intent_weak:"Weakens",intent_aoe:"Hits everyone",st_poison:"Poison",st_weak:"Weak",st_boost:"Fury",st_atkplus:"Power",st_dice:"Luck",st_buff:"Might",e_dmg:"Deal {n}",e_pierce:"Deal {n}, ignores armor",e_aoe:"Deal {n} to all foes",e_arm:"Armor {n}",e_heal:"Heal {n}",e_mana:"Mana +{n}",e_draw:"Draw {n}",e_poison:"Poison {n}",e_poisonall:"Poison {n} to all",e_weak:"Weak {n} turns",e_boost:"Attack ×2 this turn",e_atkplus:"Attack +{n}",e_dice:"Dice +{n}",e_reroll:"Reroll +{n}",e_self:"Lose {n} health",e_life:"Lifesteal",e_teamarm:"Armor {n} to allies",e_fate:"Deal sum of dice ×{n}",e_exec:"Deal {n}, ×2 vs wounded",e_cleanse:"Remove poison and weak",tut1:"Throw the dice: shake them with your finger and let go.",tut2:"A die in Attack deals damage, in Defense gives armor, in Resource gives mana for cards. Tap two dice to swap them.",tut3:"Tap “Apply”, then play cards with your mana.",tut4:"When you are done — “End turn”. The enemy shows its intent in advance.",guest_buy:"Purchases are available in Telegram",err:"Error, try again",turn_timer:"s",rank_up:"New rank",lvl_up:"Level up",vs:"vs",ghost:"shadow",live:"live",round:"Round",deck_cards:"in deck",disc:"discard",opp_played:"plays"},Xm=["ru","uk","be","kk","ky","uz","tg","hy","az","ka"];let wo="en";function Ym(r){const t=window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code||navigator.language||"en";return wo=Xm.includes(t.slice(0,2))?"ru":"en"}const vf=r=>wo=r,En=()=>wo;function F(r,t){let e=(wo==="ru"?qm:jh)[r]??jh[r]??r;if(t)for(const n in t)e=e.replace("{"+n+"}",t[n]);return e}const Kt={cards:{},enemies:{}},jm=new Set(["dmg","pierce","aoe","arm","heal","poison","poisonall","teamarm","exec","atkplus"]),Km=window.__AV||"1",Pi=r=>`/art/${r}?v=${Km}`,Zm={k:'<path fill-rule="evenodd" d="M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z"/>',b:'<path d="M12 2c3 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 3-7 6-12z"/>',r:'<path d="M12 2l8 5v10l-8 5-8-5V7zM12 6l-1 5h-3l4 7 1-5h3z"/>',s:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>'},Jm=r=>`<svg viewBox="0 0 24 24" class="sico s-${r}"><g fill="currentColor">${Zm[r]}</g></svg>`;function xf(r,t=1){const e=Kt.cards[r];return e?e.eff.map(([n,i])=>[n,jm.has(n)?Math.round(i*(1+.12*(t-1))):i]):[]}const nh=r=>{const t=Kt.cards[r];return t?t.en:r},Qm=r=>{const t=Kt.enemies[r];return t?t.en:r},yf=(r,t)=>xf(r,t).map(([e,n])=>F("e_"+e,{n})).join(". "),Mf=r=>Pi("ui2/"+r);function Ei(r,t={}){const e=Kt.cards[r];if(!e)return"";const n=t.lv||1;return`<div class="card cb r-${e.r} s-${e.suit}${t.locked?" locked":""}" data-c="${r}">
    <div class="cb-art"><img src="${Pi("cards/"+r+".webp")}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="cb-name">${nh(r)}</div>
    <img class="cb-frame" src="${Mf("cardB_"+e.r+".png")}" alt="">
    <div class="cb-cost"><b>${e.cost}</b></div>
    <div class="cb-suit">${Jm(e.suit)}</div>
    <div class="cb-rar">${F("r_"+e.r)}</div>
    <div class="cb-eff">${t.locked?"":yf(r,n)}</div>
    ${t.locked?'<div class="c-lock"></div>':`<div class="cb-lv">${n}</div>`}
    ${t.n!=null&&!t.locked?`<div class="cb-n">x${t.n}</div>`:""}
    ${t.isNew?`<div class="cb-new">${F("new")}</div>`:""}
    ${t.inDeck?'<div class="c-deck"></div>':""}
    ${t.up?'<div class="c-up"></div>':""}
  </div>`}function t_(r,t={}){const e=Kt.cards[r];if(!e)return"";const n=t.lv||1;return`<div class="card ca r-${e.r} s-${e.suit}" data-c="${r}">
    <div class="ca-art"><img src="${Pi("cards/"+r+".webp")}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="ca-name">${nh(r)}</div>
    <div class="ca-eff">${yf(r,n)}</div>
    <img class="ca-frame" src="${Mf("cardA.png")}" alt="">
    <div class="ca-cost"><b>${e.cost}</b></div>
    <div class="ca-rar">${F("r_"+e.r)}</div>
    ${n>1?`<div class="ca-lv">${n}</div>`:""}
  </div>`}function e_(r){return Pi("enemies/"+r+".webp")}function Es(r){return Pi("cards/"+r+".webp")}let Cr,To=(()=>{try{return localStorage.getItem("kd_snd")!=="0"}catch{return!0}})();const Qs=()=>To;function bf(r){To=r;try{localStorage.setItem("kd_snd",r?"1":"0")}catch{}}function Sf(){if(!Cr)try{Cr=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return Cr.state==="suspended"&&Cr.resume(),Cr}function mn(r,t=.12,e="sine",n=.15,i=0,s=0){const a=To&&Sf();if(!a)return;const o=a.currentTime+i,l=a.createOscillator(),c=a.createGain();l.type=e,l.frequency.setValueAtTime(r,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,r+s),o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+.01),c.gain.exponentialRampToValueAtTime(5e-4,o+t),l.connect(c).connect(a.destination),l.start(o),l.stop(o+t+.02)}function Wo(r=.08,t=.12,e=0,n=1500){const i=To&&Sf();if(!i)return;const s=i.currentTime+e,a=i.createBuffer(1,i.sampleRate*r,i.sampleRate),o=a.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=(Math.random()*2-1)*(1-d/o.length);const l=i.createBufferSource(),c=i.createBiquadFilter(),h=i.createGain();c.type="highpass",c.frequency.value=n,h.gain.value=t,l.buffer=a,l.connect(c).connect(h).connect(i.destination),l.start(s)}const Ot={tap:()=>mn(660,.05,"triangle",.06),dice:()=>{for(let r=0;r<7;r++)Wo(.04,.1,r*.07+Math.random()*.03,2500)},hop:()=>mn(520+Math.random()*60,.07,"triangle",.07),coin:()=>{mn(1320,.08,"square",.05),mn(1760,.14,"square",.05,.06)},big:()=>[523,659,784,1047].forEach((r,t)=>mn(r,.25,"triangle",.09,t*.08)),boom:()=>{Wo(.35,.25,0,200),mn(90,.4,"sawtooth",.12,0,-50)},shield:()=>mn(300,.3,"sine",.12,0,500),safe:()=>{mn(200,.06,"square",.06),mn(160,.08,"square",.05,.05)},build:()=>{mn(392,.1,"triangle",.08),mn(587,.18,"triangle",.08,.08)},clack:(r=.5)=>{Wo(.03,.05+.12*r,0,1800+Math.random()*1500),mn(900+Math.random()*500,.03,"square",.02+.03*r)},fail:()=>mn(220,.25,"sawtooth",.07,0,-90)};const ih="170",n_=0,Kh=1,i_=2,Ef=1,wf=2,xi=3,Qi=0,je=1,ei=2,Yi=0,rr=1,mo=2,Zh=3,Jh=4,s_=5,ps=100,r_=101,a_=102,o_=103,l_=104,c_=200,h_=201,u_=202,d_=203,Wl=204,$l=205,f_=206,p_=207,m_=208,__=209,g_=210,v_=211,x_=212,y_=213,M_=214,ql=0,Xl=1,Yl=2,fr=3,jl=4,Kl=5,Zl=6,Jl=7,Tf=0,b_=1,S_=2,ji=0,E_=1,w_=2,T_=3,Af=4,A_=5,C_=6,R_=7,Cf=300,pr=301,mr=302,Ql=303,tc=304,Ao=306,ec=1e3,vs=1001,nc=1002,Xn=1003,P_=1004,va=1005,ii=1006,$o=1007,xs=1008,Ci=1009,Rf=1010,Pf=1011,ra=1012,sh=1013,ws=1014,bi=1015,ha=1016,rh=1017,ah=1018,_r=1020,Lf=35902,Df=1021,If=1022,$n=1023,Nf=1024,Uf=1025,ar=1026,gr=1027,Ff=1028,oh=1029,Of=1030,lh=1031,ch=1033,Ja=33776,Qa=33777,to=33778,eo=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,_c=37814,gc=37815,vc=37816,xc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,no=36492,Ec=36494,wc=36495,zf=36283,Tc=36284,Ac=36285,Cc=36286,L_=3200,D_=3201,Bf=0,I_=1,Hi="",en="srgb",Mr="srgb-linear",Co="linear",le="srgb",Is=7680,Qh=519,N_=512,U_=513,F_=514,kf=515,O_=516,z_=517,B_=518,k_=519,tu=35044,eu="300 es",Si=2e3,_o=2001;class br{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qo=Math.PI/180,Rc=180/Math.PI;function ua(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[r&255]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function nn(r,t,e){return Math.max(t,Math.min(e,r))}function V_(r,t){return(r%t+t)%t}function Xo(r,t,e){return(1-e)*r+e*t}function Rr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Je(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Qt{constructor(t=0,e=0){Qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,i,s,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],v=i[1],y=i[4],x=i[7],T=i[2],A=i[5],w=i[8];return s[0]=a*g+o*v+l*T,s[3]=a*m+o*y+l*A,s[6]=a*p+o*x+l*w,s[1]=c*g+h*v+d*T,s[4]=c*m+h*y+d*A,s[7]=c*p+h*x+d*w,s[2]=u*g+f*v+_*T,s[5]=u*m+f*y+_*A,s[8]=u*p+f*x+_*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,_=e*d+n*u+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=u*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new Wt;function Vf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function go(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function H_(){const r=go("canvas");return r.style.display="block",r}const nu={};function Hr(r){r in nu||(nu[r]=!0,console.warn(r))}function G_(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function W_(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $_(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?Co:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function or(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const iu=[.64,.33,.3,.6,.15,.06],su=[.2126,.7152,.0722],ru=[.3127,.329],au=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Mr]:{primaries:iu,whitePoint:ru,transfer:Co,toXYZ:au,fromXYZ:ou,luminanceCoefficients:su,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:iu,whitePoint:ru,transfer:le,toXYZ:au,fromXYZ:ou,luminanceCoefficients:su,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});let Ns;class q_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ns===void 0&&(Ns=go("canvas")),Ns.width=t.width,Ns.height=t.height;const n=Ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=go("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=wi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let X_=0;class Hf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=ua(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(jo(i[a].image)):s.push(jo(i[a]))}else s=jo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function jo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?q_.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Y_=0;class Ke extends br{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=vs,i=vs,s=ii,a=xs,o=$n,l=Ci,c=Ke.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=ua(),this.name="",this.source=new Hf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ec:t.x=t.x-Math.floor(t.x);break;case vs:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ec:t.y=t.y-Math.floor(t.y);break;case vs:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Cf;Ke.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,i=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+u)/4,w=(d+g)/4,R=(_+m)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=w/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=R/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=w/s,i=R/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(d-g)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class j_ extends br{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Hf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ts extends j_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gf extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class K_ extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let da=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],_=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=_,t[e+3]=g;return}if(d!==g||l!==u||c!==f||h!==_){let m=1-o;const p=l*u+c*f+h*_+d*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,p*v);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const x=o*v;if(l=l*m+u*x,c=c*m+f*x,h=h*m+_*x,d=d*m+g*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],_=s[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),_=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new G,lu=new da;class fa{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(s,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),ya.subVectors(this.max,Pr),Us.subVectors(t.a,Pr),Fs.subVectors(t.b,Pr),Os.subVectors(t.c,Pr),Ni.subVectors(Fs,Us),Ui.subVectors(Os,Fs),rs.subVectors(Us,Os);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-rs.z,rs.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,rs.z,0,-rs.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-rs.y,rs.x,0];return!Zo(e,Us,Fs,Os,ya)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,Us,Fs,Os,ya))?!1:(Ma.crossVectors(Ni,Ui),e=[Ma.x,Ma.y,Ma.z],Zo(e,Us,Fs,Os,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ci=[new G,new G,new G,new G,new G,new G,new G,new G],kn=new G,xa=new fa,Us=new G,Fs=new G,Os=new G,Ni=new G,Ui=new G,rs=new G,Pr=new G,ya=new G,Ma=new G,as=new G;function Zo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){as.fromArray(r,s);const o=i.x*Math.abs(as.x)+i.y*Math.abs(as.y)+i.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Z_=new fa,Lr=new G,Jo=new G;class hh{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Z_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);const e=Lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Lr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Jo)),this.expandByPoint(Lr.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new G,Qo=new G,ba=new G,Fi=new G,tl=new G,Sa=new G,el=new G;let Wf=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qo.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Qo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=Fi.dot(this.direction),l=-Fi.dot(ba),c=Fi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=s*h,d>=0)if(u>=-_)if(u<=_){const g=1/h;d*=g,u*=g,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Qo).addScaledVector(ba,u),f}intersectSphere(t,e){hi.subVectors(t.center,this.origin);const n=hi.dot(this.direction),i=hi.dot(hi)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,i,s){tl.subVectors(e,t),Sa.subVectors(n,t),el.crossVectors(tl,Sa);let a=this.direction.dot(el),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,t);const l=o*this.direction.dot(Sa.crossVectors(Fi,Sa));if(l<0)return null;const c=o*this.direction.dot(tl.cross(Fi));if(c<0||l+c>a)return null;const h=-o*Fi.dot(el);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class Me{constructor(t,e,n,i,s,a,o,l,c,h,d,u,f,_,g,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,d,u,f,_,g,m)}set(t,e,n,i,s,a,o,l,c,h,d,u,f,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/zs.setFromMatrixColumn(t,0).length(),s=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,f=a*d,_=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,_=c*h,g=c*d;e[0]=u+g*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,_=c*h,g=c*d;e[0]=u-g*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,_=o*h,g=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=g-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-g*d}else if(t.order==="XZY"){const u=a*l,f=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J_,t,Q_)}lookAt(t,e,n){const i=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Oi.crossVectors(n,_n),Oi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Oi.crossVectors(n,_n)),Oi.normalize(),Ea.crossVectors(_n,Oi),i[0]=Oi.x,i[4]=Ea.x,i[8]=_n.x,i[1]=Oi.y,i[5]=Ea.y,i[9]=_n.y,i[2]=Oi.z,i[6]=Ea.z,i[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],T=n[15],A=i[0],w=i[4],R=i[8],b=i[12],M=i[1],D=i[5],z=i[9],L=i[13],U=i[2],O=i[6],I=i[10],q=i[14],B=i[3],J=i[7],lt=i[11],pt=i[15];return s[0]=a*A+o*M+l*U+c*B,s[4]=a*w+o*D+l*O+c*J,s[8]=a*R+o*z+l*I+c*lt,s[12]=a*b+o*L+l*q+c*pt,s[1]=h*A+d*M+u*U+f*B,s[5]=h*w+d*D+u*O+f*J,s[9]=h*R+d*z+u*I+f*lt,s[13]=h*b+d*L+u*q+f*pt,s[2]=_*A+g*M+m*U+p*B,s[6]=_*w+g*D+m*O+p*J,s[10]=_*R+g*z+m*I+p*lt,s[14]=_*b+g*L+m*q+p*pt,s[3]=v*A+y*M+x*U+T*B,s[7]=v*w+y*D+x*O+T*J,s[11]=v*R+y*z+x*I+T*lt,s[15]=v*b+y*L+x*q+T*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*f-n*l*f)+g*(+e*l*f-e*c*u+s*a*u-i*a*f+i*c*h-s*l*h)+m*(+e*c*d-e*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],v=d*m*c-g*u*c+g*l*f-o*m*f-d*l*p+o*u*p,y=_*u*c-h*m*c-_*l*f+a*m*f+h*l*p-a*u*p,x=h*g*c-_*d*c+_*o*f-a*g*f-h*o*p+a*d*p,T=_*d*l-h*g*l-_*o*u+a*g*u+h*o*m-a*d*m,A=e*v+n*y+i*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=v*w,t[1]=(g*u*s-d*m*s-g*i*f+n*m*f+d*i*p-n*u*p)*w,t[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*p+n*l*p)*w,t[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*f-n*l*f)*w,t[4]=y*w,t[5]=(h*m*s-_*u*s+_*i*f-e*m*f-h*i*p+e*u*p)*w,t[6]=(_*l*s-a*m*s-_*i*c+e*m*c+a*i*p-e*l*p)*w,t[7]=(a*u*s-h*l*s+h*i*c-e*u*c-a*i*f+e*l*f)*w,t[8]=x*w,t[9]=(_*d*s-h*g*s-_*n*f+e*g*f+h*n*p-e*d*p)*w,t[10]=(a*g*s-_*o*s+_*n*c-e*g*c-a*n*p+e*o*p)*w,t[11]=(h*o*s-a*d*s-h*n*c+e*d*c+a*n*f-e*o*f)*w,t[12]=T*w,t[13]=(h*g*i-_*d*i+_*n*u-e*g*u-h*n*m+e*d*m)*w,t[14]=(_*o*i-a*g*i-_*n*l+e*g*l+a*n*m-e*o*m)*w,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,_=s*d,g=a*h,m=a*d,p=o*d,v=l*c,y=l*h,x=l*d,T=n.x,A=n.y,w=n.z;return i[0]=(1-(g+p))*T,i[1]=(f+x)*T,i[2]=(_-y)*T,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(u+p))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(_+y)*w,i[9]=(m-v)*w,i[10]=(1-(u+g))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=zs.set(i[0],i[1],i[2]).length();const a=zs.set(i[4],i[5],i[6]).length(),o=zs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Vn.copy(this);const c=1/s,h=1/a,d=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,e.setFromRotationMatrix(Vn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Si){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,_;if(o===Si)f=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===_o)f=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Si){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-s),u=(e+t)*c,f=(n+i)*h;let _,g;if(o===Si)_=(a+s)*d,g=-2*d;else if(o===_o)_=s*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zs=new G,Vn=new Me,J_=new G(0,0,0),Q_=new G(1,1,1),Oi=new G,Ea=new G,_n=new G,cu=new Me,hu=new da;class ai{constructor(t=0,e=0,n=0,i=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tg=0;const uu=new G,Bs=new da,ui=new Me,wa=new G,Dr=new G,eg=new G,ng=new da,du=new G(1,0,0),fu=new G(0,1,0),pu=new G(0,0,1),mu={type:"added"},ig={type:"removed"},ks={type:"childadded",child:null},nl={type:"childremoved",child:null};class Ve extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new G,e=new ai,n=new da,i=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Wt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Dr,wa,this.up):ui.lookAt(wa,Dr,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(ui),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new G(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new G,di=new G,il=new G,fi=new G,Vs=new G,Hs=new G,_u=new G,sl=new G,rl=new G,al=new G,ol=new he,ll=new he,cl=new he;class Wn{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Hn.subVectors(t,e),i.cross(Hn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Hn.subVectors(i,e),di.subVectors(n,e),il.subVectors(t,e);const a=Hn.dot(Hn),o=Hn.dot(di),l=Hn.dot(il),c=di.dot(di),h=di.dot(il),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),cl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ol,s.x),a.addScaledVector(ll,s.y),a.addScaledVector(cl,s.z),a}static isFrontFacing(t,e,n,i){return Hn.subVectors(n,e),di.subVectors(t,e),Hn.cross(di).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Vs.subVectors(i,n),Hs.subVectors(s,n),sl.subVectors(t,n);const l=Vs.dot(sl),c=Hs.dot(sl);if(l<=0&&c<=0)return e.copy(n);rl.subVectors(t,i);const h=Vs.dot(rl),d=Hs.dot(rl);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Vs,a);al.subVectors(t,s);const f=Vs.dot(al),_=Hs.dot(al);if(_>=0&&f<=_)return e.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Hs,o);const m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return _u.subVectors(s,i),o=(d-h)/(d-h+(f-_)),e.copy(i).addScaledVector(_u,o);const p=1/(m+g+u);return a=g*p,o=u*p,e.copy(n).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function hl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=V_(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=hl(a,s,t+1/3),this.g=hl(a,s,t),this.b=hl(a,s,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return te.fromWorkingColorSpace(We.copy(this),t),Math.round(nn(We.r*255,0,255))*65536+Math.round(nn(We.g*255,0,255))*256+Math.round(nn(We.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,s=We.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=en){te.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ta);const n=Xo(zi.h,Ta.h,e),i=Xo(zi.s,Ta.s,e),s=Xo(zi.l,Ta.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ee;ee.NAMES=$f;let sg=0,Sr=class extends br{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ua(),this.name="",this.blending=rr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=$l,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wl&&(n.blendSrc=this.blendSrc),this.blendDst!==$l&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class aa extends Sr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new G,Aa=new Qt;class si{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tu&&(t.usage=this.usage),t}}class qf extends si{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xf extends si{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class wn extends si{constructor(t,e,n){super(new Float32Array(t),e,n)}}let rg=0;const Pn=new Me,ul=new Ve,Gs=new G,gn=new fa,Ir=new fa,ze=new G;class Li extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vf(t)?Xf:qf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hh);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(gn.min,Ir.min),gn.expandByPoint(ze),ze.addVectors(gn.max,Ir.max),gn.expandByPoint(ze)):(gn.expandByPoint(Ir.min),gn.expandByPoint(Ir.max))}gn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ze.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ze.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(t,c),ze.add(Gs)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new si(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new G,l[R]=new G;const c=new G,h=new G,d=new G,u=new Qt,f=new Qt,_=new Qt,g=new G,m=new G;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),_.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),_.sub(u);const D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(D),o[R].add(g),o[b].add(g),o[M].add(g),l[R].add(m),l[b].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){const M=v[R],D=M.start,z=M.count;for(let L=D,U=D+z;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new G,x=new G,T=new G,A=new G;function w(R){T.fromBufferAttribute(i,R),A.copy(T);const b=o[R];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(A,b);const D=x.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,b=v.length;R<b;++R){const M=v[R],D=M.start,z=M.count;for(let L=D,U=D+z;L<U;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new G,s=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let u=0,f=t.count;u<f;u+=3){const _=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)u[_++]=c[f++]}return new si(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Li,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gu=new Me,os=new Wf,Ca=new hh,vu=new G,Ra=new G,Pa=new G,La=new G,dl=new G,Da=new G,xu=new G,Ia=new G;class pe extends Ve{constructor(t=new Li,e=new aa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Da.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(dl.fromBufferAttribute(d,t),a?Da.addScaledVector(dl,h):Da.addScaledVector(dl.sub(e),h))}e.add(Da)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),os.copy(t.ray).recast(t.near),!(Ca.containsPoint(os.origin)===!1&&(os.intersectSphere(Ca,vu)===null||os.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(gu.copy(s).invert(),os.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=u.length;_<g;_++){const m=u[_],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const A=o.getX(x),w=o.getX(x+1),R=o.getX(x+2);i=Na(this,p,t,n,c,h,d,A,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=Na(this,a,t,n,c,h,d,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=u.length;_<g;_++){const m=u[_],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const A=x,w=x+1,R=x+2;i=Na(this,p,t,n,c,h,d,A,w,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=m,y=m+1,x=m+2;i=Na(this,a,t,n,c,h,d,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function ag(r,t,e,n,i,s,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Qi,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:r}}function Na(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Ra),r.getVertexPosition(l,Pa),r.getVertexPosition(c,La);const h=ag(r,t,e,n,Ra,Pa,La,xu);if(h){const d=new G;Wn.getBarycoord(xu,Ra,Pa,La,d),i&&(h.uv=Wn.getInterpolatedAttribute(i,o,l,c,d,new Qt)),s&&(h.uv1=Wn.getInterpolatedAttribute(s,o,l,c,d,new Qt)),a&&(h.normal=Wn.getInterpolatedAttribute(a,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new G,materialIndex:0};Wn.getNormal(Ra,Pa,La,u.normal),h.face=u,h.barycoord=d}return h}class Ps extends Li{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new wn(c,3)),this.setAttribute("normal",new wn(h,3)),this.setAttribute("uv",new wn(d,2));function _(g,m,p,v,y,x,T,A,w,R,b){const M=x/w,D=T/R,z=x/2,L=T/2,U=A/2,O=w+1,I=R+1;let q=0,B=0;const J=new G;for(let lt=0;lt<I;lt++){const pt=lt*D-L;for(let at=0;at<O;at++){const qt=at*M-z;J[g]=qt*v,J[m]=pt*y,J[p]=U,c.push(J.x,J.y,J.z),J[g]=0,J[m]=0,J[p]=A>0?1:-1,h.push(J.x,J.y,J.z),d.push(at/w),d.push(1-lt/R),q+=1}}for(let lt=0;lt<R;lt++)for(let pt=0;pt<w;pt++){const at=u+pt+O*lt,qt=u+pt+O*(lt+1),K=u+(pt+1)+O*(lt+1),nt=u+(pt+1)+O*lt;l.push(at,qt,nt),l.push(qt,K,nt),B+=6}o.addGroup(f,B,b),f+=B,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vr(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(r){const t={};for(let e=0;e<r.length;e++){const n=vr(r[e]);for(const i in n)t[i]=n[i]}return t}function og(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Yf(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const lg={clone:vr,merge:Ye};var cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends Sr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jf extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new G,yu=new Qt,Mu=new Qt;class xn extends jf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rc*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,yu,Mu),e.subVectors(Mu,yu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ws=-90,$s=1;class ug extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new xn(Ws,$s,t,e);i.layers=this.layers,this.add(i);const s=new xn(Ws,$s,t,e);s.layers=this.layers,this.add(s);const a=new xn(Ws,$s,t,e);a.layers=this.layers,this.add(a);const o=new xn(Ws,$s,t,e);o.layers=this.layers,this.add(o);const l=new xn(Ws,$s,t,e);l.layers=this.layers,this.add(l);const c=new xn(Ws,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Kf extends Ke{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:pr,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dg extends Ts{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Kf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ps(5,5,5),s=new ts({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Yi});s.uniforms.tEquirect.value=e;const a=new pe(i,s),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=ii),new ug(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const fl=new G,fg=new G,pg=new Wt;let Vi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fl.subVectors(n,e).cross(fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pg.getNormalMatrix(t),i=this.coplanarPoint(fl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const ls=new hh,Ua=new G;class dh{constructor(t=new Vi,e=new Vi,n=new Vi,i=new Vi,s=new Vi,a=new Vi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,m-f,x-p).normalize(),n[1].setComponents(l+s,u+c,m+f,x+p).normalize(),n[2].setComponents(l+a,u+h,m+_,x+v).normalize(),n[3].setComponents(l-a,u-h,m-_,x-v).normalize(),n[4].setComponents(l-o,u-d,m-g,x-y).normalize(),e===Si)n[5].setComponents(l+o,u+d,m+g,x+y).normalize();else if(e===_o)n[5].setComponents(o,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ua.x=i.normal.x>0?t.max.x:t.min.x,Ua.y=i.normal.y>0?t.max.y:t.min.y,Ua.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zf(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function mg(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){const _=d[u],g=d[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){const g=d[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}class xr extends Li{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){const v=p*u-a;for(let y=0;y<c;y++){const x=y*d-s;_.push(x,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const y=v+c*p,x=v+c*(p+1),T=v+1+c*(p+1),A=v+1+c*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new wn(_,3)),this.setAttribute("normal",new wn(g,3)),this.setAttribute("uv",new wn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.width,t.height,t.widthSegments,t.heightSegments)}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tv=`float getShadowMask() {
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
}`,Sv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Uv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Hv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:_g,alphahash_pars_fragment:gg,alphamap_fragment:vg,alphamap_pars_fragment:xg,alphatest_fragment:yg,alphatest_pars_fragment:Mg,aomap_fragment:bg,aomap_pars_fragment:Sg,batching_pars_vertex:Eg,batching_vertex:wg,begin_vertex:Tg,beginnormal_vertex:Ag,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Ng,color_fragment:Ug,color_pars_fragment:Fg,color_pars_vertex:Og,color_vertex:zg,common:Bg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Gg,emissivemap_fragment:Wg,emissivemap_pars_fragment:$g,colorspace_fragment:qg,colorspace_pars_fragment:Xg,envmap_fragment:Yg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Kg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:l0,envmap_vertex:Jg,fog_vertex:Qg,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:_0,lights_fragment_end:g0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:b0,map_pars_fragment:S0,map_particle_fragment:E0,map_particle_pars_fragment:w0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:D0,normal_fragment_begin:I0,normal_fragment_maps:N0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:H0,opaque_fragment:G0,packing:W0,premultiplied_alpha_fragment:$0,project_vertex:q0,dithering_fragment:X0,dithering_pars_fragment:Y0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tv,skinbase_vertex:ev,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:ov,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:dv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:_v,backgroundCube_vert:gv,backgroundCube_frag:vv,cube_vert:xv,cube_frag:yv,depth_vert:Mv,depth_frag:bv,distanceRGBA_vert:Sv,distanceRGBA_frag:Ev,equirect_vert:wv,equirect_frag:Tv,linedashed_vert:Av,linedashed_frag:Cv,meshbasic_vert:Rv,meshbasic_frag:Pv,meshlambert_vert:Lv,meshlambert_frag:Dv,meshmatcap_vert:Iv,meshmatcap_frag:Nv,meshnormal_vert:Uv,meshnormal_frag:Fv,meshphong_vert:Ov,meshphong_frag:zv,meshphysical_vert:Bv,meshphysical_frag:kv,meshtoon_vert:Vv,meshtoon_frag:Hv,points_vert:Gv,points_frag:Wv,shadow_vert:$v,shadow_frag:qv,sprite_vert:Xv,sprite_frag:Yv},mt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Qn={basic:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ye([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ye([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ye([mt.points,mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ye([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ye([mt.common,mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ye([mt.sprite,mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ye([mt.common,mt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ye([mt.lights,mt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Qn.physical={uniforms:Ye([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Fa={r:0,b:0,g:0},cs=new ai,jv=new Me;function Kv(r,t,e,n,i,s,a){const o=new ee(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1;const x=_(v);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,y){const x=_(y);x&&(x.isCubeTexture||x.mapping===Ao)?(h===void 0&&(h=new pe(new Ps(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:vr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),cs.copy(y.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(cs)),h.material.toneMapped=te.getTransfer(x.colorSpace)!==le,(d!==x||u!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new pe(new xr(2,2),new ts({name:"BackgroundMaterial",uniforms:vr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Fa,Yf(r)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:g,addToRenderList:m}}function Zv(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(M,D,z,L,U){let O=!1;const I=d(L,z,D);s!==I&&(s=I,c(s.object)),O=f(M,L,z,U),O&&_(M,L,z,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(M,D,z,L),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,D,z){const L=z.wireframe===!0;let U=n[M.id];U===void 0&&(U={},n[M.id]=U);let O=U[D.id];O===void 0&&(O={},U[D.id]=O);let I=O[L];return I===void 0&&(I=u(l()),O[L]=I),I}function u(M){const D=[],z=[],L=[];for(let U=0;U<e;U++)D[U]=0,z[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:M,attributes:{},index:null}}function f(M,D,z,L){const U=s.attributes,O=D.attributes;let I=0;const q=z.getAttributes();for(const B in q)if(q[B].location>=0){const lt=U[B];let pt=O[B];if(pt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),lt===void 0||lt.attribute!==pt||pt&&lt.data!==pt.data)return!0;I++}return s.attributesNum!==I||s.index!==L}function _(M,D,z,L){const U={},O=D.attributes;let I=0;const q=z.getAttributes();for(const B in q)if(q[B].location>=0){let lt=O[B];lt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));const pt={};pt.attribute=lt,lt&&lt.data&&(pt.data=lt.data),U[B]=pt,I++}s.attributes=U,s.attributesNum=I,s.index=L}function g(){const M=s.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){const z=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;z[M]=1,L[M]===0&&(r.enableVertexAttribArray(M),L[M]=1),U[M]!==D&&(r.vertexAttribDivisor(M,D),U[M]=D)}function v(){const M=s.newAttributes,D=s.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==M[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function y(M,D,z,L,U,O,I){I===!0?r.vertexAttribIPointer(M,D,z,U,O):r.vertexAttribPointer(M,D,z,L,U,O)}function x(M,D,z,L){g();const U=L.attributes,O=z.getAttributes(),I=D.defaultAttributeValues;for(const q in O){const B=O[q];if(B.location>=0){let J=U[q];if(J===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){const lt=J.normalized,pt=J.itemSize,at=t.get(J);if(at===void 0)continue;const qt=at.buffer,K=at.type,nt=at.bytesPerElement,Mt=K===r.INT||K===r.UNSIGNED_INT||J.gpuType===sh;if(J.isInterleavedBufferAttribute){const ft=J.data,It=ft.stride,Ut=J.offset;if(ft.isInstancedInterleavedBuffer){for(let Ft=0;Ft<B.locationSize;Ft++)p(B.location+Ft,ft.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ft=0;Ft<B.locationSize;Ft++)m(B.location+Ft);r.bindBuffer(r.ARRAY_BUFFER,qt);for(let Ft=0;Ft<B.locationSize;Ft++)y(B.location+Ft,pt/B.locationSize,K,lt,It*nt,(Ut+pt/B.locationSize*Ft)*nt,Mt)}else{if(J.isInstancedBufferAttribute){for(let ft=0;ft<B.locationSize;ft++)p(B.location+ft,J.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ft=0;ft<B.locationSize;ft++)m(B.location+ft);r.bindBuffer(r.ARRAY_BUFFER,qt);for(let ft=0;ft<B.locationSize;ft++)y(B.location+ft,pt/B.locationSize,K,lt,pt*nt,pt/B.locationSize*ft*nt,Mt)}}else if(I!==void 0){const lt=I[q];if(lt!==void 0)switch(lt.length){case 2:r.vertexAttrib2fv(B.location,lt);break;case 3:r.vertexAttrib3fv(B.location,lt);break;case 4:r.vertexAttrib4fv(B.location,lt);break;default:r.vertexAttrib1fv(B.location,lt)}}}}v()}function T(){R();for(const M in n){const D=n[M];for(const z in D){const L=D[z];for(const U in L)h(L[U].object),delete L[U];delete D[z]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const z in D){const L=D[z];for(const U in L)h(L[U].object),delete L[U];delete D[z]}delete n[M.id]}function w(M){for(const D in n){const z=n[D];if(z[M.id]===void 0)continue;const L=z[M.id];for(const U in L)h(L[U].object),delete L[U];delete z[M.id]}}function R(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Jv(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let _=0;_<d;_++)f+=h[_];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],h[_],u[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g]*u[g];e.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qv(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==$n&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const R=w===ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ci&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==bi&&!R)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function tx(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Vi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||_===null||_.length===0||s&&!m)s?h(null):c();else{const v=s?0:n,y=v*4;let x=p.clippingState||null;l.value=x,x=h(_,u,y,f);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==g;++y,x+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function ex(r){let t=new WeakMap;function e(a,o){return o===Ql?a.mapping=pr:o===tc&&(a.mapping=mr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ql||o===tc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new dg(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Jf extends jf{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const tr=4,bu=[.125,.215,.35,.446,.526,.582],ms=20,pl=new Jf,Su=new ee;let ml=null,_l=0,gl=0,vl=!1;const fs=(1+Math.sqrt(5))/2,qs=1/fs,Eu=[new G(-fs,qs,0),new G(fs,qs,0),new G(-qs,0,fs),new G(qs,0,fs),new G(0,fs,-qs),new G(0,fs,qs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Pc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ml=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,_l,gl),this._renderer.xr.enabled=vl,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:ha,format:$n,colorSpace:Mr,depthBuffer:!1},i=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nx(s)),this._blurMaterial=ix(s,t,e)}return i}_compileMaterial(t){const e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,pl)}_sceneToCubeUV(t,e,n,i){const o=new xn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Su),h.toneMapping=ji,h.autoClear=!1;const f=new aa({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),_=new pe(new Ps,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(Su),g=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;Oa(i,v*y,p>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===pr||t.mapping===mr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new pe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,pl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Eu[(i-s-1)%Eu.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new pe(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ms-1),g=s/_,m=isFinite(s)?1+Math.floor(h*g):ms;m>ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);const p=[];let v=0;for(let w=0;w<ms;++w){const R=w/g,b=Math.exp(-R*R/2);p.push(b),w===0?v+=b:w<m&&(v+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=_,u.mipInt.value=y-n;const x=this._sizeLods[i],T=3*x*(i>y-tr?i-y+tr:0),A=4*(this._cubeSize-x);Oa(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(d,pl)}}function nx(r){const t=[],e=[],n=[];let i=r;const s=r-tr+1+bu.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-tr?l=bu[a-r+tr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,_=6,g=3,m=2,p=1,v=new Float32Array(g*_*f),y=new Float32Array(m*_*f),x=new Float32Array(p*_*f);for(let A=0;A<f;A++){const w=A%3*2/3-1,R=A>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(b,g*_*A),y.set(u,m*_*A);const M=[A,A,A,A,A,A];x.set(M,p*_*A)}const T=new Li;T.setAttribute("position",new si(v,g)),T.setAttribute("uv",new si(y,m)),T.setAttribute("faceIndex",new si(x,p)),t.push(T),i>tr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wu(r,t,e){const n=new Ts(r,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ix(r,t,e){const n=new Float32Array(ms),i=new G(0,1,0);return new ts({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Tu(){return new ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Au(){return new ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function sx(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ql||l===tc,h=l===pr||l===mr;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Pc(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Pc(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function rx(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ax(r,t,e,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);for(const _ in u.morphAttributes){const g=u.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const _ in u)t.update(u[_],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const _ in f){const g=f[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],r.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,_=d.attributes.position;let g=0;if(f!==null){const v=f.array;g=f.version;for(let y=0,x=v.length;y<x;y+=3){const T=v[y+0],A=v[y+1],w=v[y+2];u.push(T,A,A,w,w,T)}}else if(_!==void 0){const v=_.array;g=_.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const T=y+0,A=y+1,w=y+2;u.push(T,A,A,w,w,T)}}else return;const m=new(Vf(u)?Xf:qf)(u,1);m.version=g;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ox(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*a),e.update(f,n,1)}function c(u,f,_){_!==0&&(r.drawElementsInstanced(n,f,s,u*a,_),e.update(f,n,_))}function h(u,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];e.update(m,n,1)}function d(u,f,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,g,0,_);let p=0;for(let v=0;v<_;v++)p+=f[v]*g[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function lx(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cx(r,t,e){const n=new WeakMap,i=new he;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let T=o.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const w=new Float32Array(T*A*4*d),R=new Gf(w,T,A,d);R.type=bi,R.needsUpdate=!0;const b=x*4;for(let D=0;D<d;D++){const z=p[D],L=v[D],U=y[D],O=T*A*4*D;for(let I=0;I<z.count;I++){const q=I*b;_===!0&&(i.fromBufferAttribute(z,I),w[O+q+0]=i.x,w[O+q+1]=i.y,w[O+q+2]=i.z,w[O+q+3]=0),g===!0&&(i.fromBufferAttribute(L,I),w[O+q+4]=i.x,w[O+q+5]=i.y,w[O+q+6]=i.z,w[O+q+7]=0),m===!0&&(i.fromBufferAttribute(U,I),w[O+q+8]=i.x,w[O+q+9]=i.y,w[O+q+10]=i.z,w[O+q+11]=U.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new Qt(T,A)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function hx(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class Qf extends Ke{constructor(t,e,n,i,s,a,o,l,c,h=ar){if(h!==ar&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ar&&(n=ws),n===void 0&&h===gr&&(n=_r),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xn,this.minFilter=l!==void 0?l:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const tp=new Ke,Cu=new Qf(1,1),ep=new Gf,np=new K_,ip=new Kf,Ru=[],Pu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Iu=new Float32Array(4);function Er(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ru[i];if(s===void 0&&(s=new Float32Array(i),Ru[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Fe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Oe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ro(r,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ux(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2fv(this.addr,t),Oe(e,t)}}function fx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;r.uniform3fv(this.addr,t),Oe(e,t)}}function px(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4fv(this.addr,t),Oe(e,t)}}function mx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Iu.set(n),r.uniformMatrix2fv(this.addr,!1,Iu),Oe(e,n)}}function _x(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Du.set(n),r.uniformMatrix3fv(this.addr,!1,Du),Oe(e,n)}}function gx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Lu.set(n),r.uniformMatrix4fv(this.addr,!1,Lu),Oe(e,n)}}function vx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function xx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2iv(this.addr,t),Oe(e,t)}}function yx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;r.uniform3iv(this.addr,t),Oe(e,t)}}function Mx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4iv(this.addr,t),Oe(e,t)}}function bx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Sx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2uiv(this.addr,t),Oe(e,t)}}function Ex(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;r.uniform3uiv(this.addr,t),Oe(e,t)}}function wx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4uiv(this.addr,t),Oe(e,t)}}function Tx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Cu.compareFunction=kf,s=Cu):s=tp,e.setTexture2D(t||s,i)}function Ax(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||np,i)}function Cx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ip,i)}function Rx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ep,i)}function Px(r){switch(r){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return _x;case 35676:return gx;case 5124:case 35670:return vx;case 35667:case 35671:return xx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return Ex;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}function Lx(r,t){r.uniform1fv(this.addr,t)}function Dx(r,t){const e=Er(t,this.size,2);r.uniform2fv(this.addr,e)}function Ix(r,t){const e=Er(t,this.size,3);r.uniform3fv(this.addr,e)}function Nx(r,t){const e=Er(t,this.size,4);r.uniform4fv(this.addr,e)}function Ux(r,t){const e=Er(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Fx(r,t){const e=Er(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ox(r,t){const e=Er(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function zx(r,t){r.uniform1iv(this.addr,t)}function Bx(r,t){r.uniform2iv(this.addr,t)}function kx(r,t){r.uniform3iv(this.addr,t)}function Vx(r,t){r.uniform4iv(this.addr,t)}function Hx(r,t){r.uniform1uiv(this.addr,t)}function Gx(r,t){r.uniform2uiv(this.addr,t)}function Wx(r,t){r.uniform3uiv(this.addr,t)}function $x(r,t){r.uniform4uiv(this.addr,t)}function qx(r,t,e){const n=this.cache,i=t.length,s=Ro(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||tp,s[a])}function Xx(r,t,e){const n=this.cache,i=t.length,s=Ro(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||np,s[a])}function Yx(r,t,e){const n=this.cache,i=t.length,s=Ro(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||ip,s[a])}function jx(r,t,e){const n=this.cache,i=t.length,s=Ro(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ep,s[a])}function Kx(r){switch(r){case 5126:return Lx;case 35664:return Dx;case 35665:return Ix;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return zx;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return Vx;case 5125:return Hx;case 36294:return Gx;case 36295:return Wx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return jx}}class Zx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}}class Jx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kx(e.type)}}class Qx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const xl=/(\w+)(\])?(\[|\.)?/g;function Nu(r,t){r.seq.push(t),r.map[t.id]=t}function ty(r,t,e){const n=r.name,i=n.length;for(xl.lastIndex=0;;){const s=xl.exec(n),a=xl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Nu(e,c===void 0?new Zx(o,r,t):new Jx(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Qx(o),Nu(e,d)),e=d}}}class io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);ty(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Uu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const ey=37297;let ny=0;function iy(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Fu=new Wt;function sy(r){te._getMatrix(Fu,te.workingColorSpace,r);const t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case Co:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ou(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+iy(r.getShaderSource(t),a)}else return i}function ry(r,t){const e=sy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ay(r,t){let e;switch(t){case E_:e="Linear";break;case w_:e="Reinhard";break;case T_:e="Cineon";break;case Af:e="ACESFilmic";break;case C_:e="AgX";break;case R_:e="Neutral";break;case A_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const za=new G;function oy(){te.getLuminanceCoefficients(za);const r=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function cy(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hy(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Gr(r){return r!==""}function zu(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(r){return r.replace(uy,fy)}const dy=new Map;function fy(r,t){let e=$t[t];if(e===void 0){const n=dy.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}const py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(r){return r.replace(py,my)}function my(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Vu(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function _y(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ef?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===wf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function gy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vy(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===mr&&(t="ENVMAP_MODE_REFRACTION"),t}function xy(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Tf:t="ENVMAP_BLENDING_MULTIPLY";break;case b_:t="ENVMAP_BLENDING_MIX";break;case S_:t="ENVMAP_BLENDING_ADD";break}return t}function yy(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function My(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=_y(e),c=gy(e),h=vy(e),d=xy(e),u=yy(e),f=ly(e),_=cy(s),g=i.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?$t.tonemapping_pars_fragment:"",e.toneMapping!==ji?ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,ry("linearToOutputTexel",e.outputColorSpace),oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=Lc(a),a=zu(a,e),a=Bu(a,e),o=Lc(o),o=zu(o,e),o=Bu(o,e),a=ku(a),o=ku(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+a,x=v+p+o,T=Uu(i,i.VERTEX_SHADER,y),A=Uu(i,i.FRAGMENT_SHADER,x);i.attachShader(g,T),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(D){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(g).trim(),L=i.getShaderInfoLog(T).trim(),U=i.getShaderInfoLog(A).trim();let O=!0,I=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,T,A);else{const q=Ou(i,T,"vertex"),B=Ou(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+q+`
`+B)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||U==="")&&(I=!1);I&&(D.diagnostics={runnable:O,programLog:z,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(T),i.deleteShader(A),R=new io(i,g),b=hy(i,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,ey)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ny++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}let by=0;class Sy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ey(t),e.set(t,n)),n}}class Ey{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}}function wy(r,t,e,n,i,s,a){const o=new uh,l=new Sy,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,D,z,L){const U=z.fog,O=L.geometry,I=b.isMeshStandardMaterial?z.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||I),B=q&&q.mapping===Ao?q.image.height:null,J=_[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const lt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pt=lt!==void 0?lt.length:0;let at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let qt,K,nt,Mt;if(J){const ae=Qn[J];qt=ae.vertexShader,K=ae.fragmentShader}else qt=b.vertexShader,K=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),Mt=l.getFragmentShaderID(b);const ft=r.getRenderTarget(),It=r.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,Ft=L.isBatchedMesh===!0,ue=!!b.map,Yt=!!b.matcap,xe=!!q,H=!!b.aoMap,De=!!b.lightMap,Xt=!!b.bumpMap,jt=!!b.normalMap,Nt=!!b.displacementMap,oe=!!b.emissiveMap,Dt=!!b.metalnessMap,P=!!b.roughnessMap,E=b.anisotropy>0,$=b.clearcoat>0,it=b.dispersion>0,st=b.iridescence>0,tt=b.sheen>0,Tt=b.transmission>0,_t=E&&!!b.anisotropyMap,bt=$&&!!b.clearcoatMap,Zt=$&&!!b.clearcoatNormalMap,ct=$&&!!b.clearcoatRoughnessMap,St=st&&!!b.iridescenceMap,et=st&&!!b.iridescenceThicknessMap,rt=tt&&!!b.sheenColorMap,j=tt&&!!b.sheenRoughnessMap,ot=!!b.specularMap,ut=!!b.specularColorMap,Lt=!!b.specularIntensityMap,N=Tt&&!!b.transmissionMap,Q=Tt&&!!b.thicknessMap,W=!!b.gradientMap,Z=!!b.alphaMap,dt=b.alphaTest>0,vt=!!b.alphaHash,Ht=!!b.extensions;let we=ji;b.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(we=r.toneMapping);const He={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:qt,fragmentShader:K,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ft===null?r.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Mr,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:Yt,envMap:xe,envMapMode:xe&&q.mapping,envMapCubeUVHeight:B,aoMap:H,lightMap:De,bumpMap:Xt,normalMap:jt,displacementMap:u&&Nt,emissiveMap:oe,normalMapObjectSpace:jt&&b.normalMapType===I_,normalMapTangentSpace:jt&&b.normalMapType===Bf,metalnessMap:Dt,roughnessMap:P,anisotropy:E,anisotropyMap:_t,clearcoat:$,clearcoatMap:bt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ct,dispersion:it,iridescence:st,iridescenceMap:St,iridescenceThicknessMap:et,sheen:tt,sheenColorMap:rt,sheenRoughnessMap:j,specularMap:ot,specularColorMap:ut,specularIntensityMap:Lt,transmission:Tt,transmissionMap:N,thicknessMap:Q,gradientMap:W,opaque:b.transparent===!1&&b.blending===rr&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:dt,alphaHash:vt,combine:b.combine,mapUv:ue&&g(b.map.channel),aoMapUv:H&&g(b.aoMap.channel),lightMapUv:De&&g(b.lightMap.channel),bumpMapUv:Xt&&g(b.bumpMap.channel),normalMapUv:jt&&g(b.normalMap.channel),displacementMapUv:Nt&&g(b.displacementMap.channel),emissiveMapUv:oe&&g(b.emissiveMap.channel),metalnessMapUv:Dt&&g(b.metalnessMap.channel),roughnessMapUv:P&&g(b.roughnessMap.channel),anisotropyMapUv:_t&&g(b.anisotropyMap.channel),clearcoatMapUv:bt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(b.sheenRoughnessMap.channel),specularMapUv:ot&&g(b.specularMap.channel),specularColorMapUv:ut&&g(b.specularColorMap.channel),specularIntensityMapUv:Lt&&g(b.specularIntensityMap.channel),transmissionMapUv:N&&g(b.transmissionMap.channel),thicknessMapUv:Q&&g(b.thicknessMap.channel),alphaMapUv:Z&&g(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(jt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(ue||Z),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:at,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:we,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&te.getTransfer(b.map.colorSpace)===le,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&te.getTransfer(b.emissiveMap.colorSpace)===le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ei,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const M=_[b.type];let D;if(M){const z=Qn[M];D=lg.clone(z.uniforms)}else D=b.uniforms;return D}function T(b,M){let D;for(let z=0,L=h.length;z<L;z++){const U=h[z];if(U.cacheKey===M){D=U,++D.usedTimes;break}}return D===void 0&&(D=new My(r,M,b,s),h.push(D)),D}function A(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:R}}function Ty(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Ay(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Hu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Gu(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,_,g,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=m),t++,p}function o(d,u,f,_,g,m){const p=a(d,u,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,_,g,m){const p=a(d,u,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Ay),n.length>1&&n.sort(u||Hu),i.length>1&&i.sort(u||Hu)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Cy(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Gu,r.set(n,[a])):i>=s.length?(a=new Gu,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ry(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ee};break;case"SpotLight":e={position:new G,direction:new G,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=e,e}}}function Py(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Ly=0;function Dy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Iy(r){const t=new Ry,e=Py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const i=new G,s=new Me,a=new Me;function o(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,v=0,y=0,x=0,T=0,A=0,w=0;c.sort(Dy);for(let b=0,M=c.length;b<M;b++){const D=c[b],z=D.color,L=D.intensity,U=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*L,d+=z.g*L,u+=z.b*L;else if(D.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(D.sh.coefficients[I],L);w++}else if(D.isDirectionalLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,B=e.get(D);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=D.shadow.matrix,v++}n.directional[f]=I,f++}else if(D.isSpotLight){const I=t.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(z).multiplyScalar(L),I.distance=U,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,n.spot[g]=I;const q=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[g]=q.matrix,D.castShadow){const B=e.get(D);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=O,x++}g++}else if(D.isRectAreaLight){const I=t.get(D);I.color.copy(z).multiplyScalar(L),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=I,m++}else if(D.isPointLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){const q=D.shadow,B=e.get(D);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=D.shadow.matrix,y++}n.point[_]=I,_++}else if(D.isHemisphereLight){const I=t.get(D);I.skyColor.copy(D.color).multiplyScalar(L),I.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[p]=I,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==f||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,R.directionalLength=f,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=w,n.version=Ly++)}function l(c,h){let d=0,u=0,f=0,_=0,g=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Wu(r){const t=new Iy(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ny(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Wu(r),t.set(i,[o])):s>=a.length?(o=new Wu(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Uy extends Sr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=L_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fy extends Sr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`;function By(r,t,e){let n=new dh;const i=new Qt,s=new Qt,a=new he,o=new Uy({depthPacking:D_}),l=new Fy,c={},h=e.maxTextureSize,d={[Qi]:je,[je]:Qi,[ei]:ei},u=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Oy,fragmentShader:zy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new Li;_.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new pe(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ef;let p=this.type;this.render=function(A,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=r.getRenderTarget(),M=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Yi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const L=p!==xi&&this.type===xi,U=p===xi&&this.type!==xi;for(let O=0,I=A.length;O<I;O++){const q=A[O],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const J=B.getFrameExtents();if(i.multiply(J),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,B.mapSize.y=s.y)),B.map===null||L===!0||U===!0){const pt=this.type!==xi?{minFilter:Xn,magFilter:Xn}:{};B.map!==null&&B.map.dispose(),B.map=new Ts(i.x,i.y,pt),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();const lt=B.getViewportCount();for(let pt=0;pt<lt;pt++){const at=B.getViewport(pt);a.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),z.viewport(a),B.updateMatrices(q,pt),n=B.getFrustum(),x(w,R,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===xi&&v(B,R),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,M,D)};function v(A,w){const R=t.update(g);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ts(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(w,null,R,u,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(w,null,R,f,g,null)}function y(A,w,R,b){let M=null;const D=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=M.uuid,L=w.uuid;let U=c[z];U===void 0&&(U={},c[z]=U);let O=U[L];O===void 0&&(O=M.clone(),U[L]=O,w.addEventListener("dispose",T)),M=O}if(M.visible=w.visible,M.wireframe=w.wireframe,b===xi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:d[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=r.properties.get(M);z.light=R}return M}function x(A,w,R,b,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===xi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const L=t.update(A),U=A.material;if(Array.isArray(U)){const O=L.groups;for(let I=0,q=O.length;I<q;I++){const B=O[I],J=U[B.materialIndex];if(J&&J.visible){const lt=y(A,J,b,M);A.onBeforeShadow(r,A,w,R,L,lt,B),r.renderBufferDirect(R,null,L,lt,A,B),A.onAfterShadow(r,A,w,R,L,lt,B)}}}else if(U.visible){const O=y(A,U,b,M);A.onBeforeShadow(r,A,w,R,L,O,null),r.renderBufferDirect(R,null,L,O,A,null),A.onAfterShadow(r,A,w,R,L,O,null)}}const z=A.children;for(let L=0,U=z.length;L<U;L++)x(z[L],w,R,b,M)}function T(A){A.target.removeEventListener("dispose",T);for(const R in c){const b=c[R],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const ky={[ql]:Xl,[Yl]:Zl,[jl]:Jl,[fr]:Kl,[Xl]:ql,[Zl]:Yl,[Jl]:jl,[Kl]:fr};function Vy(r,t){function e(){let N=!1;const Q=new he;let W=null;const Z=new he(0,0,0,0);return{setMask:function(dt){W!==dt&&!N&&(r.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){N=dt},setClear:function(dt,vt,Ht,we,He){He===!0&&(dt*=we,vt*=we,Ht*=we),Q.set(dt,vt,Ht,we),Z.equals(Q)===!1&&(r.clearColor(dt,vt,Ht,we),Z.copy(Q))},reset:function(){N=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,W=null,Z=null,dt=null;return{setReversed:function(vt){if(Q!==vt){const Ht=t.get("EXT_clip_control");Q?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const we=dt;dt=null,this.setClear(we)}Q=vt},getReversed:function(){return Q},setTest:function(vt){vt?ft(r.DEPTH_TEST):It(r.DEPTH_TEST)},setMask:function(vt){W!==vt&&!N&&(r.depthMask(vt),W=vt)},setFunc:function(vt){if(Q&&(vt=ky[vt]),Z!==vt){switch(vt){case ql:r.depthFunc(r.NEVER);break;case Xl:r.depthFunc(r.ALWAYS);break;case Yl:r.depthFunc(r.LESS);break;case fr:r.depthFunc(r.LEQUAL);break;case jl:r.depthFunc(r.EQUAL);break;case Kl:r.depthFunc(r.GEQUAL);break;case Zl:r.depthFunc(r.GREATER);break;case Jl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=vt}},setLocked:function(vt){N=vt},setClear:function(vt){dt!==vt&&(Q&&(vt=1-vt),r.clearDepth(vt),dt=vt)},reset:function(){N=!1,W=null,Z=null,dt=null,Q=!1}}}function i(){let N=!1,Q=null,W=null,Z=null,dt=null,vt=null,Ht=null,we=null,He=null;return{setTest:function(ae){N||(ae?ft(r.STENCIL_TEST):It(r.STENCIL_TEST))},setMask:function(ae){Q!==ae&&!N&&(r.stencilMask(ae),Q=ae)},setFunc:function(ae,zn,oi){(W!==ae||Z!==zn||dt!==oi)&&(r.stencilFunc(ae,zn,oi),W=ae,Z=zn,dt=oi)},setOp:function(ae,zn,oi){(vt!==ae||Ht!==zn||we!==oi)&&(r.stencilOp(ae,zn,oi),vt=ae,Ht=zn,we=oi)},setLocked:function(ae){N=ae},setClear:function(ae){He!==ae&&(r.clearStencil(ae),He=ae)},reset:function(){N=!1,Q=null,W=null,Z=null,dt=null,vt=null,Ht=null,we=null,He=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,y=null,x=null,T=null,A=null,w=new ee(0,0,0),R=0,b=!1,M=null,D=null,z=null,L=null,U=null;const O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,q=0;const B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=q>=2);let J=null,lt={};const pt=r.getParameter(r.SCISSOR_BOX),at=r.getParameter(r.VIEWPORT),qt=new he().fromArray(pt),K=new he().fromArray(at);function nt(N,Q,W,Z){const dt=new Uint8Array(4),vt=r.createTexture();r.bindTexture(N,vt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ht=0;Ht<W;Ht++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(Q+Ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return vt}const Mt={};Mt[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(r.DEPTH_TEST),a.setFunc(fr),Xt(!1),jt(Kh),ft(r.CULL_FACE),H(Yi);function ft(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function It(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ut(N,Q){return d[N]!==Q?(r.bindFramebuffer(N,Q),d[N]=Q,N===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Q),N===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ft(N,Q){let W=f,Z=!1;if(N){W=u.get(Q),W===void 0&&(W=[],u.set(Q,W));const dt=N.textures;if(W.length!==dt.length||W[0]!==r.COLOR_ATTACHMENT0){for(let vt=0,Ht=dt.length;vt<Ht;vt++)W[vt]=r.COLOR_ATTACHMENT0+vt;W.length=dt.length,Z=!0}}else W[0]!==r.BACK&&(W[0]=r.BACK,Z=!0);Z&&r.drawBuffers(W)}function ue(N){return _!==N?(r.useProgram(N),_=N,!0):!1}const Yt={[ps]:r.FUNC_ADD,[r_]:r.FUNC_SUBTRACT,[a_]:r.FUNC_REVERSE_SUBTRACT};Yt[o_]=r.MIN,Yt[l_]=r.MAX;const xe={[c_]:r.ZERO,[h_]:r.ONE,[u_]:r.SRC_COLOR,[Wl]:r.SRC_ALPHA,[g_]:r.SRC_ALPHA_SATURATE,[m_]:r.DST_COLOR,[f_]:r.DST_ALPHA,[d_]:r.ONE_MINUS_SRC_COLOR,[$l]:r.ONE_MINUS_SRC_ALPHA,[__]:r.ONE_MINUS_DST_COLOR,[p_]:r.ONE_MINUS_DST_ALPHA,[v_]:r.CONSTANT_COLOR,[x_]:r.ONE_MINUS_CONSTANT_COLOR,[y_]:r.CONSTANT_ALPHA,[M_]:r.ONE_MINUS_CONSTANT_ALPHA};function H(N,Q,W,Z,dt,vt,Ht,we,He,ae){if(N===Yi){g===!0&&(It(r.BLEND),g=!1);return}if(g===!1&&(ft(r.BLEND),g=!0),N!==s_){if(N!==m||ae!==b){if((p!==ps||x!==ps)&&(r.blendEquation(r.FUNC_ADD),p=ps,x=ps),ae)switch(N){case rr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mo:r.blendFunc(r.ONE,r.ONE);break;case Zh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case rr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mo:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Zh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,T=null,A=null,w.set(0,0,0),R=0,m=N,b=ae}return}dt=dt||Q,vt=vt||W,Ht=Ht||Z,(Q!==p||dt!==x)&&(r.blendEquationSeparate(Yt[Q],Yt[dt]),p=Q,x=dt),(W!==v||Z!==y||vt!==T||Ht!==A)&&(r.blendFuncSeparate(xe[W],xe[Z],xe[vt],xe[Ht]),v=W,y=Z,T=vt,A=Ht),(we.equals(w)===!1||He!==R)&&(r.blendColor(we.r,we.g,we.b,He),w.copy(we),R=He),m=N,b=!1}function De(N,Q){N.side===ei?It(r.CULL_FACE):ft(r.CULL_FACE);let W=N.side===je;Q&&(W=!W),Xt(W),N.blending===rr&&N.transparent===!1?H(Yi):H(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const Z=N.stencilWrite;o.setTest(Z),Z&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(r.SAMPLE_ALPHA_TO_COVERAGE):It(r.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){M!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),M=N)}function jt(N){N!==n_?(ft(r.CULL_FACE),N!==D&&(N===Kh?r.cullFace(r.BACK):N===i_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):It(r.CULL_FACE),D=N}function Nt(N){N!==z&&(I&&r.lineWidth(N),z=N)}function oe(N,Q,W){N?(ft(r.POLYGON_OFFSET_FILL),(L!==Q||U!==W)&&(r.polygonOffset(Q,W),L=Q,U=W)):It(r.POLYGON_OFFSET_FILL)}function Dt(N){N?ft(r.SCISSOR_TEST):It(r.SCISSOR_TEST)}function P(N){N===void 0&&(N=r.TEXTURE0+O-1),J!==N&&(r.activeTexture(N),J=N)}function E(N,Q,W){W===void 0&&(J===null?W=r.TEXTURE0+O-1:W=J);let Z=lt[W];Z===void 0&&(Z={type:void 0,texture:void 0},lt[W]=Z),(Z.type!==N||Z.texture!==Q)&&(J!==W&&(r.activeTexture(W),J=W),r.bindTexture(N,Q||Mt[N]),Z.type=N,Z.texture=Q)}function $(){const N=lt[J];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function it(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(N){qt.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),qt.copy(N))}function j(N){K.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function ot(N,Q){let W=c.get(Q);W===void 0&&(W=new WeakMap,c.set(Q,W));let Z=W.get(N);Z===void 0&&(Z=r.getUniformBlockIndex(Q,N.name),W.set(N,Z))}function ut(N,Q){const Z=c.get(Q).get(N);l.get(Q)!==Z&&(r.uniformBlockBinding(Q,Z,N.__bindingPointIndex),l.set(Q,Z))}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},J=null,lt={},d={},u=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,y=null,x=null,T=null,A=null,w=new ee(0,0,0),R=0,b=!1,M=null,D=null,z=null,L=null,U=null,qt.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ft,disable:It,bindFramebuffer:Ut,drawBuffers:Ft,useProgram:ue,setBlending:H,setMaterial:De,setFlipSided:Xt,setCullFace:jt,setLineWidth:Nt,setPolygonOffset:oe,setScissorTest:Dt,activeTexture:P,bindTexture:E,unbindTexture:$,compressedTexImage2D:it,compressedTexImage3D:st,texImage2D:St,texImage3D:et,updateUBOMapping:ot,uniformBlockBinding:ut,texStorage2D:Zt,texStorage3D:ct,texSubImage2D:tt,texSubImage3D:Tt,compressedTexSubImage2D:_t,compressedTexSubImage3D:bt,scissor:rt,viewport:j,reset:Lt}}function $u(r,t,e,n){const i=Hy(n);switch(e){case Df:return r*t;case Nf:return r*t;case Uf:return r*t*2;case Ff:return r*t/i.components*i.byteLength;case oh:return r*t/i.components*i.byteLength;case Of:return r*t*2/i.components*i.byteLength;case lh:return r*t*2/i.components*i.byteLength;case If:return r*t*3/i.components*i.byteLength;case $n:return r*t*4/i.components*i.byteLength;case ch:return r*t*4/i.components*i.byteLength;case Ja:case Qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(r,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(r,8)*Math.max(t,8)/2;case oc:case lc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case no:case Ec:case wc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case zf:case Tc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ac:case Cc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hy(r){switch(r){case Ci:case Rf:return{byteLength:1,components:1};case ra:case Pf:case ha:return{byteLength:2,components:1};case rh:case ah:return{byteLength:2,components:4};case ws:case sh:case bi:return{byteLength:4,components:1};case Lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Gy(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return f?new OffscreenCanvas(P,E):go("canvas")}function g(P,E,$){let it=1;const st=Dt(P);if((st.width>$||st.height>$)&&(it=$/Math.max(st.width,st.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const tt=Math.floor(it*st.width),Tt=Math.floor(it*st.height);d===void 0&&(d=_(tt,Tt));const _t=E?_(tt,Tt):d;return _t.width=tt,_t.height=Tt,_t.getContext("2d").drawImage(P,0,0,tt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+Tt+")."),_t}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,E,$,it,st=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=E;if(E===r.RED&&($===r.FLOAT&&(tt=r.R32F),$===r.HALF_FLOAT&&(tt=r.R16F),$===r.UNSIGNED_BYTE&&(tt=r.R8)),E===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(tt=r.R8UI),$===r.UNSIGNED_SHORT&&(tt=r.R16UI),$===r.UNSIGNED_INT&&(tt=r.R32UI),$===r.BYTE&&(tt=r.R8I),$===r.SHORT&&(tt=r.R16I),$===r.INT&&(tt=r.R32I)),E===r.RG&&($===r.FLOAT&&(tt=r.RG32F),$===r.HALF_FLOAT&&(tt=r.RG16F),$===r.UNSIGNED_BYTE&&(tt=r.RG8)),E===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(tt=r.RG8UI),$===r.UNSIGNED_SHORT&&(tt=r.RG16UI),$===r.UNSIGNED_INT&&(tt=r.RG32UI),$===r.BYTE&&(tt=r.RG8I),$===r.SHORT&&(tt=r.RG16I),$===r.INT&&(tt=r.RG32I)),E===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(tt=r.RGB8UI),$===r.UNSIGNED_SHORT&&(tt=r.RGB16UI),$===r.UNSIGNED_INT&&(tt=r.RGB32UI),$===r.BYTE&&(tt=r.RGB8I),$===r.SHORT&&(tt=r.RGB16I),$===r.INT&&(tt=r.RGB32I)),E===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(tt=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(tt=r.RGBA16UI),$===r.UNSIGNED_INT&&(tt=r.RGBA32UI),$===r.BYTE&&(tt=r.RGBA8I),$===r.SHORT&&(tt=r.RGBA16I),$===r.INT&&(tt=r.RGBA32I)),E===r.RGB&&$===r.UNSIGNED_INT_5_9_9_9_REV&&(tt=r.RGB9_E5),E===r.RGBA){const Tt=st?Co:te.getTransfer(it);$===r.FLOAT&&(tt=r.RGBA32F),$===r.HALF_FLOAT&&(tt=r.RGBA16F),$===r.UNSIGNED_BYTE&&(tt=Tt===le?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(tt=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(tt=r.RGB5_A1)}return(tt===r.R16F||tt===r.R32F||tt===r.RG16F||tt===r.RG32F||tt===r.RGBA16F||tt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(P,E){let $;return P?E===null||E===ws||E===_r?$=r.DEPTH24_STENCIL8:E===bi?$=r.DEPTH32F_STENCIL8:E===ra&&($=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ws||E===_r?$=r.DEPTH_COMPONENT24:E===bi?$=r.DEPTH_COMPONENT32F:E===ra&&($=r.DEPTH_COMPONENT16),$}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xn&&P.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&h.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),M(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const $=P.source,it=u.get($);if(it){const st=it[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(P),Object.keys(it).length===0&&u.delete($)}n.remove(P)}function b(P){const E=n.get(P);r.deleteTexture(E.__webglTexture);const $=P.source,it=u.get($);delete it[E.__cacheKey],a.memory.textures--}function M(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let st=0;st<E.__webglFramebuffer[it].length;st++)r.deleteFramebuffer(E.__webglFramebuffer[it][st]);else r.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)r.deleteFramebuffer(E.__webglFramebuffer[it]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=P.textures;for(let it=0,st=$.length;it<st;it++){const tt=n.get($[it]);tt.__webglTexture&&(r.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove($[it])}n.remove(P)}let D=0;function z(){D=0}function L(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function U(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function O(P,E){const $=n.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){const it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K($,P,E);return}}e.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+E)}function I(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){K($,P,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+E)}function q(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){K($,P,E);return}e.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+E)}function B(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){nt($,P,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+E)}const J={[ec]:r.REPEAT,[vs]:r.CLAMP_TO_EDGE,[nc]:r.MIRRORED_REPEAT},lt={[Xn]:r.NEAREST,[P_]:r.NEAREST_MIPMAP_NEAREST,[va]:r.NEAREST_MIPMAP_LINEAR,[ii]:r.LINEAR,[$o]:r.LINEAR_MIPMAP_NEAREST,[xs]:r.LINEAR_MIPMAP_LINEAR},pt={[N_]:r.NEVER,[k_]:r.ALWAYS,[U_]:r.LESS,[kf]:r.LEQUAL,[F_]:r.EQUAL,[B_]:r.GEQUAL,[O_]:r.GREATER,[z_]:r.NOTEQUAL};function at(P,E){if(E.type===bi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ii||E.magFilter===$o||E.magFilter===va||E.magFilter===xs||E.minFilter===ii||E.minFilter===$o||E.minFilter===va||E.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,J[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,J[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,J[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,lt[E.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,lt[E.minFilter]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xn||E.minFilter!==va&&E.minFilter!==xs||E.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function qt(P,E){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const it=E.source;let st=u.get(it);st===void 0&&(st={},u.set(it,st));const tt=U(E);if(tt!==P.__cacheKey){st[tt]===void 0&&(st[tt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,$=!0),st[tt].usedTimes++;const Tt=st[P.__cacheKey];Tt!==void 0&&(st[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&b(E)),P.__cacheKey=tt,P.__webglTexture=st[tt].texture}return $}function K(P,E,$){let it=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=r.TEXTURE_3D);const st=qt(P,E),tt=E.source;e.bindTexture(it,P.__webglTexture,r.TEXTURE0+$);const Tt=n.get(tt);if(tt.version!==Tt.__version||st===!0){e.activeTexture(r.TEXTURE0+$);const _t=te.getPrimaries(te.workingColorSpace),bt=E.colorSpace===Hi?null:te.getPrimaries(E.colorSpace),Zt=E.colorSpace===Hi||_t===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ct=g(E.image,!1,i.maxTextureSize);ct=oe(E,ct);const St=s.convert(E.format,E.colorSpace),et=s.convert(E.type);let rt=y(E.internalFormat,St,et,E.colorSpace,E.isVideoTexture);at(it,E);let j;const ot=E.mipmaps,ut=E.isVideoTexture!==!0,Lt=Tt.__version===void 0||st===!0,N=tt.dataReady,Q=T(E,ct);if(E.isDepthTexture)rt=x(E.format===gr,E.type),Lt&&(ut?e.texStorage2D(r.TEXTURE_2D,1,rt,ct.width,ct.height):e.texImage2D(r.TEXTURE_2D,0,rt,ct.width,ct.height,0,St,et,null));else if(E.isDataTexture)if(ot.length>0){ut&&Lt&&e.texStorage2D(r.TEXTURE_2D,Q,rt,ot[0].width,ot[0].height);for(let W=0,Z=ot.length;W<Z;W++)j=ot[W],ut?N&&e.texSubImage2D(r.TEXTURE_2D,W,0,0,j.width,j.height,St,et,j.data):e.texImage2D(r.TEXTURE_2D,W,rt,j.width,j.height,0,St,et,j.data);E.generateMipmaps=!1}else ut?(Lt&&e.texStorage2D(r.TEXTURE_2D,Q,rt,ct.width,ct.height),N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ct.width,ct.height,St,et,ct.data)):e.texImage2D(r.TEXTURE_2D,0,rt,ct.width,ct.height,0,St,et,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&Lt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Q,rt,ot[0].width,ot[0].height,ct.depth);for(let W=0,Z=ot.length;W<Z;W++)if(j=ot[W],E.format!==$n)if(St!==null)if(ut){if(N)if(E.layerUpdates.size>0){const dt=$u(j.width,j.height,E.format,E.type);for(const vt of E.layerUpdates){const Ht=j.data.subarray(vt*dt/j.data.BYTES_PER_ELEMENT,(vt+1)*dt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,vt,j.width,j.height,1,St,Ht)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,j.width,j.height,ct.depth,St,j.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,W,rt,j.width,j.height,ct.depth,0,j.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?N&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,j.width,j.height,ct.depth,St,et,j.data):e.texImage3D(r.TEXTURE_2D_ARRAY,W,rt,j.width,j.height,ct.depth,0,St,et,j.data)}else{ut&&Lt&&e.texStorage2D(r.TEXTURE_2D,Q,rt,ot[0].width,ot[0].height);for(let W=0,Z=ot.length;W<Z;W++)j=ot[W],E.format!==$n?St!==null?ut?N&&e.compressedTexSubImage2D(r.TEXTURE_2D,W,0,0,j.width,j.height,St,j.data):e.compressedTexImage2D(r.TEXTURE_2D,W,rt,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?N&&e.texSubImage2D(r.TEXTURE_2D,W,0,0,j.width,j.height,St,et,j.data):e.texImage2D(r.TEXTURE_2D,W,rt,j.width,j.height,0,St,et,j.data)}else if(E.isDataArrayTexture)if(ut){if(Lt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Q,rt,ct.width,ct.height,ct.depth),N)if(E.layerUpdates.size>0){const W=$u(ct.width,ct.height,E.format,E.type);for(const Z of E.layerUpdates){const dt=ct.data.subarray(Z*W/ct.data.BYTES_PER_ELEMENT,(Z+1)*W/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,ct.width,ct.height,1,St,et,dt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,St,et,ct.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,rt,ct.width,ct.height,ct.depth,0,St,et,ct.data);else if(E.isData3DTexture)ut?(Lt&&e.texStorage3D(r.TEXTURE_3D,Q,rt,ct.width,ct.height,ct.depth),N&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,St,et,ct.data)):e.texImage3D(r.TEXTURE_3D,0,rt,ct.width,ct.height,ct.depth,0,St,et,ct.data);else if(E.isFramebufferTexture){if(Lt)if(ut)e.texStorage2D(r.TEXTURE_2D,Q,rt,ct.width,ct.height);else{let W=ct.width,Z=ct.height;for(let dt=0;dt<Q;dt++)e.texImage2D(r.TEXTURE_2D,dt,rt,W,Z,0,St,et,null),W>>=1,Z>>=1}}else if(ot.length>0){if(ut&&Lt){const W=Dt(ot[0]);e.texStorage2D(r.TEXTURE_2D,Q,rt,W.width,W.height)}for(let W=0,Z=ot.length;W<Z;W++)j=ot[W],ut?N&&e.texSubImage2D(r.TEXTURE_2D,W,0,0,St,et,j):e.texImage2D(r.TEXTURE_2D,W,rt,St,et,j);E.generateMipmaps=!1}else if(ut){if(Lt){const W=Dt(ct);e.texStorage2D(r.TEXTURE_2D,Q,rt,W.width,W.height)}N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,St,et,ct)}else e.texImage2D(r.TEXTURE_2D,0,rt,St,et,ct);m(E)&&p(it),Tt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function nt(P,E,$){if(E.image.length!==6)return;const it=qt(P,E),st=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+$);const tt=n.get(st);if(st.version!==tt.__version||it===!0){e.activeTexture(r.TEXTURE0+$);const Tt=te.getPrimaries(te.workingColorSpace),_t=E.colorSpace===Hi?null:te.getPrimaries(E.colorSpace),bt=E.colorSpace===Hi||Tt===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Zt=E.isCompressedTexture||E.image[0].isCompressedTexture,ct=E.image[0]&&E.image[0].isDataTexture,St=[];for(let Z=0;Z<6;Z++)!Zt&&!ct?St[Z]=g(E.image[Z],!0,i.maxCubemapSize):St[Z]=ct?E.image[Z].image:E.image[Z],St[Z]=oe(E,St[Z]);const et=St[0],rt=s.convert(E.format,E.colorSpace),j=s.convert(E.type),ot=y(E.internalFormat,rt,j,E.colorSpace),ut=E.isVideoTexture!==!0,Lt=tt.__version===void 0||it===!0,N=st.dataReady;let Q=T(E,et);at(r.TEXTURE_CUBE_MAP,E);let W;if(Zt){ut&&Lt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Q,ot,et.width,et.height);for(let Z=0;Z<6;Z++){W=St[Z].mipmaps;for(let dt=0;dt<W.length;dt++){const vt=W[dt];E.format!==$n?rt!==null?ut?N&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,vt.width,vt.height,rt,vt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,ot,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,vt.width,vt.height,rt,j,vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,ot,vt.width,vt.height,0,rt,j,vt.data)}}}else{if(W=E.mipmaps,ut&&Lt){W.length>0&&Q++;const Z=Dt(St[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Q,ot,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ct){ut?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,St[Z].width,St[Z].height,rt,j,St[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ot,St[Z].width,St[Z].height,0,rt,j,St[Z].data);for(let dt=0;dt<W.length;dt++){const Ht=W[dt].image[Z].image;ut?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Ht.width,Ht.height,rt,j,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,ot,Ht.width,Ht.height,0,rt,j,Ht.data)}}else{ut?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,rt,j,St[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ot,rt,j,St[Z]);for(let dt=0;dt<W.length;dt++){const vt=W[dt];ut?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,rt,j,vt.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,ot,rt,j,vt.image[Z])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),tt.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Mt(P,E,$,it,st,tt){const Tt=s.convert($.format,$.colorSpace),_t=s.convert($.type),bt=y($.internalFormat,Tt,_t,$.colorSpace),Zt=n.get(E),ct=n.get($);if(ct.__renderTarget=E,!Zt.__hasExternalTextures){const St=Math.max(1,E.width>>tt),et=Math.max(1,E.height>>tt);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,bt,St,et,E.depth,0,Tt,_t,null):e.texImage2D(st,tt,bt,St,et,0,Tt,_t,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),jt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,st,ct.__webglTexture,0,Xt(E)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,st,ct.__webglTexture,tt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(P,E,$){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){const it=E.depthTexture,st=it&&it.isDepthTexture?it.type:null,tt=x(E.stencilBuffer,st),Tt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=Xt(E);jt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_t,tt,E.width,E.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,_t,tt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,tt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,P)}else{const it=E.textures;for(let st=0;st<it.length;st++){const tt=it[st],Tt=s.convert(tt.format,tt.colorSpace),_t=s.convert(tt.type),bt=y(tt.internalFormat,Tt,_t,tt.colorSpace),Zt=Xt(E);$&&jt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt,bt,E.width,E.height):jt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt,bt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,bt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function It(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const st=it.__webglTexture,tt=Xt(E);if(E.depthTexture.format===ar)jt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0);else if(E.depthTexture.format===gr)jt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Ut(P){const E=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const it=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",st)};it.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=it}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");It(E.__webglFramebuffer,P)}else if($){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=r.createRenderbuffer(),ft(E.__webglDepthbuffer[it],P,!1);else{const st=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ft(E.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,st)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ft(P,E,$){const it=n.get(P);E!==void 0&&Mt(it.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&Ut(P)}function ue(P){const E=P.texture,$=n.get(P),it=n.get(E);P.addEventListener("dispose",w);const st=P.textures,tt=P.isWebGLCubeRenderTarget===!0,Tt=st.length>1;if(Tt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=E.version,a.memory.textures++),tt){$.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[_t]=[];for(let bt=0;bt<E.mipmaps.length;bt++)$.__webglFramebuffer[_t][bt]=r.createFramebuffer()}else $.__webglFramebuffer[_t]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)$.__webglFramebuffer[_t]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let _t=0,bt=st.length;_t<bt;_t++){const Zt=n.get(st[_t]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&jt(P)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _t=0;_t<st.length;_t++){const bt=st[_t];$.__webglColorRenderbuffer[_t]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[_t]);const Zt=s.convert(bt.format,bt.colorSpace),ct=s.convert(bt.type),St=y(bt.internalFormat,Zt,ct,bt.colorSpace,P.isXRRenderTarget===!0),et=Xt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,et,St,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,$.__webglColorRenderbuffer[_t])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),ft($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(tt){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),at(r.TEXTURE_CUBE_MAP,E);for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)Mt($.__webglFramebuffer[_t][bt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,bt);else Mt($.__webglFramebuffer[_t],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let _t=0,bt=st.length;_t<bt;_t++){const Zt=st[_t],ct=n.get(Zt);e.bindTexture(r.TEXTURE_2D,ct.__webglTexture),at(r.TEXTURE_2D,Zt),Mt($.__webglFramebuffer,P,Zt,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,0),m(Zt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let _t=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(_t,it.__webglTexture),at(_t,E),E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)Mt($.__webglFramebuffer[bt],P,E,r.COLOR_ATTACHMENT0,_t,bt);else Mt($.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,_t,0);m(E)&&p(_t),e.unbindTexture()}P.depthBuffer&&Ut(P)}function Yt(P){const E=P.textures;for(let $=0,it=E.length;$<it;$++){const st=E[$];if(m(st)){const tt=v(P),Tt=n.get(st).__webglTexture;e.bindTexture(tt,Tt),p(tt),e.unbindTexture()}}}const xe=[],H=[];function De(P){if(P.samples>0){if(jt(P)===!1){const E=P.textures,$=P.width,it=P.height;let st=r.COLOR_BUFFER_BIT;const tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(P),_t=E.length>1;if(_t)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),_t){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);const Zt=n.get(E[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Zt,0)}r.blitFramebuffer(0,0,$,it,0,0,$,it,st,r.NEAREST),l===!0&&(xe.length=0,H.length=0,xe.push(r.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xe.push(tt),H.push(tt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,H)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),_t)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);const Zt=n.get(E[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,Zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Xt(P){return Math.min(i.maxSamples,P.samples)}function jt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Nt(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function oe(P,E){const $=P.colorSpace,it=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==Mr&&$!==Hi&&(te.getTransfer($)===le?(it!==$n||st!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=z,this.setTexture2D=O,this.setTexture2DArray=I,this.setTexture3D=q,this.setTextureCube=B,this.rebindTextures=Ft,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=jt}function Wy(r,t){function e(n,i=Hi){let s;const a=te.getTransfer(i);if(n===Ci)return r.UNSIGNED_BYTE;if(n===rh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Lf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Rf)return r.BYTE;if(n===Pf)return r.SHORT;if(n===ra)return r.UNSIGNED_SHORT;if(n===sh)return r.INT;if(n===ws)return r.UNSIGNED_INT;if(n===bi)return r.FLOAT;if(n===ha)return r.HALF_FLOAT;if(n===Df)return r.ALPHA;if(n===If)return r.RGB;if(n===$n)return r.RGBA;if(n===Nf)return r.LUMINANCE;if(n===Uf)return r.LUMINANCE_ALPHA;if(n===ar)return r.DEPTH_COMPONENT;if(n===gr)return r.DEPTH_STENCIL;if(n===Ff)return r.RED;if(n===oh)return r.RED_INTEGER;if(n===Of)return r.RG;if(n===lh)return r.RG_INTEGER;if(n===ch)return r.RGBA_INTEGER;if(n===Ja||n===Qa||n===to||n===eo)if(a===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ic)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===oc||n===lc)return a===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===_c||n===gc||n===vc||n===xc||n===yc||n===Mc||n===bc||n===Sc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===hc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===Ec||n===wc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===no)return a===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zf||n===Tc||n===Ac||n===Cc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===no)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class $y extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ba extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qy={type:"move"};class yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ba;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`;class jy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ke,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ts({vertexShader:Xy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new xr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ky extends br{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null;const g=new jy,m=e.getContextAttributes();let p=null,v=null;const y=[],x=[],T=new Qt;let A=null;const w=new xn;w.viewport=new he;const R=new xn;R.viewport=new he;const b=[w,R],M=new $y;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=y[K];return nt===void 0&&(nt=new yl,y[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=y[K];return nt===void 0&&(nt=new yl,y[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=y[K];return nt===void 0&&(nt=new yl,y[K]=nt),nt.getHandSpace()};function L(K){const nt=x.indexOf(K.inputSource);if(nt===-1)return;const Mt=y[nt];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",O);for(let K=0;K<y.length;K++){const nt=x[K];nt!==null&&(x[K]=null,y[K].disconnect(nt))}D=null,z=null,g.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,v=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",U),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ts(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,Mt=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?gr:ar,Mt=m.stencil?_r:ws);const It={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(It),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ts(u.textureWidth,u.textureHeight,{format:$n,type:Ci,depthTexture:new Qf(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),qt.setContext(i),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(K){for(let nt=0;nt<K.removed.length;nt++){const Mt=K.removed[nt],ft=x.indexOf(Mt);ft>=0&&(x[ft]=null,y[ft].disconnect(Mt))}for(let nt=0;nt<K.added.length;nt++){const Mt=K.added[nt];let ft=x.indexOf(Mt);if(ft===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=x.length){x.push(Mt),ft=Ut;break}else if(x[Ut]===null){x[Ut]=Mt,ft=Ut;break}if(ft===-1)break}const It=y[ft];It&&It.connect(Mt)}}const I=new G,q=new G;function B(K,nt,Mt){I.setFromMatrixPosition(nt.matrixWorld),q.setFromMatrixPosition(Mt.matrixWorld);const ft=I.distanceTo(q),It=nt.projectionMatrix.elements,Ut=Mt.projectionMatrix.elements,Ft=It[14]/(It[10]-1),ue=It[14]/(It[10]+1),Yt=(It[9]+1)/It[5],xe=(It[9]-1)/It[5],H=(It[8]-1)/It[0],De=(Ut[8]+1)/Ut[0],Xt=Ft*H,jt=Ft*De,Nt=ft/(-H+De),oe=Nt*-H;if(nt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(oe),K.translateZ(Nt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Dt=Ft+Nt,P=ue+Nt,E=Xt-oe,$=jt+(ft-oe),it=Yt*ue/P*Dt,st=xe*ue/P*Dt;K.projectionMatrix.makePerspective(E,$,it,st,Dt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let nt=K.near,Mt=K.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),M.near=R.near=w.near=nt,M.far=R.far=w.far=Mt,(D!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,z=M.far),w.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,M.layers.mask=w.layers.mask|R.layers.mask;const ft=K.parent,It=M.cameras;J(M,ft);for(let Ut=0;Ut<It.length;Ut++)J(It[Ut],ft);It.length===2?B(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),lt(K,M,ft)};function lt(K,nt,Mt){Mt===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let pt=null;function at(K,nt){if(h=nt.getViewerPose(c||a),_=nt,h!==null){const Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ft=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,ft=!0);for(let Ut=0;Ut<Mt.length;Ut++){const Ft=Mt[Ut];let ue=null;if(f!==null)ue=f.getViewport(Ft);else{const xe=d.getViewSubImage(u,Ft);ue=xe.viewport,Ut===0&&(t.setRenderTargetTextures(v,xe.colorTexture,u.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(v))}let Yt=b[Ut];Yt===void 0&&(Yt=new xn,Yt.layers.enable(Ut),Yt.viewport=new he,b[Ut]=Yt),Yt.matrix.fromArray(Ft.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ft.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),Ut===0&&(M.matrix.copy(Yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ft===!0&&M.cameras.push(Yt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const Ut=d.getDepthInformation(Mt[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(t,Ut,i.renderState)}}for(let Mt=0;Mt<y.length;Mt++){const ft=x[Mt],It=y[Mt];ft!==null&&It!==void 0&&It.update(ft,nt,c||a)}pt&&pt(K,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),_=null}const qt=new Zf;qt.setAnimationLoop(at),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}}const hs=new ai,Zy=new Me;function Jy(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yf(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,hs.copy(x),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(hs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qy(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(_(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(v,T);const A=t.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function h(v){const y=d();v.__bindingPointIndex=y;const x=r.createBuffer(),T=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,T,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=i[v.id],x=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,w=x.length;A<w;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,M=R.length;b<M;b++){const D=R[b];if(f(D,A,b,T)===!0){const z=D.__offset,L=Array.isArray(D.value)?D.value:[D.value];let U=0;for(let O=0;O<L.length;O++){const I=L[O],q=g(I);typeof I=="number"||typeof I=="boolean"?(D.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,z+U,D.__data)):I.isMatrix3?(D.__data[0]=I.elements[0],D.__data[1]=I.elements[1],D.__data[2]=I.elements[2],D.__data[3]=0,D.__data[4]=I.elements[3],D.__data[5]=I.elements[4],D.__data[6]=I.elements[5],D.__data[7]=0,D.__data[8]=I.elements[6],D.__data[9]=I.elements[7],D.__data[10]=I.elements[8],D.__data[11]=0):(I.toArray(D.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,y,x,T){const A=v.value,w=y+"_"+x;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{const R=T[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function _(v){const y=v.uniforms;let x=0;const T=16;for(let w=0,R=y.length;w<R;w++){const b=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,D=b.length;M<D;M++){const z=b[M],L=Array.isArray(z.value)?z.value:[z.value];for(let U=0,O=L.length;U<O;U++){const I=L[U],q=g(I),B=x%T,J=B%q.boundary,lt=B+J;x+=J,lt!==0&&T-lt<q.storage&&(x+=T-lt),z.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=q.storage}}}const A=x%T;return A>0&&(x+=T-A),v.__size=x,v.__cache={},this}function g(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class tM{constructor(t={}){const{canvas:e=H_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=ji,this.toneMappingExposure=1;const x=this;let T=!1,A=0,w=0,R=null,b=-1,M=null;const D=new he,z=new he;let L=null;const U=new ee(0);let O=0,I=e.width,q=e.height,B=1,J=null,lt=null;const pt=new he(0,0,I,q),at=new he(0,0,I,q);let qt=!1;const K=new dh;let nt=!1,Mt=!1;const ft=new Me,It=new Me,Ut=new G,Ft=new he,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function xe(){return R===null?B:1}let H=n;function De(C,k){return e.getContext(C,k)}try{const C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ih}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),H===null){const k="webgl2";if(H=De(k,C),H===null)throw De(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Xt,jt,Nt,oe,Dt,P,E,$,it,st,tt,Tt,_t,bt,Zt,ct,St,et,rt,j,ot,ut,Lt,N;function Q(){Xt=new rx(H),Xt.init(),ut=new Wy(H,Xt),jt=new Qv(H,Xt,t,ut),Nt=new Vy(H,Xt),jt.reverseDepthBuffer&&u&&Nt.buffers.depth.setReversed(!0),oe=new lx(H),Dt=new Ty,P=new Gy(H,Xt,Nt,Dt,jt,ut,oe),E=new ex(x),$=new sx(x),it=new mg(H),Lt=new Zv(H,it),st=new ax(H,it,oe,Lt),tt=new hx(H,st,it,oe),rt=new cx(H,jt,P),ct=new tx(Dt),Tt=new wy(x,E,$,Xt,jt,Lt,ct),_t=new Jy(x,Dt),bt=new Cy,Zt=new Ny(Xt),et=new Kv(x,E,$,Nt,tt,f,l),St=new By(x,tt,jt),N=new Qy(H,oe,jt,Nt),j=new Jv(H,Xt,oe),ot=new ox(H,Xt,oe),oe.programs=Tt.programs,x.capabilities=jt,x.extensions=Xt,x.properties=Dt,x.renderLists=bt,x.shadowMap=St,x.state=Nt,x.info=oe}Q();const W=new Ky(x,H);this.xr=W,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=Xt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Xt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(I,q,!1))},this.getSize=function(C){return C.set(I,q)},this.setSize=function(C,k,X=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,q=k,e.width=Math.floor(C*B),e.height=Math.floor(k*B),X===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(I*B,q*B).floor()},this.setDrawingBufferSize=function(C,k,X){I=C,q=k,B=X,e.width=Math.floor(C*X),e.height=Math.floor(k*X),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,k,X,Y){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,k,X,Y),Nt.viewport(D.copy(pt).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,k,X,Y){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,k,X,Y),Nt.scissor(z.copy(at).multiplyScalar(B).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(C){Nt.setScissorTest(qt=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){lt=C},this.getClearColor=function(C){return C.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(C=!0,k=!0,X=!0){let Y=0;if(C){let V=!1;if(R!==null){const ht=R.texture.format;V=ht===ch||ht===lh||ht===oh}if(V){const ht=R.texture.type,xt=ht===Ci||ht===ws||ht===ra||ht===_r||ht===rh||ht===ah,At=et.getClearColor(),Ct=et.getClearAlpha(),zt=At.r,Gt=At.g,Rt=At.b;xt?(_[0]=zt,_[1]=Gt,_[2]=Rt,_[3]=Ct,H.clearBufferuiv(H.COLOR,0,_)):(g[0]=zt,g[1]=Gt,g[2]=Rt,g[3]=Ct,H.clearBufferiv(H.COLOR,0,g))}else Y|=H.COLOR_BUFFER_BIT}k&&(Y|=H.DEPTH_BUFFER_BIT),X&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),bt.dispose(),Zt.dispose(),Dt.dispose(),E.dispose(),$.dispose(),tt.dispose(),Lt.dispose(),N.dispose(),Tt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Sh),W.removeEventListener("sessionend",Eh),ns.stop()};function Z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=oe.autoReset,k=St.enabled,X=St.autoUpdate,Y=St.needsUpdate,V=St.type;Q(),oe.autoReset=C,St.enabled=k,St.autoUpdate=X,St.needsUpdate=Y,St.type=V}function vt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ht(C){const k=C.target;k.removeEventListener("dispose",Ht),we(k)}function we(C){He(C),Dt.remove(C)}function He(C){const k=Dt.get(C).programs;k!==void 0&&(k.forEach(function(X){Tt.releaseProgram(X)}),C.isShaderMaterial&&Tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,X,Y,V,ht){k===null&&(k=ue);const xt=V.isMesh&&V.matrixWorld.determinant()<0,At=Ep(C,k,X,Y,V);Nt.setMaterial(Y,xt);let Ct=X.index,zt=1;if(Y.wireframe===!0){if(Ct=st.getWireframeAttribute(X),Ct===void 0)return;zt=2}const Gt=X.drawRange,Rt=X.attributes.position;let ne=Gt.start*zt,me=(Gt.start+Gt.count)*zt;ht!==null&&(ne=Math.max(ne,ht.start*zt),me=Math.min(me,(ht.start+ht.count)*zt)),Ct!==null?(ne=Math.max(ne,0),me=Math.min(me,Ct.count)):Rt!=null&&(ne=Math.max(ne,0),me=Math.min(me,Rt.count));const _e=me-ne;if(_e<0||_e===1/0)return;Lt.setup(V,Y,At,X,Ct);let Ze,se=j;if(Ct!==null&&(Ze=it.get(Ct),se=ot,se.setIndex(Ze)),V.isMesh)Y.wireframe===!0?(Nt.setLineWidth(Y.wireframeLinewidth*xe()),se.setMode(H.LINES)):se.setMode(H.TRIANGLES);else if(V.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),Nt.setLineWidth(Pt*xe()),V.isLineSegments?se.setMode(H.LINES):V.isLineLoop?se.setMode(H.LINE_LOOP):se.setMode(H.LINE_STRIP)}else V.isPoints?se.setMode(H.POINTS):V.isSprite&&se.setMode(H.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)se.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Pt=V._multiDrawStarts,li=V._multiDrawCounts,re=V._multiDrawCount,Bn=Ct?it.get(Ct).bytesPerElement:1,Ls=Dt.get(Y).currentProgram.getUniforms();for(let pn=0;pn<re;pn++)Ls.setValue(H,"_gl_DrawID",pn),se.render(Pt[pn]/Bn,li[pn])}else if(V.isInstancedMesh)se.renderInstances(ne,_e,V.count);else if(X.isInstancedBufferGeometry){const Pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,li=Math.min(X.instanceCount,Pt);se.renderInstances(ne,_e,li)}else se.render(ne,_e)};function ae(C,k,X){C.transparent===!0&&C.side===ei&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,_a(C,k,X),C.side=Qi,C.needsUpdate=!0,_a(C,k,X),C.side=ei):_a(C,k,X)}this.compile=function(C,k,X=null){X===null&&(X=C),p=Zt.get(X),p.init(k),y.push(p),X.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==X&&C.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const Y=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ht=V.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){const At=ht[xt];ae(At,X,V),Y.add(At)}else ae(ht,X,V),Y.add(ht)}),y.pop(),p=null,Y},this.compileAsync=function(C,k,X=null){const Y=this.compile(C,k,X);return new Promise(V=>{function ht(){if(Y.forEach(function(xt){Dt.get(xt).currentProgram.isReady()&&Y.delete(xt)}),Y.size===0){V(C);return}setTimeout(ht,10)}Xt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let zn=null;function oi(C){zn&&zn(C)}function Sh(){ns.stop()}function Eh(){ns.start()}const ns=new Zf;ns.setAnimationLoop(oi),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(C){zn=C,W.setAnimationLoop(C),C===null?ns.stop():ns.start()},W.addEventListener("sessionstart",Sh),W.addEventListener("sessionend",Eh),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(k),k=W.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,k,R),p=Zt.get(C,y.length),p.init(k),y.push(p),It.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(It),Mt=this.localClippingEnabled,nt=ct.init(this.clippingPlanes,Mt),m=bt.get(C,v.length),m.init(),v.push(m),W.enabled===!0&&W.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&Uo(ht,k,-1/0,x.sortObjects)}Uo(C,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,lt),Yt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Yt&&et.addToRenderList(m,C),this.info.render.frame++,nt===!0&&ct.beginShadows();const X=p.state.shadowsArray;St.render(X,C,k),nt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,V=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ht=k.cameras;if(V.length>0)for(let xt=0,At=ht.length;xt<At;xt++){const Ct=ht[xt];Th(Y,V,C,Ct)}Yt&&et.render(C);for(let xt=0,At=ht.length;xt<At;xt++){const Ct=ht[xt];wh(m,C,Ct,Ct.viewport)}}else V.length>0&&Th(Y,V,C,k),Yt&&et.render(C),wh(m,C,k);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,k),Lt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&ct.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Uo(C,k,X,Y){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){Y&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);const xt=tt.update(C),At=C.material;At.visible&&m.push(C,xt,At,X,Ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const xt=tt.update(C),At=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(At)){const Ct=xt.groups;for(let zt=0,Gt=Ct.length;zt<Gt;zt++){const Rt=Ct[zt],ne=At[Rt.materialIndex];ne&&ne.visible&&m.push(C,xt,ne,X,Ft.z,Rt)}}else At.visible&&m.push(C,xt,At,X,Ft.z,null)}}const ht=C.children;for(let xt=0,At=ht.length;xt<At;xt++)Uo(ht[xt],k,X,Y)}function wh(C,k,X,Y){const V=C.opaque,ht=C.transmissive,xt=C.transparent;p.setupLightsView(X),nt===!0&&ct.setGlobalState(x.clippingPlanes,X),Y&&Nt.viewport(D.copy(Y)),V.length>0&&ma(V,k,X),ht.length>0&&ma(ht,k,X),xt.length>0&&ma(xt,k,X),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Th(C,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ts(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?ha:Ci,minFilter:xs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ht=p.state.transmissionRenderTarget[Y.id],xt=Y.viewport||D;ht.setSize(xt.z,xt.w);const At=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(U),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&et.render(X);const Ct=x.toneMapping;x.toneMapping=ji;const zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),nt===!0&&ct.setGlobalState(x.clippingPlanes,Y),ma(C,X,Y),P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Rt=0,ne=k.length;Rt<ne;Rt++){const me=k[Rt],_e=me.object,Ze=me.geometry,se=me.material,Pt=me.group;if(se.side===ei&&_e.layers.test(Y.layers)){const li=se.side;se.side=je,se.needsUpdate=!0,Ah(_e,X,Y,Ze,se,Pt),se.side=li,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht))}x.setRenderTarget(At),x.setClearColor(U,O),zt!==void 0&&(Y.viewport=zt),x.toneMapping=Ct}function ma(C,k,X){const Y=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ht=C.length;V<ht;V++){const xt=C[V],At=xt.object,Ct=xt.geometry,zt=Y===null?xt.material:Y,Gt=xt.group;At.layers.test(X.layers)&&Ah(At,k,X,Ct,zt,Gt)}}function Ah(C,k,X,Y,V,ht){C.onBeforeRender(x,k,X,Y,V,ht),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,k,X,Y,C,ht),V.transparent===!0&&V.side===ei&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,x.renderBufferDirect(X,k,Y,V,C,ht),V.side=Qi,V.needsUpdate=!0,x.renderBufferDirect(X,k,Y,V,C,ht),V.side=ei):x.renderBufferDirect(X,k,Y,V,C,ht),C.onAfterRender(x,k,X,Y,V,ht)}function _a(C,k,X){k.isScene!==!0&&(k=ue);const Y=Dt.get(C),V=p.state.lights,ht=p.state.shadowsArray,xt=V.state.version,At=Tt.getParameters(C,V.state,ht,k,X),Ct=Tt.getProgramCacheKey(At);let zt=Y.programs;Y.environment=C.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(C.isMeshStandardMaterial?$:E).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",Ht),zt=new Map,Y.programs=zt);let Gt=zt.get(Ct);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===xt)return Rh(C,At),Gt}else At.uniforms=Tt.getUniforms(C),C.onBeforeCompile(At,x),Gt=Tt.acquireProgram(At,Ct),zt.set(Ct,Gt),Y.uniforms=At.uniforms;const Rt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=ct.uniform),Rh(C,At),Y.needsLights=Tp(C),Y.lightsStateVersion=xt,Y.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function Ch(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=io.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Rh(C,k){const X=Dt.get(C);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Ep(C,k,X,Y,V){k.isScene!==!0&&(k=ue),P.resetTextureUnits();const ht=k.fog,xt=Y.isMeshStandardMaterial?k.environment:null,At=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Mr,Ct=(Y.isMeshStandardMaterial?$:E).get(Y.envMap||xt),zt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,me=!!X.morphAttributes.color;let _e=ji;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=x.toneMapping);const Ze=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=Ze!==void 0?Ze.length:0,Pt=Dt.get(Y),li=p.state.lights;if(nt===!0&&(Mt===!0||C!==M)){const Rn=C===M&&Y.id===b;ct.setState(Y,C,Rn)}let re=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==li.state.version||Pt.outputColorSpace!==At||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Ct||Y.fog===!0&&Pt.fog!==ht||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ct.numPlanes||Pt.numIntersection!==ct.numIntersection)||Pt.vertexAlphas!==zt||Pt.vertexTangents!==Gt||Pt.morphTargets!==Rt||Pt.morphNormals!==ne||Pt.morphColors!==me||Pt.toneMapping!==_e||Pt.morphTargetsCount!==se)&&(re=!0):(re=!0,Pt.__version=Y.version);let Bn=Pt.currentProgram;re===!0&&(Bn=_a(Y,k,V));let Ls=!1,pn=!1,wr=!1;const ge=Bn.getUniforms(),Yn=Pt.uniforms;if(Nt.useProgram(Bn.program)&&(Ls=!0,pn=!0,wr=!0),Y.id!==b&&(b=Y.id,pn=!0),Ls||M!==C){Nt.buffers.depth.getReversed()?(ft.copy(C.projectionMatrix),W_(ft),$_(ft),ge.setValue(H,"projectionMatrix",ft)):ge.setValue(H,"projectionMatrix",C.projectionMatrix),ge.setValue(H,"viewMatrix",C.matrixWorldInverse);const Di=ge.map.cameraPosition;Di!==void 0&&Di.setValue(H,Ut.setFromMatrixPosition(C.matrixWorld)),jt.logarithmicDepthBuffer&&ge.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,pn=!0,wr=!0)}if(V.isSkinnedMesh){ge.setOptional(H,V,"bindMatrix"),ge.setOptional(H,V,"bindMatrixInverse");const Rn=V.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),ge.setValue(H,"boneTexture",Rn.boneTexture,P))}V.isBatchedMesh&&(ge.setOptional(H,V,"batchingTexture"),ge.setValue(H,"batchingTexture",V._matricesTexture,P),ge.setOptional(H,V,"batchingIdTexture"),ge.setValue(H,"batchingIdTexture",V._indirectTexture,P),ge.setOptional(H,V,"batchingColorTexture"),V._colorsTexture!==null&&ge.setValue(H,"batchingColorTexture",V._colorsTexture,P));const Tr=X.morphAttributes;if((Tr.position!==void 0||Tr.normal!==void 0||Tr.color!==void 0)&&rt.update(V,X,Bn),(pn||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,ge.setValue(H,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Yn.envMap.value=Ct,Yn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(Yn.envMapIntensity.value=k.environmentIntensity),pn&&(ge.setValue(H,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&wp(Yn,wr),ht&&Y.fog===!0&&_t.refreshFogUniforms(Yn,ht),_t.refreshMaterialUniforms(Yn,Y,B,q,p.state.transmissionRenderTarget[C.id]),io.upload(H,Ch(Pt),Yn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(io.upload(H,Ch(Pt),Yn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(H,"center",V.center),ge.setValue(H,"modelViewMatrix",V.modelViewMatrix),ge.setValue(H,"normalMatrix",V.normalMatrix),ge.setValue(H,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Rn=Y.uniformsGroups;for(let Di=0,Ii=Rn.length;Di<Ii;Di++){const Ph=Rn[Di];N.update(Ph,Bn),N.bind(Ph,Bn)}}return Bn}function wp(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Tp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,k,X){Dt.get(C.texture).__webglTexture=k,Dt.get(C.depthTexture).__webglTexture=X;const Y=Dt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const X=Dt.get(C);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,X=0){R=C,A=k,w=X;let Y=!0,V=null,ht=!1,xt=!1;if(C){const Ct=Dt.get(C);if(Ct.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(H.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Ct.__hasExternalTextures)P.rebindTextures(C,Dt.get(C.texture).__webglTexture,Dt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Rt=C.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&Dt.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(xt=!0);const Gt=Dt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?V=Gt[k][X]:V=Gt[k],ht=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?V=Dt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?V=Gt[X]:V=Gt,D.copy(C.viewport),z.copy(C.scissor),L=C.scissorTest}else D.copy(pt).multiplyScalar(B).floor(),z.copy(at).multiplyScalar(B).floor(),L=qt;if(Nt.bindFramebuffer(H.FRAMEBUFFER,V)&&Y&&Nt.drawBuffers(C,V),Nt.viewport(D),Nt.scissor(z),Nt.setScissorTest(L),ht){const Ct=Dt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,X)}else if(xt){const Ct=Dt.get(C.texture),zt=k||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ct.__webglTexture,X||0,zt)}b=-1},this.readRenderTargetPixels=function(C,k,X,Y,V,ht,xt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){Nt.bindFramebuffer(H.FRAMEBUFFER,At);try{const Ct=C.texture,zt=Ct.format,Gt=Ct.type;if(!jt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-Y&&X>=0&&X<=C.height-V&&H.readPixels(k,X,Y,V,ut.convert(zt),ut.convert(Gt),ht)}finally{const Ct=R!==null?Dt.get(R).__webglFramebuffer:null;Nt.bindFramebuffer(H.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(C,k,X,Y,V,ht,xt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){const Ct=C.texture,zt=Ct.format,Gt=Ct.type;if(!jt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-Y&&X>=0&&X<=C.height-V){Nt.bindFramebuffer(H.FRAMEBUFFER,At);const Rt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Rt),H.bufferData(H.PIXEL_PACK_BUFFER,ht.byteLength,H.STREAM_READ),H.readPixels(k,X,Y,V,ut.convert(zt),ut.convert(Gt),0);const ne=R!==null?Dt.get(R).__webglFramebuffer:null;Nt.bindFramebuffer(H.FRAMEBUFFER,ne);const me=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await G_(H,me,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Rt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ht),H.deleteBuffer(Rt),H.deleteSync(me),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,X=0){C.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const Y=Math.pow(2,-X),V=Math.floor(C.image.width*Y),ht=Math.floor(C.image.height*Y),xt=k!==null?k.x:0,At=k!==null?k.y:0;P.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,xt,At,V,ht),Nt.unbindTexture()},this.copyTextureToTexture=function(C,k,X=null,Y=null,V=0){C.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],k=arguments[2],V=arguments[3]||0,X=null);let ht,xt,At,Ct,zt,Gt,Rt,ne,me;const _e=C.isCompressedTexture?C.mipmaps[V]:C.image;X!==null?(ht=X.max.x-X.min.x,xt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,zt=X.min.y,Gt=X.isBox3?X.min.z:0):(ht=_e.width,xt=_e.height,At=_e.depth||1,Ct=0,zt=0,Gt=0),Y!==null?(Rt=Y.x,ne=Y.y,me=Y.z):(Rt=0,ne=0,me=0);const Ze=ut.convert(k.format),se=ut.convert(k.type);let Pt;k.isData3DTexture?(P.setTexture3D(k,0),Pt=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),Pt=H.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),Pt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);const li=H.getParameter(H.UNPACK_ROW_LENGTH),re=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Bn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ls=H.getParameter(H.UNPACK_SKIP_ROWS),pn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,_e.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ct),H.pixelStorei(H.UNPACK_SKIP_ROWS,zt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Gt);const wr=C.isDataArrayTexture||C.isData3DTexture,ge=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Yn=Dt.get(C),Tr=Dt.get(k),Rn=Dt.get(Yn.__renderTarget),Di=Dt.get(Tr.__renderTarget);Nt.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Nt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ii=0;Ii<At;Ii++)wr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.get(C).__webglTexture,V,Gt+Ii),C.isDepthTexture?(ge&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.get(k).__webglTexture,V,me+Ii),H.blitFramebuffer(Ct,zt,ht,xt,Rt,ne,ht,xt,H.DEPTH_BUFFER_BIT,H.NEAREST)):ge?H.copyTexSubImage3D(Pt,V,Rt,ne,me+Ii,Ct,zt,ht,xt):H.copyTexSubImage2D(Pt,V,Rt,ne,me+Ii,Ct,zt,ht,xt);Nt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ge?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Pt,V,Rt,ne,me,ht,xt,At,Ze,se,_e.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,V,Rt,ne,me,ht,xt,At,Ze,_e.data):H.texSubImage3D(Pt,V,Rt,ne,me,ht,xt,At,Ze,se,_e):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,V,Rt,ne,ht,xt,Ze,se,_e.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,V,Rt,ne,_e.width,_e.height,Ze,_e.data):H.texSubImage2D(H.TEXTURE_2D,V,Rt,ne,ht,xt,Ze,se,_e);H.pixelStorei(H.UNPACK_ROW_LENGTH,li),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,re),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Bn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ls),H.pixelStorei(H.UNPACK_SKIP_IMAGES,pn),V===0&&k.generateMipmaps&&H.generateMipmap(Pt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(C,k,X=null,Y=null,V=0){return C.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],k=arguments[3],V=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,X,Y,V)},this.initRenderTarget=function(C){Dt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Nt.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,Nt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class sp extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rp extends Ke{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ph extends Li{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let _=0;const g=[],m=n/2;let p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new wn(d,3)),this.setAttribute("normal",new wn(u,3)),this.setAttribute("uv",new wn(f,2));function v(){const x=new G,T=new G;let A=0;const w=(e-t)/n;for(let R=0;R<=s;R++){const b=[],M=R/s,D=M*(e-t)+t;for(let z=0;z<=i;z++){const L=z/i,U=L*l+o,O=Math.sin(U),I=Math.cos(U);T.x=D*O,T.y=-M*n+m,T.z=D*I,d.push(T.x,T.y,T.z),x.set(O,w,I).normalize(),u.push(x.x,x.y,x.z),f.push(L,1-M),b.push(_++)}g.push(b)}for(let R=0;R<i;R++)for(let b=0;b<s;b++){const M=g[b][R],D=g[b+1][R],z=g[b+1][R+1],L=g[b][R+1];(t>0||b!==0)&&(h.push(M,D,L),A+=3),(e>0||b!==s-1)&&(h.push(D,z,L),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const T=_,A=new Qt,w=new G;let R=0;const b=x===!0?t:e,M=x===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),_++;const D=_;for(let z=0;z<=i;z++){const U=z/i*l+o,O=Math.cos(U),I=Math.sin(U);w.x=b*I,w.y=m*M,w.z=b*O,d.push(w.x,w.y,w.z),u.push(0,M,0),A.x=O*.5+.5,A.y=I*.5*M+.5,f.push(A.x,A.y),_++}for(let z=0;z<i;z++){const L=T+z,U=D+z;x===!0?h.push(U,U+1,L):h.push(U+1,U,L),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ph(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mh extends ph{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new mh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _h extends Li{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new G,_=new Qt;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const v=p+m,y=v,x=v+n+1,T=v+n+2,A=v+1;o.push(y,x,A),o.push(x,T,A)}}this.setIndex(o),this.setAttribute("position",new wn(l,3)),this.setAttribute("normal",new wn(c,3)),this.setAttribute("uv",new wn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _h(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class eM extends Sr{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ee(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class vo extends Sr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gh extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nM extends gh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ml=new Me,qu=new G,Xu=new G;class ap{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dh,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yu=new Me,Nr=new G,bl=new G;class iM extends ap{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Nr),bl.copy(n.position),bl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bl),n.updateMatrixWorld(),i.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}}class op extends gh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new iM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sM extends ap{constructor(){super(new Jf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rM extends gh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new sM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ju=new Me;class aM{constructor(t,e,n=0,i=1/0){this.ray=new Wf(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new uh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(t,e=!0,n=[]){return Dc(t,this,n,e),n.sort(Ku),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Dc(t[i],this,n,e);return n.sort(Ku),n}}function Ku(r,t){return r.distance-t.distance}function Dc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Dc(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);class qn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new S);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new S);const n=this.elements,i=t.x,s=t.y,a=t.z;return e.x=n[0]*i+n[1]*s+n[2]*a,e.y=n[3]*i+n[4]*s+n[5]*a,e.z=n[6]*i+n[7]*s+n[8]*a,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new qn);const n=this.elements,i=t.elements,s=e.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],_=n[8],g=i[0],m=i[1],p=i[2],v=i[3],y=i[4],x=i[5],T=i[6],A=i[7],w=i[8];return s[0]=a*g+o*v+l*T,s[1]=a*m+o*y+l*A,s[2]=a*p+o*x+l*w,s[3]=c*g+h*v+d*T,s[4]=c*m+h*y+d*A,s[5]=c*p+h*x+d*w,s[6]=u*g+f*v+_*T,s[7]=u*m+f*y+_*A,s[8]=u*p+f*x+_*w,e}scale(t,e){e===void 0&&(e=new qn);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new S);const n=3,i=4,s=[];let a,o;for(a=0;a<n*i;a++)s.push(0);for(a=0;a<3;a++)for(o=0;o<3;o++)s[a+i*o]=this.elements[a+3*o];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(a=c-l,s[a+i*a]===0){for(o=a+1;o<c;o++)if(s[a+i*o]!==0){h=d;do u=d-h,s[u+i*a]+=s[u+i*o];while(--h);break}}if(s[a+i*a]!==0)for(o=a+1;o<c;o++){const f=s[a+i*o]/s[a+i*a];h=d;do u=d-h,s[u+i*o]=u<=a?0:s[u+i*o]-s[u+i*a]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new qn);const e=3,n=6,i=oM;let s,a;for(s=0;s<3;s++)for(a=0;a<3;a++)i[s+n*a]=this.elements[s+3*a];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let o=3;const l=o;let c;const h=n;let d;do{if(s=l-o,i[s+n*s]===0){for(a=s+1;a<l;a++)if(i[s+n*a]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*a];while(--c);break}}if(i[s+n*s]!==0)for(a=s+1;a<l;a++){const u=i[s+n*a]/i[s+n*s];c=h;do d=h-c,i[d+n*a]=d<=s?0:i[d+n*a]-i[d+n*s]*u;while(--c)}}while(--o);s=2;do{a=s-1;do{const u=i[s+n*a]/i[s+n*s];c=n;do d=n-c,i[d+n*a]=i[d+n*a]-i[d+n*s]*u;while(--c)}while(a--)}while(--s);s=2;do{const u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{a=2;do{if(d=i[e+a+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,a,d)}while(a--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,a=e+e,o=n+n,l=i+i,c=e*a,h=e*o,d=e*l,u=n*o,f=n*l,_=i*l,g=s*a,m=s*o,p=s*l,v=this.elements;return v[0]=1-(u+_),v[1]=h-p,v[2]=d+m,v[3]=h+p,v[4]=1-(c+_),v[5]=f-g,v[6]=d-m,v[7]=f+g,v[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new qn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const oM=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class S{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,l=this.z;return e.x=o*s-l*i,e.y=l*n-a*s,e.z=a*i-o*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new S(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new S(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new qn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new S);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return Math.sqrt((s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return(s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i)}scale(t,e){e===void 0&&(e=new S);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new S),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new S),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new S),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=lM,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const a=cM;Math.abs(i.x)<.9?(a.set(1,0,0),i.cross(a,t)):(a.set(0,1,0),i.cross(a,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,a=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=a+(t.z-a)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Zu),Zu.almostEquals(t,e)}clone(){return new S(this.x,this.y,this.z)}}S.ZERO=new S(0,0,0);S.UNIT_X=new S(1,0,0);S.UNIT_Y=new S(0,1,0);S.UNIT_Z=new S(0,0,1);const lM=new S,cM=new S,Zu=new S;class Cn{constructor(t){t===void 0&&(t={}),this.lowerBound=new S,this.upperBound=new S,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,a=this.upperBound,o=n;s.copy(t[0]),o&&o.vmult(s,s),a.copy(s);for(let l=1;l<t.length;l++){let c=t[l];o&&(o.vmult(c,Ju),c=Ju),c.x>a.x&&(a.x=c.x),c.x<s.x&&(s.x=c.x),c.y>a.y&&(a.y=c.y),c.y<s.y&&(s.y=c.y),c.z>a.z&&(a.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(a,a)),i&&(s.x-=i,s.y-=i,s.z-=i,a.x+=i,a.y+=i,a.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Cn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,a=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,o=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return a&&o&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,a,o,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),a.set(c.x,h.y,c.z),o.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=Qu,i=n[0],s=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Qu,i=n[0],s=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,a=1/e.z,o=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*a,u=(this.upperBound.z-n.z)*a,f=Math.max(Math.max(Math.min(o,l),Math.min(c,h)),Math.min(d,u)),_=Math.min(Math.min(Math.max(o,l),Math.max(c,h)),Math.max(d,u));return!(_<0||f>_)}}const Ju=new S,Qu=[new S,new S,new S,new S,new S,new S,new S,new S];class td{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const a=s;s=i,i=a}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class lp{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class Le{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new S),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=hM,i=uM;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Le);const n=this.x,i=this.y,s=this.z,a=this.w,o=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+a*o+i*c-s*l,e.y=i*h+a*l+s*o-n*c,e.z=s*h+a*c+n*l-i*o,e.w=a*h-n*o-i*l-s*c,e}inverse(t){t===void 0&&(t=new Le);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const a=1/(e*e+n*n+i*i+s*s);return t.x*=a,t.y*=a,t.z*=a,t.w*=a,t}conjugate(t){return t===void 0&&(t=new Le),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,l=this.z,c=this.w,h=c*n+o*s-l*i,d=c*i+l*n-a*s,u=c*s+a*i-o*n,f=-a*n-o*i-l*s;return e.x=h*c+f*-a+d*-l-u*-o,e.y=d*c+f*-o+u*-a-h*-l,e.z=u*c+f*-l+h*-o-d*-a,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const a=this.x,o=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=a*o+l*c;if(h>.499&&(n=2*Math.atan2(a,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(a,c),i=-Math.PI/2,s=0),n===void 0){const d=a*a,u=o*o,f=l*l;n=Math.atan2(2*o*c-2*a*l,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*a*c-2*o*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),a=Math.cos(e/2),o=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*a*o+s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o-l*c*h):i==="YXZ"?(this.x=l*a*o+s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o+l*c*h):i==="ZXY"?(this.x=l*a*o-s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o-l*c*h):i==="ZYX"?(this.x=l*a*o-s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o+l*c*h):i==="YZX"?(this.x=l*a*o+s*c*h,this.y=s*c*o+l*a*h,this.z=s*a*h-l*c*o,this.w=s*a*o-l*c*h):i==="XZY"&&(this.x=l*a*o-s*c*h,this.y=s*c*o-l*a*h,this.z=s*a*h+l*c*o,this.w=s*a*o+l*c*h),this}clone(){return new Le(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Le);const i=this.x,s=this.y,a=this.z,o=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,f,_,g,m;return f=i*l+s*c+a*h+o*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),_=Math.sin(u),g=Math.sin((1-e)*u)/_,m=Math.sin(e*u)/_):(g=1-e,m=e),n.x=g*i+m*l,n.y=g*s+m*c,n.z=g*a+m*h,n.w=g*o+m*d,n}integrate(t,e,n,i){i===void 0&&(i=new Le);const s=t.x*n.x,a=t.y*n.y,o=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+a*h-o*c),i.y+=u*(a*d+o*l-s*h),i.z+=u*(o*d+s*c-a*l),i.w+=u*(-s*l-a*c-o*h),i}}const hM=new S,uM=new S,dM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class Et{constructor(t){t===void 0&&(t={}),this.id=Et.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}Et.idCounter=0;Et.types=dM;class ie{constructor(t){t===void 0&&(t={}),this.position=new S,this.quaternion=new Le,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return ie.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return ie.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),n.vsub(t,i),e.conjugate(ed),ed.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new S),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new S),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const ed=new Le;class Yr extends Et{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:a}=t;super({type:Et.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new S;for(let s=0;s!==t.length;s++){const a=t[s],o=a.length;for(let l=0;l!==o;l++){const c=(l+1)%o;e[a[l]].vsub(e[a[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new S;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],a=this.vertices[n[2]];Yr.computeNormal(i,s,a,e)}static computeNormal(t,e,n,i){const s=new S,a=new S;e.vsub(t,a),n.vsub(e,s),s.cross(a,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,a,o,l,c){const h=new S;let d=-1,u=-Number.MAX_VALUE;for(let _=0;_<n.faces.length;_++){h.copy(n.faceNormals[_]),s.vmult(h,h);const g=h.dot(a);g>u&&(u=g,d=_)}const f=[];for(let _=0;_<n.faces[d].length;_++){const g=n.vertices[n.faces[d][_]],m=new S;m.copy(g),s.vmult(m,m),i.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(a,t,e,f,o,l,c)}findSeparatingAxis(t,e,n,i,s,a,o,l){const c=new S,h=new S,d=new S,u=new S,f=new S,_=new S;let g=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let p=0;p!==m.uniqueAxes.length;p++){n.vmult(m.uniqueAxes[p],c);const v=m.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<g&&(g=v,a.copy(c))}else{const p=o?o.length:m.faces.length;for(let v=0;v<p;v++){const y=o?o[v]:v;c.copy(m.faceNormals[y]),n.vmult(c,c);const x=m.testSepAxis(c,t,e,n,i,s);if(x===!1)return!1;x<g&&(g=x,a.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){s.vmult(t.uniqueAxes[p],h);const v=m.testSepAxis(h,t,e,n,i,s);if(v===!1)return!1;v<g&&(g=v,a.copy(h))}else{const p=l?l.length:t.faces.length;for(let v=0;v<p;v++){const y=l?l[v]:v;h.copy(t.faceNormals[y]),s.vmult(h,h);const x=m.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<g&&(g=x,a.copy(h))}}for(let p=0;p!==m.uniqueEdges.length;p++){n.vmult(m.uniqueEdges[p],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],f),u.cross(f,_),!_.almostZero()){_.normalize();const y=m.testSepAxis(_,t,e,n,i,s);if(y===!1)return!1;y<g&&(g=y,a.copy(_))}}return i.vsub(e,d),d.dot(a)>0&&a.negate(a),!0}testSepAxis(t,e,n,i,s,a){const o=this;Yr.project(o,t,n,i,Sl),Yr.project(e,t,s,a,El);const l=Sl[0],c=Sl[1],h=El[0],d=El[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){const n=new S,i=new S;this.computeLocalAABB(i,n);const s=n.x-i.x,a=n.y-i.y,o=n.z-i.z;e.x=1/12*t*(2*a*2*a+2*o*2*o),e.y=1/12*t*(2*s*2*s+2*o*2*o),e.z=1/12*t*(2*a*2*a+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,a,o){const l=new S,c=new S,h=new S,d=new S,u=new S,f=new S,_=new S,g=new S,m=this,p=[],v=i,y=p;let x=-1,T=Number.MAX_VALUE;for(let M=0;M<m.faces.length;M++){l.copy(m.faceNormals[M]),n.vmult(l,l);const D=l.dot(t);D<T&&(T=D,x=M)}if(x<0)return;const A=m.faces[x];A.connectedFaces=[];for(let M=0;M<m.faces.length;M++)for(let D=0;D<m.faces[M].length;D++)A.indexOf(m.faces[M][D])!==-1&&M!==x&&A.connectedFaces.indexOf(M)===-1&&A.connectedFaces.push(M);const w=A.length;for(let M=0;M<w;M++){const D=m.vertices[A[M]],z=m.vertices[A[(M+1)%w]];D.vsub(z,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[x]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(D),n.vmult(f,f),e.vadd(f,f);const L=A.connectedFaces[M];_.copy(this.faceNormals[L]);const U=this.getPlaneConstantOfFace(L);g.copy(_),n.vmult(g,g);const O=U-g.dot(e);for(this.clipFaceAgainstPlane(v,y,g,O);v.length;)v.shift();for(;y.length;)v.push(y.shift())}_.copy(this.faceNormals[x]);const R=this.getPlaneConstantOfFace(x);g.copy(_),n.vmult(g,g);const b=R-g.dot(e);for(let M=0;M<v.length;M++){let D=g.dot(v[M])+b;if(D<=s&&(console.log(`clamped: depth=${D} to minDist=${s}`),D=s),D<=a){const z=v[M];if(D<=1e-6){const L={point:z,normal:g,depth:D};o.push(L)}}}}clipFaceAgainstPlane(t,e,n,i){let s,a;const o=t.length;if(o<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<o;h++){if(c=t[h],a=n.dot(c)+i,s<0)if(a<0){const d=new S;d.copy(c),e.push(d)}else{const d=new S;l.lerp(c,s/(s-a),d),e.push(d)}else if(a<0){const d=new S;l.lerp(c,s/(s-a),d),e.push(d),e.push(c)}l=c,s=a}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new S);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new S);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let a,o,l,c,h,d,u=new S;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);const _=u;(a===void 0||_.x<a)&&(a=_.x),(c===void 0||_.x>c)&&(c=_.x),(o===void 0||_.y<o)&&(o=_.y),(h===void 0||_.y>h)&&(h=_.y),(l===void 0||_.z<l)&&(l=_.z),(d===void 0||_.z>d)&&(d=_.z)}n.set(a,o,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new S);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const a=i[s];e.vmult(a,a)}for(let s=0;s<this.faceNormals.length;s++){const a=this.faceNormals[s];e.vmult(a,a)}}if(t)for(let s=0;s<n;s++){const a=i[s];a.vadd(t,a)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new S;this.getAveragePointLocal(s);for(let a=0;a<this.faces.length;a++){let o=i[a];const l=e[n[a][0]],c=new S;t.vsub(l,c);const h=o.dot(c),d=new S;s.vsub(l,d);const u=o.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,n,i,s){const a=t.vertices.length,o=fM;let l=0,c=0;const h=pM,d=t.vertices;h.setZero(),ie.vectorToLocalFrame(n,i,e,o),ie.pointToLocalFrame(n,i,h,h);const u=h.dot(o);c=l=d[0].dot(o);for(let f=1;f<a;f++){const _=d[f].dot(o);_>l&&(l=_),_<c&&(c=_)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const Sl=[],El=[];new S;const fM=new S,pM=new S;class Po extends Et{constructor(t){super({type:Et.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=S,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],a=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],o=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Yr({vertices:s,faces:a,axes:o});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new S),Po.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let a=0;a<s.length;a++)ki.set(s[a][0],s[a][1],s[a][2]),e.vmult(ki,ki),t.vadd(ki,ki),n(ki.x,ki.y,ki.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;jn[0].set(s.x,s.y,s.z),jn[1].set(-s.x,s.y,s.z),jn[2].set(-s.x,-s.y,s.z),jn[3].set(-s.x,-s.y,-s.z),jn[4].set(s.x,-s.y,-s.z),jn[5].set(s.x,s.y,-s.z),jn[6].set(-s.x,s.y,-s.z),jn[7].set(s.x,-s.y,s.z);const a=jn[0];e.vmult(a,a),t.vadd(a,a),i.copy(a),n.copy(a);for(let o=1;o<8;o++){const l=jn[o];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}}const ki=new S,jn=[new S,new S,new S,new S,new S,new S,new S,new S],vh={DYNAMIC:1,STATIC:2,KINEMATIC:4},xh={AWAKE:0,SLEEPY:1,SLEEPING:2};class wt extends lp{constructor(t){t===void 0&&(t={}),super(),this.id=wt.idCounter++,this.index=-1,this.world=null,this.vlambda=new S,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new S,this.previousPosition=new S,this.interpolatedPosition=new S,this.initPosition=new S,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new S,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new S,this.force=new S;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?wt.STATIC:wt.DYNAMIC,typeof t.type==typeof wt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=wt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new S,this.quaternion=new Le,this.initQuaternion=new Le,this.previousQuaternion=new Le,this.interpolatedQuaternion=new Le,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new S,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new S,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new S,this.invInertia=new S,this.invInertiaWorld=new qn,this.invMassSolve=0,this.invInertiaSolve=new S,this.invInertiaWorldSolve=new qn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new S(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new S(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Cn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new S,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=wt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===wt.SLEEPING&&this.dispatchEvent(wt.wakeupEvent)}sleep(){this.sleepState=wt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===wt.AWAKE&&n<i?(this.sleepState=wt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(wt.sleepyEvent)):e===wt.SLEEPY&&n>i?this.wakeUp():e===wt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(wt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===wt.SLEEPING||this.type===wt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new S),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new S),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new S,s=new Le;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const a=t[s];a.updateBoundingSphereRadius();const o=e[s].length(),l=a.boundingSphereRadius;o+l>i&&(i=o+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=mM,a=_M,o=this.quaternion,l=this.aabb,c=gM;for(let h=0;h!==i;h++){const d=t[h];o.vmult(e[h],s),s.vadd(this.position,s),o.mult(n[h],a),d.calculateWorldAABB(s,a,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=vM,i=xM;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new S),this.type!==wt.DYNAMIC)return;this.sleepState===wt.SLEEPING&&this.wakeUp();const n=yM;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new S),this.type!==wt.DYNAMIC)return;const n=MM,i=bM;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===wt.DYNAMIC&&(this.sleepState===wt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new S),this.type!==wt.DYNAMIC)return;this.sleepState===wt.SLEEPING&&this.wakeUp();const n=e,i=SM;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=EM;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new S),this.type!==wt.DYNAMIC)return;const n=wM,i=TM;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=AM;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Po.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new S;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===wt.DYNAMIC||this.type===wt.KINEMATIC)||this.sleepState===wt.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,a=this.position,o=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=o.x*f*u.x,i.y+=o.y*f*u.y,i.z+=o.z*f*u.z;const _=d.elements,g=this.angularFactor,m=l.x*g.x,p=l.y*g.y,v=l.z*g.z;s.x+=t*(_[0]*m+_[1]*p+_[2]*v),s.y+=t*(_[3]*m+_[4]*p+_[5]*v),s.z+=t*(_[6]*m+_[7]*p+_[8]*v),a.x+=i.x*t,a.y+=i.y*t,a.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}wt.idCounter=0;wt.COLLIDE_EVENT_NAME="collide";wt.DYNAMIC=vh.DYNAMIC;wt.STATIC=vh.STATIC;wt.KINEMATIC=vh.KINEMATIC;wt.AWAKE=xh.AWAKE;wt.SLEEPY=xh.SLEEPY;wt.SLEEPING=xh.SLEEPING;wt.wakeupEvent={type:"wakeup"};wt.sleepyEvent={type:"sleepy"};wt.sleepEvent={type:"sleep"};const mM=new S,_M=new Le,gM=new Cn,vM=new qn,xM=new qn;new qn;const yM=new S,MM=new S,bM=new S,SM=new S,EM=new S,wM=new S,TM=new S,AM=new S;class CM{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&wt.STATIC)!==0||t.sleepState===wt.SLEEPING)&&((e.type&wt.STATIC)!==0||e.sleepState===wt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=RM;e.position.vsub(t.position,s);const a=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<a&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=PM,i=LM,s=DM,a=t.length;for(let o=0;o!==a;o++)i[o]=t[o],s[o]=e[o];t.length=0,e.length=0;for(let o=0;o!==a;o++){const l=i[o].id,c=s[o].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=o,n.keys.push(h)}for(let o=0;o!==n.keys.length;o++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new S;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const RM=new S;new S;new Le;new S;const PM={keys:[]},LM=[],DM=[];new S;new S;new S;class IM extends CM{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let a,o;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)a=i[l],o=i[c],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class xo{constructor(){this.rayFromWorld=new S,this.rayToWorld=new S,this.hitNormalWorld=new S,this.hitPointWorld=new S,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,a,o){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=a,this.distance=o}}let cp,hp,up,dp,fp,pp,mp;const yh={CLOSEST:1,ANY:2,ALL:4};cp=Et.types.SPHERE;hp=Et.types.PLANE;up=Et.types.BOX;dp=Et.types.CYLINDER;fp=Et.types.CONVEXPOLYHEDRON;pp=Et.types.HEIGHTFIELD;mp=Et.types.TRIMESH;class Re{get[cp](){return this._intersectSphere}get[hp](){return this._intersectPlane}get[up](){return this._intersectBox}get[dp](){return this._intersectConvex}get[fp](){return this._intersectConvex}get[pp](){return this._intersectHeightfield}get[mp](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new S),e===void 0&&(e=new S),this.from=t.clone(),this.to=e.clone(),this.direction=new S,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Re.ANY,this.result=new xo,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Re.ANY,this.result=e.result||new xo,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(nd),wl.length=0,t.broadphase.aabbQuery(t,nd,wl),this.intersectBodies(wl),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=NM,s=UM;for(let a=0,o=t.shapes.length;a<o;a++){const l=t.shapes[a];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[a],s),t.quaternion.vmult(t.shapeOffsets[a],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(jM(s,this.direction,n)>t.boundingSphereRadius)return;const o=this[t.type];o&&o.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const a=this.from,o=this.to,l=this.direction,c=new S(0,0,1);e.vmult(c,c);const h=new S;a.vsub(n,h);const d=h.dot(c);o.vsub(n,h);const u=h.dot(c);if(d*u>0||a.distanceTo(o)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const _=new S,g=new S,m=new S;a.vsub(n,_);const p=-c.dot(_)/f;l.scale(p,g),a.vadd(g,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const a=FM;a.from.copy(this.from),a.to.copy(this.to),ie.pointToLocalFrame(n,e,a.from,a.from),ie.pointToLocalFrame(n,e,a.to,a.to),a.updateDirection();const o=OM;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new Cn;a.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,o,!0),l=Math.max(l,o[0]),c=Math.max(c,o[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,o,!0),h=Math.min(h,o[0]+1),d=Math.min(d,o[1]+1);for(let f=l;f<h;f++)for(let _=c;_<d;_++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,_,u),!!u.overlapsRay(a)){if(t.getConvexTrianglePillar(f,_,!1),ie.pointToWorldFrame(n,e,t.pillarOffset,ka),this._intersectConvex(t.pillarConvex,e,ka,i,s,id),this.result.shouldStop)return;t.getConvexTrianglePillar(f,_,!0),ie.pointToWorldFrame(n,e,t.pillarOffset,ka),this._intersectConvex(t.pillarConvex,e,ka,i,s,id)}}}_intersectSphere(t,e,n,i,s){const a=this.from,o=this.to,l=t.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,h=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),d=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-l**2,u=h**2-4*c*d,f=zM,_=BM;if(!(u<0))if(u===0)a.lerp(o,u,f),f.vsub(n,_),_.normalize(),this.reportIntersection(_,f,s,i,-1);else{const g=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(g>=0&&g<=1&&(a.lerp(o,g,f),f.vsub(n,_),_.normalize(),this.reportIntersection(_,f,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(a.lerp(o,m,f),f.vsub(n,_),_.normalize(),this.reportIntersection(_,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,a){const o=kM,l=sd,c=a&&a.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,_=this.from,g=this.to,m=_.distanceTo(g),p=c?c.length:h.length,v=this.result;for(let y=0;!v.shouldStop&&y<p;y++){const x=c?c[y]:y,T=h[x],A=u[x],w=e,R=n;l.copy(d[T[0]]),w.vmult(l,l),l.vadd(R,l),l.vsub(_,l),w.vmult(A,o);const b=f.dot(o);if(Math.abs(b)<this.precision)continue;const M=o.dot(l)/b;if(!(M<0)){f.scale(M,Qe),Qe.vadd(_,Qe),Gn.copy(d[T[0]]),w.vmult(Gn,Gn),R.vadd(Gn,Gn);for(let D=1;!v.shouldStop&&D<T.length-1;D++){Kn.copy(d[T[D]]),Zn.copy(d[T[D+1]]),w.vmult(Kn,Kn),w.vmult(Zn,Zn),R.vadd(Kn,Kn),R.vadd(Zn,Zn);const z=Qe.distanceTo(_);!(Re.pointInTriangle(Qe,Gn,Kn,Zn)||Re.pointInTriangle(Qe,Kn,Gn,Zn))||z>m||this.reportIntersection(o,Qe,s,i,x)}}}}_intersectTrimesh(t,e,n,i,s,a){const o=VM,l=XM,c=YM,h=sd,d=HM,u=GM,f=WM,_=qM,g=$M,m=t.indices;t.vertices;const p=this.from,v=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),ie.vectorToLocalFrame(n,e,y,d),ie.pointToLocalFrame(n,e,p,u),ie.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();const x=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let T=0,A=l.length;!this.result.shouldStop&&T!==A;T++){const w=l[T];t.getNormal(w,o),t.getVertex(m[w*3],Gn),Gn.vsub(u,h);const R=d.dot(o),b=o.dot(h)/R;if(b<0)continue;d.scale(b,Qe),Qe.vadd(u,Qe),t.getVertex(m[w*3+1],Kn),t.getVertex(m[w*3+2],Zn);const M=Qe.distanceSquared(u);!(Re.pointInTriangle(Qe,Kn,Gn,Zn)||Re.pointInTriangle(Qe,Gn,Kn,Zn))||M>x||(ie.vectorToWorldFrame(e,o,g),ie.pointToWorldFrame(n,e,Qe,_),this.reportIntersection(g,_,s,i,w))}l.length=0}reportIntersection(t,e,n,i,s){const a=this.from,o=this.to,l=a.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case Re.ALL:this.hasHit=!0,c.set(a,o,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case Re.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(a,o,t,e,n,i,l));break;case Re.ANY:this.hasHit=!0,c.hasHit=!0,c.set(a,o,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,_s),n.vsub(e,Ur),t.vsub(e,Tl);const s=_s.dot(_s),a=_s.dot(Ur),o=_s.dot(Tl),l=Ur.dot(Ur),c=Ur.dot(Tl);let h,d;return(h=l*o-a*c)>=0&&(d=s*c-a*o)>=0&&h+d<s*l-a*a}}Re.CLOSEST=yh.CLOSEST;Re.ANY=yh.ANY;Re.ALL=yh.ALL;const nd=new Cn,wl=[],Ur=new S,Tl=new S,NM=new S,UM=new Le,Qe=new S,Gn=new S,Kn=new S,Zn=new S;new S;new xo;const id={faceList:[0]},ka=new S,FM=new Re,OM=[],zM=new S,BM=new S,kM=new S;new S;new S;const sd=new S,VM=new S,HM=new S,GM=new S,WM=new S,$M=new S,qM=new S;new Cn;const XM=[],YM=new ie,_s=new S,Va=new S;function jM(r,t,e){e.vsub(r,_s);const n=_s.dot(t);return t.scale(n,Va),Va.vadd(r,Va),e.distanceTo(Va)}class KM{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class rd{constructor(){this.spatial=new S,this.rotational=new S}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class pa{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=pa.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new rd,this.jacobianElementB=new rd,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,a=n;this.a=4/(a*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(a*a*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),a=this.computeGiMf();return-s*t-i*e-a*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,a=i.position;return t.spatial.dot(s)+e.spatial.dot(a)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,a=i.velocity,o=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,o)+e.multiplyVectors(a,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,a=i.vlambda,o=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,o)+e.multiplyVectors(a,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,a=n.torque,o=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,ad),o.scale(h,od),n.invInertiaWorldSolve.vmult(a,ld),i.invInertiaWorldSolve.vmult(l,cd),t.multiplyVectors(ad,ld)+e.multiplyVectors(od,cd)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,a=i.invMassSolve,o=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=s+a;return o.vmult(t.rotational,Ha),c+=Ha.dot(t.rotational),l.vmult(e.rotational,Ha),c+=Ha.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,a=ZM;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,a),i.wlambda.addScaledVector(t,a,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,a),s.wlambda.addScaledVector(t,a,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}pa.idCounter=0;const ad=new S,od=new S,ld=new S,cd=new S,Ha=new S,ZM=new S;class JM extends pa{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new S,this.rj=new S,this.ni=new S}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,a=this.ri,o=this.rj,l=QM,c=tb,h=i.velocity,d=i.angularVelocity;i.force,i.torque;const u=s.velocity,f=s.angularVelocity;s.force,s.torque;const _=eb,g=this.jacobianElementA,m=this.jacobianElementB,p=this.ni;a.cross(p,l),o.cross(p,c),p.negate(g.spatial),l.negate(g.rotational),m.spatial.copy(p),m.rotational.copy(c),_.copy(s.position),_.vadd(o,_),_.vsub(i.position,_),_.vsub(a,_);const v=p.dot(_),y=this.restitution+1,x=y*u.dot(p)-y*h.dot(p)+f.dot(c)-d.dot(l),T=this.computeGiMf();return-v*e-x*n-t*T}getImpactVelocityAlongNormal(){const t=nb,e=ib,n=sb,i=rb,s=ab;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const QM=new S,tb=new S,eb=new S,nb=new S,ib=new S,sb=new S,rb=new S,ab=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class hd extends pa{constructor(t,e,n){super(t,e,-n,n),this.ri=new S,this.rj=new S,this.t=new S}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=ob,a=lb,o=this.t;n.cross(o,s),i.cross(o,a);const l=this.jacobianElementA,c=this.jacobianElementB;o.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(o),c.rotational.copy(a);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const ob=new S,lb=new S;class Lo{constructor(t,e,n){n=KM.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Lo.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}Lo.idCounter=0;class Do{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=Do.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}Do.idCounter=0;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new Re;new S;new S;new S;new S(1,0,0),new S(0,1,0),new S(0,0,1);new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class cb extends Et{constructor(){super({type:Et.types.PLANE}),this.worldNormal=new S,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new S),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){pi.set(0,0,1),e.vmult(pi,pi);const s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),pi.x===1?i.x=t.x:pi.x===-1&&(n.x=t.x),pi.y===1?i.y=t.y:pi.y===-1&&(n.y=t.y),pi.z===1?i.z=t.z:pi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const pi=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new Cn;new S;new Cn;new S;new S;new S;new S;new S;new S;new S;new Cn;new S;new ie;new Cn;class hb{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class ub extends hb{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,a=this.equations,o=a.length,l=e.bodies,c=l.length,h=t;let d,u,f,_,g,m;if(o!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();const p=fb,v=pb,y=db;p.length=o,v.length=o,y.length=o;for(let x=0;x!==o;x++){const T=a[x];y[x]=0,v[x]=T.computeB(h),p[x]=1/T.computeC()}if(o!==0){for(let A=0;A!==c;A++){const w=l[A],R=w.vlambda,b=w.wlambda;R.set(0,0,0),b.set(0,0,0)}for(n=0;n!==i;n++){_=0;for(let A=0;A!==o;A++){const w=a[A];d=v[A],u=p[A],m=y[A],g=w.computeGWlambda(),f=u*(d-g-w.eps*m),m+f<w.minForce?f=w.minForce-m:m+f>w.maxForce&&(f=w.maxForce-m),y[A]+=f,_+=f>0?f:-f,w.addToWlambda(f)}if(_*_<s)break}for(let A=0;A!==c;A++){const w=l[A],R=w.velocity,b=w.angularVelocity;w.vlambda.vmul(w.linearFactor,w.vlambda),R.vadd(w.vlambda,R),w.wlambda.vmul(w.angularFactor,w.wlambda),b.vadd(w.wlambda,b)}let x=a.length;const T=1/h;for(;x--;)a[x].multiplier=y[x]*T}return n}}const db=[],fb=[],pb=[];class mb{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class _b extends mb{constructor(){super(...arguments),this.type=S}constructObject(){return new S}}const ve={sphereSphere:Et.types.SPHERE,spherePlane:Et.types.SPHERE|Et.types.PLANE,boxBox:Et.types.BOX|Et.types.BOX,sphereBox:Et.types.SPHERE|Et.types.BOX,planeBox:Et.types.PLANE|Et.types.BOX,convexConvex:Et.types.CONVEXPOLYHEDRON,sphereConvex:Et.types.SPHERE|Et.types.CONVEXPOLYHEDRON,planeConvex:Et.types.PLANE|Et.types.CONVEXPOLYHEDRON,boxConvex:Et.types.BOX|Et.types.CONVEXPOLYHEDRON,sphereHeightfield:Et.types.SPHERE|Et.types.HEIGHTFIELD,boxHeightfield:Et.types.BOX|Et.types.HEIGHTFIELD,convexHeightfield:Et.types.CONVEXPOLYHEDRON|Et.types.HEIGHTFIELD,sphereParticle:Et.types.PARTICLE|Et.types.SPHERE,planeParticle:Et.types.PLANE|Et.types.PARTICLE,boxParticle:Et.types.BOX|Et.types.PARTICLE,convexParticle:Et.types.PARTICLE|Et.types.CONVEXPOLYHEDRON,cylinderCylinder:Et.types.CYLINDER,sphereCylinder:Et.types.SPHERE|Et.types.CYLINDER,planeCylinder:Et.types.PLANE|Et.types.CYLINDER,boxCylinder:Et.types.BOX|Et.types.CYLINDER,convexCylinder:Et.types.CONVEXPOLYHEDRON|Et.types.CYLINDER,heightfieldCylinder:Et.types.HEIGHTFIELD|Et.types.CYLINDER,particleCylinder:Et.types.PARTICLE|Et.types.CYLINDER,sphereTrimesh:Et.types.SPHERE|Et.types.TRIMESH,planeTrimesh:Et.types.PLANE|Et.types.TRIMESH};class gb{get[ve.sphereSphere](){return this.sphereSphere}get[ve.spherePlane](){return this.spherePlane}get[ve.boxBox](){return this.boxBox}get[ve.sphereBox](){return this.sphereBox}get[ve.planeBox](){return this.planeBox}get[ve.convexConvex](){return this.convexConvex}get[ve.sphereConvex](){return this.sphereConvex}get[ve.planeConvex](){return this.planeConvex}get[ve.boxConvex](){return this.boxConvex}get[ve.sphereHeightfield](){return this.sphereHeightfield}get[ve.boxHeightfield](){return this.boxHeightfield}get[ve.convexHeightfield](){return this.convexHeightfield}get[ve.sphereParticle](){return this.sphereParticle}get[ve.planeParticle](){return this.planeParticle}get[ve.boxParticle](){return this.boxParticle}get[ve.convexParticle](){return this.convexParticle}get[ve.cylinderCylinder](){return this.convexConvex}get[ve.sphereCylinder](){return this.sphereConvex}get[ve.planeCylinder](){return this.planeConvex}get[ve.boxCylinder](){return this.boxConvex}get[ve.convexCylinder](){return this.convexConvex}get[ve.heightfieldCylinder](){return this.heightfieldCylinder}get[ve.particleCylinder](){return this.particleCylinder}get[ve.sphereTrimesh](){return this.sphereTrimesh}get[ve.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new _b,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=t,o.bj=e):o=new JM(t,e),o.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;o.restitution=l.restitution,o.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(o.restitution=c.restitution*h.restitution),o.si=s||n,o.sj=a||i,o}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,a=t.sj,o=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||n.material,d=a.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(o.frictionGravity||o.gravity).length();let f=n.invMass+i.invMass;f>0&&(f=1/f);const _=this.frictionEquationPool,g=_.length?_.pop():new hd(n,i,u*f),m=_.length?_.pop():new hd(n,i,u*f);return g.bi=m.bi=n,g.bj=m.bj=i,g.minForce=m.minForce=-u*f,g.maxForce=m.maxForce=u*f,g.ri.copy(t.ri),g.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(g.t,m.t),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),g.enabled=m.enabled=t.enabled,e.push(g,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];us.setZero(),Xs.setZero(),Ys.setZero();const s=e.bi;e.bj;for(let o=0;o!==t;o++)e=this.result[this.result.length-1-o],e.bi!==s?(us.vadd(e.ni,us),Xs.vadd(e.ri,Xs),Ys.vadd(e.rj,Ys)):(us.vsub(e.ni,us),Xs.vadd(e.rj,Xs),Ys.vadd(e.ri,Ys));const a=1/t;Xs.scale(a,n.ri),Ys.scale(a,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),us.normalize(),us.tangents(n.t,i.t)}getContacts(t,e,n,i,s,a,o){this.contactPointPool=s,this.frictionEquationPool=o,this.result=i,this.frictionResult=a;const l=yb,c=Mb,h=vb,d=xb;for(let u=0,f=t.length;u!==f;u++){const _=t[u],g=e[u];let m=null;_.material&&g.material&&(m=n.getContactMaterial(_.material,g.material)||null);const p=_.type&wt.KINEMATIC&&g.type&wt.STATIC||_.type&wt.STATIC&&g.type&wt.KINEMATIC||_.type&wt.KINEMATIC&&g.type&wt.KINEMATIC;for(let v=0;v<_.shapes.length;v++){_.quaternion.mult(_.shapeOrientations[v],l),_.quaternion.vmult(_.shapeOffsets[v],h),h.vadd(_.position,h);const y=_.shapes[v];for(let x=0;x<g.shapes.length;x++){g.quaternion.mult(g.shapeOrientations[x],c),g.quaternion.vmult(g.shapeOffsets[x],d),d.vadd(g.position,d);const T=g.shapes[x];if(!(y.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+T.boundingSphereRadius)continue;let A=null;y.material&&T.material&&(A=n.getContactMaterial(y.material,T.material)||null),this.currentContactMaterial=A||m||n.defaultContactMaterial;const w=y.type|T.type,R=this[w];if(R){let b=!1;y.type<T.type?b=R.call(this,y,T,h,d,l,c,_,g,y,T,p):b=R.call(this,T,y,d,h,c,l,g,_,y,T,p),b&&p&&(n.shapeOverlapKeeper.set(y.id,T.id),n.bodyOverlapKeeper.set(_.id,g.id))}}}}}sphereSphere(t,e,n,i,s,a,o,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;const u=this.createContactEquation(o,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(o.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,a,o,l,c,h,d){const u=this.createContactEquation(o,l,t,e,c,h);if(u.ni.set(0,0,1),a.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Ga),u.ni.scale(u.ni.dot(Ga),ud),Ga.vsub(ud,u.rj),-Ga.dot(u.ni)<=t.radius){if(d)return!0;const f=u.ri,_=u.rj;f.vadd(n,f),f.vsub(o.position,f),_.vadd(i,_),_.vsub(l.position,_),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,a,o,l,t,e,d)}sphereBox(t,e,n,i,s,a,o,l,c,h,d){const u=this.v3pool,f=Xb;n.vsub(i,Wa),e.getSideNormals(f,a);const _=t.radius;let g=!1;const m=jb,p=Kb,v=Zb;let y=null,x=0,T=0,A=0,w=null;for(let I=0,q=f.length;I!==q&&g===!1;I++){const B=Wb;B.copy(f[I]);const J=B.length();B.normalize();const lt=Wa.dot(B);if(lt<J+_&&lt>0){const pt=$b,at=qb;pt.copy(f[(I+1)%3]),at.copy(f[(I+2)%3]);const qt=pt.length(),K=at.length();pt.normalize(),at.normalize();const nt=Wa.dot(pt),Mt=Wa.dot(at);if(nt<qt&&nt>-qt&&Mt<K&&Mt>-K){const ft=Math.abs(lt-J-_);if((w===null||ft<w)&&(w=ft,T=nt,A=Mt,y=J,m.copy(B),p.copy(pt),v.copy(at),x++,d))return!0}}}if(x){g=!0;const I=this.createContactEquation(o,l,t,e,c,h);m.scale(-_,I.ri),I.ni.copy(m),I.ni.negate(I.ni),m.scale(y,m),p.scale(T,p),m.vadd(p,m),v.scale(A,v),m.vadd(v,I.rj),I.ri.vadd(n,I.ri),I.ri.vsub(o.position,I.ri),I.rj.vadd(i,I.rj),I.rj.vsub(l.position,I.rj),this.result.push(I),this.createFrictionEquationsFromContact(I,this.frictionResult)}let R=u.get();const b=Yb;for(let I=0;I!==2&&!g;I++)for(let q=0;q!==2&&!g;q++)for(let B=0;B!==2&&!g;B++)if(R.set(0,0,0),I?R.vadd(f[0],R):R.vsub(f[0],R),q?R.vadd(f[1],R):R.vsub(f[1],R),B?R.vadd(f[2],R):R.vsub(f[2],R),i.vadd(R,b),b.vsub(n,b),b.lengthSquared()<_*_){if(d)return!0;g=!0;const J=this.createContactEquation(o,l,t,e,c,h);J.ri.copy(b),J.ri.normalize(),J.ni.copy(J.ri),J.ri.scale(_,J.ri),J.rj.copy(R),J.ri.vadd(n,J.ri),J.ri.vsub(o.position,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}u.release(R),R=null;const M=u.get(),D=u.get(),z=u.get(),L=u.get(),U=u.get(),O=f.length;for(let I=0;I!==O&&!g;I++)for(let q=0;q!==O&&!g;q++)if(I%3!==q%3){f[q].cross(f[I],M),M.normalize(),f[I].vadd(f[q],D),z.copy(n),z.vsub(D,z),z.vsub(i,z);const B=z.dot(M);M.scale(B,L);let J=0;for(;J===I%3||J===q%3;)J++;U.copy(n),U.vsub(L,U),U.vsub(D,U),U.vsub(i,U);const lt=Math.abs(B),pt=U.length();if(lt<f[J].length()&&pt<_){if(d)return!0;g=!0;const at=this.createContactEquation(o,l,t,e,c,h);D.vadd(L,at.rj),at.rj.copy(at.rj),U.negate(at.ni),at.ni.normalize(),at.ri.copy(at.rj),at.ri.vadd(i,at.ri),at.ri.vsub(n,at.ri),at.ri.normalize(),at.ri.scale(_,at.ri),at.ri.vadd(n,at.ri),at.ri.vsub(o.position,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(l.position,at.rj),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult)}}u.release(M,D,z,L,U)}planeBox(t,e,n,i,s,a,o,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,a,o,l,t,e,d)}convexConvex(t,e,n,i,s,a,o,l,c,h,d,u,f){const _=dS;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,a,_,u,f)){const g=[],m=fS;t.clipAgainstHull(n,s,e,i,a,_,-100,100,g);let p=0;for(let v=0;v!==g.length;v++){if(d)return!0;const y=this.createContactEquation(o,l,t,e,c,h),x=y.ri,T=y.rj;_.negate(y.ni),g[v].normal.negate(m),m.scale(g[v].depth,m),g[v].point.vadd(m,x),T.copy(g[v].point),x.vsub(n,x),T.vsub(i,T),x.vadd(n,x),x.vsub(o.position,x),T.vadd(i,T),T.vsub(l.position,T),this.result.push(y),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,s,a,o,l,c,h,d){const u=this.v3pool;n.vsub(i,Jb);const f=e.faceNormals,_=e.faces,g=e.vertices,m=t.radius;let p=!1;for(let v=0;v!==g.length;v++){const y=g[v],x=nS;a.vmult(y,x),i.vadd(x,x);const T=eS;if(x.vsub(n,T),T.lengthSquared()<m*m){if(d)return!0;p=!0;const A=this.createContactEquation(o,l,t,e,c,h);A.ri.copy(T),A.ri.normalize(),A.ni.copy(A.ri),A.ri.scale(m,A.ri),x.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(o.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(l.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);return}}for(let v=0,y=_.length;v!==y&&p===!1;v++){const x=f[v],T=_[v],A=iS;a.vmult(x,A);const w=sS;a.vmult(g[T[0]],w),w.vadd(i,w);const R=rS;A.scale(-m,R),n.vadd(R,R);const b=aS;R.vsub(w,b);const M=b.dot(A),D=oS;if(n.vsub(w,D),M<0&&D.dot(A)>0){const z=[];for(let L=0,U=T.length;L!==U;L++){const O=u.get();a.vmult(g[T[L]],O),i.vadd(O,O),z.push(O)}if(Gb(z,A,n)){if(d)return!0;p=!0;const L=this.createContactEquation(o,l,t,e,c,h);A.scale(-m,L.ri),A.negate(L.ni);const U=u.get();A.scale(-M,U);const O=u.get();A.scale(-m,O),n.vsub(i,L.rj),L.rj.vadd(O,L.rj),L.rj.vadd(U,L.rj),L.rj.vadd(i,L.rj),L.rj.vsub(l.position,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(o.position,L.ri),u.release(U),u.release(O),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult);for(let I=0,q=z.length;I!==q;I++)u.release(z[I]);return}else for(let L=0;L!==T.length;L++){const U=u.get(),O=u.get();a.vmult(g[T[(L+1)%T.length]],U),a.vmult(g[T[(L+2)%T.length]],O),i.vadd(U,U),i.vadd(O,O);const I=Qb;O.vsub(U,I);const q=tS;I.unit(q);const B=u.get(),J=u.get();n.vsub(U,J);const lt=J.dot(q);q.scale(lt,B),B.vadd(U,B);const pt=u.get();if(B.vsub(n,pt),lt>0&&lt*lt<I.lengthSquared()&&pt.lengthSquared()<m*m){if(d)return!0;const at=this.createContactEquation(o,l,t,e,c,h);B.vsub(i,at.rj),B.vsub(n,at.ni),at.ni.normalize(),at.ni.scale(m,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(l.position,at.rj),at.ri.vadd(n,at.ri),at.ri.vsub(o.position,at.ri),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult);for(let qt=0,K=z.length;qt!==K;qt++)u.release(z[qt]);u.release(U),u.release(O),u.release(B),u.release(pt),u.release(J);return}u.release(U),u.release(O),u.release(B),u.release(pt),u.release(J)}for(let L=0,U=z.length;L!==U;L++)u.release(z[L])}}}planeConvex(t,e,n,i,s,a,o,l,c,h,d){const u=lS,f=cS;f.set(0,0,1),s.vmult(f,f);let _=0;const g=hS;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),a.vmult(u,u),i.vadd(u,u),u.vsub(n,g),f.dot(g)<=0){if(d)return!0;const v=this.createContactEquation(o,l,t,e,c,h),y=uS;f.scale(f.dot(g),y),u.vsub(y,y),y.vsub(n,v.ri),v.ni.copy(f),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(o.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),_++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&_&&this.createFrictionFromAverage(_)}boxConvex(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}sphereHeightfield(t,e,n,i,s,a,o,l,c,h,d){const u=e.data,f=t.radius,_=e.elementSize,g=wS,m=ES;ie.pointToLocalFrame(i,a,n,m);let p=Math.floor((m.x-f)/_)-1,v=Math.ceil((m.x+f)/_)+1,y=Math.floor((m.y-f)/_)-1,x=Math.ceil((m.y+f)/_)+1;if(v<0||x<0||p>u.length||y>u[0].length)return;p<0&&(p=0),v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),p>=u.length&&(p=u.length-1),v>=u.length&&(v=u.length-1),x>=u[0].length&&(x=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);const T=[];e.getRectMinMax(p,y,v,x,T);const A=T[0],w=T[1];if(m.z-f>w||m.z+f<A)return;const R=this.result;for(let b=p;b<v;b++)for(let M=y;M<x;M++){const D=R.length;let z=!1;if(e.getConvexTrianglePillar(b,M,!1),ie.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,g,s,a,o,l,t,e,d)),d&&z||(e.getConvexTrianglePillar(b,M,!0),ie.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,g,s,a,o,l,t,e,d)),d&&z))return!0;if(R.length-D>2)return}}boxHeightfield(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}convexHeightfield(t,e,n,i,s,a,o,l,c,h,d){const u=e.data,f=e.elementSize,_=t.boundingSphereRadius,g=bS,m=SS,p=MS;ie.pointToLocalFrame(i,a,n,p);let v=Math.floor((p.x-_)/f)-1,y=Math.ceil((p.x+_)/f)+1,x=Math.floor((p.y-_)/f)-1,T=Math.ceil((p.y+_)/f)+1;if(y<0||T<0||v>u.length||x>u[0].length)return;v<0&&(v=0),y<0&&(y=0),x<0&&(x=0),T<0&&(T=0),v>=u.length&&(v=u.length-1),y>=u.length&&(y=u.length-1),T>=u[0].length&&(T=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);const A=[];e.getRectMinMax(v,x,y,T,A);const w=A[0],R=A[1];if(!(p.z-_>R||p.z+_<w))for(let b=v;b<y;b++)for(let M=x;M<T;M++){let D=!1;if(e.getConvexTrianglePillar(b,M,!1),ie.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,g,s,a,o,l,null,null,d,m,null)),d&&D||(e.getConvexTrianglePillar(b,M,!0),ie.pointToWorldFrame(i,a,e.pillarOffset,g),n.distanceTo(g)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,g,s,a,o,l,null,null,d,m,null)),d&&D))return!0}}sphereParticle(t,e,n,i,s,a,o,l,c,h,d){const u=gS;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const _=this.createContactEquation(l,o,e,t,c,h);u.normalize(),_.rj.copy(u),_.rj.scale(t.radius,_.rj),_.ni.copy(u),_.ni.negate(_.ni),_.ri.set(0,0,0),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}planeParticle(t,e,n,i,s,a,o,l,c,h,d){const u=pS;u.set(0,0,1),o.quaternion.vmult(u,u);const f=mS;if(i.vsub(o.position,f),u.dot(f)<=0){if(d)return!0;const g=this.createContactEquation(l,o,e,t,c,h);g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0);const m=_S;u.scale(u.dot(i),m),i.vsub(m,m),g.rj.copy(m),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}boxParticle(t,e,n,i,s,a,o,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,a,o,l,t,e,d)}convexParticle(t,e,n,i,s,a,o,l,c,h,d){let u=-1;const f=xS,_=yS;let g=null;const m=vS;if(m.copy(i),m.vsub(n,m),s.conjugate(dd),dd.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let p=0,v=t.faces.length;p!==v;p++){const y=[t.worldVertices[t.faces[p][0]]],x=t.worldFaceNormals[p];i.vsub(y[0],fd);const T=-x.dot(fd);if(g===null||Math.abs(T)<Math.abs(g)){if(d)return!0;g=T,u=p,f.copy(x)}}if(u!==-1){const p=this.createContactEquation(l,o,e,t,c,h);f.scale(g,_),_.vadd(i,_),_.vsub(n,_),p.rj.copy(_),f.negate(p.ni),p.ri.set(0,0,0);const v=p.ri,y=p.rj;v.vadd(i,v),v.vsub(l.position,v),y.vadd(n,y),y.vsub(o.position,y),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,a,o,l,c,h,d){return this.convexHeightfield(e,t,i,n,a,s,l,o,c,h,d)}particleCylinder(t,e,n,i,s,a,o,l,c,h,d){return this.convexParticle(e,t,i,n,a,s,l,o,c,h,d)}sphereTrimesh(t,e,n,i,s,a,o,l,c,h,d){const u=Rb,f=Pb,_=Lb,g=Db,m=Ib,p=Nb,v=zb,y=Cb,x=Tb,T=Bb;ie.pointToLocalFrame(i,a,n,m);const A=t.radius;v.lowerBound.set(m.x-A,m.y-A,m.z-A),v.upperBound.set(m.x+A,m.y+A,m.z+A),e.getTrianglesInAABB(v,T);const w=Ab,R=t.radius*t.radius;for(let L=0;L<T.length;L++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[T[L]*3+U],w),w.vsub(m,x),x.lengthSquared()<=R){if(y.copy(w),ie.pointToWorldFrame(i,a,y,w),w.vsub(n,x),d)return!0;let O=this.createContactEquation(o,l,t,e,c,h);O.ni.copy(x),O.ni.normalize(),O.ri.copy(O.ni),O.ri.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(o.position,O.ri),O.rj.copy(w),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}for(let L=0;L<T.length;L++)for(let U=0;U<3;U++){e.getVertex(e.indices[T[L]*3+U],u),e.getVertex(e.indices[T[L]*3+(U+1)%3],f),f.vsub(u,_),m.vsub(f,p);const O=p.dot(_);m.vsub(u,p);let I=p.dot(_);if(I>0&&O<0&&(m.vsub(u,p),g.copy(_),g.normalize(),I=p.dot(g),g.scale(I,p),p.vadd(u,p),p.distanceTo(m)<t.radius)){if(d)return!0;const B=this.createContactEquation(o,l,t,e,c,h);p.vsub(m,B.ni),B.ni.normalize(),B.ni.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(o.position,B.ri),ie.pointToWorldFrame(i,a,p,p),p.vsub(l.position,B.rj),ie.vectorToWorldFrame(a,B.ni,B.ni),ie.vectorToWorldFrame(a,B.ri,B.ri),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}}const b=Ub,M=Fb,D=Ob,z=wb;for(let L=0,U=T.length;L!==U;L++){e.getTriangleVertices(T[L],b,M,D),e.getNormal(T[L],z),m.vsub(b,p);let O=p.dot(z);if(z.scale(O,p),m.vsub(p,p),O=p.distanceTo(m),Re.pointInTriangle(p,b,M,D)&&O<t.radius){if(d)return!0;let I=this.createContactEquation(o,l,t,e,c,h);p.vsub(m,I.ni),I.ni.normalize(),I.ni.scale(t.radius,I.ri),I.ri.vadd(n,I.ri),I.ri.vsub(o.position,I.ri),ie.pointToWorldFrame(i,a,p,p),p.vsub(l.position,I.rj),ie.vectorToWorldFrame(a,I.ni,I.ni),ie.vectorToWorldFrame(a,I.ri,I.ri),this.result.push(I),this.createFrictionEquationsFromContact(I,this.frictionResult)}}T.length=0}planeTrimesh(t,e,n,i,s,a,o,l,c,h,d){const u=new S,f=bb;f.set(0,0,1),s.vmult(f,f);for(let _=0;_<e.vertices.length/3;_++){e.getVertex(_,u);const g=new S;g.copy(u),ie.pointToWorldFrame(i,a,g,u);const m=Sb;if(u.vsub(n,m),f.dot(m)<=0){if(d)return!0;const v=this.createContactEquation(o,l,t,e,c,h);v.ni.copy(f);const y=Eb;f.scale(m.dot(f),y),u.vsub(y,y),v.ri.copy(y),v.ri.vsub(o.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}}const us=new S,Xs=new S,Ys=new S,vb=new S,xb=new S,yb=new Le,Mb=new Le,bb=new S,Sb=new S,Eb=new S,wb=new S,Tb=new S;new S;const Ab=new S,Cb=new S,Rb=new S,Pb=new S,Lb=new S,Db=new S,Ib=new S,Nb=new S,Ub=new S,Fb=new S,Ob=new S,zb=new Cn,Bb=[],Ga=new S,ud=new S,kb=new S,Vb=new S,Hb=new S;function Gb(r,t,e){let n=null;const i=r.length;for(let s=0;s!==i;s++){const a=r[s],o=kb;r[(s+1)%i].vsub(a,o);const l=Vb;o.cross(t,l);const c=Hb;e.vsub(a,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const Wa=new S,Wb=new S,$b=new S,qb=new S,Xb=[new S,new S,new S,new S,new S,new S],Yb=new S,jb=new S,Kb=new S,Zb=new S,Jb=new S,Qb=new S,tS=new S,eS=new S,nS=new S,iS=new S,sS=new S,rS=new S,aS=new S,oS=new S;new S;new S;const lS=new S,cS=new S,hS=new S,uS=new S,dS=new S,fS=new S,pS=new S,mS=new S,_S=new S,gS=new S,dd=new Le,vS=new S;new S;const xS=new S,fd=new S,yS=new S,MS=new S,bS=new S,SS=[0],ES=new S,wS=new S;class pd{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let a=i.length-1;a>=s;a--)i[a+1]=i[a];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,a=i.length;let o=0;for(let l=0;l<s;l++){let c=!1;const h=n[l];for(;h>i[o];)o++;c=h===i[o],c||md(t,h)}o=0;for(let l=0;l<a;l++){let c=!1;const h=i[l];for(;h>n[o];)o++;c=n[o]===h,c||md(e,h)}}}function md(r,t){r.push((t&4294901760)>>16,t&65535)}const Al=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`;class TS{constructor(){this.data={keys:[]}}get(t,e){const n=Al(t,e);return this.data[n]}set(t,e,n){const i=Al(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Al(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class AS extends lp{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new S,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new S,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new IM,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new ub,this.constraints=[],this.narrowphase=new gb(this),this.collisionMatrix=new td,this.collisionMatrixPrevious=new td,this.bodyOverlapKeeper=new pd,this.shapeOverlapKeeper=new pd,this.contactmaterials=[],this.contactMaterialTable=new TS,this.defaultMaterial=new Do("default"),this.defaultContactMaterial=new Lo(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof xo?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Re.ALL,n.from=t,n.to=e,n.callback=i,Cl.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Re.ANY,n.from=t,n.to=e,n.result=i,Cl.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Re.CLOSEST,n.from=t,n.to=e,n.result=i,Cl.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof wt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const a=i[s];if(a.id===t)return a}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Ie.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Ie.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Ie.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const a=this.accumulator/t;for(let o=0;o!==this.bodies.length;o++){const l=this.bodies[o];l.previousPosition.lerp(l.position,a,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,a,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=DS,i=IS,s=this.bodies.length,a=this.bodies,o=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=wt.DYNAMIC;let u=-1/0;const f=this.constraints,_=LS;l.length();const g=l.x,m=l.y,p=l.z;let v=0;for(c&&(u=Ie.now()),v=0;v!==s;v++){const L=a[v];if(L.type===d){const U=L.force,O=L.mass;U.x+=O*g,U.y+=O*m,U.z+=O*p}}for(let L=0,U=this.subsystems.length;L!==U;L++)this.subsystems[L].update();c&&(u=Ie.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Ie.now()-u);let y=f.length;for(v=0;v!==y;v++){const L=f[v];if(!L.collideConnected)for(let U=n.length-1;U>=0;U-=1)(L.bodyA===n[U]&&L.bodyB===i[U]||L.bodyB===n[U]&&L.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=Ie.now());const x=PS,T=e.length;for(v=0;v!==T;v++)x.push(e[v]);e.length=0;const A=this.frictionEquations.length;for(v=0;v!==A;v++)_.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,x,this.frictionEquations,_),c&&(h.narrowphase=Ie.now()-u),c&&(u=Ie.now()),v=0;v<this.frictionEquations.length;v++)o.addEquation(this.frictionEquations[v]);const w=e.length;for(let L=0;L!==w;L++){const U=e[L],O=U.bi,I=U.bj,q=U.si,B=U.sj;let J;if(O.material&&I.material?J=this.getContactMaterial(O.material,I.material)||this.defaultContactMaterial:J=this.defaultContactMaterial,J.friction,O.material&&I.material&&(O.material.friction>=0&&I.material.friction>=0&&O.material.friction*I.material.friction,O.material.restitution>=0&&I.material.restitution>=0&&(U.restitution=O.material.restitution*I.material.restitution)),o.addEquation(U),O.allowSleep&&O.type===wt.DYNAMIC&&O.sleepState===wt.SLEEPING&&I.sleepState===wt.AWAKE&&I.type!==wt.STATIC){const lt=I.velocity.lengthSquared()+I.angularVelocity.lengthSquared(),pt=I.sleepSpeedLimit**2;lt>=pt*2&&(O.wakeUpAfterNarrowphase=!0)}if(I.allowSleep&&I.type===wt.DYNAMIC&&I.sleepState===wt.SLEEPING&&O.sleepState===wt.AWAKE&&O.type!==wt.STATIC){const lt=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),pt=O.sleepSpeedLimit**2;lt>=pt*2&&(I.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(O,I,!0),this.collisionMatrixPrevious.get(O,I)||(Fr.body=I,Fr.contact=U,O.dispatchEvent(Fr),Fr.body=O,I.dispatchEvent(Fr)),this.bodyOverlapKeeper.set(O.id,I.id),this.shapeOverlapKeeper.set(q.id,B.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ie.now()-u,u=Ie.now()),v=0;v!==s;v++){const L=a[v];L.wakeUpAfterNarrowphase&&(L.wakeUp(),L.wakeUpAfterNarrowphase=!1)}for(y=f.length,v=0;v!==y;v++){const L=f[v];L.update();for(let U=0,O=L.equations.length;U!==O;U++){const I=L.equations[U];o.addEquation(I)}}o.solve(t,this),c&&(h.solve=Ie.now()-u),o.removeAllEquations();const R=Math.pow;for(v=0;v!==s;v++){const L=a[v];if(L.type&d){const U=R(1-L.linearDamping,t),O=L.velocity;O.scale(U,O);const I=L.angularVelocity;if(I){const q=R(1-L.angularDamping,t);I.scale(q,I)}}}this.dispatchEvent(RS),c&&(u=Ie.now());const M=this.stepnumber%(this.quatNormalizeSkip+1)===0,D=this.quatNormalizeFast;for(v=0;v!==s;v++)a[v].integrate(t,M,D);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ie.now()-u),this.stepnumber+=1,this.dispatchEvent(CS);let z=!0;if(this.allowSleep)for(z=!1,v=0;v!==s;v++){const L=a[v];L.sleepTick(this.time),L.sleepState!==wt.SLEEPING&&(z=!0)}this.hasActiveBodies=z}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(mi,_i),t){for(let s=0,a=mi.length;s<a;s+=2)Or.bodyA=this.getBodyById(mi[s]),Or.bodyB=this.getBodyById(mi[s+1]),this.dispatchEvent(Or);Or.bodyA=Or.bodyB=null}if(e){for(let s=0,a=_i.length;s<a;s+=2)zr.bodyA=this.getBodyById(_i[s]),zr.bodyB=this.getBodyById(_i[s+1]),this.dispatchEvent(zr);zr.bodyA=zr.bodyB=null}mi.length=_i.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(mi,_i),n){for(let s=0,a=mi.length;s<a;s+=2){const o=this.getShapeById(mi[s]),l=this.getShapeById(mi[s+1]);gi.shapeA=o,gi.shapeB=l,o&&(gi.bodyA=o.body),l&&(gi.bodyB=l.body),this.dispatchEvent(gi)}gi.bodyA=gi.bodyB=gi.shapeA=gi.shapeB=null}if(i){for(let s=0,a=_i.length;s<a;s+=2){const o=this.getShapeById(_i[s]),l=this.getShapeById(_i[s+1]);vi.shapeA=o,vi.shapeB=l,o&&(vi.bodyA=o.body),l&&(vi.bodyB=l.body),this.dispatchEvent(vi)}vi.bodyA=vi.bodyB=vi.shapeA=vi.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Cn;const Cl=new Re,Ie=globalThis.performance||{};if(!Ie.now){let r=Date.now();Ie.timing&&Ie.timing.navigationStart&&(r=Ie.timing.navigationStart),Ie.now=()=>Date.now()-r}new S;const CS={type:"postStep"},RS={type:"preStep"},Fr={type:wt.COLLIDE_EVENT_NAME,body:null,contact:null},PS=[],LS=[],DS=[],IS=[],mi=[],_i=[],Or={type:"beginContact",bodyA:null,bodyB:null},zr={type:"endContact",bodyA:null,bodyB:null},gi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},vi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Br=new G;function Ln(r,t,e,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Br.copy(t),Br[n]=0,Br.normalize();const c=.5*a/(a+o),h=1-Br.angleTo(r)/l;return Math.sign(Br[e])===1?h*c:o/(a+o)+c+c*(1-h)}class NS extends Ps{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new G,l=new G,c=new G(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,_=new G,g=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:_.set(1,0,0),u[p+0]=Ln(_,l,"z","y",s,n),u[p+1]=1-Ln(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),u[p+0]=1-Ln(_,l,"z","y",s,n),u[p+1]=1-Ln(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),u[p+0]=1-Ln(_,l,"x","z",s,t),u[p+1]=Ln(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[p+0]=1-Ln(_,l,"x","z",s,t),u[p+1]=1-Ln(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[p+0]=1-Ln(_,l,"x","y",s,t),u[p+1]=1-Ln(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),u[p+0]=Ln(_,l,"x","y",s,t),u[p+1]=1-Ln(_,l,"y","x",s,e);break}}}class US extends sp{constructor(){super();const t=new Ps;t.deleteAttribute("uv");const e=new vo({side:je}),n=new vo,i=new op(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new pe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new pe(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new pe(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new pe(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new pe(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new pe(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new pe(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new pe(t,js(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new pe(t,js(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const _=new pe(t,js(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const g=new pe(t,js(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new pe(t,js(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new pe(t,js(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function js(r){const t=new aa;return t.color.setScalar(r),t}const Rl=[3,4,1,6,2,5],_d=[1,0,3,2,5,4],FS=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(r=>new S(...r)),In={x0:-2.05,x1:2.05,z0:-.9,z1:.9},Ks=1/60,Pl=2.2,Ic=-42;function OS(r){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(96,84,10,128,128,200);n.addColorStop(0,"#efe0bd"),n.addColorStop(.55,"#d6c196"),n.addColorStop(1,"#a88d5e"),e.fillStyle=n,e.fillRect(0,0,256,256);let i=r*9301;const s=()=>(i=i*16807%2147483647)/2147483647;for(let h=0;h<520;h++)e.fillStyle=`rgba(90,65,30,${.06+s()*.12})`,e.beginPath(),e.arc(s()*256,s()*256,s()*1.8+.3,0,7),e.fill();e.strokeStyle="rgba(80,55,25,.35)",e.lineWidth=1.4;for(let h=0;h<7;h++){e.beginPath();let d=s()*256,u=s()*256;e.moveTo(d,u);for(let f=0;f<5;f++)d+=(s()-.5)*60,u+=(s()-.5)*60,e.lineTo(d,u);e.stroke()}const a={1:[[128,128]],2:[[72,72],[184,184]],3:[[66,66],[128,128],[190,190]],4:[[72,72],[184,72],[72,184],[184,184]],5:[[66,66],[190,66],[128,128],[66,190],[190,190]],6:[[72,62],[184,62],[72,128],[184,128],[72,194],[184,194]]}[r],o=r===1?40:24,l=new Path2D("M12 2C7 2 4 5.5 4 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1v2h2v-2h2v2h2v-2h1a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8 0-4.5-3-8-8-8zM8.5 9a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM12 14l1.4 2.6h-2.8z");for(const[h,d]of a){if(r===1){e.save(),e.translate(h-12*5.2,d-12.5*5.2),e.scale(5.2,5.2),e.fillStyle="rgba(255,245,220,.5)",e.translate(.3,.5),e.fill(l,"evenodd"),e.translate(-.3,-.5),e.fillStyle="#2a1d14",e.fill(l,"evenodd"),e.restore();continue}e.fillStyle="rgba(255,248,230,.6)",e.beginPath(),e.arc(h+1.5,d+2.5,o+2,0,7),e.fill();const u=e.createRadialGradient(h-o*.35,d-o*.45,1,h,d,o);u.addColorStop(0,"#0b0806"),u.addColorStop(.75,"#241a12"),u.addColorStop(1,"#5a4632"),e.fillStyle=u,e.beginPath(),e.arc(h,d,o,0,7),e.fill()}const c=new rp(t);return c.colorSpace=en,c.anisotropy=4,c}function gd(){const r=new AS({gravity:new S(0,Ic,0),allowSleep:!0});r.defaultContactMaterial.friction=.42,r.defaultContactMaterial.restitution=.42,r.solver.iterations=14;const t=(e,n,i)=>{const s=new wt({mass:0,shape:new cb});return s.position.set(...e),s.quaternion.setFromAxisAngle(new S(...n),i),r.addBody(s),s};return r.ground=t([0,0,0],[1,0,0],-Math.PI/2),t([In.x0,0,0],[0,1,0],Math.PI/2),t([In.x1,0,0],[0,1,0],-Math.PI/2),t([0,0,In.z0],[0,1,0],0),t([0,0,In.z1],[0,1,0],Math.PI),r}function vd(){return new wt({mass:1,shape:new Po(new S(.5,.5,.5)),linearDamping:.08,angularDamping:.12,allowSleep:!0,sleepSpeedLimit:.18,sleepTimeLimit:.25})}function zS(r,{onClack:t,onLand:e,onPower:n,n:i=3}={}){const s=new tM({alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio||1,2)),s.shadowMap.enabled=!0,s.shadowMap.type=wf,s.toneMapping=Af,s.toneMappingExposure=.78,s.outputColorSpace=en;const a=s.domElement;a.id="dice3d",r.appendChild(a);const o=new sp,l=new Pc(s);o.environment=l.fromScene(new US,.04).texture;const c=new xn(24,1,1,200),h=58*Math.PI/180;o.add(new nM(16773590,1712448,.4));const d=new rM(16768174,2.5);d.position.set(-4,12,6),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40}),d.shadow.radius=4,d.shadow.bias=-.0015,o.add(d);const u=new op(16734794,14,24);u.position.set(4,5,-4),o.add(u);const f=new pe(new xr(30,30),new eM({opacity:.62}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,o.add(f);const _=new _h(.42,.5,48),g=[];function m(et,rt,j){const ot=new pe(_,new aa({color:j?16761963:16738898,transparent:!0,opacity:.95,blending:mo,depthWrite:!1,side:ei}));if(ot.rotation.x=-Math.PI/2,ot.position.set(et,.03,rt),o.add(ot),g.push({m:ot,t:0}),j){const ut=ot.clone();ut.material=ot.material.clone(),ut.material.color.set(16770992),o.add(ut),g.push({m:ut,t:-.08})}}function p(et){for(let rt=g.length-1;rt>=0;rt--){const j=g[rt];j.t+=et;const ot=Math.max(0,j.t)/.55;j.m.scale.setScalar(.6+ot*2.6),j.m.material.opacity=Math.max(0,.95*(1-ot)),ot>=1&&(o.remove(j.m),j.m.material.dispose(),g.splice(rt,1))}return g.length>0}const v=document.createElement("canvas");v.width=v.height=128;const y=v.getContext("2d"),x=y.createRadialGradient(64,64,10,64,64,64);x.addColorStop(0,"rgba(255,214,120,0)"),x.addColorStop(.55,"rgba(255,200,90,.0)"),x.addColorStop(.72,"rgba(255,205,100,.95)"),x.addColorStop(.8,"rgba(255,170,60,.55)"),x.addColorStop(1,"rgba(255,140,40,0)"),y.fillStyle=x,y.fillRect(0,0,128,128);const T=y.createRadialGradient(64,64,0,64,64,50);T.addColorStop(0,"rgba(255,200,110,.35)"),T.addColorStop(1,"rgba(255,200,110,0)"),y.fillStyle=T,y.fillRect(0,0,128,128);const A=new rp(v),w=[],R={};for(let et=1;et<=6;et++)R[et]=new vo({map:OS(et),roughness:.55,metalness:0,envMapIntensity:.45});const b=new NS(1,1,1,5,.16),M=new mh(.22,.13,3,1);M.rotateX(Math.PI/2);const D=new vo({color:14198858,metalness:.95,roughness:.28,envMapIntensity:1.2}),z=gd(),L=Array.from({length:i},(et,rt)=>{const j=new pe(b,Rl.map(Lt=>R[Lt]));j.castShadow=!0,o.add(j);for(const Lt of[-1,1])for(const N of[-1,1])for(const Q of[-1,1]){const W=new pe(M,D);W.position.set(Lt*.45,N*.45,Q*.45),W.lookAt(Lt*2,N*2,Q*2),j.add(W)}const ot=vd();z.addBody(ot),ot.addEventListener("collide",Lt=>{const N=Math.abs(Lt.contact.getImpactVelocityAlongNormal());N>2.2&&t&&t(Math.min(1,N/14))});const ut=new pe(new xr(1.9,1.9),new aa({map:A,transparent:!0,blending:mo,depthWrite:!1}));return ut.rotation.x=-Math.PI/2,ut.position.y=.02,o.add(ut),w.push(ut),{mesh:j,body:ot,map:Rl.slice()}}),U=et=>{et.mesh.material=et.map.map(rt=>R[rt])};function O(et,rt,j){const ot=et.map,ut=ot.indexOf(j);if(ut===rt)return;const Lt=_d[rt],N=_d[ut],Q=ot[rt],W=ot[Lt];ot[rt]=j,ot[Lt]=7-j,ot[ut]=Q,ot[N]=W,U(et)}const I=et=>{let rt=0,j=-9;return FS.forEach((ot,ut)=>{const Lt=et.vmult(ot).y;Lt>j&&(j=Lt,rt=ut)}),rt},q=()=>L.forEach(et=>{et.mesh.position.copy(et.body.position),et.mesh.quaternion.copy(et.body.quaternion)});let B=1,J=1,lt=0;function pt(et,rt,j=0){lt=j,B=et,J=rt+j,s.setSize(B,J,!1),a.style.width=B+"px",a.style.height=J+"px",a.style.top=-j+"px",c.aspect=B/rt;const ot=Math.tan(c.fov*Math.PI/360),ut=In.x1-In.x0+.25,Lt=(In.z1-In.z0)*Math.sin(h)+1.7,N=Math.max(ut/(2*ot*c.aspect),Lt/(2*ot));c.position.set(0,Math.sin(h)*N,Math.cos(h)*N),c.lookAt(0,.35,0),c.aspect=B/J,c.fov=2*Math.atan(ot*J/rt)*180/Math.PI,c.setViewOffset(B,J,0,-j/2,B,J),c.updateProjectionMatrix(),c.fov=24,at()}const at=()=>{L.forEach((et,rt)=>{const j=w[rt],ot=et.mesh.position;j.position.x=ot.x,j.position.z=ot.z;const ut=Math.max(0,1-(ot.y-.5)/2.2);j.material.opacity=ut*ut,j.scale.setScalar(.8+.2*ut)}),s.render(o,c)},qt=[[-1.38,.5,.08,.28],[0,.5,-.1,-.3],[1.38,.5,.08,.22]];function K(et=[5,3,6]){z.gravity.set(0,Ic,0),nt="rest",qt.slice(0,i).forEach(([rt,j,ot,ut],Lt)=>{const N=et[Lt]||1,Q=L[Lt];Q.body.position.set(rt,j,ot),Q.body.velocity.setZero(),Q.body.angularVelocity.setZero(),Q.body.quaternion.setFromAxisAngle(new S(0,1,0),ut),Q.map=Rl.slice(),O(Q,2,N),U(Q),Q.body.sleep()}),q(),at()}let nt="rest",Mt=new G(0,Pl,0),ft=null,It=new G,Ut=0,Ft=0,ue=!1;const Yt=new aM,xe=new Qt,H=new Vi(new G(0,1,0),-Pl),De=new G;function Xt(et,rt){const j=a.getBoundingClientRect();return xe.set((et-j.left)/j.width*2-1,-((rt-j.top)/j.height)*2+1),Yt.setFromCamera(xe,c),Yt.ray.intersectPlane(H,De)?(De.x=Math.max(In.x0+.9,Math.min(In.x1-.9,De.x)),De.z=Math.max(In.z0+.6,Math.min(In.z1-.4,De.z)),De.clone()):null}function jt(et,rt){if(nt==="fly")return!1;nt="hold",z.gravity.set(0,0,0),Ft=0,ue=!1;const j=Xt(et,rt);return j&&Mt.copy(j),ft={p:Mt.clone(),t:performance.now()},It.set(0,0,0),L.forEach(ot=>{ot.body.wakeUp(),ot.body.velocity.set(0,9,0)}),St(),!0}function Nt(et,rt){if(nt!=="hold")return;const j=Xt(et,rt);if(!j)return;const ot=performance.now(),ut=Math.max(8,ot-ft.t)/1e3;Ft=Math.min(1.2,Ft+j.distanceTo(ft.p)/9),Ft>=1&&!ue&&(ue=!0,n&&n()),It.lerp(j.clone().sub(ft.p).divideScalar(ut),.5),ft={p:j.clone(),t:ot},Mt.copy(j)}const oe=[[-.6,0,.1],[.08,.15,-.18],[.64,.05,.12]];function Dt(et){L.forEach((rt,j)=>{const ot=rt.body,ut=oe[j],Lt=Math.sin(et*9+j*2)*.12,N=160,Q=14;ot.applyForce(new S((Mt.x+ut[0]-ot.position.x)*N-ot.velocity.x*Q,(Mt.y+ut[1]+Lt-ot.position.y)*N-ot.velocity.y*Q,(Mt.z+ut[2]-ot.position.z)*N-ot.velocity.z*Q));const W=ot.angularVelocity,Z=9+Ft*7,dt=W.length()||1;W.scale(.92+.08*Z/dt,W),W.x+=(Math.random()-.5)*3,W.y+=(Math.random()-.5)*2,W.z+=(Math.random()-.5)*3})}let P=null,E=0,$=null;function it(){const et=gd(),rt=L.map(N=>{const Q=vd();return Q.position.copy(N.body.position),Q.quaternion.copy(N.body.quaternion),Q.velocity.copy(N.body.velocity),Q.angularVelocity.copy(N.body.angularVelocity),et.addBody(Q),Q}),j=[];let ot=0,ut=[],Lt=[];rt.forEach((N,Q)=>N.addEventListener("collide",W=>{const Z=Math.abs(W.contact.getImpactVelocityAlongNormal());Z>2.2&&ut.push([j.length,Math.min(1,Z/16)]),W.body===et.ground&&Z>3.2&&Lt.push([j.length,N.position.x,N.position.z,Z>9])}));for(let N=0;N<420;N++)if(et.step(Ks),j.push(rt.map(Q=>[Q.position.x,Q.position.y,Q.position.z,Q.quaternion.x,Q.quaternion.y,Q.quaternion.z,Q.quaternion.w])),rt.every(Q=>Q.velocity.length()<.05&&Q.angularVelocity.length()<.08)){if(++ot>10)break}else ot=0;return{frames:j,tops:rt.map(N=>I(N.quaternion)),hits:ut,floor:Lt}}function st(et,rt,j){z.gravity.set(0,Ic,0);const ot=.7+.5*Math.min(1,j);L.forEach((N,Q)=>{const W=N.body;W.velocity.set(et*.4+(Math.random()-.5)*3*ot,-5-5*ot-Math.random()*2,rt*.35+(Math.random()-.5)*2*ot),W.angularVelocity.set((Math.random()-.5)*30*ot,(Math.random()-.5)*20*ot,(Math.random()-.5)*30*ot)});const ut=it();P=ut,E=0,nt="fly";let Lt;return $=new Promise(N=>Lt=N),P.res=Lt,St(),ut.tops}function tt(){if(nt!=="hold")return null;const et=It.clone(),rt=Math.hypot(et.x,et.z),j=11;return rt>j&&et.multiplyScalar(j/rt),st(et.x,et.z,Ft)}function Tt(){return nt==="fly"?null:(L.forEach((et,rt)=>{et.body.wakeUp(),et.body.position.set(oe[rt][0]+(Math.random()-.5)*.3,Pl-.4+rt*.3,.2+(Math.random()-.5)*.4),et.body.quaternion.setFromEuler(Math.random()*6,Math.random()*6,Math.random()*6)}),st((Math.random()-.5)*8,(Math.random()-.5)*6,.8))}function _t(et){P&&L.forEach((rt,j)=>O(rt,P.tops[j],et[j]))}function bt(){return L.map(et=>{const rt=et.mesh.position.clone().project(c);return{x:(rt.x+1)/2*B,y:(1-rt.y)/2*J-lt}})}function Zt(et){a.style.opacity=et?"1":"0"}const ct=()=>$;function St(){if(Ut)return;let et=0,rt=performance.now();const j=ot=>{Ut=0;const ut=Math.min(.05,(ot-rt)/1e3);if(rt=ot,nt==="hold"){for(et+=ut;et>=Ks;)Dt(ot/1e3),z.step(Ks),et-=Ks;q(),p(ut),at(),Ut=requestAnimationFrame(j);return}if(nt==="fade"){p(ut)?(at(),Ut=requestAnimationFrame(j)):(nt="rest",at());return}if(nt==="fly"&&P){et+=ut;let Lt=Math.floor(et/Ks);for(et-=Lt*Ks;Lt-- >0&&E<P.frames.length;)P.hits.forEach(([Q,W])=>Q===E&&t&&t(W)),P.floor.forEach(([Q,W,Z,dt])=>Q===E&&m(W,Z,dt)),E++;p(ut);const N=P.frames[Math.min(E,P.frames.length-1)];if(L.forEach((Q,W)=>{const Z=N[W];Q.mesh.position.set(Z[0],Z[1],Z[2]),Q.mesh.quaternion.set(Z[3],Z[4],Z[5],Z[6])}),at(),E>=P.frames.length){L.forEach((W,Z)=>{const dt=N[Z];W.body.position.set(dt[0],dt[1],dt[2]),W.body.quaternion.set(dt[3],dt[4],dt[5],dt[6]),W.body.velocity.setZero(),W.body.angularVelocity.setZero(),W.body.sleep()}),nt="rest";const Q=P.res;P.res=null,e&&e(),Q&&Q(),g.length&&(nt="fade",Ut=requestAnimationFrame(j));return}Ut=requestAnimationFrame(j);return}};Ut=requestAnimationFrame(j)}return{resize:pt,rest:K,grab:jt,move:Nt,release:tt,throwAuto:Tt,setResult:_t,done:ct,screenPos:bt,visible:Zt,get mode(){return nt},get power(){return Ft}}}const Bt=(r,t=document)=>t.querySelector(r),$a=(r,t=document)=>[...t.querySelectorAll(r)],tn=r=>new Promise(t=>setTimeout(t,r)),BS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},Ll=r=>`<span class="d2">${Array.from({length:9},(t,e)=>`<i${BS[r]?.includes(e)?' class="p"':""}></i>`).join("")}</span>`,kS={atk:"sword",aoe:"swords",def:"shield",heal:"heart",buff:"up",poison:"drop",weak:"down"};let jr=null;function Io(r,t,e){jr&&jr.destroy(),jr=new VS(r,t,e)}class VS{constructor(t,e,n){this.bid=t,this.onEnd=n,this.v=e,this.lastE=0,this.busy=!1,this.alive=!0,this.slots=[0,2,1],this.sel=-1,this.cardSel=-1,this.tgt=-1,this.thrown=!1,this.thrownTurn=-1,this.el=document.createElement("div"),this.el.className="battle";const i=En()==="ru",s=(a,o)=>`<button class="slot sl-${a}" data-s="${["attack","defense","resource"].indexOf(a)}"><img class="sl-bg" src="${kt("btn_"+o+(i?"_ru":"")+".png")}">${i?"":`<b class="sl-lbl">${F(a)}</b>`}<span class="tok" data-s="${["attack","defense","resource"].indexOf(a)}"></span><em class="pv"></em></button>`;this.el.innerHTML=`
      <div class="b-bg"><img src="${Pi("ui/bg_battle.webp")}" onerror="this.remove()"></div>
      <div class="b-hdr">
        <button class="bh-me" id="bGear"><span class="h-ava"><img class="h-pic" src="${Es(gt.st.ava)}" onerror="this.remove()"><img class="h-frame" src="${kt("avaframe.png")}"></span><span class="bh-who"><b>${rn(gt.st.name)}</b><small>${F("lvl")} ${gt.st.lvl}</small></span></button>
        <div class="bh-plaque"><img src="${kt("plaque_brand.png")}"><b>Dreadroll</b></div>
        <div class="bh-res"><span class="h-pill gold"><img src="${kt("pill_gold.png")}"><b>${gt.st.gold}</b></span><button class="bh-flag" id="bSur"><img src="${kt("gear.png")}"></button></div>
      </div>
      <div class="b-round" id="bRound"></div>
      <div class="b-foes" id="bFoes"></div>
      <div class="b-turn" id="bTurn"></div>
      <div class="b-zone" id="bZone">
        <div class="tray" id="bTray"><div class="tray-hint" id="bHint"><i class="hand"></i><span>${F("throw_hint")}</span></div></div>
        <button class="b-reroll" id="bRe"><i></i><b></b></button>
      </div>
      <div class="b-me" id="bMe"></div>
      <div class="slots" id="bSlots">${s("attack","atk")}${s("defense","def")}${s("resource","res")}</div>
      <div class="hand-panel"><div class="hp-h"><span class="hp-chip"><img src="${kt("handchip.png")}"><b>${F("your_hand")}</b></span><small id="bHandN"></small></div><div class="hand" id="bHand"></div></div>
      <div class="b-foot"><button class="bf-r" id="bHelp"><img src="${kt("b_help.png")}"><small>${F("help")}</small></button>
        <button class="bf-pill" id="bAct"><img src="${kt("turnpill.png")}"><span class="bf-gems" id="bGems"></span><b id="bActL"></b></button>
        <button class="bf-r" id="bSnd"><img src="${kt("b_sound.png")}"><small>${F("sound")}</small></button></div>
      <div class="b-peek" id="bPeek"></div>
      <div class="b-tip" id="bTip"></div>`,document.body.appendChild(this.el),document.body.classList.add("in-battle"),this.D3=zS(Bt("#bTray",this.el),{n:3,onClack:a=>Ot.clack(a),onPower:()=>{Nn("heavy"),this.el.classList.add("pw"),setTimeout(()=>this.el.classList.remove("pw"),500)}}),this.onResize=()=>{const a=Bt("#bTray",this.el).getBoundingClientRect();this.D3.resize(Math.max(1,a.width),Math.max(1,a.height),Math.round(a.height*.55))},addEventListener("resize",this.onResize),this.onResize(),this.D3.rest([1,2,3].map(()=>1+Math.floor(Math.random()*6))),this.bindTray(),Bt("#bSur",this.el).onclick=()=>this.surrender(),Bt("#bGear",this.el).onclick=()=>this.surrender(),Bt("#bHelp",this.el).onclick=()=>{gt.st.tut=0,this.tip(this.v.phase==="roll"?this.thrown?2:1:3)},Bt("#bSnd",this.el).onclick=()=>{bf(!Qs()),this.el.classList.toggle("mute",!Qs()),dn(F("sound")+": "+(Qs()?F("on"):F("off")))},this.el.classList.toggle("mute",!Qs()),Bt("#bAct",this.el).onclick=()=>this.mainAction(),Bt("#bRe",this.el).onclick=()=>this.reroll(),this.timer=setInterval(()=>this.tick(),500),this.lastE=e.e,this.D=JSON.parse(JSON.stringify(e.f)),this.render(!0),fe.fromTo(this.el,{opacity:0},{opacity:1,duration:.3}),this.after()}destroy(){this.alive=!1,clearInterval(this.timer),removeEventListener("resize",this.onResize),this.el.remove(),document.body.classList.remove("in-battle"),jr===this&&(jr=null)}get me(){return this.v.f[this.v.me]}get myTurn(){return this.v.turn===this.v.me&&!this.v.over}foes(){return this.v.f.filter(t=>t.team!==this.me.team)}allies(){return this.v.f.filter(t=>t.team===this.me.team&&t.i!==this.v.me)}fd(t){return this.D[t]}render(t){const e=this.v;Bt("#bRound",this.el).innerHTML=`${F("round")} ${e.round}<i id="bTimer"></i>`,this.renderFoes(),this.renderMe(),this.renderZone(),this.renderHand(),this.renderBtns()}fighterName(t){return t.kind==="mob"?Qm(t.mob):t.name}statusHTML(t){return Object.entries(t||{}).filter(([,e])=>e).map(([e,n])=>`<span class="st st-${e}" title="${F("st_"+e)}"><i></i>${e==="boost"?"×2":n}</span>`).join("")}renderFoes(){const t=this.foes(),e=t.length>1,n=t.filter(i=>this.fd(i.i).hp>0);(this.tgt<0||!n.find(i=>i.i===this.tgt))&&(this.tgt=n.length?n.reduce((i,s)=>this.fd(i.i).hp<=this.fd(s.i).hp?i:s).i:-1),Bt("#bFoes",this.el).className="b-foes"+(e?" two":"")+(t[0]?.kind==="mob"?"":" pvp"),Bt("#bFoes",this.el).innerHTML=t.map(i=>{const s=this.fd(i.i),a=i.kind==="mob",o=s.hp<=0,l=a?e_(i.mob):Es(i.ava),c=a&&!o?`<div class="intent it-${i.intent[0]}"><i class="ii ii-${kS[i.intent[0]]}"></i>${["atk","aoe","def","heal","poison","buff","weak"].includes(i.intent[0])?`<b>${i.intent[1]}</b>`:""}<small>${F("intent_"+i.intent[0])}</small></div>`:"",h=(s.dice||i.dice||[]).filter(f=>f>0),d=a?"":`<div class="opp-dice">${h.map(f=>Ll(f)).join("")}</div><div class="opp-info"><span class="mana-s"><i></i>${s.mana??i.mana}</span><span class="hand-s"><i></i>${i.nh}</span></div>`,u=e&&i.i===this.tgt&&!o;return`<div class="foe${a?" mob":" plr"}${i.boss?" boss":""}${o?" dead":""}${u?" tgt":""}${this.v.turn===i.i?" act":""}" data-i="${i.i}">
        ${c}
        <div class="foe-art"><img src="${l}" onerror="this.remove()"><div class="foe-ph">${a?i.boss?"☠":"✦":rn((i.name||"?")[0])}</div>${u?'<i class="crosshair"></i>':""}</div>
        <div class="foe-name"><b>${rn(this.fighterName(i))}</b>${a?"":`<small>${F("lvl")} ${i.lvl}${i.kind==="ghost"?" · "+F("ghost"):""}</small>`}</div>
        <div class="hpbar big"><i style="width:${Math.max(0,s.hp/i.mx*100)}%"></i><span>${Math.max(0,s.hp)}/${i.mx}</span>${s.arm?`<em class="armb">${s.arm}</em>`:""}</div>
        <div class="sts">${this.statusHTML(s.st)}</div>${d}
      </div>`}).join(""),$a(".foe",this.el).forEach(i=>i.onclick=()=>{const s=+i.dataset.i;this.fd(s).hp<=0||!e||(this.tgt=s,Ot.tap(),this.renderFoes())})}renderMe(){const t=this.me,e=this.fd(t.i),n=this.myTurn?t.mana:0;Bt("#bMe",this.el).innerHTML=`
      <div class="me-hp"><img class="me-heart" src="${kt("heart.png")}"><div class="hpbar me"><i style="width:${Math.max(0,e.hp/t.mx*100)}%"></i><span>${Math.max(0,e.hp)}/${t.mx}</span></div></div>
      <div class="armor${e.arm?"":" z"}"><i></i><b>${e.arm}</b></div>
      <div class="mana"><i></i><b>${n}</b></div>
      <div class="sts">${this.statusHTML(e.st)}</div>
      ${this.allies().map(i=>{const s=this.fd(i.i);return`<div class="ally${s.hp<=0?" dead":""}${this.v.turn===i.i?" act":""}" data-i="${i.i}"><b>${rn(i.name)}</b><div class="hpbar"><i style="width:${Math.max(0,s.hp/i.mx*100)}%"></i><span>${Math.max(0,s.hp)}</span></div></div>`}).join("")}`}renderZone(){const t=this.me,e=this.myTurn,n=e&&this.v.phase==="roll",i=Bt("#bZone",this.el),s=n&&!this.thrown;i.classList.toggle("throw",s),i.classList.toggle("done",!n),Bt("#bHint",this.el).style.display=s?"":"none",s&&this.D3.mode==="rest"&&this.restedFor!==this.turnKey()&&(this.D3.rest([0,0,0].map(()=>1+Math.floor(Math.random()*6))),this.restedFor=this.turnKey());const a=t.dice||[1,1,1],o=Bt("#bSlots",this.el);o.classList.toggle("live",n&&this.thrown),o.classList.toggle("used",e&&this.v.phase==="act"),$a(".slot",this.el).forEach((l,c)=>{const h=Bt(".tok",l),d=this.slots[c],u=n&&this.thrown||e&&this.v.phase==="act";h.innerHTML=u?Ll(a[d]):"",h.classList.toggle("sel",n&&u&&this.sel===c),Bt(".pv",l).innerHTML=u?this.preview(c,a[d]):"",l.onclick=()=>this.tapToken(c)})}preview(t,e){const n=this.fd(this.me.i).st||{};if(t===0){let i=e*(n.boost?2:1)+(n.atkplus||0);const s=this.me.dice;return s[0]===s[1]&&s[1]===s[2]&&(i=Math.floor(i*1.5)+2),`<b>${i}</b> ${F("attack").toLowerCase()}`}return t===1?`<b>+${e}</b> ${F("armor").toLowerCase()}`:`<b>+${e}</b> ${F("mana").toLowerCase()}`}renderHand(){const t=this.me,e=t.hand||[],n=this.myTurn?t.mana:0,i=Bt("#bHand",this.el),s=e.length,a=(s-1)/2;i.innerHTML=e.map((l,c)=>{const h=Kt.cards[l.c],d=this.myTurn&&h.cost<=n&&!this.busy,u=(c-a)*2.5,f=Math.abs(c-a)*3;return`<div class="hc${d?" ok":""}${this.cardSel===c?" sel":""}" data-k="${c}" style="--r:${u}deg;--y:${f}px;--z:${c}">${t_(l.c,{lv:l.lv})}</div>`}).join(""),i.style.setProperty("--n",s);const o=Bt("#bHandN",this.el);o&&(o.textContent=`${s} · ${F("deck_cards")} ${t.deck_n??""}`),$a(".hc",i).forEach(l=>l.onclick=()=>this.tapCard(+l.dataset.k)),this.renderPeek()}renderPeek(){const t=Bt("#bPeek",this.el),e=this.cardSel,n=this.me.hand?.[e];if(e<0||!n){t.classList.remove("on"),t.innerHTML="";return}const i=Kt.cards[n.c],s=this.myTurn&&i.cost<=this.me.mana;t.innerHTML=`<div class="pk-card">${Ei(n.c,{lv:n.lv})}</div>
      <div class="pk-act"><button class="btn dim" data-a="x">${F("close")}</button>
      ${this.myTurn?`<button class="btn ${s?"gold":"dim"}" data-a="play" ${s?"":"disabled"}>${F(s?"play_card":"not_enough_mana")}</button>`:""}</div>`,t.classList.add("on"),t.onclick=o=>{o.target===t&&(this.cardSel=-1,this.renderHand())},Bt('[data-a="x"]',t).onclick=()=>{this.cardSel=-1,Ot.tap(),this.renderHand()};const a=Bt('[data-a="play"]',t);a&&(a.onclick=()=>this.playCard(e))}renderBtns(){const t=this.me,e=this.v,n=Bt("#bActL",this.el),i=Bt("#bAct",this.el),s=Bt("#bRe",this.el),a=Bt("#bGems",this.el),o=this.myTurn&&e.phase==="roll"?t.rr:0;if(a.innerHTML=Array.from({length:3},(l,c)=>`<i class="hexg${c<o?" on":""}"></i>`).join(""),s.style.display=this.myTurn&&e.phase==="roll"&&this.thrown&&t.rr>0?"":"none",s.disabled=this.busy,Bt("b",s).textContent=this.sel>=0?F("reroll_sel",{n:1}):F("reroll"),i.className="bf-pill",e.over){n.textContent="",i.disabled=!0;return}if(!this.myTurn){const l=e.f[e.turn];n.textContent=l?.team===t.team?F("ally_turn"):F("enemy_turn"),i.disabled=!0,i.classList.add("waiting");return}if(i.disabled=this.busy,e.phase==="roll"&&!this.thrown){n.textContent=F("tap_throw"),i.classList.add("go");return}if(e.phase==="roll"){n.textContent=F("commit"),i.classList.add("go");return}n.textContent=F("end_turn"),i.classList.add("end")}mainAction(){const t=this.v;if(!(!this.myTurn||this.busy||t.over))return t.phase==="roll"&&!this.thrown?this.autoThrow():t.phase==="roll"?this.commit():this.endTurn()}tick(){const t=this.v,e=Bt("#bTimer",this.el);if(!t||t.over||!t.dl){e.textContent="";return}const n=t.f[t.turn];if(!n||n.kind!=="human"){e.textContent="";return}const i=Math.max(0,Math.round(t.dl-Date.now()/1e3+this.skew));e.textContent=i>0?" · "+i+F("turn_timer"):"",e.classList.toggle("low",i<=10)}get skew(){return this._skew??0}bindTray(){const t=Bt("#bTray",this.el);let e=!1;t.addEventListener("pointerdown",i=>{this.canThrow()&&(e=!0,t.setPointerCapture(i.pointerId),this.D3.grab(i.clientX,i.clientY),Ot.dice(),Bt("#bHint",this.el).style.display="none")}),t.addEventListener("pointermove",i=>{e&&this.D3.move(i.clientX,i.clientY)});const n=()=>{if(!e)return;e=!1,this.D3.release()&&this.landed()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}canThrow(){return this.myTurn&&this.v.phase==="roll"&&!this.thrown&&!this.busy&&this.D3.mode!=="fly"}autoThrow(){this.canThrow()&&(Ot.dice(),Bt("#bHint",this.el).style.display="none",this.D3.throwAuto()&&this.landed())}async landed(){this.busy=!0,this.renderBtns(),this.D3.setResult(this.me.dice),await this.D3.done(),this.thrown=!0,this.thrownTurn=this.turnKey(),this.autoSlots(),await this.flyTokens(),this.busy=!1,this.render(),this.tip(2)}turnKey(){return this.v.round+":"+this.v.turn}autoSlots(){const t=this.me.dice,e=[0,1,2].sort((i,s)=>t[s]-t[i]),n=this.fd(this.me.i).hp<this.me.mx*.35;this.slots=n?[e[1],e[0],e[2]]:[e[0],e[2],e[1]]}async flyTokens(){const t=Bt("#bTray",this.el).getBoundingClientRect(),e=this.D3.screenPos(),n=[];this.slots.forEach((i,s)=>{const a=Bt(`.tok[data-s="${s}"]`,this.el).getBoundingClientRect(),o=document.createElement("div");o.className="flytok",o.innerHTML=Ll(this.me.dice[i]),document.body.appendChild(o);const l=a.width;fe.set(o,{left:t.left+e[i].x-l/2,top:t.top+e[i].y-l/2,width:l,height:l,rotation:-20+Math.random()*40}),n.push(fe.to(o,{left:a.left,top:a.top,rotation:0,duration:.45,delay:.08*s,ease:"power3.inOut",onComplete:()=>o.remove()}))}),await tn(600)}tapToken(t){if(!(!this.myTurn||this.v.phase!=="roll"||!this.thrown||this.busy)){if(Ot.tap(),this.sel<0)this.sel=t;else if(this.sel===t)this.sel=-1;else{const e=this.slots[this.sel];this.slots[this.sel]=this.slots[t],this.slots[t]=e,this.sel=-1,Nn()}this.renderZone(),this.renderBtns()}}async send(t,e={}){this.busy=!0,this.renderBtns(),this.renderHand();try{const n=await Vt("battle/act",{bid:this.bid,op:t,tgt:this.tgt,...e});await this.apply(n)}catch(n){Ue(n);try{await this.apply(await Vt("battle/get",{bid:this.bid,seq:-9}))}catch{}}this.busy=!1,this.alive&&this.render(),this.after()}async reroll(){if(this.me.rr<=0)return;const t=[!0,!0,!0];this.sel>=0?t[this.slots[this.sel]]=!1:t.fill(!1),this.sel=-1,this.busy=!0,this.renderBtns();let e;try{e=await Vt("battle/act",{bid:this.bid,op:"reroll",keep:t})}catch(n){return this.busy=!1,this.render(),Ue(n)}Ot.dice(),this.lastE=e.e,this.v=e,this.D=JSON.parse(JSON.stringify(e.f)),this.D3.throwAuto()&&(this.D3.setResult(e.f[e.me].dice),await this.D3.done()),await this.flyTokens(),this.busy=!1,this.render()}commit(){Ot.tap(),Nn("medium"),this.send("commit",{slots:{a:this.slots[0],d:this.slots[1],r:this.slots[2]}}),this.tip(3)}tapCard(t){Ot.tap(),this.cardSel=this.cardSel===t?-1:t,this.renderHand()}playCard(t){if(!this.me.hand[t])return;this.cardSel=-1;const n=Bt(`.hc[data-k="${t}"]`,this.el);n&&fe.to(n,{y:-160,scale:1.25,opacity:0,duration:.3}),Nn("medium"),this.send("play",{k:t})}endTurn(){Ot.tap(),this.cardSel=-1,this.tip(0),this.send("end")}surrender(){if(this.v.over)return;const t=document.createElement("div");t.className="ov confirm",t.innerHTML=`<div class="sh"><h2>${F("surrender_q")}</h2><div class="row"><button class="btn dim" data-n>${F("no")}</button><button class="btn red" data-y>${F("yes")}</button></div></div>`,document.body.appendChild(t),t.onclick=e=>{(e.target===t||e.target.closest("[data-n]"))&&t.remove()},Bt("[data-y]",t).onclick=()=>{t.remove(),this.send("surrender")}}async apply(t){if(!this.alive)return;this._skew=t.now-Date.now()/1e3;const e=(t.ev||[]).filter(i=>i.e>this.lastE),n=this.turnKey();this.v={...this.v,f:this.v.f.map(i=>({...i,...t.f[i.i]||{}}))};for(const i of e){if(!this.alive)return;await this.play(i,t)}this.lastE=t.e,this.v=t,this.D=JSON.parse(JSON.stringify(t.f)),(this.thrownTurn!==this.turnKey()||t.phase!=="roll")&&(this.thrown=!1),this.turnKey()!==n&&this.myTurn&&this.turnBanner(F("your_turn")),this.render(),t.over&&this.finish(t)}async after(){for(;this.alive&&!this.v.over&&!this.myTurn;)try{const t=await Vt("battle/get",{bid:this.bid,seq:this.v.seq});if(!this.alive)return;await this.apply(t)}catch{await tn(1500)}this.alive&&this.myTurn&&this.v.phase==="roll"&&!this.thrown&&this.tip(1)}fEl(t){return this.el.querySelector(`.foe[data-i="${t}"], .ally[data-i="${t}"]`)||(t===this.v.me?Bt("#bMe",this.el):null)}float(t,e,n){const i=this.fEl(t);if(!i)return;const s=i.getBoundingClientRect(),a=document.createElement("div");a.className="fnum "+n,a.textContent=e,document.body.appendChild(a),fe.set(a,{left:s.left+s.width/2,top:s.top+s.height*(t===this.v.me?.1:.4)}),fe.fromTo(a,{y:0,scale:.6,opacity:0},{y:-50,scale:1,opacity:1,duration:.35,ease:"back.out(2)"}),fe.to(a,{opacity:0,y:-80,delay:.7,duration:.35,onComplete:()=>a.remove()})}shake(t,e=1){const n=this.fEl(t);n&&(fe.fromTo(n,{x:0},{x:0,duration:.4,ease:"none",keyframes:{x:[0,-8*e,7*e,-5*e,3*e,0]}}),n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit"))}lunge(t){const e=this.fEl(t);if(!e)return;const n=this.D[t].team!==this.me.team;fe.fromTo(e,{y:0,scale:1},{y:n?26:-18,scale:1.06,duration:.16,yoyo:!0,repeat:1,ease:"power2.in"})}showPlayed(t,e,n){const i=document.createElement("div");i.className="played",i.innerHTML=`<small>${rn(this.fighterName(this.v.f[t]))} ${F("opp_played")}</small>${Ei(e,{lv:n})}`,this.el.appendChild(i),fe.fromTo(i,{scale:.5,opacity:0,y:-40},{scale:1,opacity:1,y:0,duration:.3,ease:"back.out(1.7)"}),fe.to(i,{opacity:0,scale:.8,delay:1.1,duration:.25,onComplete:()=>i.remove()})}async play(t,e){const n=this.D,i=this.v.me;switch(t.t){case"turn":{t.i!==i&&(this.v.turn=t.i,this.renderFoes(),this.renderBtns()),await tn(t.i===i?50:250);break}case"roll":{t.i!==i&&(n[t.i].dice=t.dice,this.renderFoes(),Ot.dice(),await tn(450));break}case"commit":{t.i===i?t.fate&&(this.turnBanner(F("fate"),"fate"),Ot.big()):(this.lunge(t.i),await tn(200));break}case"card":{t.i!==i?(this.showPlayed(t.i,t.c,t.lv),Ot.hop(),await tn(900)):(Ot.hop(),await tn(150)),n[t.i].mana=t.mana;break}case"intent":{this.lunge(t.i),await tn(220);break}case"dmg":case"poison":case"self":{const s=n[t.d];s.hp=t.hp,s.arm=t.arm,(t.n||t.bl)&&(t.t==="dmg"?(Ot.boom(),t.d===i&&Nn("heavy")):Ot.fail(),this.shake(t.d,t.n>10?1.6:1),t.bl&&this.float(t.d,"🛡"+t.bl,"bl"),t.n&&setTimeout(()=>this.float(t.d,"-"+t.n,t.t==="poison"?"po":"dm"),t.bl?180:0),t.d===i&&t.n&&(this.el.classList.remove("hurt"),this.el.offsetWidth,this.el.classList.add("hurt"))),this.renderFoes(),this.renderMe(),await tn(380);break}case"heal":{n[t.d].hp=t.hp,this.float(t.d,"+"+t.n,"he"),Ot.build(),this.renderFoes(),this.renderMe(),await tn(300);break}case"arm":{n[t.d].arm=t.arm,this.float(t.d,"+"+t.n+"🛡","bl"),Ot.shield(),this.renderFoes(),this.renderMe(),await tn(260);break}case"st":{n[t.d].st={...n[t.d].st||{}},t.k==="cleanse"?(delete n[t.d].st.poison,delete n[t.d].st.weak):n[t.d].st[t.k]=t.n,this.float(t.d,F("st_"+t.k)||"✦","st"),this.renderFoes(),this.renderMe(),await tn(260);break}case"mana":{n[t.i].mana=t.n,t.i===i&&(this.me.mana=t.n,this.renderMe(),this.manaPop());break}case"die":{const s=this.fEl(t.d);s&&(s.classList.add("dying"),Ot.boom()),await tn(500);break}}}manaPop(){const t=Bt("#bMe .mana",this.el);t&&fe.fromTo(t,{scale:1.4},{scale:1,duration:.35,ease:"back.out(3)"})}turnBanner(t,e=""){const n=Bt("#bTurn",this.el);n.className="b-turn on "+e,n.textContent=t,fe.fromTo(n,{scale:.7,opacity:0},{scale:1,opacity:1,duration:.3,ease:"back.out(2)"}),fe.to(n,{opacity:0,delay:1,duration:.3,onComplete:()=>n.className="b-turn"})}tip(t){const e=Bt("#bTip",this.el);if(!t||gt.st.tut>=4){e.classList.remove("on");return}t<=gt.st.tut||(e.innerHTML=`<p>${F("tut"+t)}</p><button>${F("ok")}</button>`,e.classList.add("on"),Bt("button",e).onclick=()=>{e.classList.remove("on"),gt.st.tut=t,Vt("tut",{t}).catch(()=>{})})}finish(t){if(this.done)return;this.done=!0;const e=t.over.win===this.me.team;setTimeout(async()=>{let n=t.rw;for(let _=0;!n&&_<4;_++){await tn(500);try{n=(await Vt("battle/get",{bid:this.bid,seq:-9})).rw}catch{}}n=n||{};let i=gt.st;try{i=await Vt("state"),hn(i)}catch{}e?Ot.big():Ot.fail(),Nn(e?"heavy":"light");const s=Kt.ranks,a=i.rank,o=s[a+1],l=s[a][0],c=o?Math.max(0,Math.min(100,(i.rating-l)/(o[0]-l)*100)):100,h=n.got?.[0],d=En()==="ru",u=document.createElement("div");u.className="result "+(e?"win":"lose"),u.innerHTML=`<div class="rs-rays"></div><div class="rs-in">
        ${e&&d?`<img class="rs-title" src="${kt("title_win_ru.png")}">`:`<small class="rs-over">${F("match_over")}</small><h1>${F(e?"victory":"defeat")}</h1><p class="rs-sub">${F(e?"win_sub":"lose_sub")}</p>`}
        ${t.mode==="boss"&&n.dmg!=null?`<p class="rs-sub">${F("boss_hp")}: −${n.dmg}</p>`:""}
        <div class="rs-ph"><i>◆</i>${F(e?"win_rewards":"rewards")}<i>◆</i></div>
        <div class="rs-pan">
          <div class="rp gold"><img src="${kt("rw_gold.png")}"><b>+${n.gold||0}</b><small>${F("gold")}</small></div>
          <div class="rp xp"><img src="${kt("rw_xp.png")}"><b>+${n.xp||0}</b><small>${F("xp")}</small></div>
        </div>
        ${e&&i.streak>1?`<p class="rs-streak">🔥 ${F("streak")}: ×${i.streak}</p>`:""}
        ${h?`<div class="rs-new">${d?`<img class="rs-ribbon" src="${kt("ribbon_newcard_ru.png")}">`:`<div class="ribbon">${F("new_card")}</div>`}<div class="rs-card">${Ei(h,{lv:i.cards[h]?.lv})}</div></div>`:""}
        ${n.rating!=null?`<div class="rs-rank"><div class="rr-l"><i class="rk big rk${a}"></i><small>${Kt.ranks[a][2]}</small></div>
          <div class="rr-m"><b>${i.rating}</b><small>${F("pts")}</small><span class="rr-d ${n.rating>=0?"up":"dn"}">${n.rating>=0?"+":""}${n.rating}</span>
          <div class="pbar"><i style="width:${c}%"></i></div>${o?`<small class="rr-to">${F("to_rank",{r:o[2],n:o[0]-i.rating})}</small>`:""}</div>
          ${o?`<div class="rr-l dim"><i class="rk big rk${a+1}"></i><small>${o[2]}</small></div>`:""}</div>`:""}
        <div class="rs-btns"><button class="imgbtn" id="rsAgain"><img src="${kt("btn_again"+(d?"_ru":"")+".png")}">${d?"":`<b class="ib-r">${F("again")}</b>`}</button><button class="imgbtn" id="rsOk"><img src="${kt("btn_menu"+(d?"_ru":"")+".png")}">${d?"":`<b class="ib-r">${F("to_menu")}</b>`}</button></div></div>`,document.body.appendChild(u),fe.fromTo(Bt("h1",u),{scale:2.2,opacity:0},{scale:1,opacity:1,duration:.55,ease:"back.out(1.6)"}),fe.fromTo($a(".rs-in > *:not(h1)",u),{y:20,opacity:0},{y:0,opacity:1,duration:.35,stagger:.07,delay:.25});const f=_=>{u.remove(),this.destroy(),this.onEnd&&this.onEnd(t,_)};Bt("#rsOk",u).onclick=()=>f(!1),Bt("#rsAgain",u).onclick=()=>f(!0)},700)}}const HS="5";window.__AV=HS;const $e=window.Telegram?.WebApp,yt=(r,t=document)=>t.querySelector(r),Ne=(r,t=document)=>[...t.querySelectorAll(r)],xd=new URLSearchParams(location.search),qa=$e?.initDataUnsafe?.start_param||"",gt={st:null,tab:"home",deckEdit:null,filter:{s:"",r:"",q:""},ctab:"col",stab:"pass"};function GS(){if($e?.initData)return{init:$e.initData};let r="";try{r=localStorage.getItem("ks_g")||""}catch{}return{g:r}}async function Vt(r,t={}){const e=await fetch("/api/"+r,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...GS(),...t})});if(e.status===401&&!$e?.initData)return await Nc(),Vt(r,t);const n=await e.json().catch(()=>({}));if(!e.ok){const i=new Error(n.detail||"err");throw i.code=n.detail,i}return n}async function Nc(){const t=await(await fetch("/api/guest",{method:"POST"})).json();try{localStorage.setItem("ks_g",t.g)}catch{}}function hn(r){r&&(gt.st=r,oa())}function dn(r){const t=yt("#toast");t.textContent=r,t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),2200)}function Ue(r){const t={energy:F("no_energy"),money:F("no_money"),guest:F("guest_buy")}[r?.code];dn(t||F("err"))}const Nn=r=>{try{$e?.HapticFeedback?.impactOccurred(r||"light")}catch{}},er=r=>(r=+r||0,r>=1e6?(r/1e6).toFixed(1).replace(".0","")+"M":r>=1e4?(r/1e3).toFixed(1).replace(".0","")+"K":""+r),On={gold:'<i class="ico gold"></i>',gems:'<i class="ico gem"></i>',energy:'<i class="ico en"></i>',xp:'<i class="ico xp"></i>'},Uc=r=>Kt.ranks?.[r]?.[2]||"",kt=r=>Pi("ui2/"+r);function oa(){const r=gt.st;if(!r)return;const t=Math.min(100,(r.xp-r.xp0)/Math.max(1,r.xp1-r.xp0)*100);yt("#hdr").innerHTML=`
    <button class="h-ava" id="bMe"><img class="h-pic" src="${Es(r.ava)}" onerror="this.remove()"><img class="h-frame" src="${kt("avaframe.png")}"></button>
    <div class="h-who"><div class="h-name"><b>${rn(r.name)}</b><span class="h-rank"><i class="rk rk${r.rank}"></i>${Uc(r.rank)}</span></div>
      <div class="h-xp"><i style="width:${t}%"></i></div><div class="h-lv"><span>${F("lvl")} ${r.lvl}</span><span>${er(r.xp-r.xp0)} / ${er(r.xp1-r.xp0)} XP</span></div></div>
    <div class="h-res">
      <button class="h-pill gold" data-go="shop"><img src="${kt("pill_gold.png")}"><b>${er(r.gold)}</b></button>
      <button class="h-pill gem" data-go="gems"><img src="${kt("pill_gem.png")}"><b>${er(r.gems)}</b></button>
      <button class="h-pill en" id="bEn"><img src="${kt("pill_en.png")}"><b>${r.energy}<small>/${r.emax}</small></b></button>
      <button class="h-gear" id="bGear"><img src="${kt("gear.png")}"></button>
    </div>`,yt("#bMe").onclick=()=>XS(),yt("#bGear").onclick=()=>gp(),Ne("#hdr [data-go]").forEach(s=>s.onclick=()=>{Ot.tap(),gt.stab="shop",fn("shop"),s.dataset.go==="gems"&&setTimeout(()=>yt("#gemsBlock")?.scrollIntoView({behavior:"smooth"}),80)}),yt("#bEn").onclick=()=>dn(r.energy>=r.emax?`${F("energy")}: ${r.energy}/${r.emax}`:`${F("energy")}: ${r.energy}/${r.emax} · ${F("next_energy")} ${Math.floor(r.enext/60)}:${String(r.enext%60).padStart(2,"0")}`),Ne("#tabs [data-t]").forEach(s=>s.classList.toggle("on",s.dataset.t===gt.tab));const e=(s,a)=>{const o=yt(`#tabs [data-t="${s}"] .dot`);o&&(o.style.display=a?"block":"none")},n=r.pass,i=Array.from({length:n.lv},(s,a)=>a+1).some(s=>!n.f.includes(s)||n.prem&&!n.p.includes(s));e("shop",i||!r.shop.bought.includes("free")),e("cards",(r.new||[]).length),document.body.classList.toggle("lang-ru",En()==="ru")}const rn=r=>(r??"").toString().replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function fn(r){gt.tab=r,Ne("#tabs button").forEach(e=>e.classList.toggle("on",e.dataset.t===r));const t=yt("#main");t.scrollTop=0,{home:WS,cards:Wr,shop:xp,top:bp}[r](),fe.fromTo("#main > *",{opacity:0,y:8},{opacity:1,y:0,duration:.25,stagger:.03,clearProps:"all"})}const so=()=>En()==="ru",yd=r=>kt(r+(so()?"_ru":"")+".png");function Xa(r,t,e,n=""){return`<button class="tile" data-m="${r}"><img class="t-bg" src="${kt("tile_"+r+".png")}">
    <span class="t-tx"><b>${t}</b><small>${e}</small></span>${n}<span class="t-en">${On.energy}${Kt.modes[r==="quick"?"quick":r].energy}</span></button>`}const yo=()=>{const r=new Date,t=86400-(r.getUTCHours()*3600+r.getUTCMinutes()*60+r.getUTCSeconds());return[t/3600|0,t%3600/60|0,t%60].map(e=>String(e).padStart(2,"0")).join(":")};function WS(){const r=gt.st,t=r.boss;r.maze,yt("#main").innerHTML=`
    <section class="hero">
      <img class="hero-art" src="${kt("hero.png")}">
      <div class="h-side">
        <button class="hs" id="bMail"><img src="${kt("b_mail.png")}">${r.mail?`<em>${r.mail}</em>`:""}</button>
        <button class="hs" id="bGift"><img src="${kt("b_gift.png")}">${r.daily.can?'<i class="rdot"></i>':""}</button>
      </div>
      <button class="ev" id="bEvent"><img src="${kt("eventchip.png")}"><span class="ev-tx"><small>${F("event")}</small><b>${F("maze")}</b></span><span class="ev-t"><i class="ico clock"></i><b id="evT">${yo()}</b></span></button>
    </section>
    <button class="playbtn" id="bPlay"><img src="${yd("btn_play")}">${so()?"":`<span>${F("play")}</span>`}</button>
    <p class="tap-hint"><i>◆</i>${r.active?F("resume_hint"):F("play_hint")}<i>◆</i></p>
    <section class="tiles">
      ${Xa("duel",F("duel"),F("duel_d"),`<span class="t-badge"><i class="rk rk${r.rank}"></i>${r.rating}</span>`)}
      ${Xa("team",F("team"),F("team_d"))}
      ${Xa("boss",F("boss"),t.dead?F("boss_dead"):F("boss_tries",{n:t.tries}),`<span class="t-x2">×2</span><span class="t-bar"><i style="width:${Math.max(0,t.hp/t.mx*100)}%"></i></span>`)}
      ${Xa("quick",F("quick"),F("quick_d"))}
    </section>
    <button class="daily" id="bDaily"><img class="d-bg" src="${kt("dailystrip.png")}"><span class="d-tx"><b>${F("daily")}</b><small>${r.daily.can?F("daily_d"):F("daily_done")}</small></span>
      <span class="d-btn${r.daily.can?"":" off"}"><img src="${yd("btn_take")}">${so()?"":`<b>${F("take")}</b>`}${r.daily.can?'<i class="rdot"></i>':""}</span></button>`,so()||yt("#bPlay").classList.add("en"),yt("#bPlay").onclick=()=>r.active?Mh(r.active):Oc(),yt("#bDaily").onclick=Md,yt("#bGift").onclick=Md,yt("#bMail").onclick=$S,yt("#bEvent").onclick=()=>la(),clearInterval(gt.evT),gt.evT=setInterval(()=>{const e=yt("#evT");e?e.textContent=yo():clearInterval(gt.evT)},1e3),Ne(".tile").forEach(e=>e.onclick=()=>{Ot.tap();const n=e.dataset.m;if(n==="duel")return Oc();if(n==="team")return Mo();if(n==="boss")return t.dead?dn(F("boss_dead")):yr("boss");if(n==="quick")return yr("quick")})}async function yr(r){try{Nn("medium");const t=await Vt("battle/start",{mode:r});Io(t.bid,t.b,No)}catch(t){Ue(t)}}async function Mh(r){try{const t=await Vt("battle/get",{bid:r,seq:-9});Io(r,t,No)}catch(t){Ue(t),bh()}}async function No(r,t){if(await bh(),r?.mode==="maze"&&gt.st.maze)return la();if(!t)return;const e=r?.mode;if(e==="duel")return Oc();if(e==="team")return Mo();if(e==="maze")return la();yr(e==="boss"&&!gt.st.boss.dead&&gt.st.boss.tries<3?"boss":"quick")}async function bh(){try{hn(await Vt("state")),gt.tab&&fn(gt.tab)}catch{}}function Ri(r,t=""){const e=document.createElement("div");e.className="ov "+t,e.innerHTML=`<div class="sh">${r}</div>`,document.body.appendChild(e);const n=()=>{fe.to(e,{opacity:0,duration:.18,onComplete:()=>e.remove()})};return e.addEventListener("click",i=>{(i.target===e||i.target.closest("[data-x]"))&&(Ot.tap(),n())}),fe.fromTo(e.querySelector(".sh"),{y:40,opacity:0},{y:0,opacity:1,duration:.28,ease:"power3.out"}),e.close=n,e}const As=(r,t="")=>`<div class="sh-h"><div><h2>${r}</h2>${t?`<p>${t}</p>`:""}</div><button class="x" data-x>×</button></div>`;function _p(r){if(!r)return"";const t=[];return r.gold&&t.push(`<span>${On.gold}<b>+${er(r.gold)}</b></span>`),r.gems&&t.push(`<span>${On.gems}<b>+${r.gems}</b></span>`),r.energy&&t.push(`<span>${On.energy}<b>+${r.energy}</b></span>`),r.xp&&t.push(`<span>${On.xp}<b>+${r.xp}</b></span>`),r.pack&&t.push(`<span class="pk"><img src="${Pi("ui/pack_"+r.pack+".webp")}" onerror="this.remove()"><b>${F("p_"+r.pack)}</b></span>`),`<div class="rw">${t.join("")}</div>`}async function Md(){const r=gt.st,t=r.daily.n,e=r.daily.can,n=e?t%7:(t-1+7)%7,i=Ri(As(F("daily"))+`<div class="days">${Kt.daily.map((s,a)=>`<div class="dd${a<n||!e&&a===n?" got":""}${e&&a===n?" now":""}">
      <small>${F("day")} ${a+1}</small>${_p(s)}</div>`).join("")}</div>
      <button class="btn gold wide" id="bTake" ${e?"":"disabled"}>${F(e?"take":"claimed")}</button>`);yt("#bTake",i).onclick=async()=>{try{const s=await Vt("daily");hn(s.st),Ot.big(),i.close(),s.got?.length?Cs(s.got):dn("+"),fn(gt.tab)}catch(s){Ue(s)}}}async function $S(){const r=await Vt("mail").catch(()=>({rows:[]})),t=n=>{const i=(n||"").split("|");return En()==="en"&&i[1]?i[1]:i[0]},e=Ri(As(F("mail"))+(r.rows.length?r.rows.map(n=>`<div class="mail${n.claimed?" done":""}">
      <div><b>${rn(t(n.title))}</b><p>${rn(t(n.text))}</p>${_p(n.att)}</div>
      ${Object.keys(n.att||{}).length?`<button class="btn ${n.claimed?"dim":"gold"}" data-id="${n.id}" ${n.claimed?"disabled":""}>${n.claimed?F("claimed"):F("take")}</button>`:""}
    </div>`).join(""):`<p class="empty">${F("mail_empty")}</p>`));Ne("[data-id]",e).forEach(n=>n.onclick=async()=>{try{const i=await Vt("mail/claim",{id:+n.dataset.id});hn(i.st),Ot.coin(),n.disabled=!0,n.textContent=F("claimed"),n.className="btn dim",i.got?.length&&Cs(i.got),fn(gt.tab)}catch(i){Ue(i)}})}function qS(r,t){const e=`https://t.me/share/url?url=${encodeURIComponent(r)}&text=${encodeURIComponent(t)}`;$e?.openTelegramLink?$e.openTelegramLink(e):navigator.share?navigator.share({url:r,text:t}).catch(()=>{}):(navigator.clipboard?.writeText(r),dn(F("copied")))}function gp(){const r=Ri(As(F("settings"))+`
    <div class="set"><span>${F("language")}</span><div class="seg"><button data-l="ru" class="${En()==="ru"?"on":""}">Русский</button><button data-l="en" class="${En()==="en"?"on":""}">English</button></div></div>
    <div class="set"><span>${F("sound")}</span><div class="seg"><button data-s="1" class="${Qs()?"on":""}">${F("on")}</button><button data-s="0" class="${Qs()?"":"on"}">${F("off")}</button></div></div>
    <div class="set col"><span>${F("promo")}</span><div class="row"><input id="iPromo" maxlength="24" autocomplete="off"><button class="btn gold" id="bPromo">${F("apply")}</button></div></div>
    <p class="ver">v${gt.st.v}</p>`);Ne("[data-l]",r).forEach(t=>t.onclick=async()=>{vf(t.dataset.l),Vt("lang",{l:t.dataset.l}).catch(()=>{}),r.close(),Sp(),fn(gt.tab)}),Ne("[data-s]",r).forEach(t=>t.onclick=()=>{bf(t.dataset.s==="1"),Ne("[data-s]",r).forEach(e=>e.classList.toggle("on",e===t))}),yt("#bPromo",r).onclick=async()=>{try{const t=await Vt("promo",{code:yt("#iPromo",r).value});hn(t.st),Ot.big(),r.close(),t.got?.length?Cs(t.got):dn("✓"),fn(gt.tab)}catch{dn(F("err"))}}}function XS(){const r=gt.st,t=Kt.ranks,e=r.wins+r.losses?Math.round(r.wins/(r.wins+r.losses)*100):0,n=Math.min(100,(r.xp-r.xp0)/Math.max(1,r.xp1-r.xp0)*100);Ri(As(rn(r.name))+`
    <div class="prof"><span class="ava lg"><img src="${Es(r.ava)}" onerror="this.remove()"><em>${r.lvl}</em></span>
      <div class="grow"><div class="lvbar"><i style="width:${n}%"></i></div><small>${F("level")} ${r.lvl} · ${r.xp-r.xp0}/${r.xp1-r.xp0}</small></div></div>
    <div class="stats"><div><b>${r.rating}</b><small>${F("rating")}</small></div><div><b>${r.wins}</b><small>${F("victory")}</small></div><div><b>${e}%</b><small>WR</small></div><div><b>${Object.keys(r.cards).length}/45</b><small>${F("cards")}</small></div></div>
    <div class="ranks">${t.map((i,s)=>`<div class="rkrow${s===r.rank?" on":""}"><i class="rk rk${s}"></i><b>${i[2]}</b><small>${i[0]}+</small></div>`).join("")}</div>`)}function Wr(){const r=gt.st,t=r.cards,e=Object.keys(Kt.cards),n=e.filter(f=>t[f]).length,i=gt.deckEdit||r.deck,s=gt.filter,a=(s.q||"").toLowerCase(),o=f=>e.filter(_=>!f||Kt.cards[_].r===f).length,l=e.filter(f=>(!s.s||f[0]===s.s)&&(!s.r||Kt.cards[f].r===s.r)&&(!a||nh(f).toLowerCase().includes(a))).sort((f,_)=>!!t[_]-!!t[f]||"CREL".indexOf(Kt.cards[f].r)-"CREL".indexOf(Kt.cards[_].r)||Kt.cards[f].cost-Kt.cards[_].cost),c=f=>t[f]&&t[f].lv<5&&t[f].n-1>=Kt.up_copies[t[f].lv],h=new Set(r.new||[]),d=gt.ctab==="deck";yt("#main").innerHTML=`
    <div class="ptitle"><b>${F(d?"deck":"collection_t")}</b><i></i></div>
    <p class="plaque-sub">${d?`${i.length}/12 · ${F("deck_need")}`:`${n} / ${e.length} ${F("collected")}`}</p>
    ${d?`
    <div class="cgrid deck">${i.map(f=>Ei(f,{lv:t[f]?.lv,inDeck:!0})).join("")}${Array.from({length:Math.max(0,12-i.length)},()=>'<div class="card empty"></div>').join("")}</div>
    <h3 class="sub">${F("collection")}</h3>
    <div class="cgrid">${e.filter(f=>t[f]&&!i.includes(f)).map(f=>Ei(f,{lv:t[f].lv,n:t[f].n})).join("")}</div>
    <div class="dock"><button class="btn dim" id="bBack">${F("back")}</button><button class="btn gold" id="bSaveDeck" ${gt.deckEdit&&i.length===12?"":"disabled"}>${F("save_deck")}</button></div>`:`
    <label class="search"><i></i><input id="iQ" placeholder="${F("search_ph")}" value="${rn(s.q||"")}" autocomplete="off"></label>
    <div class="chips">${["","C","R","E","L"].map(f=>`<button data-fr="${f}" class="r${f} ${s.r===f?"on":""}"><i></i>${F(f?"r_"+f:"all")}<em>${o(f)}</em></button>`).join("")}</div>
    <div class="suits"><span>${F("suits")}:</span>${["","k","b","r","s"].map(f=>`<button data-fs="${f}" class="sb${s.s===f?" on":""}"><img src="${kt("suit_"+(f||"all")+".png")}"><small>${F(f?"s_"+f:"all")}</small></button>`).join("")}</div>
    <div class="prog"><span>${F("progress_c")}</span><div class="pbar"><i style="width:${n/e.length*100}%"></i><span class="pb-die" style="left:calc(${n/e.length*100}% - 12px)"></span></div><b>${Math.round(n/e.length*100)}%</b></div>
    <div class="cgrid">${l.map(f=>Ei(f,{lv:t[f]?.lv,n:t[f]?.n,locked:!t[f],isNew:h.has(f),inDeck:i.includes(f),up:c(f)})).join("")||'<p class="empty">—</p>'}</div>
    <div class="dock"><button class="imgbtn deckbtn" id="bDeckMode"><img src="${kt("btn_deck"+(En()==="ru"?"_ru":"")+".png")}">${En()==="ru"?"":`<b>${F("make_deck")}</b>`}</button></div>`}`,Ne("[data-fs]").forEach(f=>f.onclick=()=>{s.s=f.dataset.fs,Ot.tap(),Wr()}),Ne("[data-fr]").forEach(f=>f.onclick=()=>{s.r=f.dataset.fr,Ot.tap(),Wr()});const u=yt("#iQ");if(u){let f;u.oninput=()=>{clearTimeout(f),f=setTimeout(()=>{s.q=u.value,Wr();const _=yt("#iQ");_.focus(),_.setSelectionRange(99,99)},250)}}Ne(".cgrid .card[data-c]").forEach(f=>f.onclick=()=>{Ot.tap(),vp(f.dataset.c)}),yt("#bDeckMode")&&(yt("#bDeckMode").onclick=()=>{gt.ctab="deck",Ot.tap(),fn("cards")}),yt("#bBack")&&(yt("#bBack").onclick=()=>{gt.ctab="col",gt.deckEdit=null,fn("cards")}),yt("#bSaveDeck")&&(yt("#bSaveDeck").onclick=async()=>{try{hn(await Vt("deck",{deck:gt.deckEdit})),gt.deckEdit=null,Ot.build(),dn("✓"),Wr()}catch(f){Ue(f)}}),h.size&&!d&&Vt("seen").then(()=>{gt.st.new=[],oa()}).catch(()=>{})}function vp(r){const t=gt.st,e=t.cards[r],n=gt.deckEdit||t.deck,i=n.includes(r),s=e?.lv||1,a=e&&s<5?Kt.up_copies[s]:0,o=e&&s<5?Kt.up_gold[s]:0,l=Ri(`<button class="x float" data-x>×</button><div class="cd">${Ei(r,{lv:s,locked:!e})}</div>
    ${e?`
    <div class="cd-lv"><span>${F("level")} ${s}/5</span>${s<5?`<div class="pbar"><i style="width:${Math.min(100,(e.n-1)/a*100)}%"></i></div><small>${F("copies")}: ${e.n-1}/${a}</small>`:`<small>${F("max_lv")}</small>`}</div>
    ${s<5?`<div class="cd-next"><small>${F("level")} ${s+1}:</small> ${xf(r,s+1).map(([c,h])=>F("e_"+c,{n:h})).join(". ")}</div>`:""}
    <div class="cd-act">
      ${s<5?`<button class="btn gold" id="bUp" ${e.n-1>=a&&t.gold>=o?"":"disabled"}>${F("upgrade")} · ${On.gold}${o}</button>`:""}
      <button class="btn ${i?"dim":"blue"}" id="bDeck">${F(i?"remove_deck":"add_deck")}</button>
      <button class="btn dim" id="bAva">${F("make_ava")}</button>
    </div>`:`<p class="empty">${F("locked")}</p>`}`,"cardsheet");e&&(yt("#bUp")&&(yt("#bUp").onclick=async()=>{try{hn(await Vt("upgrade",{c:r})),Ot.big(),Nn("heavy"),l.close(),fn("cards"),setTimeout(()=>vp(r),200)}catch(c){Ue(c)}}),yt("#bDeck").onclick=()=>{const c=(gt.deckEdit||t.deck).slice();if(i)c.splice(c.indexOf(r),1);else{if(c.length>=12)return dn(F("deck_full"));c.push(r)}gt.deckEdit=c,l.close(),fn("cards")},yt("#bAva").onclick=async()=>{try{hn(await Vt("ava",{c:r})),l.close(),dn("✓")}catch(c){Ue(c)}})}const YS={C:"got_c",R:"got_r",E:"got_e",L:"got_l"};function Cs(r,t){if(!r?.length)return;const e=r.map((l,c)=>[l,c]).sort((l,c)=>"CREL".indexOf(Kt.cards[l[0]].r)-"CREL".indexOf(Kt.cards[c[0]].r)).map(l=>l[0]),n=document.createElement("div");n.className="packov",n.innerHTML=`<div class="pk-rays"></div><div class="pk-top"><div class="plaque"><span>${F("pack_open")}</span></div></div>
    <div class="pk-stage">
      ${t?`<button class="pk-box" id="pkBox">${En()==="ru"?`<img class="pack-art fate" src="${kt("pack_fate.png")}">`:KS(t)}<small>${F("tap_open")}</small></button>`:""}
      <div class="pk-reveal" id="pkRev"></div>
    </div>
    <div class="pk-bot" id="pkBot" style="opacity:0"><button class="imgbtn takeall" id="pkAll"><img src="${kt("btn_takeall"+(En()==="ru"?"_ru":"")+".png")}">${En()==="ru"?"":`<b class="ib-d">${F("take_all")}</b>`}</button>
      <p class="pk-n">✓ ${F("cards_added",{n:r.length})}</p><p class="pk-pg" id="pkPg"></p></div>`,document.body.appendChild(n);let i=-1;const s=()=>{if(i++,i>=e.length)return a();const l=e[i],c=Kt.cards[l].r,h=gt.st.cards[l],d=Kt.odds?.[c];yt("#pkRev",n).innerHTML=`<h2 class="pk-h r-${c}">${F(YS[c])}</h2><p class="pk-sub">${F("r_"+c)}${d?` · ${F("chance")} ${d}%`:""}</p>
      <div class="pk-fan">${e.length>1?'<i class="fb l"></i><i class="fb r"></i>':""}<div class="pk-card r-${c}">${Ei(l,{lv:h?.lv,isNew:h?.n===1})}</div></div>`,yt("#pkPg",n).innerHTML=`${i+1} / ${e.length}${e.length>1?` · ${F("tap_next")}`:""}`,n.className="packov rr-"+c,fe.fromTo(yt(".pk-card",n),{rotationY:180,scale:.6,opacity:0},{rotationY:0,scale:1,opacity:1,duration:.6,ease:"back.out(1.4)"}),fe.fromTo(yt(".pk-h",n),{scale:1.6,opacity:0},{scale:1,opacity:1,duration:.45,delay:.15,ease:"back.out(2)"}),c==="E"||c==="L"?(Ot.big(),Nn("heavy")):Ot.hop()},a=()=>{fe.to(n,{opacity:0,duration:.2,onComplete:()=>n.remove()}),oa()},o=()=>{fe.to("#pkBot",{opacity:1,duration:.3}),s()};if(yt("#pkRev",n).onclick=()=>s(),yt("#pkAll",n).onclick=a,t){const l=yt("#pkBox",n);fe.fromTo(l,{scale:.6,opacity:0},{scale:1,opacity:1,duration:.5,ease:"back.out(1.7)"}),fe.to(yt(".pack-art",l),{rotation:2.5,yoyo:!0,repeat:-1,duration:.14,ease:"sine.inOut",delay:.5}),l.onclick=()=>{Ot.boom(),Nn("heavy"),fe.to(l,{scale:1.5,opacity:0,duration:.35,onComplete:()=>{l.remove(),o()}})}}else o()}const jS={small:"k8",big:"r10",epic:"s11",legend:"k12"};function KS(r){return`<span class="pack-art p-${r}"><i class="pa-b"></i><i class="pa-b b2"></i><span class="pa-f"><img src="${Pi("cards/"+jS[r]+".webp")}" onerror="this.remove()"><b>${F("p_"+r)}</b><i class="pa-d"></i></span></span>`}function xp(){gt.st.shop,yt("#main").innerHTML=`<div class="seg big top-tabs"><button data-st="pass" class="${gt.stab==="pass"?"on":""}"><i class="ti ti-pass"></i>${F("pass_title")}</button><button data-st="shop" class="${gt.stab==="shop"?"on":""}"><i class="ti ti-shop"></i>${F("shop")}</button></div><div id="stBody"></div>`,Ne("[data-st]").forEach(t=>t.onclick=()=>{gt.stab=t.dataset.st,Ot.tap(),xp()}),gt.stab==="pass"?Mp():Fc()}function Fc(){const r=gt.st,t=r.shop,e=yt("#stBody"),n=s=>{const a=t.bought.includes(s.k),o=s.card?`<div class="of-card">${Ei(s.card,{lv:r.cards[s.card]?.lv})}<em>×${s.n}</em></div>`:s.energy?`<div class="of-ico"><i class="ico en xl"></i><b>+${s.energy}</b></div>`:`<div class="of-ico"><i class="ico chest xl"></i><b>+${s.gold}</b></div>`,l=s.cur==="free"?F("free"):`${s.cur==="gold"?On.gold:On.gems}${s.price}`;return`<button class="offer${a?" done":""}${s.cur==="free"?" free":""}" data-of="${s.k}" ${a?"disabled":""}>${o}<span class="pr">${a?F("bought"):l}</span></button>`},i={small:"",big:"tag_hit",epic:"tag_epic",legend:"tag_best"};e.innerHTML=`
    <div class="sec-h"><i class="ico chest"></i><span>${F("packs")}</span></div>
    <div class="packs">${Object.entries(Kt.packs).map(([s,a])=>`<button class="pack p-${s}" data-p="${s}">${i[s]?`<em class="ptag">${F(i[s])}</em>`:""}
      <img class="pk-img2" src="${kt("pack_"+s+".png")}"><span class="pk-tx"><b>${F("p_"+s)}</b><small>${F("p_"+s+"_d")}</small><span class="pr ${a.cur}">${a.cur==="gold"?On.gold:On.gems}${a.price}</span></span></button>`).join("")}</div>
    <div class="sec-h"><i class="ico clock"></i><span>${F("daily_offers")}</span><em><i class="ico clock"></i><b id="shT">${yo()}</b></em></div>
    <div class="offers">${t.offers.map(n).join("")}</div>
    <div class="sec-h" id="gemsBlock"><i class="ico gem"></i><span>${F("gems_for_stars")}</span></div>
    <div class="gemsrow">${Object.entries(Kt.stars).filter(([s])=>s!=="pass").map(([s,a])=>`<button class="gpack${a.best?" best":""}" data-sk="${s}">
      ${a.best?`<em>${F("best")}</em>`:""}<i class="ico gem xl g${s}"></i><b>${a.gems}</b><span class="pr"><i class="ico star"></i>${a.stars}</span></button>`).join("")}</div>`,clearInterval(gt.shT),gt.shT=setInterval(()=>{const s=yt("#shT");s?s.textContent=yo():clearInterval(gt.shT)},1e3),Ne("[data-p]").forEach(s=>s.onclick=async()=>{const a=s.dataset.p,o=Kt.packs[a];if(r[o.cur]<o.price)return dn(F("no_money"));try{const l=await Vt("pack",{p:a});hn(l.st),Cs(l.got,a),Fc()}catch(l){Ue(l)}}),Ne("[data-of]").forEach(s=>s.onclick=async()=>{try{const a=await Vt("shop",{k:s.dataset.of});hn(a.st),Ot.coin(),a.got?.length&&Cs(a.got),Fc()}catch(a){Ue(a)}}),Ne("[data-sk]").forEach(s=>s.onclick=()=>yp(s.dataset.sk))}async function yp(r){if(!$e?.initData)return dn(F("guest_buy"));try{const t=await Vt("buy",{item:r});$e.openInvoice(t.url,async e=>{if(e==="paid"){Ot.big();for(let n=0;n<6;n++)await new Promise(i=>setTimeout(i,1200)),await bh()}})}catch(t){Ue(t)}}function Mp(){const r=gt.st,t=r.pass,e=Kt.pass,n=yt("#stBody"),i=En()==="ru",s=t.lv>=e.lv?e.xp:t.xp-t.lv*e.xp,a=u=>u.pack?`<img class="pi-pack" src="${kt("pack_"+u.pack+".png")}">`:u.gems?`<img src="${kt("gem_on.png")}">`:`<img src="${kt("rw_gold.png")}">`,o=u=>u.pack?F("p_"+u.pack):u.gems?`${u.gems} ${F("gems").toLowerCase()}`:`${er(u.gold)} ${F("gold").toLowerCase()}`,l=(u,f,_)=>{const g=(_?t.p:t.f).includes(f),m=f<=t.lv,p=_&&!t.prem,v=m&&!g&&!p;return Math.max(1,t.lv),`<button class="pc${g?" got":""}${v?" can":""}${p?" lock":""}${_?" prem":""}" data-lv="${f}" data-pr="${_?1:0}" ${v?"":"disabled"}>
      <span class="pc-i">${a(u)}</span><b>${o(u)}</b>${g?'<i class="ck"></i>':p?'<i class="lk"></i>':""}${v?`<em>${F("claim")}</em>`:""}</button>`},c=Math.max(1,Math.ceil((new Date(Date.UTC(new Date().getUTCFullYear(),new Date().getUTCMonth()+1,1))-Date.now())/864e5));n.innerHTML=`
    <section class="season2"><img src="${kt("season_banner.webp")}"><span class="sz-chip"><i class="ico clock"></i>${F("days_left",{n:c})}</span></section>
    <div class="pl-row"><span>${F("pass_level")}:</span><b class="pl-n">${t.lv}</b><div class="pbar"><i style="width:${s/e.xp*100}%"></i><span>${t.lv>=e.lv?"MAX":`${s} / ${e.xp} XP`}</span></div></div>
    <div class="ptrack2">
      <div class="pt-lbls"><span class="lb"><img src="${kt("lbl_free_ru.png")}">${i?"":`<b>${F("pass_free")}</b>`}</span><span class="lb"><img src="${kt("lbl_prem_ru.png")}">${i?"":`<b>${F("pass_prem")}</b>`}</span></div>
      <div class="pt-scroll">${e.f.map((u,f)=>`<div class="pt-col${f+1<=t.lv?" reached":""}${f+1===Math.max(1,t.lv)?" here":""}"><span class="pt-n"><b>${f+1}</b></span>${l(u,f+1,0)}${l(e.p[f],f+1,1)}</div>`).join("")}</div>
    </div>
    ${t.prem?`<div class="prem-on"><i class="ico crown"></i>${F("prem_active")}</div>`:`<button class="prem2" id="bPrem"><img src="${kt("prem_icon.png")}"><span class="grow"><b>${F("prem_title")}</b><small>${F("prem_d")}</small></span><span class="btn gold sm">${F("activate")} <i class="ico star"></i>${Kt.stars.pass.stars}</span></button>`}`,yt("#bPrem")&&(yt("#bPrem").onclick=()=>yp("pass")),Ne(".pc[data-lv]").forEach(u=>u.onclick=async()=>{try{const f=await Vt("pass/claim",{lv:+u.dataset.lv,prem:+u.dataset.pr});hn(f.st),Ot.coin(),f.got?.length&&Cs(f.got,f.rw.pack),Mp()}catch(f){Ue(f)}});const h=yt(".pt-scroll"),d=yt(".pc.can")||yt(".pt-col.here");h&&d&&t.lv>2&&(h.scrollLeft=Math.max(0,(d.closest(".pt-col")||d).offsetLeft-60))}let Ya="all";async function bp(){const r=gt.st,t=r.wins+r.losses?Math.round(r.wins/(r.wins+r.losses)*100):0;yt("#main").innerHTML=`<div class="ptitle"><b>${F("profile")}</b><i></i></div>
    <div class="prof2"><span class="h-ava big"><img class="h-pic" src="${Es(r.ava)}" onerror="this.remove()"><img class="h-frame" src="${kt("avaframe.png")}"></span>
      <div class="grow"><b>${rn(r.name)}</b><small><i class="rk rk${r.rank}"></i>${Uc(r.rank)} · ${r.rating}</small><button class="btn sm" id="bSet2"><i class="ico gear"></i>${F("settings")}</button></div></div>
    <div class="stats"><div><b>${r.lvl}</b><small>${F("level")}</small></div><div><b>${r.wins}</b><small>${F("victory")}</small></div><div><b>${t}%</b><small>WR</small></div><div><b>${Object.keys(r.cards).length}/45</b><small>${F("cards")}</small></div></div>
    <div class="ptitle sm"><b>${F("top")}</b><i></i></div><div class="seg big"><button data-sc="all" class="${Ya==="all"?"on":""}">${F("world")}</button><button data-sc="friends" class="${Ya==="friends"?"on":""}">${F("friends")}</button></div><div id="tl" class="tl"><div class="spin"></div></div>`,Ne("[data-sc]").forEach(n=>n.onclick=()=>{Ya=n.dataset.sc,bp()}),yt("#bSet2").onclick=gp;const e=await Vt("top",{scope:Ya}).catch(()=>({rows:[],pos:0}));gt.tab==="top"&&(yt("#tl").innerHTML=`<div class="mypos"><span>${F("you")}</span><b>${e.pos} ${F("place")}</b><span><i class="rk rk${gt.st.rank}"></i>${gt.st.rating}</span></div>`+(e.rows.length?e.rows.map((n,i)=>`<div class="lrow${n.id===gt.st.uid?" me":""}"><span class="pos p${i+1}">${i+1}</span>
      <span class="ava sm"><img src="${Es(n.ava)}" onerror="this.remove()"><em>${n.lvl}</em></span>
      <span class="grow"><b>${rn(n.name)}</b><small><i class="rk rk${n.rank}"></i>${Uc(n.rank)}</small></span><span class="rt">${n.rating}</span></div>`).join(""):`<p class="empty">${F("no_friends")}</p>`))}async function Oc(){if(gt.st.energy<Kt.modes.duel.energy)return dn(F("no_energy"));let r=!1;const t=Ri(`<div class="search"><div class="ring"><span class="ava lg"><img src="${Es(gt.st.ava)}" onerror="this.remove()"></span><i></i><i></i></div>
    <h2>${F("searching")}</h2><p>${F("searching_d")}</p><b id="sLeft">15</b><button class="btn dim wide" id="sCancel">${F("cancel")}</button></div>`,"searchov");t.querySelector(".sh").addEventListener("click",e=>e.stopPropagation()),yt("#sCancel",t).onclick=()=>{r=!0,Vt("mm/cancel").catch(()=>{}),t.close()};try{let e=await Vt("mm/join");for(;!r&&!e.bid;){if(await new Promise(i=>setTimeout(i,1e3)),r)return;e=await Vt("mm/poll"),e.gone&&(e=await Vt("mm/join")),e.left!=null&&yt("#sLeft",t)&&(yt("#sLeft",t).textContent=Math.max(0,e.left))}if(r)return;Ot.big(),Nn("heavy"),yt("h2",t).textContent=F("found");const n=await Vt("battle/get",{bid:e.bid,seq:-9});setTimeout(()=>{t.remove(),Io(e.bid,n,No)},600)}catch(e){t.close(),Ue(e)}}async function Mo(r){let t;try{t=r?await Vt("room/join",{code:r}):await Vt("room/create")}catch(o){return Ue(o)}let e=!0;const n=Ri(As(F("team"),F("vs_pair"))+'<div id="rmBody"></div>',"roomov"),i=()=>t.host.id===gt.st.uid,s=()=>{const o=(l,c)=>`<div class="rslot${l?" on":""}"><span class="ava lg">${l?`<b>${rn(l.name?.[0]||"?")}</b>`:'<i class="dots"></i>'}</span><b>${l?rn(l.name):F("waiting_friend")}</b><small>${c}</small></div>`;yt("#rmBody",n).innerHTML=`<div class="rslots">${o(t.host,F("host"))}<span class="vs">+</span>${o(t.guest,F("guest"))}</div>
      <div class="rcode"><small>${F("code")}</small><b>${t.code}</b></div>
      ${i()?`<p class="hint">${F("room_d")}</p><div class="invite"><button class="btn blue" id="rShare">${F("share")}</button>
        <button class="btn gold" id="rStart" ${t.guest?"":"disabled"}>${F("start")} · ${On.energy}${Kt.modes.team.energy}</button></div>`:`<p class="hint">${F("waiting_host")}</p>`}`,yt("#rShare",n)&&(yt("#rShare",n).onclick=()=>qS(t.link||t.url,`${F("team")} — ${F("code")} ${t.code}`)),yt("#rStart",n)&&(yt("#rStart",n).onclick=async()=>{try{t=await Vt("room/start",{code:t.code})}catch(l){Ue(l)}})};s();const a=n.close;for(n.close=()=>{e=!1,t.bid||Vt("room/leave",{code:t.code}).catch(()=>{}),a()},n.addEventListener("click",o=>{(o.target===n||o.target.closest("[data-x]"))&&(e=!1)});e&&document.body.contains(n);){if(await new Promise(o=>setTimeout(o,1200)),!e){Vt("room/leave",{code:t.code}).catch(()=>{});break}try{const o=await Vt("room/poll",{code:t.code});if(o.gone){n.close();break}const l=!!o.guest!=!!t.guest;if(t=o,l&&(Ot.hop(),s()),o.bid){e=!1;const c=await Vt("battle/get",{bid:o.bid,seq:-9});n.remove(),Io(o.bid,c,No);break}}catch{}}}async function la(){const r=gt.st,t=r.maze;if(!t){const i=Ri(As(F("maze"),F("maze_d"))+`<div class="maze-intro"><div class="mz-path">${Array.from({length:6},(s,a)=>`<i class="${a===5?"boss":""}"></i>`).join("<s></s>")}</div>
      <button class="btn gold wide" id="mzGo">${F("maze_start")} · ${On.energy}${Kt.modes.maze.energy}</button></div>`);yt("#mzGo",i).onclick=async()=>{try{hn(await Vt("maze/start")),i.close(),la()}catch(s){Ue(s)}};return}const e=i=>F("g_"+i.k,{n:i.n}),n=Ri(As(F("maze"),F("maze_step",{n:t.step+1}))+`
    <div class="mz-path">${Array.from({length:6},(i,s)=>`<i class="${s<t.step?"done":s===t.step?"now":""}${s===5?" boss":""}"></i>`).join("<s></s>")}</div>
    <div class="mz-hp"><span>${F("hp")}</span><div class="hpbar"><i style="width:${t.hp/t.mx*100}%"></i></div><b>${t.hp}/${t.mx}</b></div>
    ${t.pick?`<h3 class="sub">${F("maze_pick")}</h3><div class="gifts">${t.pick.map(i=>`<button class="gift g-${i.k}" data-g="${i.k}"><i></i><b>${e(i)}</b></button>`).join("")}</div>`:`<button class="btn gold wide" id="mzNext">${F("maze_go")}</button>`}
    <button class="btn dim wide" id="mzQuit">${F("maze_quit")}</button>`);Ne("[data-g]",n).forEach(i=>i.onclick=async()=>{try{hn(await Vt("maze/pick",{k:i.dataset.g})),Ot.coin(),n.remove(),la()}catch(s){Ue(s)}}),yt("#mzNext",n)&&(yt("#mzNext",n).onclick=()=>{n.remove(),yr("maze")}),yt("#mzQuit",n).onclick=async()=>{try{hn(await Vt("maze/quit")),n.close(),fn("home")}catch(i){Ue(i)}}}function Sp(){const r=(t,e,n)=>`<button data-t="${t}"><img src="${kt("nav_"+e+".png")}"><span>${F(n)}</span><i class="dot"></i></button>`;yt("#tabs").innerHTML=r("home","home","home")+r("cards","coll","collection")+`<button class="t-play" id="tPlay"><img src="${kt("navplay.png")}"></button>`+r("shop","shop","shop")+r("top","prof","profile"),Ne("#tabs [data-t]").forEach(t=>t.onclick=()=>{Ot.tap(),Nn(),t.dataset.t==="cards"&&(gt.ctab="col"),fn(t.dataset.t)}),yt("#tPlay").onclick=()=>{Ot.tap(),gt.st?.active?Mh(gt.st.active):yr("quick")},document.title="Dreadroll"}async function ZS(){if($e){$e.ready(),$e.expand();try{$e.setHeaderColor("#0b090d"),$e.setBackgroundColor("#0b090d"),$e.disableVerticalSwipes?.()}catch{}}Ym();const r=await fetch("/api/content").then(i=>i.json());Object.assign(Kt,r);const t=xd.get("ref")||(qa.startsWith("ref_")?qa.slice(4):""),e=xd.get("room")||(qa.startsWith("room_")?qa.slice(5):"");if(!$e?.initData)try{localStorage.getItem("ks_g")||await Nc()}catch{await Nc()}const n=await Vt("state",{ref:t});n.ul&&vf(n.ul),gt.st=n,Sp(),oa(),fn("home"),yt("#boot").classList.add("gone"),setTimeout(()=>yt("#boot")?.remove(),600),e?Mo(e):n.active&&Mh(n.active),setInterval(()=>{!document.hidden&&!document.querySelector(".battle")&&Vt("state").then(i=>{gt.st=i,oa()}).catch(()=>{})},6e4),window.__ks={S:gt,go:fn,api:Vt,startBattle:yr,showCards:Cs,openRoom:Mo}}ZS().catch(r=>{console.error(r),yt("#boot").innerHTML=`<p>${F("err")}</p><button onclick="location.reload()">↻</button>`});
