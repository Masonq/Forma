(function(){
"use strict";
var D = {
sr:{
skip:"Preskoči na sadržaj",nav_about:"O nama",nav_services:"Usluge",nav_process:"Kako radimo",nav_work:"Projekti",nav_contact:"Kontakt",
cta_short:"Zakažite razgovor",hero_eyebrow:"PR i organizacija događaja · Beograd",hero_l1:"Komunikacija",hero_l2:"koja gradi",
rot1:"poverenje.",rot2:"reputaciju.",rot3:"događaje.",rot4:"odnose.",
hero_sub:"Dvadeset godina iskustva u odnosima s javnošću, medijima i organizaciji događaja — za kompanije, državne institucije i civilni sektor.",
cta_main:"Pošaljite upit",cta_services:"Pogledajte usluge",tag1:"Strateške komunikacije",tag2:"Odnosi sa zainteresovanim stranama",tag3:"Događaji",
badge_years:"godina iskustva",badge_b2b:"B2B konferencije i forumi",ring:"INTEGRITET • STRUČNOST • POSVEĆENOST • ",
mq1:"Odnosi s medijima",mq2:"Medijski trening",mq3:"Krizno komuniciranje",mq4:"Konferencije",mq5:"Društveno odgovorno poslovanje",mq6:"Video produkcija",
about_eyebrow:"O nama",about_title:"Iskustvo, integritet i posvećenost svakom projektu.",
about_p1:"DIVAC Consulting je osnovala Anica Divac, sa skoro dve decenije iskustva u odnosima s javnošću i organizaciji događaja.",
about_p2:"Kreirala je PR i marketinške strategije za domaće i međunarodne kompanije, državne institucije i organizacije civilnog društva. Danas, zajedno sa partnerima i saradnicima, pruža medijsko savetovanje i planiranje, PR obuke i organizuje velike B2B konferencije.",
st1:"godina u PR-u i događajima",st2:"oblasti usluga",st3:"sektora: biznis, država, civilno društvo",v1:"Integritet",v2:"Stručnost",v3:"Posvećenost",
srv_eyebrow:"Usluge",srv_title:"Šest oblasti. Jedan partner za vašu komunikaciju.",
s1t:"Odnosi s medijima",s1d:"Strateška komunikacija s medijima, razvoj ključnih poruka i stalna podrška vidljivosti i ugledu.",
s2t:"PR i medijski trening",s2d:"Obuka za intervjue, prezentacije i javne nastupe — da govorite sigurno i jasno pred kamerom i publikom.",
s3t:"Krizno komuniciranje",s3d:"Planiranje i sprovođenje komunikacije u hitnim situacijama, uz tačne informacije za sve zainteresovane strane.",
s4t:"Organizacija događaja",s4d:"Korporativni i privatni događaji: konferencije, okrugli stolovi, forumi, sajmovi i kulturni programi.",
s5t:"Društveno odgovorno poslovanje",s5d:"Osmišljavanje inicijativa za zajednicu, posebno za ranjive grupe — sa stvarnim uticajem i jasnom pričom.",
s6t:"Video produkcija",s6d:"Korporativni filmovi i prezentacije — od ideje i scenarija do snimanja i postprodukcije, sa kreativnim partnerima.",
pr_eyebrow:"Kako radimo",pr_title:"Od prvog razgovora do merljivog rezultata.",
p1t:"Razgovor i analiza",p1d:"Upoznajemo vaše ciljeve, publiku i izazove. Bez šablona.",
p2t:"Strategija",p2d:"Ključne poruke, kanali, plan aktivnosti i budžet — jasno na papiru.",
p3t:"Realizacija",p3d:"Mediji, događaji, obuke i sadržaj — vodimo sve detalje sa partnerima.",
p4t:"Rezultati",p4d:"Izveštaj o efektima i preporuke za sledeći korak.",
wk_eyebrow:"Projekti",wk_title:"Događaji i kampanje.",wk_note:"Kliknite na projekat za detalje. Fotografije i opisi projekata biće dodati.",
c0k:"Konferencija",c0t:"B2B konferencija",c1k:"Mediji",c1t:"Medijska kampanja",c2k:"Obuka",c2t:"Medijski trening",c3k:"Forum",c3t:"Okrugli sto",c4k:"DOP",c4t:"Inicijativa za zajednicu",
cl_eyebrow:"Sarađivali smo sa",
q1:"Ovde ide citat klijenta — jedna ili dve rečenice o tome kako je izgledala saradnja i šta je postignuto.",q2:"Drugi citat klijenta — na primer o organizaciji konferencije ili medijskom treningu.",q3:"Treći citat klijenta — kratko, konkretno i sa rezultatom.",qn:"Ime i prezime",qc:"Pozicija, kompanija",
ct_eyebrow:"Kontakt",ct_title:"Hajde da razgovaramo o vašem projektu.",ct_lead:"Odgovaramo u roku od jednog radnog dana.",ct_city:"Beograd, Srbija",
f_name:"Ime i prezime",f_email:"E-mail",f_company:"Kompanija (opciono)",f_topic:"Šta vam je potrebno?",f_msg:"Poruka",
f_ok:"Saglasan/na sam da se moji podaci koriste isključivo radi odgovora na ovaj upit.",f_send:"Pošaljite upit",
ok_t:"Hvala na poruci!",ok_d:"Javićemo vam se u roku od jednog radnog dana.",
err_fill:"Popunite ime, ispravan e-mail i poruku.",err_ok:"Potrebna je vaša saglasnost.",
ftr_tag:"Odnosi s javnošću i organizacija događaja",
m_task:"Zadatak",m_task_d:"Kratak opis cilja klijenta i izazova.",m_did:"Šta smo uradili",m_did_d:"Ključne aktivnosti: koncept, mediji, logistika, partneri.",m_res:"Rezultat",m_res_d:"Broj učesnika, medijske objave, utisci — konkretne brojke.",
title:"DIVAC Consulting — Odnosi s javnošću i organizacija događaja"
},
en:{
skip:"Skip to content",nav_about:"About",nav_services:"Services",nav_process:"Process",nav_work:"Work",nav_contact:"Contact",
cta_short:"Book a call",hero_eyebrow:"PR & event management · Belgrade",hero_l1:"Communication",hero_l2:"that builds",
rot1:"trust.",rot2:"reputation.",rot3:"events.",rot4:"relationships.",
hero_sub:"Twenty years of experience in public relations, media and event management — for companies, government institutions and civil society.",
cta_main:"Send an inquiry",cta_services:"Explore services",tag1:"Strategic Communications",tag2:"Stakeholder Engagement",tag3:"Events",
badge_years:"years of experience",badge_b2b:"B2B conferences & forums",ring:"INTEGRITY • EXPERTISE • DEDICATION • ",
mq1:"Media Relations",mq2:"Media Training",mq3:"Crisis Communications",mq4:"Conferences",mq5:"Corporate Social Responsibility",mq6:"Video Production",
about_eyebrow:"About",about_title:"Experience, integrity and dedication to every project.",
about_p1:"DIVAC Consulting was founded by Anica Divac, who brings nearly two decades of experience in public relations and event management.",
about_p2:"She has built PR and marketing strategies for domestic and international companies, government institutions and civil society organisations. Today, together with partners and associates, she provides media consulting and planning, PR training, and organises large B2B conferences.",
st1:"years in PR and events",st2:"service areas",st3:"sectors: business, government, civil society",v1:"Integrity",v2:"Expertise",v3:"Dedication",
srv_eyebrow:"Services",srv_title:"Six disciplines. One partner for your communication.",
s1t:"Media Relations",s1d:"Strategic media communication, key message development and ongoing support for visibility and reputation.",
s2t:"PR & Media Training",s2d:"Coaching for interviews, presentations and public speaking — to speak with confidence on camera and on stage.",
s3t:"Crisis Communications",s3d:"Planning and running communication in urgent situations, with accurate information for every stakeholder.",
s4t:"Event Management",s4d:"Corporate and private events: conferences, round tables, forums, fairs and cultural programmes.",
s5t:"Corporate Social Responsibility",s5d:"Community initiatives, especially for vulnerable groups — with real impact and a clear story.",
s6t:"Video Production",s6d:"Corporate films and presentations — from idea and script to shooting and post-production, with creative partners.",
pr_eyebrow:"Process",pr_title:"From the first conversation to measurable results.",
p1t:"Discovery",p1d:"We learn your goals, audiences and challenges. No templates.",
p2t:"Strategy",p2d:"Key messages, channels, activity plan and budget — clearly on paper.",
p3t:"Delivery",p3d:"Media, events, training and content — we handle every detail with our partners.",
p4t:"Results",p4d:"An impact report and recommendations for the next step.",
wk_eyebrow:"Work",wk_title:"Events and campaigns.",wk_note:"Tap a project for details. Project photos and descriptions will be added.",
c0k:"Conference",c0t:"B2B conference",c1k:"Media",c1t:"Media campaign",c2k:"Training",c2t:"Media training",c3k:"Forum",c3t:"Round table",c4k:"CSR",c4t:"Community initiative",
cl_eyebrow:"We have worked with",
q1:"A client quote goes here — one or two sentences about the collaboration and what was achieved.",q2:"A second client quote — for example about a conference or a media training.",q3:"A third client quote — short, specific and with a result.",qn:"Full name",qc:"Position, company",
ct_eyebrow:"Contact",ct_title:"Let's talk about your project.",ct_lead:"We reply within one business day.",ct_city:"Belgrade, Serbia",
f_name:"Full name",f_email:"Email",f_company:"Company (optional)",f_topic:"What do you need?",f_msg:"Message",
f_ok:"I agree that my data is used solely to respond to this inquiry.",f_send:"Send inquiry",
ok_t:"Thank you!",ok_d:"We will get back to you within one business day.",
err_fill:"Please enter your name, a valid email and a message.",err_ok:"Your consent is required.",
ftr_tag:"Public Relations & Event Management",
m_task:"Challenge",m_task_d:"A short description of the client's goal and challenge.",m_did:"What we did",m_did_d:"Key activities: concept, media, logistics, partners.",m_res:"Result",m_res_d:"Attendees, media coverage, feedback — concrete numbers.",
title:"DIVAC Consulting — Public Relations & Event Management"
}};

var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var hasG = typeof window.gsap!=="undefined" && typeof window.ScrollTrigger!=="undefined";
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var anim = hasG && !reduce;
var lang = "sr";
try{ var q=new URLSearchParams(location.search).get("lang"); var s=localStorage.getItem("dv_lang"); lang = (q==="en"||q==="sr")?q:(s==="en"?"en":"sr"); }catch(e){}

/* ---------- split text ---------- */
function split(el){
  var t = el.textContent.trim();
  el.innerHTML = t.split(/\s+/).map(function(w){return '<span class="w"><span>'+w.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</span></span>'}).join(" ");
}

/* ---------- i18n ---------- */
function setLang(l, first){
  lang = l;
  document.documentElement.lang = l;
  document.title = D[l].title;
  $$("[data-i18n]").forEach(function(el){ var v=D[l][el.getAttribute("data-i18n")]; if(v!=null) el.textContent=v; });
  $$(".split").forEach(split);
  $$(".lang button").forEach(function(b){ b.classList.toggle("is-on", b.dataset.lang===l); });
  $(".lang").classList.toggle("en", l==="en");
  try{ localStorage.setItem("dv_lang", l); }catch(e){}
  if(!first && anim){
    gsap.fromTo("main, footer",{opacity:.25},{opacity:1,duration:.5,ease:"power2.out"});
    ScrollTrigger.refresh();
  }
  rotSize();
}
$$(".lang button").forEach(function(b){ b.addEventListener("click",function(){ if(b.dataset.lang!==lang) setLang(b.dataset.lang); }); });
setLang(lang, true);

/* ---------- rotating word ---------- */
var rot=$("#rot"), rw=$$("#rot em"), ri=0;
function rotSize(){ if(!rw) return; var m=0; rw.forEach(function(e){ m=Math.max(m,e.offsetWidth); }); if(m) rot.style.width=m+"px"; }
rw[0].classList.add("on");
if(anim) gsap.set(rw.slice(1),{yPercent:110});
function nextWord(){
  var cur=rw[ri]; ri=(ri+1)%rw.length; var nx=rw[ri];
  if(anim){
    gsap.to(cur,{yPercent:-110,opacity:0,duration:.6,ease:"power3.in",onComplete:function(){cur.classList.remove("on");}});
    gsap.fromTo(nx,{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.75,delay:.35,ease:"power3.out",onStart:function(){nx.classList.add("on");}});
  } else { cur.classList.remove("on"); nx.classList.add("on"); }
}

/* ---------- counters ---------- */
function count(el){
  var to=+el.dataset.to;
  if(!anim){ el.textContent=to; return; }
  var o={v:0}; gsap.to(o,{v:to,duration:2,ease:"power2.out",onUpdate:function(){el.textContent=Math.round(o.v);}});
}

/* ---------- header ---------- */
var hdr=$("#hdr"), lastY=0;
function onScroll(y){
  hdr.classList.toggle("scrolled", y>40);
  if(!document.body.classList.contains("menu-open")) hdr.classList.toggle("hide", y>lastY && y>500);
  lastY=y;
}
var secs=$$("main section[id]"), navA=$$(".nav a");
function activeNav(){
  var y=window.scrollY+window.innerHeight*.35, id="";
  secs.forEach(function(s){ if(s.offsetTop<=y) id=s.id; });
  navA.forEach(function(a){ a.classList.toggle("active", a.getAttribute("href")==="#"+id); });
}

/* ---------- mobile menu ---------- */
var burger=$("#burger"), mnav=$("#mnav");
function menu(open){
  burger.classList.toggle("open",open); mnav.classList.toggle("open",open);
  burger.setAttribute("aria-expanded",open); document.body.classList.toggle("menu-open",open);
  if(lenis){ open?lenis.stop():lenis.start(); }
}
burger.addEventListener("click",function(){ menu(!mnav.classList.contains("open")); });

/* ---------- smooth scroll ---------- */
var lenis=null;
if(anim && window.Lenis){
  lenis=new Lenis({duration:1.15,smoothWheel:true});
  lenis.on("scroll",function(e){ ScrollTrigger.update(); onScroll(e.scroll); activeNav(); });
  gsap.ticker.add(function(t){ lenis.raf(t*1000); }); gsap.ticker.lagSmoothing(0);
} else {
  window.addEventListener("scroll",function(){ onScroll(window.scrollY); activeNav(); },{passive:true});
}
$$('a[href^="#"]').forEach(function(a){
  a.addEventListener("click",function(e){
    var id=a.getAttribute("href"); if(id.length<2&&id!=="#") return;
    var t= id==="#top"||id==="#" ? 0 : $(id); if(t===null) return;
    e.preventDefault(); if(mnav.classList.contains("open")) menu(false);
    if(lenis) lenis.scrollTo(t,{offset:id==="#top"?0:-80,duration:1.4});
    else window.scrollTo({top:t===0?0:t.getBoundingClientRect().top+window.scrollY-80,behavior:"smooth"});
  });
});

/* ---------- loader + intro ---------- */
var loader=$("#loader");
function intro(){
  setInterval(nextWord,2600);
  if(!anim){ loader.classList.add("done"); $$(".count").forEach(function(c){c.textContent=c.dataset.to}); return; }
  document.body.classList.add("is-loading");
  var tl=gsap.timeline();
  tl.to(".loader__word span",{y:0,duration:.7,stagger:.06,ease:"power4.out"})
    .to(".loader__bar i",{width:"100%",duration:.7,ease:"power2.inOut"},"-=.3")
    .to(".loader__word span",{y:"-110%",duration:.5,stagger:.04,ease:"power3.in"})
    .to(loader,{clipPath:"inset(0 0 100% 0)",duration:.8,ease:"power4.inOut"},"-=.15")
    .add(function(){ loader.classList.add("done"); document.body.classList.remove("is-loading"); })
    .from(".hero__eyebrow",{y:20,opacity:0,duration:.6},"-=.35")
    .from(".hero__title .line>span",{yPercent:110,duration:1,stagger:.1,ease:"power4.out"},"-=.5")
    .from(".hero__sub",{y:24,opacity:0,duration:.8,ease:"power3.out"},"-=.6")
    .from(".hero__ctas .btn",{y:20,opacity:0,duration:.6,stagger:.08},"-=.55")
    .from(".hero__tags li",{y:14,opacity:0,duration:.5,stagger:.06},"-=.45")
    .from(".portrait",{clipPath:"inset(100% 0 0 0 round 220px 220px 22px 22px)",duration:1.3,ease:"power4.inOut"},.95)
    .from(".portrait img",{scale:1.35,duration:1.6,ease:"power3.out"},"<")
    .from(".badge",{scale:.6,opacity:0,duration:.7,stagger:.12,ease:"back.out(1.7)"},"-=.6")
    .add(function(){ count($(".badge .count")); },"<")
    .from(".ring",{opacity:0,scale:.5,duration:.8,ease:"power3.out"},"<")
    .from(".scrollcue",{opacity:0,duration:.5});
}

/* ---------- scroll animations ---------- */
function scrollFx(){
  if(!anim) return;
  gsap.registerPlugin(ScrollTrigger);
  // headings word reveal
  $$(".split").forEach(function(h){
    gsap.from(h.querySelectorAll(".w>span"),{yPercent:110,duration:1,stagger:.04,ease:"power4.out",scrollTrigger:{trigger:h,start:"top 85%"}});
  });
  $$(".eyebrow").forEach(function(e){ if(e.closest(".hero")) return;
    gsap.from(e,{x:-20,opacity:0,duration:.7,scrollTrigger:{trigger:e,start:"top 90%"}}); });
  $$(".reveal").forEach(function(e){
    gsap.from(e,{y:36,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%"}}); });
  $$(".stats .count").forEach(function(c){
    ScrollTrigger.create({trigger:c,start:"top 88%",once:true,onEnter:function(){count(c);}}); });
  // hero parallax
  gsap.to(".portrait img",{yPercent:-12,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  gsap.to(".hero__text",{y:-60,opacity:.2,ease:"none",scrollTrigger:{trigger:".hero",start:"center center",end:"bottom top",scrub:true}});
  // marquee speed on scroll
  var mq=$(".marquee__track");
  gsap.to(".marquee",{xPercent:-4,ease:"none",scrollTrigger:{trigger:".marquee",start:"top bottom",end:"bottom top",scrub:true}});
  // cards
  gsap.from(".card",{y:60,opacity:0,duration:.9,stagger:{each:.1,grid:"auto"},ease:"power3.out",scrollTrigger:{trigger:".cards",start:"top 82%"}});
  // process line
  var steps=$$(".step");
  gsap.from(steps,{y:40,opacity:0,duration:.8,stagger:.15,ease:"power3.out",scrollTrigger:{trigger:".steps",start:"top 80%"}});
  gsap.to("#stepsFill",{width:"100%",ease:"none",scrollTrigger:{trigger:".steps",start:"top 75%",end:"bottom 45%",scrub:true,
    onUpdate:function(st){ steps.forEach(function(s,i){ s.classList.toggle("on", st.progress >= i/(steps.length-1)-0.02 || window.innerWidth<=900 && st.progress>0); }); }}});
  ScrollTrigger.create({trigger:".steps",start:"top 70%",onEnter:function(){ if(window.innerWidth<=900) steps.forEach(function(s,i){ setTimeout(function(){s.classList.add("on")},300+i*250); }); }});
  // tiles
  $$(".tile").forEach(function(t,i){
    gsap.from(t,{clipPath:"inset(100% 0 0 0 round 22px)",duration:1.2,delay:(i%3)*.08,ease:"power4.inOut",scrollTrigger:{trigger:t,start:"top 88%"}});
    gsap.fromTo(t.querySelector(".tile__img"),{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:{trigger:t,start:"top bottom",end:"bottom top",scrub:true}});
  });
  // quotes + contact
  gsap.from(".quotes__in",{y:50,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:".quotes",start:"top 75%"}});
  gsap.from(".chip",{y:20,opacity:0,duration:.6,stagger:.06,scrollTrigger:{trigger:".chips",start:"top 88%"}});
  gsap.from(".form",{y:60,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:".form",start:"top 85%"}});
  gsap.from(".map",{clipPath:"inset(0 100% 0 0 round 22px)",duration:1.2,ease:"power4.inOut",scrollTrigger:{trigger:".map",start:"top 88%"}});
  // footer word
  gsap.from(".ftr__big",{yPercent:40,opacity:0,duration:1.4,ease:"power4.out",scrollTrigger:{trigger:".ftr",start:"top 85%"}});
}

/* ---------- cursor, magnetic, tilt (desktop) ---------- */
var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
if(fine && anim){
  var cur=$(".cursor"), xTo=gsap.quickTo(cur,"x",{duration:.35,ease:"power3"}), yTo=gsap.quickTo(cur,"y",{duration:.35,ease:"power3"});
  window.addEventListener("mousemove",function(e){ cur.classList.add("on"); xTo(e.clientX); yTo(e.clientY); });
  document.addEventListener("mouseleave",function(){ cur.classList.remove("on"); });
  $$(".tile").forEach(function(t){ t.addEventListener("mouseenter",function(){cur.classList.add("big")}); t.addEventListener("mouseleave",function(){cur.classList.remove("big")}); });
  $$(".magnetic").forEach(function(b){
    b.addEventListener("mousemove",function(e){ var r=b.getBoundingClientRect(); gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.35,duration:.4,ease:"power3"}); });
    b.addEventListener("mouseleave",function(){ gsap.to(b,{x:0,y:0,duration:.7,ease:"elastic.out(1,.4)"}); });
  });
  $$(".tilt").forEach(function(c){
    c.addEventListener("mousemove",function(e){ var r=c.getBoundingClientRect(), px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
      c.style.setProperty("--mx",px*100+"%"); c.style.setProperty("--my",py*100+"%");
      gsap.to(c,{rotateY:(px-.5)*8,rotateX:(.5-py)*8,y:-6,transformPerspective:900,duration:.5,ease:"power2"}); });
    c.addEventListener("mouseleave",function(){ gsap.to(c,{rotateY:0,rotateX:0,y:0,duration:.8,ease:"power3"}); });
  });
}

/* ---------- testimonials ---------- */
var qT=$("#qTrack"), qN=qT.children.length, qi=0, qDots=$("#qDots"), qTimer;
for(var i=0;i<qN;i++){ var d=document.createElement("i"); d.dataset.i=i; qDots.appendChild(d); }
function qGo(n){ qi=(n+qN)%qN; qT.style.transform="translateX(-"+qi*100+"%)"; $$("#qDots i").forEach(function(d,j){d.classList.toggle("on",j===qi)}); clearInterval(qTimer); qTimer=setInterval(function(){qGo(qi+1)},6500); }
$("#qPrev").addEventListener("click",function(){qGo(qi-1)}); $("#qNext").addEventListener("click",function(){qGo(qi+1)});
qDots.addEventListener("click",function(e){ if(e.target.dataset.i) qGo(+e.target.dataset.i); });
var sx=null; qT.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
qT.addEventListener("touchend",function(e){ if(sx===null)return; var dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>40) qGo(qi+(dx<0?1:-1)); sx=null; });
qGo(0);

/* ---------- case modal ---------- */
var modal=$("#modal"), lastFocus=null;
function openCase(i){
  lastFocus=document.activeElement;
  $("#mKind").textContent=D[lang]["c"+i+"k"]; $("#mTitle").textContent=D[lang]["c"+i+"t"];
  $("#mImg").className="modal__img ph"+(i+1);
  modal.hidden=false; requestAnimationFrame(function(){ modal.classList.add("on"); });
  if(lenis) lenis.stop(); document.body.style.overflow="hidden";
  $(".modal__x").focus();
}
function closeCase(){
  modal.classList.remove("on"); setTimeout(function(){ modal.hidden=true; },450);
  if(lenis) lenis.start(); document.body.style.overflow="";
  if(lastFocus) lastFocus.focus();
}
$$(".tile").forEach(function(t){ t.addEventListener("click",function(){ openCase(+t.dataset.case); }); });
$$("[data-close]").forEach(function(b){ b.addEventListener("click",closeCase); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape"){ if(!modal.hidden) closeCase(); else if(mnav.classList.contains("open")) menu(false); } });

/* ---------- form ---------- */
var form=$("#form");
form.addEventListener("submit",function(e){
  e.preventDefault();
  var ok=true, err=$("#formErr");
  [["#f_name",function(v){return v.trim().length>1}],["#f_email",function(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())}],["#f_msg",function(v){return v.trim().length>2}]].forEach(function(p){
    var el=$(p[0]), good=p[1](el.value); el.parentNode.classList.toggle("err",!good); if(!good) ok=false; });
  var c=$("#f_ok"); $(".consent").classList.toggle("err",!c.checked);
  if(!ok){ err.textContent=D[lang].err_fill; if(anim) gsap.fromTo(form,{x:-8},{x:0,duration:.5,ease:"elastic.out(1,.3)"}); return; }
  if(!c.checked){ err.textContent=D[lang].err_ok; return; }
  err.textContent="";
  $("#formOk").classList.add("on");
});
$$(".fld input,.fld textarea").forEach(function(el){ el.addEventListener("input",function(){ el.parentNode.classList.remove("err"); }); });

/* ---------- start ---------- */
$$(".marquee__track,.logos__track").forEach(function(t){ t.innerHTML += t.innerHTML; });
scrollFx(); intro(); onScroll(window.scrollY); activeNav();
window.addEventListener("load",function(){ if(anim) ScrollTrigger.refresh(); });
window.addEventListener("resize",rotSize);
document.fonts && document.fonts.ready.then(function(){ rotSize(); if(anim) ScrollTrigger.refresh(); });
})();
