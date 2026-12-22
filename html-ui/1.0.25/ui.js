"use strict";(()=>{var f=[1];var ke={balance:"Balance",totalBet:"Total bet",totalCost:"Total cost",win:"Win",totalWin:"Total win",lastWin:"Last win",linePay:"Line pay",freeSpins:"Free spins {performed}/{total}",freeRounds:"Bonus rounds {performed}/{total}",freeSpinsLabel:"Free spins",freeRoundsLabel:"Free rounds",respinsLeft:"Respins left: {left}",rtp:"RTP {value}",maxWin:"Max win {value}",maxWinFreq:"Max win frequency {value}","aria.spin":"Spin","aria.skip":"Skip","aria.menu":"Menu","aria.mute":"Mute","aria.unmute":"Unmute","aria.betIncrease":"Increase bet","aria.betDecrease":"Decrease bet","aria.betSelect":"Select bet","aria.bonus":"Buy bonus","aria.autoplay":"Autospin","aria.quickSpin":"Quick spin","aria.close":"Close",gamble:"Gamble",collect:"Collect",clockFormat:"HH:mm","autoplay.title":"Autospins","autoplay.rounds":"Number of rounds","autoplay.stopTitle":"Stop autospin","autoplay.skipPopups":"Don't stop the game on pop-ups","autoplay.quickSpin":"Quick spin","autoplay.condition.if_any_win":"On any win","autoplay.condition.if_bonus_won":"If bonus game is won","autoplay.condition.if_single_win_exceeds":"If single win exceeds","autoplay.condition.if_balance_decreases_by":"If cash balance decreases by","autoplay.condition.if_balance_increases_by":"If cash balance increases by","betSelect.title":"Select bet, {currency}","buyBonus.title":"Buy features","buyBonus.balance":"Balance,","buyBonus.buy":"Buy","buyBonus.activate":"Activate","buyBonus.deactivate":"Deactivate","menu.paytable":"Paytable","menu.about":"About the game","menu.settings":"Settings","menu.history":"Rounds history","menu.home":"Home","paytable.wild":"Wild","paytable.scatter":"Scatter","paytable.lines":"Lines","paytable.line":"Line {n}","rules.loading":"Loading...","rules.error":"Failed to load the rules","settings.quickSpin":"Quick spin","settings.spaceToSpin":"Spacebar to spin","settings.volume":"Volume","settings.music":"Music","settings.soundFx":"Sound FX","settings.skipGamePopups":"Don't stop the game on pop-ups","settings.batterySaver":"Battery saver mode","settings.spinLock":"Spin button lock","realityCheck.title":"Reality check","realityCheck.description":"To keep track of your betting, a Reality Check tells you when you\u2019ve logged in for a specified amount of time.","realityCheck.sessionTime":"Session Time","realityCheck.minutes":"{minutes} min","realityCheck.bets":"Bets","realityCheck.win":"Win","realityCheck.lose":"Lose","realityCheck.history":"View history","realityCheck.leave":"Leave the game","realityCheck.continue":"Continue","logout.title":"Session time has expired","freeRounds.issued":"You have been awarded {left} bonus rounds","freeRounds.restored":"You have {left} bonus rounds left","freeRounds.won":"Bonus rounds total win: {totalWin}","freeRounds.issued.title":"You have been credited with","freeRounds.issued.subtitle":"Free rounds","freeRounds.restored.title":"You have","freeRounds.restored.subtitle":"Free rounds left","freeRounds.won.title":"You have won","freeRounds.won.subtitle":"In free rounds",ok:"OK"};var ct="bgaming-ui/event";function H(e,t){let i={eventName:e,eventData:t,sdkVersion:"1.0.25"};try{window.dispatchEvent(new CustomEvent(ct,{detail:i}))}catch(p){console.error("[bgaming-ui] event listener failed",p)}}var je=".glass-backdrop, .glass, .pill-btn, .popup-panel, .balance-pill",xt=`${je}, .bar, .middle, .bet-block, .controls, .spin-wrap, .popup-layer, .popup-slot, .stage`,ut=262144;function gt(e,t,i,p,o,d){let s="live",r=!1,b=0,h=0,l=null,u=null,m="",y=new Map,x=new ResizeObserver(()=>T()),w=new MutationObserver(S=>{S.some(g=>g.type==="attributes"?g.target instanceof HTMLElement&&g.target.matches(xt):[...g.addedNodes,...g.removedNodes].some(k=>k instanceof HTMLElement&&!k.matches(".bgui-cached-blur")&&(k.matches(xt)||k.querySelector(je))))&&T()}),v=()=>{let S=i.getBoundingClientRect();return`${S.width}:${S.height}:${p()}`};function E(S){S&&(S.width=S.height=0)}function L(){E(l),E(u),l=u=null,m="";for(let{canvas:S}of y.values())E(S),S.remove();y.clear(),x.disconnect()}function T(){s!=="cached"||r||b||(b=requestAnimationFrame(()=>{b=0,I()}))}function I(){if(!l||!u)return;if(v()!==m){L();return}let S=i.getBoundingClientRect(),g=new Set(t.querySelectorAll(je));for(let[k,_]of y)g.has(k)||(E(_.canvas),_.canvas.remove(),x.unobserve(k),y.delete(k));for(let k of g){x.observe(k);let _=k.getBoundingClientRect(),R=getComputedStyle(k);if(!_.width||!_.height||R.visibility!=="visible"){let $=y.get(k);$&&(E($.canvas),$.canvas.remove(),y.delete(k));continue}if([...y.keys()].some($=>($.classList.contains("glass-backdrop")?$.parentElement:$)?.contains(k)&&$!==k&&!k.contains($)&&Ap($,_))){let $=y.get(k);$&&(E($.canvas),$.canvas.remove(),y.delete(k));continue}let M=k.closest(".popup-layer")?.querySelector(":scope > .fader"),N=M&&getComputedStyle(M).display!=="none"?getComputedStyle(M).backgroundColor:"transparent",V=[h,_.left-S.left,_.top-S.top,_.width,_.height,N,R.borderLeftWidth,R.borderTopWidth].join(":"),B=y.get(k);if(B?.key===V)continue;if(!B){let $=document.createElement("canvas");$.className="bgui-cached-blur",$.setAttribute("aria-hidden","true"),B={canvas:$,key:""},y.set(k,B),k.prepend($)}let{canvas:q}=B,J=u.width/S.width,X=u.height/S.height,j=Math.min(J,X,1024/Math.max(_.width,_.height),Math.sqrt(ut/(_.width*_.height)));q.width=Math.max(1,Math.floor(_.width*j)),q.height=Math.max(1,Math.floor(_.height*j));let Y=_.width/k.offsetWidth,ae=_.height/k.offsetHeight;q.style.left=`${-parseFloat(R.borderLeftWidth)}px`,q.style.top=`${-parseFloat(R.borderTopWidth)}px`,q.style.width=`${_.width/Y}px`,q.style.height=`${_.height/ae}px`;let te=q.getContext("2d");te.drawImage(u,(_.left-S.left)*J,(_.top-S.top)*X,_.width*J,_.height*X,0,0,q.width,q.height),te.fillStyle=N,te.fillRect(0,0,q.width,q.height),B.key=V}}function P(S){let g=document.createElement("canvas");g.width=S.width,g.height=S.height;let k=g.getContext("2d"),_=i.getBoundingClientRect(),R=Math.min(64,o()*p()*S.width/_.width);if(typeof k.filter=="string"){let U=Math.ceil(R*3),M=document.createElement("canvas");M.width=S.width+U*2,M.height=S.height+U*2;let N=M.getContext("2d"),V=S.width,B=S.height;for(let[q,J,X,j]of[[0,1,0,U],[0,V,U,V],[V-1,1,V+U,U]])for(let[Y,ae,te,$]of[[0,1,0,U],[0,B,U,B],[B-1,1,B+U,U]])j&&$&&N.drawImage(S,q,Y,J,ae,X,te,j,$);k.filter=`blur(${R}px)`,k.drawImage(M,-U,-U),k.filter="none",E(M)}else{k.drawImage(S,0,0);let U=k.getImageData(0,0,g.width,g.height);Up(U.data,g.width,g.height,Math.round(R)),k.putImageData(U,0,0)}return g}return{setMode(S){if(!(r||s===S)){cancelAnimationFrame(b),b=0,L(),w.disconnect();for(let g of["pointerover","pointerout","pointerdown","pointerup","focusin","focusout"])t.removeEventListener(g,T,!0);if(s=S,e.dataset.blurMode=S,s==="cached"){w.observe(t,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["class","style","hidden"]});for(let g of["pointerover","pointerout","pointerdown","pointerup","focusin","focusout"])t.addEventListener(g,T,!0)}}},update(S){if(r||s!=="cached")return!1;if(!S)return L(),!0;try{if(!(S instanceof HTMLCanvasElement)&&!(typeof ImageBitmap<"u"&&S instanceof ImageBitmap))throw new TypeError("Expected a canvas or ImageBitmap");let g=i.getBoundingClientRect();if(!S.width||!S.height||!g.width||!g.height)throw new Error("Snapshot and anchor must have nonzero dimensions");let k=Math.min(.5,1024/g.width,1024/g.height,Math.sqrt(ut/(g.width*g.height)),S.width/g.width,S.height/g.height),_=document.createElement("canvas");_.width=Math.max(1,Math.floor(g.width*k)),_.height=Math.max(1,Math.floor(g.height*k)),_.getContext("2d").drawImage(S,0,0,_.width,_.height);let R=P(_);return E(l),E(u),l=_,u=R,m=v(),h++,I(),!0}catch(g){return d(g),!1}},layout(){l&&v()!==m&&L(),T()},theme(){if(l)try{let S=P(l);E(u),u=S,h++,T()}catch(S){d(S)}},destroy(){this.setMode("off"),r=!0}}}function Ap(e,t){let i=e.getBoundingClientRect();if(t.left<i.left||t.right>i.right||t.top<i.top||t.bottom>i.bottom)return!1;let p=getComputedStyle(e),o=i.width/e.offsetWidth,d=i.height/e.offsetHeight,s=[p.borderTopLeftRadius,p.borderTopRightRadius,p.borderBottomRightRadius,p.borderBottomLeftRadius].map(b=>{let h=b.split(" "),l=(u,m,y)=>u.endsWith("%")?parseFloat(u)*m/100:parseFloat(u)*y;return[l(h[0],i.width,o),l(h[1]??h[0],i.height,d)]}),r=Math.min(1,i.width/(s[0][0]+s[1][0]),i.width/(s[3][0]+s[2][0]),i.height/(s[0][1]+s[3][1]),i.height/(s[1][1]+s[2][1]));return[[t.left,t.top],[t.right,t.top],[t.right,t.bottom],[t.left,t.bottom]].every(([b,h])=>s.every(([l,u],m)=>{if(l*=r,u*=r,!l||!u)return!0;let y=m===0||m===3?i.left+l:i.right-l,x=m<2?i.top+u:i.bottom-u,w=m===0||m===3?y-b:b-y,v=m<2?x-h:h-x;return w<=0||v<=0||(w/l)**2+(v/u)**2<=1}))}function Up(e,t,i,p){if(p<1)return;let o=Float32Array.from(e),d=new Float32Array(o.length),s=p*2+1;for(let r=0;r<o.length;r+=4)for(let b=0;b<3;b++)o[r+b]*=o[r+3]/255;for(let r=0;r<3;r++)for(let b of[!0,!1]){let h=b?t:i,l=b?i:t,u=(m,y,x)=>(b?m*t+y:y*t+m)*4+x;for(let m=0;m<l;m++)for(let y=0;y<4;y++){let x=0;for(let w=-p;w<=p;w++)x+=o[u(m,Math.max(0,Math.min(h-1,w)),y)];for(let w=0;w<h;w++)d[u(m,w,y)]=x/s,x+=o[u(m,Math.min(h-1,w+p+1),y)]-o[u(m,Math.max(0,w-p),y)]}o.set(d)}for(let r=0;r<o.length;r+=4){for(let b=0;b<3;b++)e[r+b]=o[r+3]?o[r+b]*255/o[r+3]:0;e[r+3]=o[r+3]}}var Ke="bgaming-ui",We=class extends HTMLElement{};function Bp(){customElements.get(Ke)||customElements.define(Ke,We)}function mt(e,t,i){Bp();let p=document.createElement(Ke);p.setAttribute("style",["position: fixed","display: block","left: 0","top: 0","width: 0","height: 0","margin: 0","padding: 0","border: 0","overflow: hidden","pointer-events: none",`z-index: ${t}`,"contain: layout style"].join("; "));let o=p.attachShadow({mode:"open"});return Ip(o,i),e.appendChild(p),{host:p,root:o}}function Ip(e,t){try{if("adoptedStyleSheets"in e&&typeof CSSStyleSheet<"u"&&"replaceSync"in CSSStyleSheet.prototype){let p=new CSSStyleSheet;p.replaceSync(t),e.adoptedStyleSheets=[p];return}}catch{}let i=document.createElement("style");i.textContent=t,e.appendChild(i)}function n(e,t=null,...i){let p=document.createElement(e);if(e==="button"&&p.setAttribute("data-ui-button",""),t)for(let[o,d]of Object.entries(t))d==null||d===!1||(o.startsWith("on")&&typeof d=="function"?p.addEventListener(o.slice(2).toLowerCase(),d):o==="class"?p.className=String(d):p.setAttribute(o,d===!0?"":String(d)));return ht(p,i),p}function ht(e,t){for(let i of t)Array.isArray(i)?ht(e,i):i!=null&&i!==!1&&e.append(i)}function z(e,t){e&&e.textContent!==t&&(e.textContent=t)}function D(e,t){e&&e.hidden===t&&(e.hidden=!t)}function G(e,t){e&&e.disabled!==t&&(e.disabled=t)}function ee(e,t){e&&e.getAttribute("src")!==t&&e.setAttribute("src",t)}function Q(e,t,i,p,o){let d=new Map;for(let r of Array.from(e.children)){let b=r.dataset.key;b!=null&&d.set(b,r)}let s=null;for(let r of t){let b=i(r),h=d.get(b);h?d.delete(b):(h=p(r),h.dataset.key=b),o(h,r);let l=s?s.nextElementSibling:e.firstElementChild;l!==h&&e.insertBefore(h,l),s=h}d.forEach(r=>r.remove())}function ft(e,t){return t?e.replace(/\{(\w+)\}/g,(i,p)=>p in t?String(t[p]):i):e}function Pe(e){let t=document.createElement("template");t.innerHTML=e;let i=document.createTreeWalker(t.content,NodeFilter.SHOW_ELEMENT),p=[];for(let o=i.nextNode();o;o=i.nextNode()){let d=o.tagName.toLowerCase();if(["script","iframe","object","embed","link","meta","base","form"].includes(d)){p.push(o);continue}for(let s of Array.from(o.attributes)){let r=s.name.toLowerCase(),b=s.value.trim().toLowerCase();(r.startsWith("on")||(r==="href"||r==="src"||r==="xlink:href")&&b.startsWith("javascript:"))&&o.removeAttribute(s.name)}}return p.forEach(o=>o.remove()),t.content}var yt={en:ke};function Ge(e,t={}){let i=yt[e]??yt[e.split("-")[0]]??{},p=o=>t[o]??i[o]??ke[o];return{locale:e,t:(o,d)=>ft(p(o)??o,d),has:o=>p(o)!==void 0,clock(o){let d=p("clockFormat")??"HH:mm",s=String(o.getHours()).padStart(2,"0"),r=String(o.getHours()%12||12),b=String(o.getMinutes()).padStart(2,"0"),h=o.getHours()<12?"AM":"PM";return d.replace("HH",s).replace("hh",r).replace("mm",b).replace("a",h)}}}var Hp=typeof document>"u"?null:document.currentScript,vt=Hp?.src||(typeof document>"u"?void 0:document.baseURI);function a(e){return vt?new URL(e,vt).href:e}var wt=a("assets/shared/0f92521b2feca61584233ca5.png");var kt=a("assets/shared/ba8d09f13ef64f2a6c75b16d.png");var St=a("assets/shared/f1427f9e8b95a1b3db6b7a3a.png");var zt=a("assets/shared/347d798611fa8789c8f04c1d.png");var Et=a("assets/shared/0e80b6e510f224d493410d95.png");var Ct=a("assets/shared/e15e464000835117d43928f8.png");var Lt=a("assets/shared/069a57c357547a8ad770e608.png");var _t=a("assets/shared/9610e08a57e9b9d66d0f306c.png");var Tt=a("assets/shared/5f080eec05c3a7c9aa75ecc2.png");var Rt=a("assets/shared/6096a26e29bbcbdd75b9aa36.png");var Pt=a("assets/shared/fc944aa77644eb168dded454.png");var Mt=a("assets/shared/9bb737b153a8d5de09048407.png");var At=a("assets/shared/762cb81b5c4f773bfe92cf25.png");var Ut=a("assets/shared/61dd748f8e2e2ca435a181a2.png");var Bt=a("assets/shared/286f31e727213edf94ca52a2.png");var It=a("assets/shared/ed1144bc9b828202c42e4270.png");var Ht=a("assets/shared/ae92484fbaa18a2ae4a78e6f.png");var Ot=a("assets/shared/ccee46050b1f035fd40f795c.png");var $t=a("assets/shared/ee8a5d920b62ea61e21abfd3.png");var Ft=a("assets/shared/19df6e3176a7602f4eb18cd1.png");var Nt=a("assets/shared/69ea68bc29d7488de99d18b0.png");var Vt=a("assets/shared/485665908ec8c2b2922729ca.png");var qt=a("assets/shared/37477a7a782f6142cd15f950.png");var Dt=a("assets/shared/4ab55a1c70602f5b9df3921a.png");var jt=a("assets/shared/b4e16e196641e7508011188f.png");var Kt={autoplay:wt,autoplayStop:kt,caret:St,cart:zt,cartOff:Et,check:Ct,chevronDown:Lt,chevronUp:_t,close:Tt,backspace:Rt,home:Pt,logo:Mt,menu:At,minus:Ut,muteOff:Bt,muteOn:It,plus:Ht,settings:Ot,spin:$t,tabAbout:Ft,tabHistory:Nt,tabPaytable:Vt,tabSettings:qt,quickSpin:Dt,quickSpinOn:jt};var Op={width:1920,height:1080},$p={width:1080,height:1920};function Ye(e,t,i){let p=t.getBoundingClientRect(),o=e==="desktop"?"desktop":p.width<p.height?"mobile-portrait":"mobile-landscape",d=o==="mobile-portrait"?{...$p,...i?.portrait}:{...Op,...i?.landscape},r=Math.min(p.width/d.width,p.height/d.height)||1,b=h=>{let l=Math.round(h);return l+l%2};return{kind:o,scale:r,width:b(p.width/r),height:b(p.height/r),rect:p}}var Fp=typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("zoom","1");function Wt(e,t,i){let p=e.style;p.left=`${i.rect.left}px`,p.top=`${i.rect.top}px`,p.width=`${i.rect.width}px`,p.height=`${i.rect.height}px`;let o=t.style;o.setProperty("--ui-scale",String(i.scale)),o.width=`${i.width}px`,o.height=`${i.height}px`,Fp?(o.setProperty("zoom",String(i.scale)),o.transform=""):(o.removeProperty("zoom"),o.transformOrigin="0 0",o.transform=`scale(${i.scale})`)}function Gt(e,t){let i={top:0,right:0,bottom:0,left:0};return e.querySelectorAll("[data-edge]").forEach(p=>{if(p.offsetParent===null&&getComputedStyle(p).position!=="fixed")return;let o=p.getBoundingClientRect();if(!(!o.width||!o.height))for(let d of(p.dataset.edge??"").split(" "))d==="top"&&(i.top=Math.max(i.top,o.bottom-t.top)),d==="bottom"&&(i.bottom=Math.max(i.bottom,t.bottom-o.top)),d==="left"&&(i.left=Math.max(i.left,o.right-t.left)),d==="right"&&(i.right=Math.max(i.right,t.right-o.left))}),{top:Math.round(i.top),right:Math.round(i.right),bottom:Math.round(i.bottom),left:Math.round(i.left)}}function Yt(e,t){let i=0,p=()=>{i||(i=requestAnimationFrame(()=>{i=0,t()}))},o=typeof ResizeObserver<"u"?new ResizeObserver(p):null;return o?.observe(e),window.addEventListener("resize",p),window.addEventListener("orientationchange",p),window.addEventListener("scroll",p,!0),()=>{o?.disconnect(),window.removeEventListener("resize",p),window.removeEventListener("orientationchange",p),window.removeEventListener("scroll",p,!0),i&&cancelAnimationFrame(i)}}function Xt(e,t){let i=e.ownerDocument,p=new AbortController,o={capture:!0,passive:!1,signal:p.signal},d=e.style.getPropertyValue("touch-action"),s=e.style.getPropertyPriority("touch-action");e.style.setProperty("touch-action","none",s);function r(m){return Array.from(m).some(({target:y})=>y instanceof Node&&(e.contains(y)||t.contains(y)||t.shadowRoot?.contains(y)))}let b=!1;function h(m){b=r(m.touches),m.type==="touchstart"&&m.touches.length>1&&b&&m.preventDefault()}function l(m){if(m.touches.length>1){(b||r(m.touches))&&m.preventDefault();return}let y=m.composedPath(),x=y.some(w=>w instanceof Element&&w.classList.contains("popup-panel"));(y.includes(e)||y.includes(t)&&!x)&&m.preventDefault()}function u(m){let y=m.composedPath();(b||y.includes(e)||y.includes(t))&&m.preventDefault()}return i.addEventListener("touchstart",h,o),i.addEventListener("touchend",h,o),i.addEventListener("touchcancel",h,o),i.addEventListener("touchmove",l,o),i.addEventListener("gesturestart",u,o),i.addEventListener("gesturechange",u,o),()=>{p.abort(),e.style.getPropertyValue("touch-action")==="none"&&e.style.getPropertyPriority("touch-action")===s&&e.style.setProperty("touch-action",d,s)}}var Np=new Set(["infoline","miniPaytable","modal"]);function Jt(e,t){let i={...e},p=new Set,o=[];for(let[d,s]of Object.entries(t)){if(!(d in e)){o.push(d);continue}let r=d,b=e[r],h;Np.has(r)||s===null||b===null||typeof s!="object"||Array.isArray(s)?h=s:h={...b,...s},Vp(b,h)||(i[r]=h,p.add(r))}return{state:i,changed:p,unknown:o}}function Vp(e,t){if(e===t)return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;let i=Object.keys(e),p=Object.keys(t);if(i.length!==p.length)return!1;for(let o of i){let d=e[o],s=t[o];if(d!==s)return!1}return!0}var Qt=["game","gameInfo","balance","bet","totalCost","infoline","spin","skip","autoplay","quickSpin","gamble","menu","bonus","sound","input","popup","autoplaySetup","betList","buyBonus","paytable","miniPaytable","menuContent","settings","realityCheck","freeRounds","modal"];var qp={cyrillic:"U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",latin:"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","latin-ext":"U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF"},Zt=new WeakSet;function ei(){if(typeof FontFace<"u"&&!Zt.has(document)){Zt.add(document);for(let[e,t]of Object.entries(qp))for(let i of["400","500","600","700"]){let p=a(`assets/fonts/IBMPlexSans_${i}_${e}.woff2`),o=new FontFace("BGamingUI-Plex",`url("${p}")`,{weight:i,unicodeRange:t});document.fonts.add(o)}}return"'BGamingUI-Plex', sans-serif"}var Xe={"glass-dark":{glass:{background:"rgba(0, 0, 0, 0.4)",hover:"rgba(0, 0, 0, 0.5)",active:"rgba(0, 0, 0, 0.6)",soft:"rgba(0, 0, 0, 0.28)",blur:16},ring:{color:"rgba(255, 255, 255, 0.1)",width:2},text:{primary:"#ffffff",secondary:"rgba(255, 255, 255, 0.6)"},accent:"#ffcc29",font:{family:"'IBM Plex Sans', system-ui, sans-serif",url:null},spin:{background:"rgba(0, 0, 0, 0.4)",hover:"rgba(0, 0, 0, 0.5)",disabled:"rgba(0, 0, 0, 0.3)",bonus:"#ff9900",chance:"#ffcc29",icon:null},bonus:{idle:"rgb(255, 204, 41)",bought:"#ffcc29",chance:"#ffcc29",icon:null},infoline:{default:"#ffffff",win:"#ffffff",bonus:"#ff9900",chance:"#ffcc29"},autoplay:{on:"rgba(0, 0, 0, 0.6)",icon:null},quickSpin:{on:"rgba(0, 0, 0, 0.6)",icon:null},menu:{icon:null},popupButton:{primary:"rgb(255, 204, 41)",secondary:"rgba(255, 255, 255, 0.12)"},fader:"rgba(0, 0, 0, 0.8)"}};function pi(e){let t=typeof e=="string"?{contract:1,preset:e}:e,i=[],p=Xe[t.preset];p||i.push(`preset: unknown "${t.preset}", using glass-dark`);let o=p??Xe["glass-dark"],d=structuredClone(o);for(let[s,r]of Object.entries(t.tokens??{})){if(!(s in o)){i.push(`${s}: unknown token group`);continue}let b=o[s];if(typeof b!="object"||b===null){ti(s,b,r,i)&&(d[s]=r);continue}if(typeof r!="object"||r===null){i.push(`${s}: expected object`);continue}let h=d[s];for(let[l,u]of Object.entries(r)){if(!(l in b)){i.push(`${s}.${l}: unknown token`);continue}ti(`${s}.${l}`,b[l],u,i)&&(h[l]=u)}}return{name:typeof e=="string"?e:t.preset,tokens:d,errors:i}}var Dp={"glass.blur":[0,40],"ring.width":[0,6]};function ti(e,t,i,p){if(e.endsWith(".icon")||e==="font.url")return i===null||typeof i=="string"&&/^https:\/\//.test(i)?!0:(p.push(`${e}: only https: URL or null`),!1);if(typeof t=="number"){let[d,s]=Dp[e]??[0,1e3];return typeof i=="number"&&i>=d&&i<=s?!0:(p.push(`${e}: number in [${d}, ${s}] expected`),!1)}return e==="font.family"?typeof i=="string"&&i.length<200&&!/[;{}<>]/.test(i)?!0:(p.push(`${e}: invalid font-family`),!1):typeof i=="string"&&CSS.supports("color",i)?!0:(p.push(`${e}: CSS color expected`),!1)}function ai(e){let t={glass:e.glass.background,"glass-hover":e.glass.hover,"glass-active":e.glass.active,"glass-soft":e.glass.soft,blur:`${e.glass.blur}px`,ring:`0 0 0 ${e.ring.width}px ${e.ring.color}`,"ring-color":e.ring.color,text:e.text.primary,"text-secondary":e.text.secondary,accent:e.accent,font:e.font.family,"spin-bg":e.spin.background,"spin-hover":e.spin.hover,"spin-disabled":e.spin.disabled,"spin-bonus":e.spin.bonus,"spin-chance":e.spin.chance,"bonus-idle":e.bonus.idle,"bonus-bought":e.bonus.bought,"bonus-chance":e.bonus.chance,"info-default":e.infoline.default,"info-win":e.infoline.win,"info-bonus":e.infoline.bonus,"info-chance":e.infoline.chance,"auto-on":e.autoplay.on,"qs-on":e.quickSpin.on,"btn-primary":e.popupButton.primary,"btn-secondary":e.popupButton.secondary,fader:e.fader};return Object.entries(t).map(([i,p])=>`--bgui-${i}: ${p};`).join(" ")}var ii=new Set;function oi(e){if(!e.font.url)return e.font.family===Xe["glass-dark"].font.family?ei():e.font.family;let t=`BGamingUI-${jp(e.font.url)}`;if(!ii.has(t)&&typeof FontFace<"u"){ii.add(t);let i=new FontFace(t,`url(${JSON.stringify(e.font.url)})`);document.fonts.add(i),i.load().catch(p=>console.warn("[bgaming-ui] font load failed",p))}return`'${t}', ${e.font.family}`}function jp(e){let t=0;for(let i=0;i<e.length;i++)t=Math.imul(31,t)+e.charCodeAt(i)|0;return(t>>>0).toString(36)}function ni(e){let t={};return e.spin.icon&&(t.spin=e.spin.icon),e.bonus.icon&&(t.bonus=e.bonus.icon),e.autoplay.icon&&(t.autoplay=e.autoplay.icon),e.quickSpin.icon&&(t.quickSpin=e.quickSpin.icon),e.menu.icon&&(t.menu=e.menu.icon),t}function si(e){for(let t of e.querySelectorAll(".icon-btn .bg, .middle-bg, .bet-panel-bg, .bet-step-bg")){let i=t.cloneNode(!1);i.classList.add("glass-backdrop"),i.setAttribute("aria-hidden","true"),t.after(i)}}var Me=a("assets/shared/49901bc9bc98bb9fa4ba178b.png");var Ae=a("assets/mobile/b435d86a6d6019071a93d039.png");function Kp(e,t,i,p,o,d){let s=[0,o,i-o,i],r=[0,Math.min(o,Math.floor(p/2)),Math.max(p-o,Math.ceil(p/2)),p],b=[0,d,t.naturalWidth-d,t.naturalWidth],h=[0,d,t.naturalHeight-d,t.naturalHeight];e.clearRect(0,0,i,p);for(let l=0;l<3;l++)for(let u=0;u<3;u++){let m=s[u+1]-s[u],y=r[l+1]-r[l];m>0&&y>0&&e.drawImage(t,b[u],h[l],b[u+1]-b[u],h[l+1]-h[l],s[u],r[l],m,y)}}function ri(e,t){let i=document.createElement("canvas");i.className="panel-paint",i.setAttribute("aria-hidden","true");let p,o,d=!1,s="";function r(){if(d)return;let h=e.getBoundingClientRect();if(!h.width||!h.height)return;let l=t(),u=l?o:p;if(u||(u=new Image,l?o=u:p=u,u.onload=r,u.src=l?Ae:Me),!u.naturalWidth)return;let m=window.devicePixelRatio||1,y=Math.ceil(h.width*m),x=Math.ceil(h.height*m),w=`${u.src}:${y}:${x}`;if(w===s)return;let v=i.getContext("2d");if(!v)return;i.width=y,i.height=x;let E=Math.min(Math.floor(y/2),Math.floor(x/2));Kp(v,u,y,x,E,t()?74:45),s=w,e.append(i),e.classList.add("has-panel-paint")}let b=new ResizeObserver(r);return b.observe(e),{update:r,destroy(){d=!0,b.disconnect(),p&&(p.onload=null),o&&(o.onload=null),i.remove(),e.classList.remove("has-panel-paint")}}}function bi(e,t){let i=null,p=()=>{i!==null&&(i=null,t(!1))},o=r=>{r.button!==0||e.disabled||i!==null||(i=r.pointerId,e.setPointerCapture(r.pointerId),t(!0))},d=r=>{i===r.pointerId&&p()},s=()=>{document.hidden&&p()};return e.addEventListener("pointerdown",o),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("lostpointercapture",d),window.addEventListener("blur",p),document.addEventListener("visibilitychange",s),{update(){(e.disabled||!e.isConnected)&&p()},destroy(){p(),e.removeEventListener("pointerdown",o),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("lostpointercapture",d),window.removeEventListener("blur",p),document.removeEventListener("visibilitychange",s)}}}var Wp=0;function di(){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");t.setAttribute("class","spin-tint"),t.setAttribute("width","0"),t.setAttribute("height","0"),t.setAttribute("aria-hidden","true"),t.setAttribute("focusable","false");let i=document.createElementNS(e,"filter");i.id=`bgui-spin-tint-${++Wp}`,i.setAttribute("color-interpolation-filters","sRGB");let p=document.createElementNS(e,"feFlood");p.style.setProperty("flood-color","var(--spin-icon-color)");let o=document.createElementNS(e,"feComposite");return o.setAttribute("in2","SourceAlpha"),o.setAttribute("operator","in"),i.append(p,o),t.append(i),{el:t,url:`url("#${i.id}")`}}var li={context:"bar"};function ci(e){let t={...li,source:"pointer"},i=(c,F)=>e.i18n().t(c,F),p=n("img",{class:"logo",alt:"",src:e.icon("logo"),"data-edge":"top left"}),o=n("img",{alt:"",src:e.icon("muteOn"),hidden:!0}),d=n("img",{alt:"",src:e.icon("muteOff")}),s=n("button",{type:"button",class:"mute","data-edge":"top",onclick:()=>e.command({type:"sound"},t)},o,d),r=n("div",{class:"time","data-edge":"top"}),b=n("div",{class:"game-name"}),h=n("div",{class:"top-right"},s,r,b),l=n("span"),u=n("span"),m=n("span"),y=n("div",{class:"game-info","data-edge":"top"},l,u,m),x=n("img",{class:"fg",alt:""}),w=n("button",{type:"button",class:"icon-btn menu-btn","data-edge":"bottom left",onclick:()=>e.command({type:"menu"},t)},n("span",{class:"bg"}),x),v=n("div",{class:"label"}),E=n("span",{class:"value-amount"}),L=n("span",{class:"value-currency"}),T=n("div",{class:"balance","data-edge":"bottom"},v,n("div",{class:"value"},E,L)),I=n("span",{class:"label"}),P=n("span",{class:"value"}),S=c=>n("span",{class:`total-cost total-cost--${c}`},n("span",{class:"total-cost-label"}),n("span",{class:"total-cost-value"})),g=S("bet"),k=n("button",{type:"button",class:"bet-panel",onclick:()=>e.command({type:"betSelect"},t)},n("span",{class:"bet-panel-bg"}),n("span",{class:"bet-caret"}),I,P,g),_=n("button",{type:"button",class:"bet-step bet-plus",onclick:()=>e.command({type:"betIncrease"},t)},n("span",{class:"bet-step-bg"}),n("img",{class:"bet-step-icon",alt:"",src:e.icon("caret")})),R=n("button",{type:"button",class:"bet-step bet-minus",onclick:()=>e.command({type:"betDecrease"},t)},n("span",{class:"bet-step-bg"}),n("img",{class:"bet-step-icon",alt:"",src:e.icon("caret")})),U=n("div",{class:"bet-block","data-edge":"bottom"},R,k,_),M=n("div",{class:"info-primary"}),N=n("div",{class:"info-secondary"}),V=S("infoline"),B=c=>n("div",{class:`mode-line mode-${c}`},n("span",{class:"mode-label"}),n("span",{class:"mode-amount"})),q=B("total"),J=B("win"),X=n("div",{class:"mode-wins"},q,J),j=n("div",{class:"mode-counter"},n("span",{class:"mode-label"}),n("span",{class:"mode-amount"})),Y=n("div",{class:"infoline","data-edge":"bottom"},V,M,N,X,j),ae=n("div",{class:"middle","data-edge":"bottom"},n("div",{class:"middle-bg"}),T,U,Y),te=S("footer"),$=n("div",{class:"footer-name"}),_e=n("div",{class:"footer","data-edge":"bottom"},te,$),ye=n("img",{class:"fg",alt:""}),ve=di();ye.style.setProperty("--spin-tint",ve.url);let ie=n("button",{type:"button",class:"icon-btn spin-btn"},n("span",{class:"bg"}),ye,ve.el),ge=n("div",{class:"spin-wrap","data-edge":"bottom right"},ie),Fe=n("img",{class:"fg",alt:""}),C=n("button",{type:"button",class:"icon-btn bonus-btn",onclick:()=>e.command({type:"bonus"},t)},n("span",{class:"bg"}),Fe),A=n("img",{class:"fg",alt:""}),O=n("span",{class:"auto-count"}),K=!1,W=n("button",{type:"button",class:"icon-btn auto-btn",onclick:()=>e.command({type:"autoplay"},t)},n("span",{class:"bg"}),A,O),Te=n("img",{class:"fg",alt:""}),le=n("button",{type:"button",class:"icon-btn qs-btn",onclick:()=>e.command({type:"quickSpin"},t)},n("span",{class:"bg"}),Te),_p=n("div",{class:"spin-controls","data-edge":"right"},le,W,C),Ne=()=>W.classList.remove("is-fresh-on");W.addEventListener("pointerenter",Ne),W.addEventListener("pointerleave",Ne);let at=n("span",{class:"pill-label"}),ot=n("span",{class:"pill-label"}),nt=n("button",{type:"button",class:"pill-btn gamble-btn",onclick:()=>e.command({type:"gamble"},t)},at),Ve=n("button",{type:"button",class:"pill-btn collect-btn",onclick:()=>e.command({type:"collect"},t)},ot),qe=n("div",{class:"gamble-wrap","data-edge":"bottom"},nt,Ve),st=n("button",{type:"button",class:"skip-zone",tabindex:-1,"aria-hidden":"true",onclick:()=>e.command({type:"skip"},{...li,source:"screen"})}),oe=n("div",{class:"bar"},st,n("div",{class:"top"},p,h),y,w,ae,_e,qe,_p,ge);oe.addEventListener("click",c=>{let F=c.target.closest("button");c.detail>0&&F&&!F.matches(":focus-visible")&&F.blur()}),si(oe);let rt=ri(ae.querySelector(".middle-bg"),()=>e.layout()==="mobile-landscape"),bt=bi(ie,c=>e.command({type:"spinHold",pressed:c},t));ie.addEventListener("click",()=>{e.command({type:"spin",mode:e.state().spin.inProgress?"skip":"spin"},t)});let De=()=>z(r,e.i18n().clock(new Date));De();let Tp=window.setInterval(De,1e3);function Rp(c){let F=c.kind==="freeSpins"||c.kind==="freeRounds",Re=c.kind==="main"&&!!(c.totalWin||c.lastWin),ne=F||Re;oe.dataset.mode=c.kind,oe.classList.toggle("has-mode-infoline",ne),D(X,ne),D(j,F);let we=e.layout()==="mobile-portrait"?oe:Y;if(j.parentElement!==we&&we.append(j),F&&(z(j.querySelector(".mode-label"),i(c.kind==="freeSpins"?"freeSpinsLabel":"freeRoundsLabel")),z(j.querySelector(".mode-amount"),c.kind==="freeRounds"&&!c.performed?String(c.total):`${c.performed}/${c.total}`),j.dataset.tone=c.kind==="freeSpins"?c.tone??"default":"default",j.dataset.initial=String(c.performed===0)),ne&&(c.kind==="main"||c.kind==="freeSpins"||c.kind==="freeRounds")){let pe=e.state().bet.currency,be=xe=>xe?.endsWith(` ${pe}`)?xe.slice(0,-pe.length-1):xe??"",se=c.kind==="main"?c.lastWin:c.win;X.classList.toggle("has-two-wins",!!c.totalWin&&!!se);for(let[xe,Pp,lt]of[[q,"totalWin",c.totalWin],[J,c.kind==="main"?"lastWin":"win",se]])D(xe,F||!!lt),z(xe.querySelector(".mode-label"),`${i(Pp)}, ${pe}:`),z(xe.querySelector(".mode-amount"),` ${be(lt)}`)}let re="",ce="",me="default";switch(c.kind){case"text":re=c.text;break;case"main":if(c.totalWin&&(re=`${i("totalWin")}: ${c.totalWin}`,me="win"),c.lastWin){let pe=`${i("lastWin")}: ${c.lastWin}`;re?ce=pe:re=pe,me="win"}c.linePay&&(ce=ce||`${i("linePay")}: ${c.linePay}`);break;case"freeSpins":case"freeRounds":break;case"respins":re=i("respinsLeft",{left:c.left}),me="bonus";break}z(M,re),z(N,ce),D(N,!!ce),Y.dataset.kind=c.kind,Y.dataset.tone=me,D(M,!ne),ne&&D(N,!1)}function dt(c){let F=e.i18n();oe.classList.toggle("has-mini-paytable",c.popup.main==="miniPaytable"&&!!c.miniPaytable),D(p,c.game.logoVisible),z(b,c.game.nameVisible?c.game.name:""),D(b,c.game.nameVisible),z($,c.game.nameVisible?c.game.name:""),z(l,c.gameInfo.maxMultiplier!=null?F.t("maxWin",{value:c.gameInfo.maxMultiplier}):""),z(u,c.gameInfo.rtp!=null?F.t("rtp",{value:c.gameInfo.rtp}):""),z(m,c.gameInfo.maxWinFrequency!=null?F.t("maxWinFreq",{value:c.gameInfo.maxWinFrequency}):"");let Re=c.gameInfo.visible&&[l,u,m].some(se=>!!se.textContent);D(y,Re),oe.classList.toggle("has-game-info",Re),D(o,c.sound.muted),D(d,!c.sound.muted),s.setAttribute("aria-pressed",String(c.sound.muted)),s.setAttribute("aria-label",F.t(c.sound.muted?"aria.unmute":"aria.mute")),ee(x,e.icon("menu")),G(w,!c.menu.enabled),w.setAttribute("aria-label",F.t("aria.menu")),z(v,`${F.t("balance")}${e.layout()!=="mobile-portrait"&&c.balance.currency?`, ${c.balance.currency}`:""}`),z(E,c.balance.amount||"\u2014"),z(L,e.layout()==="mobile-portrait"&&c.balance.currency?` ${c.balance.currency}`:""),z(I,`${F.t("totalBet")}${c.bet.currency?`, ${c.bet.currency}`:""}`),z(P,c.bet.amount?c.bet.amount:"\u2014"),G(k,!c.bet.canSelect),k.setAttribute("aria-label",F.t("aria.betSelect")),G(_,!c.bet.canIncrease),G(R,!c.bet.canDecrease),_.setAttribute("aria-label",F.t("aria.betIncrease")),R.setAttribute("aria-label",F.t("aria.betDecrease")),U.classList.toggle("is-locked",c.bet.locked);let ne=c.bet.currency?` ${c.bet.currency}`:"",we=!!ne&&c.totalCost.text.endsWith(ne),re=we?c.totalCost.text.slice(0,-ne.length):c.totalCost.text;for(let se of[g,V,te])D(se,c.totalCost.visible&&!!c.totalCost.text),z(se.querySelector(".total-cost-label"),`${F.t("totalCost")}${we?`, ${c.bet.currency}`:""}`),z(se.querySelector(".total-cost-value"),` ${re}`),se.dataset.tone=c.totalCost.tone;Y.classList.toggle("has-total-cost",c.totalCost.visible),oe.classList.toggle("has-total-cost",c.totalCost.visible),Rp(c.infoline),D(ge,c.spin.visible);let ce=!!c.popup.system&&(c.popup.system!=="modal"||c.modal?.blocking!==!1),me=e.layout()==="desktop"&&(!!c.popup.main||ce);G(ie,me||!c.spin.enabled),bt.update(),ie.classList.toggle("is-active",c.spin.inProgress),ie.classList.toggle("is-selected",c.spin.selected??!1),ie.dataset.tone=c.spin.tone,ie.setAttribute("aria-label",F.t(c.spin.inProgress?"aria.skip":"aria.spin")),ee(ye,e.icon("spin")),st.classList.toggle("is-on",c.skip.enabled);let pe=c.autoplay.left,be=c.autoplay.running;be&&!K&&W.classList.add("is-fresh-on"),be||Ne(),K=be,D(W,c.autoplay.visible),G(W,!c.autoplay.enabled),W.classList.toggle("is-on",be),W.setAttribute("aria-pressed",String(be)),z(O,be&&pe!==null?pe==="infinite"?"\u221E":String(pe):""),ee(A,e.icon(c.autoplay.running?"autoplayStop":"autoplay")),W.setAttribute("aria-label",F.t("aria.autoplay")),D(le,c.quickSpin.visible),G(le,c.quickSpin.enabled===!1),le.classList.toggle("is-on",c.quickSpin.on),ee(Te,e.icon(c.quickSpin.on?"quickSpinOn":"quickSpin")),le.setAttribute("aria-pressed",String(c.quickSpin.on)),le.setAttribute("aria-label",F.t("aria.quickSpin")),D(C,c.bonus.visible&&(c.bonus.buyAvailable||c.bonus.chanceAvailable)),G(C,!c.bonus.enabled),C.dataset.mode=c.bonus.mode,C.classList.toggle("is-selected",c.bonus.mode==="chance"),ee(Fe,e.icon(c.bonus.mode==="chance"?"bonusOff":"bonus")),C.setAttribute("aria-label",F.t("aria.bonus")),D(nt,c.gamble.gambleVisible),D(Ve,c.gamble.collectVisible),G(Ve,!c.gamble.collectEnabled),z(at,F.t("gamble")),z(ot,F.t("collect")),D(qe,c.gamble.gambleVisible||c.gamble.collectVisible)}return{el:oe,update:c=>dt(c),onLayout(c){dt(e.state()),w.dataset.edge=c==="mobile-landscape"?"right":"bottom left",ge.dataset.edge=c==="desktop"?"bottom right":c==="mobile-landscape"?"right":"bottom",W.dataset.edge=c==="mobile-portrait"?"bottom left":"right",le.dataset.edge=C.dataset.edge=c==="mobile-portrait"?"bottom right":"right",qe.dataset.edge=c==="mobile-landscape"?"right":"bottom",y.dataset.edge=c==="mobile-landscape"?"right":c==="mobile-portrait"?"bottom":"top",De(),rt.update()},destroy(){bt.destroy(),window.clearInterval(Tp),rt.destroy()}}}function ui(e,t,i={}){let p=xi(i.clickSound??a("assets/click.mp3")),o=xi(i.hoverSound??(i.clickSound===!1?!1:a("assets/hover.mp3"))),d=[p,o],s=new Set,r=new Set,b=null,h=!1;function l(){let g=t();return g.sound.muted||!g.settings.soundFx.on?0:Math.max(0,Math.min(1,g.settings.volume.value))}function u(g){g.setAttribute("data-ui-pressed",""),r.add(g)}function m(g){g.removeAttribute("data-ui-pressed"),r.delete(g)}function y(){r.forEach(m),s.forEach(g=>g.removeAttribute("data-ui-hovered")),s.clear(),b=null}function x(g){let k=l();!g||k<=0||(g.volume=k,g.currentTime=0,g.play().catch(()=>{}))}function w(g){let k=g.target,_=k instanceof Element?k.closest("button[data-ui-button]"):null;return _&&!_.disabled&&!_.classList.contains("skip-zone")?_:null}function v(g){let k=w(g);!k||g.button!==0||!g.isPrimary||(b&&m(b.button),b={id:g.pointerId,button:k},u(k))}function E(g){b?.id===g.pointerId&&(m(b.button),b=null)}function L(g){let k=w(g);!k||g.pointerType==="touch"||s.has(k)||(k.setAttribute("data-ui-hovered",""),s.add(k),x(o))}function T(g){let k=w(g);!k||g.relatedTarget instanceof Node&&k.contains(g.relatedTarget)||(k.removeAttribute("data-ui-hovered"),s.delete(k),b?.button===k&&(m(k),b=null))}function I(g){if(g.code!=="Space"&&g.code!=="Enter")return;let k=w(g);k&&u(k)}function P(g){(g.code==="Space"||g.code==="Enter")&&r.forEach(m)}function S(g){w(g)&&x(p)}return e.addEventListener("pointerdown",v,!0),e.addEventListener("pointerover",L,!0),e.addEventListener("pointerout",T,!0),e.addEventListener("keydown",I,!0),e.addEventListener("click",S,!0),window.addEventListener("pointerup",E,!0),window.addEventListener("pointercancel",E,!0),window.addEventListener("keyup",P,!0),window.addEventListener("blur",y),{update(){for(let k of r)(k.disabled||!k.isConnected)&&m(k);for(let k of s)!k.disabled&&k.isConnected||(k.removeAttribute("data-ui-hovered"),s.delete(k));let g=l();for(let k of d)k&&(k.volume=g,g===0&&k.pause())},activate(g){h||!g||g.disabled||(u(g),x(p))},destroy(){h=!0,e.removeEventListener("pointerdown",v,{capture:!0}),e.removeEventListener("pointerover",L,{capture:!0}),e.removeEventListener("pointerout",T,{capture:!0}),e.removeEventListener("keydown",I,{capture:!0}),e.removeEventListener("click",S,{capture:!0}),window.removeEventListener("pointerup",E,{capture:!0}),window.removeEventListener("pointercancel",E,{capture:!0}),window.removeEventListener("keyup",P,{capture:!0}),window.removeEventListener("blur",y),y();for(let g of d)g&&(g.pause(),g.removeAttribute("src"),g.load())}}}function xi(e){if(e===!1)return null;let t=new Audio(e);return t.preload="auto",t}var gi=[{selector:".l-desktop .count-btn",paths:["assets/desktop/d39ec6fa7f798202265f5d9d.png","assets/desktop/d7ce4028db036ebd9e0eb586.png","assets/desktop/d7f827e9c3557e5146667585.png","assets/desktop/f9727e883385bae89ed223f3.png"]},{selector:".l-desktop .bet-option",paths:["assets/desktop/2afdb233c43edfdc58722644.png","assets/desktop/b8b9315fcc4f4d9e5d9ffd5f.png"]},{selector:".l-desktop .popup--modal .secondary-btn",paths:["assets/desktop/6df625bfc0e844451b7bd7bd.png","assets/desktop/4cccd2b641c184fc95c3ceda.png","assets/desktop/32e7a8db69bf6f4da31f45ad.png","assets/desktop/8e2550e3c30b8e2d8dc99aaf.png"]},{selector:".l-desktop .popup--modal .primary-btn",paths:["assets/desktop/32e7a8db69bf6f4da31f45ad.png","assets/desktop/8e2550e3c30b8e2d8dc99aaf.png"]},{selector:".l-desktop .popup--logout .primary-btn",paths:["assets/shared/dfb56081e829319263d52a43.png","assets/shared/78697dd5b0899f5126bacf6e.png","assets/shared/fb967c56901ffddb7fcfe3bd.png","assets/shared/5ca3d8e337536e2166e02d36.png"]},{selector:".l-desktop .rc-history",paths:["assets/shared/fb967c56901ffddb7fcfe3bd.png","assets/desktop/6b791c63c02170b86f6825f6.png"]},{selector:".l-desktop .rc-leave",paths:["assets/shared/fb967c56901ffddb7fcfe3bd.png","assets/desktop/6b791c63c02170b86f6825f6.png"]},{selector:".l-desktop .rc-continue",paths:["assets/desktop/7d82c63d79871ffabbddee53.png","assets/shared/dfb56081e829319263d52a43.png"]},{selector:'.l-desktop .bb-card[data-kind="buy"] .bb-action',paths:["assets/desktop/11d75d3e9f89f72b5e76c4b4.png"]},{selector:'.l-desktop .bb-card[data-kind="chance"] .bb-action',paths:["assets/desktop/ef86d6438a7a726f28242f74.png"]},{selector:".l-desktop .popup-close",paths:["assets/desktop/454457aac9b2f3812caf4c6d.png","assets/shared/15cdb283146bfcd250f6fade.png","assets/desktop/98d6f556e6561248dd5f8e77.png","assets/desktop/c58c0fc7cac85e62bf5617bb.png"]},{selector:".l-desktop .menu-home",paths:["assets/desktop/5ff143d7f999247cee242fc5.png","assets/desktop/94f59edbf8ad3ddd9fef475b.png","assets/desktop/0583a062394c73a6422e3e04.png"]},{selector:".l-desktop .check-row",paths:["assets/shared/bd918eacc2d513d9bd08e9a2.png","assets/desktop/9bc9d44f9ea86d4de0ce83d9.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .count-btn",paths:["assets/mobile/ecf3be4e1b11ad4f3b2e5c81.png","assets/mobile/b3a80cafa0c15a130c9e5d70.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .bet-option",paths:["assets/mobile/9c9910178bf12cd63f7d4243.png","assets/mobile/3a7ac10f8bb8b7e080109bbc.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn",paths:["assets/mobile/098d0176722ffd71d33b1a46.png","assets/mobile/2d068b731833534ff1148e86.png","assets/mobile/7b11393ec922f2f37b1daa65.png","assets/mobile/0d59f7440a0251e6c13d4a1f.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .primary-btn",paths:["assets/mobile/7b11393ec922f2f37b1daa65.png","assets/mobile/0d59f7440a0251e6c13d4a1f.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn",paths:["assets/shared/dfb56081e829319263d52a43.png","assets/shared/78697dd5b0899f5126bacf6e.png","assets/shared/fb967c56901ffddb7fcfe3bd.png","assets/shared/5ca3d8e337536e2166e02d36.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .rc-history",paths:["assets/mobile/c8611f7e58a87f206ac9eef1.png","assets/mobile/1e9ae91985f61f6a23be0191.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave",paths:["assets/mobile/c8611f7e58a87f206ac9eef1.png","assets/mobile/1e9ae91985f61f6a23be0191.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue",paths:["assets/mobile/429d7d1d6ed4d086a54199c6.png","assets/mobile/e87243c900d907a24ce486e2.png"]},{selector:':is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action',paths:["assets/mobile/36009347534b9abe38fcd8a6.png"]},{selector:':is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action',paths:["assets/mobile/9934fc6203ae2f2b10633410.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .popup-close",paths:["assets/mobile/3f61e892ec549770a2222e01.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .menu-home",paths:["assets/mobile/ce4f0999ba97f8355e2d07ca.png","assets/mobile/aa06090a784ddc80bda11331.png","assets/mobile/e312361887d4a6ed3fe520d3.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .check-row",paths:["assets/mobile/46730e7a819de39b1049724d.png","assets/mobile/d9f9b9e78e920249f52c5c72.png"]},{selector:".l-desktop .popup--freeRounds .primary-btn",paths:["assets/shared/dfb56081e829319263d52a43.png","assets/shared/5ca3d8e337536e2166e02d36.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .popup--freeRounds .primary-btn",paths:["assets/mobile/14cc29626eeaaba5213b06c1.png","assets/mobile/30f8d561f2eec60fa8d935e3.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key",paths:["assets/mobile/6e56554896ca810f948070dc.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done",paths:["assets/mobile/78ea2a19b3d19d2cc0114212.png"]},{selector:'.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action',paths:["assets/mobile/f49019048e1de6f4a11b2e8e.png"]},{selector:'.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action',paths:["assets/mobile/c693d3b65efe47174d0a6e30.png"]},{selector:'.l-desktop .menu-tab[data-tab="paytable"]',paths:["assets/desktop/a4a170a4da19e702b2b8fd31.png","assets/desktop/5c28082ab0be66b67eeb4ab9.png"]},{selector:':is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]',paths:["assets/mobile/a94f020f764531d6609d3ce2.png","assets/mobile/ea35ecdd076f55a07e923011.png"]},{selector:'.l-desktop .menu-tab[data-tab="about"]',paths:["assets/desktop/2090f3d7f447c65162f64317.png","assets/desktop/70b30eb78820c9450e6c25dc.png"]},{selector:':is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]',paths:["assets/mobile/622bb6afcc5292a0ff778ac5.png","assets/mobile/4097458ee576255fbeea8e0e.png"]},{selector:'.l-desktop .menu-tab[data-tab="settings"]',paths:["assets/desktop/b49262321f2bbdf95b145118.png","assets/desktop/133b65c0bac2d28210f93966.png"]},{selector:':is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]',paths:["assets/mobile/42154ed7cdae1128f0f3a1eb.png","assets/mobile/3a2b67bb0f722c831b9ca45c.png"]},{selector:'.l-desktop .menu-tab[data-tab="history"]',paths:["assets/desktop/01198f47e44aa073b80a7522.png","assets/desktop/f447901657519b8b648670fc.png"]},{selector:':is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]',paths:["assets/mobile/70dea6cdbc523c7bfc533803.png"]},{selector:".l-desktop .bb-bet .round-btn:last-child",paths:["assets/desktop/24c7f2d23af5096d302f741f.png"]},{selector:".l-desktop .bb-bet .round-btn:first-child",paths:["assets/desktop/30edcba61a36d127f54de8e8.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child",paths:["assets/mobile/79ab8e0d18e5b63e650efbf9.png"]},{selector:":is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child",paths:["assets/mobile/79ab8e0d18e5b63e650efbf9.png"]},{selector:".l-mobile-landscape .bb-bet .round-btn:first-child",paths:["assets/mobile/bf14dc46c6085bb38de2a137.png"]},{selector:".l-mobile-landscape .bb-bet .round-btn:last-child",paths:["assets/mobile/bf14dc46c6085bb38de2a137.png"]},{selector:".l-mobile-portrait .bet-panel",paths:["assets/mobile/dc58e054fad44001037d7996.png"]},{selector:".l-mobile-landscape .bet-panel",paths:["assets/mobile/dc58e054fad44001037d7996.png"]},{selector:".l-mobile-portrait .popup--freeRounds .primary-btn",paths:["assets/mobile/beb8399a3f2cd4ef8585240a.png","assets/mobile/b2e2a63f9f2939ec954a2aac.png"]},{selector:".l-mobile-landscape .popup--modal .secondary-btn",paths:["assets/mobile/a29a4b20d0a238070e4ff461.png","assets/mobile/91142c40d8c7ca6d034ec760.png","assets/mobile/14cc29626eeaaba5213b06c1.png","assets/mobile/30f8d561f2eec60fa8d935e3.png"]},{selector:".l-mobile-landscape .popup--modal .primary-btn",paths:["assets/mobile/14cc29626eeaaba5213b06c1.png","assets/mobile/30f8d561f2eec60fa8d935e3.png"]},{selector:".l-mobile-portrait .rc-history",paths:["assets/mobile/fd93eef734e8ce758c17ca97.png","assets/mobile/55b952dd85602fb37ff049a4.png"]},{selector:".l-mobile-portrait .rc-leave",paths:["assets/mobile/fd93eef734e8ce758c17ca97.png","assets/mobile/55b952dd85602fb37ff049a4.png"]},{selector:".l-mobile-portrait .rc-continue",paths:["assets/mobile/9972e22587f8a87d710584ef.png","assets/mobile/beb8399a3f2cd4ef8585240a.png"]}],mi=[{path:"assets/shared/4c6d4ff4bd2c52def02617fd.png",platform:"shared"},{path:"assets/shared/8057edab77cca3ac12a52ac5.png",platform:"shared"},{path:"assets/mobile/eb42cfde03c0b41ad28039c1.png",platform:"mobile"},{path:"assets/mobile/ac4924c1b93dbf83f4f92a84.png",platform:"mobile"},{path:"assets/shared/bd918eacc2d513d9bd08e9a2.png",platform:"shared"},{path:"assets/shared/0783d8389a3208160e8e17fb.png",platform:"shared"},{path:"assets/shared/49901bc9bc98bb9fa4ba178b.png",platform:"shared"},{path:"assets/shared/15cdb283146bfcd250f6fade.png",platform:"shared"},{path:"assets/desktop/fd8d8e6dc5731868a20d17db.png",platform:"desktop"},{path:"assets/mobile/b7b1ffa082ce2082d445bb77.png",platform:"mobile"},{path:"assets/desktop/c63e0c9f24532b77ba1e347a.png",platform:"desktop"},{path:"assets/shared/827c87e1101af267cd003e38.png",platform:"shared"},{path:"assets/shared/1dcb442a5e3c248dc302f1c4.png",platform:"shared"},{path:"assets/mobile/47f3a2f77269f5fcedf1777a.png",platform:"mobile"},{path:"assets/mobile/6bebe41e9ab3681a1472d809.png",platform:"mobile"},{path:"assets/mobile/46730e7a819de39b1049724d.png",platform:"mobile"},{path:"assets/mobile/286104f4fce5fd03f514b7a4.png",platform:"mobile"},{path:"assets/mobile/b435d86a6d6019071a93d039.png",platform:"mobile"},{path:"assets/mobile/3f61e892ec549770a2222e01.png",platform:"mobile"},{path:"assets/mobile/bbbc951cd08cdd807d58363e.png",platform:"mobile"},{path:"assets/shared/50a942d92aed30bacda1066a.png",platform:"shared"},{path:"assets/shared/6594d9bb280b9b46ed14b9b6.png",platform:"shared"},{path:"assets/mobile/027ac426100eb83ffefd5df2.png",platform:"mobile"},{path:"assets/mobile/feea9522ad0012c890ddfffa.png",platform:"mobile"},{path:"assets/shared/fa6114cc975053ae547888cc.png",platform:"shared"},{path:"assets/shared/1e96e52f3f597408aef82082.png",platform:"shared"},{path:"assets/mobile/08f9bdb9759ba8fed82b463f.png",platform:"mobile"},{path:"assets/mobile/7b6d924b8f9e95b2a8475090.png",platform:"mobile"},{path:"assets/mobile/de47afa435cac42461b28d3b.png",platform:"mobile"},{path:"assets/mobile/dac97470fe5eff9646d8eca1.png",platform:"mobile"},{path:"assets/shared/cbda00f1d0f28af2eeaba935.png",platform:"shared"},{path:"assets/mobile/a7bbd5532f0cdc655d504377.png",platform:"mobile"},{path:"assets/shared/aa2a83991b37d1576135c588.png",platform:"shared"},{path:"assets/shared/a4ad56bd392ce3ad57d69e46.png",platform:"shared"},{path:"assets/shared/99f662123c4e1f2189357c62.png",platform:"shared"},{path:"assets/shared/e684d7bfb2efcb0325dc60aa.png",platform:"shared"},{path:"assets/shared/00eccbcf8a6ee3d7018ce5bc.png",platform:"shared"},{path:"assets/shared/45a4474868ae0c3e75be35a0.png",platform:"shared"},{path:"assets/shared/b862430eb0d0205434edb030.png",platform:"shared"},{path:"assets/shared/5ca50efe10bdc9cfca30b5c4.png",platform:"shared"},{path:"assets/shared/f1427f9e8b95a1b3db6b7a3a.png",platform:"shared"},{path:"assets/shared/347d798611fa8789c8f04c1d.png",platform:"shared"},{path:"assets/shared/0e80b6e510f224d493410d95.png",platform:"shared"},{path:"assets/shared/e15e464000835117d43928f8.png",platform:"shared"},{path:"assets/shared/069a57c357547a8ad770e608.png",platform:"shared"},{path:"assets/shared/9610e08a57e9b9d66d0f306c.png",platform:"shared"},{path:"assets/shared/5f080eec05c3a7c9aa75ecc2.png",platform:"shared"},{path:"assets/shared/6096a26e29bbcbdd75b9aa36.png",platform:"shared"},{path:"assets/shared/fc944aa77644eb168dded454.png",platform:"shared"},{path:"assets/shared/0f92521b2feca61584233ca5.png",platform:"shared"},{path:"assets/shared/ba8d09f13ef64f2a6c75b16d.png",platform:"shared"},{path:"assets/shared/9bb737b153a8d5de09048407.png",platform:"shared"},{path:"assets/shared/762cb81b5c4f773bfe92cf25.png",platform:"shared"},{path:"assets/shared/61dd748f8e2e2ca435a181a2.png",platform:"shared"},{path:"assets/shared/286f31e727213edf94ca52a2.png",platform:"shared"},{path:"assets/shared/ed1144bc9b828202c42e4270.png",platform:"shared"},{path:"assets/shared/ae92484fbaa18a2ae4a78e6f.png",platform:"shared"},{path:"assets/shared/ccee46050b1f035fd40f795c.png",platform:"shared"},{path:"assets/shared/19df6e3176a7602f4eb18cd1.png",platform:"shared"},{path:"assets/shared/69ea68bc29d7488de99d18b0.png",platform:"shared"},{path:"assets/shared/485665908ec8c2b2922729ca.png",platform:"shared"},{path:"assets/shared/37477a7a782f6142cd15f950.png",platform:"shared"},{path:"assets/shared/b4e16e196641e7508011188f.png",platform:"shared"},{path:"assets/shared/4ab55a1c70602f5b9df3921a.png",platform:"shared"},{path:"assets/shared/ee8a5d920b62ea61e21abfd3.png",platform:"shared"},{path:"assets/desktop/d39ec6fa7f798202265f5d9d.png",platform:"desktop"},{path:"assets/desktop/d7ce4028db036ebd9e0eb586.png",platform:"desktop"},{path:"assets/desktop/d7f827e9c3557e5146667585.png",platform:"desktop"},{path:"assets/desktop/f9727e883385bae89ed223f3.png",platform:"desktop"},{path:"assets/desktop/2afdb233c43edfdc58722644.png",platform:"desktop"},{path:"assets/desktop/b8b9315fcc4f4d9e5d9ffd5f.png",platform:"desktop"},{path:"assets/desktop/6df625bfc0e844451b7bd7bd.png",platform:"desktop"},{path:"assets/desktop/4cccd2b641c184fc95c3ceda.png",platform:"desktop"},{path:"assets/desktop/32e7a8db69bf6f4da31f45ad.png",platform:"desktop"},{path:"assets/desktop/8e2550e3c30b8e2d8dc99aaf.png",platform:"desktop"},{path:"assets/shared/dfb56081e829319263d52a43.png",platform:"shared"},{path:"assets/shared/78697dd5b0899f5126bacf6e.png",platform:"shared"},{path:"assets/shared/fb967c56901ffddb7fcfe3bd.png",platform:"shared"},{path:"assets/shared/5ca3d8e337536e2166e02d36.png",platform:"shared"},{path:"assets/desktop/6b791c63c02170b86f6825f6.png",platform:"desktop"},{path:"assets/desktop/7d82c63d79871ffabbddee53.png",platform:"desktop"},{path:"assets/desktop/11d75d3e9f89f72b5e76c4b4.png",platform:"desktop"},{path:"assets/desktop/ef86d6438a7a726f28242f74.png",platform:"desktop"},{path:"assets/desktop/454457aac9b2f3812caf4c6d.png",platform:"desktop"},{path:"assets/desktop/98d6f556e6561248dd5f8e77.png",platform:"desktop"},{path:"assets/desktop/c58c0fc7cac85e62bf5617bb.png",platform:"desktop"},{path:"assets/desktop/5ff143d7f999247cee242fc5.png",platform:"desktop"},{path:"assets/desktop/94f59edbf8ad3ddd9fef475b.png",platform:"desktop"},{path:"assets/desktop/0583a062394c73a6422e3e04.png",platform:"desktop"},{path:"assets/desktop/9bc9d44f9ea86d4de0ce83d9.png",platform:"desktop"},{path:"assets/mobile/ecf3be4e1b11ad4f3b2e5c81.png",platform:"mobile"},{path:"assets/mobile/b3a80cafa0c15a130c9e5d70.png",platform:"mobile"},{path:"assets/mobile/9c9910178bf12cd63f7d4243.png",platform:"mobile"},{path:"assets/mobile/3a7ac10f8bb8b7e080109bbc.png",platform:"mobile"},{path:"assets/mobile/098d0176722ffd71d33b1a46.png",platform:"mobile"},{path:"assets/mobile/2d068b731833534ff1148e86.png",platform:"mobile"},{path:"assets/mobile/7b11393ec922f2f37b1daa65.png",platform:"mobile"},{path:"assets/mobile/0d59f7440a0251e6c13d4a1f.png",platform:"mobile"},{path:"assets/mobile/c8611f7e58a87f206ac9eef1.png",platform:"mobile"},{path:"assets/mobile/1e9ae91985f61f6a23be0191.png",platform:"mobile"},{path:"assets/mobile/429d7d1d6ed4d086a54199c6.png",platform:"mobile"},{path:"assets/mobile/e87243c900d907a24ce486e2.png",platform:"mobile"},{path:"assets/mobile/36009347534b9abe38fcd8a6.png",platform:"mobile"},{path:"assets/mobile/9934fc6203ae2f2b10633410.png",platform:"mobile"},{path:"assets/mobile/ce4f0999ba97f8355e2d07ca.png",platform:"mobile"},{path:"assets/mobile/aa06090a784ddc80bda11331.png",platform:"mobile"},{path:"assets/mobile/e312361887d4a6ed3fe520d3.png",platform:"mobile"},{path:"assets/mobile/d9f9b9e78e920249f52c5c72.png",platform:"mobile"},{path:"assets/shared/9b532467245ed70cc233340e.png",platform:"shared"},{path:"assets/mobile/a29a4b20d0a238070e4ff461.png",platform:"mobile"},{path:"assets/mobile/91142c40d8c7ca6d034ec760.png",platform:"mobile"},{path:"assets/mobile/14cc29626eeaaba5213b06c1.png",platform:"mobile"},{path:"assets/mobile/30f8d561f2eec60fa8d935e3.png",platform:"mobile"},{path:"assets/mobile/6e56554896ca810f948070dc.png",platform:"mobile"},{path:"assets/mobile/78ea2a19b3d19d2cc0114212.png",platform:"mobile"},{path:"assets/mobile/f49019048e1de6f4a11b2e8e.png",platform:"mobile"},{path:"assets/mobile/c693d3b65efe47174d0a6e30.png",platform:"mobile"},{path:"assets/desktop/a4a170a4da19e702b2b8fd31.png",platform:"desktop"},{path:"assets/desktop/5c28082ab0be66b67eeb4ab9.png",platform:"desktop"},{path:"assets/mobile/a94f020f764531d6609d3ce2.png",platform:"mobile"},{path:"assets/mobile/ea35ecdd076f55a07e923011.png",platform:"mobile"},{path:"assets/desktop/2090f3d7f447c65162f64317.png",platform:"desktop"},{path:"assets/desktop/70b30eb78820c9450e6c25dc.png",platform:"desktop"},{path:"assets/mobile/622bb6afcc5292a0ff778ac5.png",platform:"mobile"},{path:"assets/mobile/4097458ee576255fbeea8e0e.png",platform:"mobile"},{path:"assets/desktop/b49262321f2bbdf95b145118.png",platform:"desktop"},{path:"assets/desktop/133b65c0bac2d28210f93966.png",platform:"desktop"},{path:"assets/mobile/42154ed7cdae1128f0f3a1eb.png",platform:"mobile"},{path:"assets/mobile/3a2b67bb0f722c831b9ca45c.png",platform:"mobile"},{path:"assets/desktop/01198f47e44aa073b80a7522.png",platform:"desktop"},{path:"assets/desktop/f447901657519b8b648670fc.png",platform:"desktop"},{path:"assets/mobile/70dea6cdbc523c7bfc533803.png",platform:"mobile"},{path:"assets/desktop/24c7f2d23af5096d302f741f.png",platform:"desktop"},{path:"assets/desktop/30edcba61a36d127f54de8e8.png",platform:"desktop"},{path:"assets/mobile/79ab8e0d18e5b63e650efbf9.png",platform:"mobile"},{path:"assets/mobile/bf14dc46c6085bb38de2a137.png",platform:"mobile"},{path:"assets/mobile/dc58e054fad44001037d7996.png",platform:"mobile"},{path:"assets/mobile/fd93eef734e8ce758c17ca97.png",platform:"mobile"},{path:"assets/shared/8b52b341a47c87900a2a8cc9.png",platform:"shared"},{path:"assets/mobile/beb8399a3f2cd4ef8585240a.png",platform:"mobile"},{path:"assets/mobile/b2e2a63f9f2939ec954a2aac.png",platform:"mobile"},{path:"assets/mobile/55b952dd85602fb37ff049a4.png",platform:"mobile"},{path:"assets/mobile/9972e22587f8a87d710584ef.png",platform:"mobile"}];var Se=new Map,Je=new Map,Qe=0;function hi(){return Qe++,()=>{--Qe===0&&(Je.clear(),Se.clear())}}function Ze(e,t="auto"){let i=Se.get(e);if(i)return i;let p=new Image;Qe&&Je.set(e,p),p.fetchPriority=t,p.src=e;let o=p.decode();return o.catch(()=>{Se.get(e)===o&&(Se.delete(e),Je.delete(e))}),Se.set(e,o),o}function et(e){for(let{selector:t,paths:i}of gi)if([...e.querySelectorAll(t)].some(p=>p.getClientRects().length>0))for(let p of i){let o=a(p);Ze(o)}}function fi(e,t,i=!0){let p=hi(),o=[],d=new Map,s=new Map,r=0,b=!1,h=!0,l=Promise.resolve(),u,m=new Promise(v=>{u=v});function y(){for(;!b&&r<4&&o.length;){let v=o.shift();r++,Ze(v.url,"low").then(()=>{v.resolve()},()=>{d.delete(v.url),v.reject(new Error(`Failed to load or decode UI image: ${v.url.slice(0,200)}`))}).then(()=>{r--,y()})}}function x(v){let E=d.get(v);return E||(E=new Promise((L,T)=>{o.push({url:v,resolve:L,reject:T})}),d.set(v,E)),E}function w(){let{state:v,fontFamily:E,fontText:L,imageUrls:T=[]}=t(),I=mi.filter(g=>g.platform==="shared"||g.platform===e).map(g=>a(g.path));I.push(...T,...v.buyBonus.items.map(g=>g.image),...v.paytable.symbols.map(g=>g.image)),v.menuContent.logoImage&&I.push(v.menuContent.logoImage);let P=I.filter(Boolean).map(x);for(let g of[400,500,600,700]){let k=`${g} 16px ${E}`,_=`${k}
${L}`,R=s.get(_);R||(R=document.fonts.load(k,L).catch(()=>{throw s.delete(_),new Error(`Failed to load UI font: ${k}`)}),s.set(_,R)),P.push(R)}h=!1;let S=Promise.all(P).then(()=>{l===S&&(h=!0)});l=S,S.catch(()=>{}),y()}return{update(){!b&&!i&&w()},isReady:()=>h,async whenReady(){for(;!b;){let v=l;try{await Promise.race([v,m])}catch(E){if(v===l)throw E}if(v===l)return}},destroy(){if(!b){b=!0;for(let v of o.splice(0))v.resolve();d.clear(),s.clear(),u(),p()}}}}function de(e,t,i=!1){let p=n("div",{class:"pixi-scroll-thumb"}),o=n("div",{class:"pixi-scrollbar",hidden:!0,"aria-hidden":"true"},p);i&&o.classList.add("pixi-scrollbar--viewport"),t.classList.add("pixi-scroll-target");let d=0,s=0,r=0,b=0;function h(){if(o.hidden)return;let v=Math.max(0,Math.min(1,t.scrollTop/s));p.style.transform=`translateY(${v*r}px)`}function l(){let v=t.clientHeight,E=t.scrollHeight;if(s=E-v,o.hidden=!v||s<=0||i&&!["auto","scroll"].includes(getComputedStyle(t).overflowY),o.hidden)return;if(i&&o.parentElement){let T=o.parentElement.getBoundingClientRect(),I=t.getBoundingClientRect(),P=e.scale();o.style.top=`${(I.top-T.top)/P}px`,o.style.height=`${I.height/P}px`}let L=o.clientHeight;b=Math.min(L,Math.max(o.clientWidth*2,L*v/E)),r=L-b,p.style.height=`${b}px`,h()}let u=()=>{cancelAnimationFrame(d),d=requestAnimationFrame(l)},m=new ResizeObserver(u);function y(){m.disconnect(),m.observe(t);for(let v of t.children)m.observe(v)}y();let x=new MutationObserver(v=>{v.some(E=>E.target===t&&E.type==="childList")&&y(),u()});x.observe(t,{childList:!0,subtree:!0,characterData:!0}),t.addEventListener("scroll",h,{passive:!0});let w=null;return o.addEventListener("pointerdown",v=>{if(!(v.button!==0||!r)){if(v.target!==p){let E=(v.clientY-o.getBoundingClientRect().top)/e.scale();t.scrollTop=(E-b/2)/r*s}w={pointer:v.pointerId,y:v.clientY,scroll:t.scrollTop},o.setPointerCapture(v.pointerId),v.preventDefault()}}),o.addEventListener("pointermove",v=>{w?.pointer!==v.pointerId||!r||(t.scrollTop=w.scroll+(v.clientY-w.y)/e.scale()*s/r)}),o.addEventListener("lostpointercapture",()=>{w=null}),{el:o,update:u,destroy(){m.disconnect(),x.disconnect(),cancelAnimationFrame(d),t.removeEventListener("scroll",h),t.classList.remove("pixi-scroll-target")}}}function he(e,t){let i=n("span",{class:"check-box"},n("img",{class:"check-mark",alt:"",src:e.icon("check")})),p=n("span",{class:"check-label"}),o=n("button",{type:"button",class:"check-row",role:"switch",onclick:t},i,p);return{el:o,update(d,s,r=!0){z(p,d),o.setAttribute("aria-checked",String(s)),o.classList.toggle("is-on",s),o.disabled=!r}}}function yi(e){let t=e.replace(/,/g,".").replace(/[^0-9.]/g,""),i=t.indexOf(".");return i!==-1&&(t=t.slice(0,i+1)+t.slice(i+1).replace(/\./g,"")),t.slice(0,12)}function vi(e){let t=parseFloat(e);return Number.isFinite(t)?t:null}function wi(e,t,i){let p=n("input",{class:"num-input",type:"text",inputmode:"decimal",autocomplete:"off",spellcheck:"false"}),d={el:n("div",{class:"num-field"},p),input:p,setValue(r){if(document.activeElement===p||p.getRootNode().activeElement===p)return;let b=r==null?"":String(r);p.value!==b&&(p.value=b)}};p.addEventListener("input",()=>{let r=yi(p.value);r!==p.value&&(p.value=r),t(vi(r))});let s=()=>e.layout()!=="desktop";return p.addEventListener("pointerdown",r=>{s()&&(r.preventDefault(),i(d))}),p.addEventListener("focus",()=>{p.readOnly=s(),p.inputMode=s()?"none":"decimal"}),d}function ki(e){let t=null,i=b=>{if(!t)return;let{field:h,onChange:l}=t,u=h.input.value;b==="back"?u=u.slice(0,-1):u=yi(u+b),h.input.value=u,l(vi(u))},o=n("div",{class:"keypad-grid"},["1","2","3","4","5","back","6","7","8","9","0","."].map(b=>n("button",{type:"button",class:"keypad-key",onclick:()=>i(b)},b==="back"?n("img",{alt:"",src:e.icon("backspace")}):b))),d=n("button",{type:"button",class:"keypad-done",onclick:()=>r.close()},n("img",{alt:"",src:e.icon("check")})),s=n("div",{class:"keypad",hidden:!0},o,d),r={el:s,open(b,h){t?.field.el.classList.remove("is-editing"),t={field:b,onChange:h},b.el.classList.add("is-editing"),s.hidden=!1},close(){t?.field.el.classList.remove("is-editing"),t=null,s.hidden=!0}};return r}function Z(e,t,i){let p=n("div",{class:"popup-title"});i.title&&z(p,i.title);let o=i.closeButton?n("button",{type:"button",class:"popup-close","aria-label":e.i18n().t("aria.close"),onclick:()=>e.command({type:"popupClose",popup:t,reason:"button"},{source:"pointer",context:ze(t)})},n("img",{alt:"",src:e.icon("close")})):null,d=n("div",{class:"popup-header"},p,...i.extraHeader??[],o),s=n("div",{class:"popup-body"});return{panel:n("div",{class:`popup-panel popup--${t}`,role:"dialog","aria-modal":"true"},d,s),body:s,title:p,header:d}}function ze(e){switch(e){case"autoplay":case"betSelect":case"buyBonus":case"menu":case"miniPaytable":return e;default:return"system"}}var Ee={source:"pointer",context:"autoplay"};function Si(e){let{panel:t,body:i,title:p}=Z(e,"autoplay",{closeButton:!0}),o=n("div",{class:"section-title"});o.classList.add("rounds-title");let d=n("div",{class:"count-grid"}),s=he(e,()=>e.command({type:"setting",key:"quickSpin",value:!e.state().autoplaySetup.quickSpin.on},Ee)),r=he(e,()=>e.command({type:"setting",key:"skipGamePopups",value:!e.state().autoplaySetup.skipGamePopups},Ee)),b=n("div",{class:"section-title stop-title"}),h=n("div",{class:"condition-list"}),l=ki(e);i.append(o,d,n("div",{class:"toggles"},r.el,s.el),b,h);let u=de(e,i,!0);t.append(u.el);let m=(w,v)=>e.command({type:"autoplayCondition",id:w,value:v===null&&e.state().autoplaySetup.clearValue!==null?0:v},Ee);function y(w){let v=he(e,()=>{let T=e.state().autoplaySetup.conditions.find(I=>I.id===w.id);e.command({type:"autoplayCondition",id:w.id,enabled:!T?.enabled},Ee)}),E=n("div",{class:"condition-row"},v.el),L=n("div",{class:"condition-item"},E);if(L.__toggle=v,w.param){let T=wi(e,I=>m(w.id,I),I=>{L.append(l.el),l.open(I,_=>m(w.id,_));let P=i.getBoundingClientRect(),S=l.el.getBoundingClientRect(),g=E.getBoundingClientRect(),k=Math.min(g.top-P.top,Math.max(0,S.bottom-P.bottom));i.scrollTop+=k/e.scale()});E.append(T.el),L.__field=T}return L}function x(w){let v=e.i18n(),E=w.autoplaySetup;z(p,v.t("autoplay.title")),z(o,v.t("autoplay.rounds")),z(b,v.t("autoplay.stopTitle")),Q(d,E.counts,L=>L.id,L=>n("button",{type:"button",class:"count-btn",onclick:()=>e.command({type:"autoplayStart",countId:L.id},Ee)}),(L,T)=>{z(L,T.value==="infinite"?"\u221E":String(T.value)),L.classList.toggle("is-selected",T.id===E.selectedCountId),L.setAttribute("aria-pressed",String(T.id===E.selectedCountId))}),s.el.hidden=!E.quickSpin.visible,s.update(v.t("autoplay.quickSpin"),E.quickSpin.on,E.quickSpin.enabled),r.update(v.t("autoplay.skipPopups"),E.skipGamePopups),Q(h,E.conditions,L=>`${L.id}:${L.param?L.param.kind:"flag"}`,y,(L,T)=>{let I=`autoplay.condition.${T.id}`;L.__toggle?.update(v.has(I)?v.t(I):T.id,T.enabled),L.__field?.setValue(T.param?.value??null),L.__field?.el.classList.toggle("is-money",T.param?.kind==="money")}),b.hidden=E.conditions.length===0}return{kind:"autoplay",el:t,destroy:()=>u.destroy(),update:w=>x(w),onLayout:()=>{l.close(),u.update()}}}function zi(e){let{panel:t,body:i,title:p}=Z(e,"betSelect",{closeButton:!0}),o=n("div",{class:"bet-grid"});i.append(o);let d=0,s=()=>{for(let h of o.children){let l=h.firstElementChild;l.style.fontSize="";let u=getComputedStyle(h),m=h.clientWidth-parseFloat(u.paddingLeft)-parseFloat(u.paddingRight),y=l.getBoundingClientRect().width/e.scale();m>0&&y>m&&(l.style.fontSize=`${parseFloat(getComputedStyle(l).fontSize)*m/y}px`)}},r=()=>{cancelAnimationFrame(d),d=requestAnimationFrame(s)},b=new ResizeObserver(r);return b.observe(o),document.fonts.addEventListener("loadingdone",r),{kind:"betSelect",el:t,update(h){z(p,e.i18n().t("betSelect.title",{currency:h.betList.currency})),Q(o,h.betList.bets,l=>l.id,l=>n("button",{type:"button",class:"bet-option",onclick:()=>e.command({type:"betSet",id:l.id},{source:"pointer",context:"betSelect"})},n("span",{class:"bet-option-label"})),(l,u)=>{z(l.firstElementChild,u.label);let m=u.id===h.betList.selectedId;l.classList.toggle("is-selected",m),l.setAttribute("aria-pressed",String(m))}),r()},onLayout:r,destroy(){cancelAnimationFrame(d),b.disconnect(),document.fonts.removeEventListener("loadingdone",r)}}}var Ue={source:"pointer",context:"buyBonus"};function Ei(e){let t=n("span",{class:"bb-balance-label"}),i=n("span",{class:"bb-balance-value"}),p=n("div",{class:"bb-balance"},t,i),{panel:o,body:d,title:s}=Z(e,"buyBonus",{closeButton:!0}),r=n("div",{class:"bb-list"}),b=de(e,r);o.append(b.el);let h=n("span",{class:"label"}),l=n("span",{class:"value"}),u=n("button",{type:"button",class:"round-btn",onclick:()=>e.command({type:"betDecrease"},Ue)},n("img",{alt:"",src:e.icon("minus")})),m=n("button",{type:"button",class:"round-btn",onclick:()=>e.command({type:"betIncrease"},Ue)},n("img",{alt:"",src:e.icon("plus")})),y=n("button",{type:"button",class:"bb-bet-panel",onclick:()=>e.command({type:"betSelect"},Ue)},h,l),x=n("div",{class:"bb-bet-steps"},u,m),w=n("div",{class:"bb-bet"},y,x);d.append(r,n("div",{class:"bb-sidebar"},w,p));function v(E){let L=n("img",{class:"bb-image",alt:""});L.hidden=!0,L.addEventListener("error",()=>{L.hidden=!0});let T=n("div",{class:"bb-title"}),I=n("div",{class:"bb-desc"}),P=n("div",{class:"bb-price"}),S=n("button",{type:"button",class:"primary-btn bb-action",onclick:()=>e.command({type:"bonusActivate",id:E.id},Ue)}),g=n("div",{class:"bb-summary"},n("div",{class:"bb-image-wrap"},L),n("div",{class:"bb-copy"},T,I,P)),k=n("div",{class:"bb-card"},g,S);return Object.assign(k,{__img:L,__title:T,__desc:I,__price:P,__btn:S})}return{kind:"buyBonus",el:o,destroy:()=>b.destroy(),update(E){let L=e.i18n(),T=E.buyBonus;o.style.setProperty("--bb-list-width",`${T.items.length*280+Math.max(0,T.items.length-1)*12}px`),z(s,L.t("buyBonus.title")),z(t,L.t("buyBonus.balance")),z(i,` ${T.balance}`),Q(r,T.items,P=>`${P.id}:${P.kind}`,v,(P,S)=>{P.__img.getAttribute("src")!==(S.image||null)&&(P.__img.hidden=!S.image,S.image?ee(P.__img,S.image):P.__img.removeAttribute("src")),z(P.__title,S.title),z(P.__desc,S.description),z(P.__price,S.price),P.dataset.kind=S.kind,P.classList.toggle("is-active",S.active),P.__btn.classList.toggle("is-selected",S.active),P.classList.toggle("is-unavailable",!S.available),z(P.__btn,S.kind==="buy"?L.t("buyBonus.buy"):S.active?L.t("buyBonus.deactivate"):L.t("buyBonus.activate")),G(P.__btn,!S.available)}),z(h,`${L.t("totalBet")}, ${E.bet.currency}`);let I=` ${E.bet.currency}`;z(l,T.bet.amount.endsWith(I)?T.bet.amount.slice(0,-I.length):T.bet.amount),G(u,!T.bet.canDecrease),G(m,!T.bet.canIncrease),u.setAttribute("aria-label",L.t("aria.betDecrease")),m.setAttribute("aria-label",L.t("aria.betIncrease"))}}}function Be(e,t){let i=e.content?.[t];if(!i)return null;let p=n("div",{class:"game-content-slot","data-content":t}),o,d=!1,s=!1,r=!1,b=0,h=()=>({state:e.state(),layout:e.layout(),scale:e.scale(),visible:p.isConnected&&!!p.getClientRects().length}),l=y=>{s=!0,console.error(`[bgaming-ui] ${t} renderer failed`,y),H("HTML_UI_ERROR",{code:"content_renderer_failed",message:String(y),sdk_version:"1.0.25"})},u=y=>{if(!s)try{y()}catch(x){l(x)}},m=()=>{if(!(d||s)){if(r){u(()=>o?.update?.(h()));return}b||(b=requestAnimationFrame(()=>{b=0,!(d||!p.isConnected||!p.getClientRects().length)&&u(()=>{o=i(p,h()),r=!0})}))}};return m(),{el:p,update:m,onLayout:m,destroy(){d=!0,cancelAnimationFrame(b);try{o?.destroy?.()}catch(y){l(y)}finally{p.replaceChildren()}}}}function tt(){let e=n("img",{class:"pt-symbol-img",alt:""}),t=n("div",{class:"pt-role"}),i=n("div",{class:"pt-pays"}),p=n("div",{class:"pt-symbol"},n("div",{class:"pt-symbol-art"},e,t),i);return Object.assign(p,{__img:e,__role:t,__pays:i})}function it(e,t,i){ee(e.__img,t.image),e.__img.alt=t.id;let p=t.role==="wild"?i.t("paytable.wild"):t.role==="scatter"?i.t("paytable.scatter"):"";z(e.__role,p),e.__role.hidden=!p,e.dataset.role=t.role,Q(e.__pays,[...t.pays].sort((o,d)=>d.count-o.count),o=>String(o.count),()=>n("div",{class:"pt-pay"},n("span",{class:"pt-count"}),n("span",{class:"pt-amount"})),(o,d)=>{z(o.firstElementChild,`${d.count}`),z(o.lastElementChild,d.amount)}),e.__pays.hidden=t.pays.length===0}function Ci(e){let t=Be(e,"paytable");if(t)return{el:t.el,update:()=>t.update(e.state(),"all"),onLayout:b=>t.onLayout?.(b),destroy:()=>t.destroy?.()};let i=n("div",{class:"pt-grid"}),p=n("div",{class:"section-title"}),o=n("div",{class:"pt-lines"}),d=n("div",{class:"pt-sections"}),s=n("div",{class:"tab-paytable"},i,p,o,d),r=null;return{el:s,update(b,h){Q(i,b.symbols,u=>u.id,tt,(u,m)=>it(u,m,h));let l=!!b.lines&&b.lines.length>0;p.hidden=!l,z(p,h.t("paytable.lines")),Q(o,b.lines??[],u=>u.join(","),u=>Gp(u),(u,m)=>{let y=(b.lines??[]).indexOf(m);z(u.querySelector(".pt-line-label"),h.t("paytable.line",{n:y+1}))}),b.sections!==r&&(r=b.sections,d.replaceChildren(...b.sections.map(u=>n("section",{class:"pt-section"},n("div",{class:"section-title"},u.title),n("div",{class:"game-html"},Pe(u.html))))))}}}function Gp(e){let t=Math.max(3,...e.map(p=>p+1)),i=n("div",{class:"pt-line-grid"});i.style.gridTemplateColumns=`repeat(${e.length}, 1fr)`;for(let p=0;p<t;p++)for(let o=0;o<e.length;o++)i.append(n("span",{class:e[o]===p?"pt-cell is-on":"pt-cell"}));return n("div",{class:"pt-line"},n("div",{class:"pt-line-label"}),i)}var Ce={source:"pointer",context:"menu"},Li=["quickSpin","spaceToSpin","music","soundFx","skipGamePopups","batterySaver"];function _i(e){let t=(R,U)=>n("button",{type:"button",class:"menu-tab","data-tab":R,onclick:()=>e.command({type:"menuTab",tab:R},Ce)},n("img",{alt:"",src:e.icon(U)}),n("span",{class:"menu-tab-label"})),i={paytable:t("paytable","tabPaytable"),about:t("about","tabAbout"),settings:t("settings","tabSettings")},p=n("button",{type:"button",class:"menu-tab","data-tab":"history",onclick:()=>e.command({type:"history"},Ce)},n("img",{alt:"",src:e.icon("tabHistory")}),n("span",{class:"menu-tab-label"})),o=n("button",{type:"button",class:"menu-home",onclick:()=>e.command({type:"home"},Ce)},n("img",{alt:"",src:e.icon("home")})),d=n("div",{class:"menu-tabs",role:"tablist"},i.paytable,i.about,i.settings,p),{panel:s,body:r,title:b}=Z(e,"menu",{closeButton:!0,extraHeader:[o]});s.append(d);let h=n("img",{class:"menu-game-logo",alt:""});h.addEventListener("load",()=>h.classList.toggle("is-banner",h.naturalWidth/h.naturalHeight>=4)),b.before(h);let l=Ci(e);s.classList.toggle("has-game-paytable",!!e.content?.paytable);let u=n("div",{class:"rules-status"}),m=n("div",{class:"game-html rules-html"}),y=n("div",{class:"tab-about"},u,m),x="",w,v=Object.fromEntries(Li.map(R=>[R,he(e,()=>{let U=e.state().settings[R];e.command({type:"setting",key:R,value:!U.on},Ce)})])),E=n("span",{class:"check-label"}),L=n("input",{class:"volume-slider",type:"range",min:0,max:100,step:1});L.addEventListener("input",()=>e.command({type:"setting",key:"volume",value:Number(L.value)/100},Ce));let T=n("label",{class:"volume-row"},E,L),I=n("div",{class:"tab-settings"},v.quickSpin.el,v.spaceToSpin.el,T,v.music.el,v.soundFx.el,v.skipGamePopups.el,v.batterySaver.el),P={paytable:l.el,about:y,settings:I};r.append(P.paytable,P.about,P.settings);let S=de(e,r,!0);s.append(S.el);let g=e.content?.paytable?de(e,l.el,!0):void 0;g&&s.append(g.el);function k(R){let U=e.i18n(),M={quickSpin:"settings.quickSpin",spaceToSpin:"settings.spaceToSpin",music:"settings.music",soundFx:"settings.soundFx",skipGamePopups:"settings.skipGamePopups",batterySaver:"settings.batterySaver"};for(let V of Li)v[V].el.hidden=!R[V].visible,v[V].update(U.t(M[V]),R[V].on);T.hidden=!R.volume.visible,z(E,U.t("settings.volume"));let N=String(Math.round(R.volume.value*100));L.getRootNode().activeElement!==L&&L.value!==N&&(L.value=N),L.style.setProperty("--fill",`${N}%`)}function _(R){let U=e.i18n(),M=R.menuContent;s.dataset.tab=M.tab;let N=M.tab==="settings",V={paytable:"menu.paytable",about:"menu.about",settings:"menu.settings"};if(z(b,U.t(V[M.tab])),h.hidden=!M.logoImage||N,b.hidden=!N&&!!M.logoImage||N&&e.layout()==="desktop",M.logoImage&&ee(h,M.logoImage),s.setAttribute("aria-label",U.t(V[M.tab])),Object.keys(i).forEach(B=>{z(i[B].querySelector(".menu-tab-label"),U.t(V[B])),i[B].setAttribute("aria-label",U.t(V[B])),i[B].classList.toggle("is-selected",B===M.tab),i[B].setAttribute("aria-selected",String(B===M.tab)),P[B].hidden=B!==M.tab}),z(p.querySelector(".menu-tab-label"),U.t("menu.history")),p.hidden=!M.historyAvailable,o.hidden=!M.homeAvailable||N&&e.layout()!=="desktop",o.setAttribute("aria-label",U.t("menu.home")),(M.tab==="paytable"||e.content?.paytable)&&l.update(R.paytable,U),M.tab==="about"){let B=M.rules.status;if(z(u,B==="loading"||B==="idle"?U.t("rules.loading"):B==="error"?U.t("rules.error"):""),u.hidden=B==="ready",B==="ready"&&M.rules.html!==x){x=M.rules.html,w?.destroy(),w?.el.remove(),w=void 0,m.replaceChildren(Pe(M.rules.html));let q=m.querySelector(":scope > .casino-modal");q&&(w=de(e,q,!0),s.append(w.el))}m.hidden=B!=="ready"}M.tab==="settings"&&k(R.settings),S.update(),g?.update(),w?.update()}return{kind:"menu",el:s,destroy(){l.destroy?.(),S.destroy(),g?.destroy(),w?.destroy()},update:R=>_(R),onLayout:R=>{_(e.state()),l.onLayout?.(R)}}}function Ti(e){let t=Be(e,"miniPaytable");if(t)return t.el.classList.add("popup-panel","popup--miniPaytable","has-game-content"),t.el.setAttribute("role","dialog"),{kind:"miniPaytable",...t};let i=tt(),p=n("div",{class:"mini-coin"});i.querySelector(".pt-symbol-art")?.append(p);let o=n("div",{class:"popup-panel popup--miniPaytable",role:"dialog"},i);return{kind:"miniPaytable",el:o,update(d){let s=d.miniPaytable,r=s?d.paytable.symbols.find(b=>b.id===s.symbolId):void 0;o.hidden=!r,!(!s||!r)&&(it(i,r,e.i18n()),o.dataset.size=String(s.size),z(p,s.coinValue??""),p.hidden=!s.coinValue)}}}var ue={source:"pointer",context:"system"};function fe(e,t,i){return n("button",{type:"button",class:t,onclick:i},e)}function Ri(e){let{panel:t,body:i,title:p}=Z(e,"realityCheck",{closeButton:!0}),o=n("div",{class:"rc-desc"}),d=y=>{let x=n("span",{class:"rc-label"}),w=n("span",{class:"rc-value"});return{el:n("div",{class:`rc-row ${y}`},x,w),label:x,value:w}},s=d("rc-bets"),r=d("rc-session"),b=d("rc-win"),h=d("rc-lose"),l=fe("","secondary-btn rc-history",()=>e.command({type:"history"},ue)),u=fe("","secondary-btn rc-leave",()=>e.command({type:"home"},ue)),m=fe("","primary-btn rc-continue",()=>e.command({type:"popupClose",popup:"realityCheck",reason:"button"},ue));return i.append(o,n("div",{class:"rc-table"},r.el,s.el,b.el,h.el),n("div",{class:"popup-actions"},l,u,m)),{kind:"realityCheck",el:t,update(y){let x=e.i18n(),w=y.realityCheck;z(p,x.t("realityCheck.title")),z(o,x.t("realityCheck.description",{minutes:w.sessionMinutes})),z(r.label,x.t("realityCheck.sessionTime")),z(r.value,x.t("realityCheck.minutes",{minutes:w.sessionMinutes})),z(s.label,x.t("realityCheck.bets")),z(s.value,w.bets),z(b.label,x.t("realityCheck.win")),z(b.value,w.win),z(h.label,x.t("realityCheck.lose")),z(h.value,w.lose),z(l,x.t("realityCheck.history")),l.hidden=!w.historyAvailable,z(u,x.t("realityCheck.leave")),u.hidden=!w.leaveAvailable,z(m,x.t("realityCheck.continue"))}}}function Pi(e){let{panel:t,body:i,title:p}=Z(e,"logout",{closeButton:!1}),o=fe("","primary-btn",()=>e.command({type:"home"},ue));return i.append(n("div",{class:"popup-actions"},o)),{kind:"logout",el:t,update(){let d=e.i18n();z(p,d.t("logout.title")),z(o,d.t("ok"))}}}function Mi(e,t){let{panel:i,body:p,title:o}=Z(e,t,{closeButton:!1});i.classList.add("popup--freeRounds");let d=n("div",{class:"fr-value"}),s=n("div",{class:"fr-subtitle"}),r=fe("","primary-btn",()=>e.command({type:"popupClose",popup:t,reason:"button"},ue));p.append(d,s,n("div",{class:"popup-actions"},r));let b=t==="freeRoundsIssued"?"issued":t==="freeRoundsRestored"?"restored":"won";return{kind:t,el:i,update(h){let l=e.i18n();z(o,l.t(`freeRounds.${b}.title`)),z(d,b==="won"?h.freeRounds.totalWin:String(h.freeRounds.left)),z(s,l.t(`freeRounds.${b}.subtitle`)),z(r,l.t("ok")),G(r,h.freeRounds.confirmEnabled===!1)}}}function Ai(e){let t=!1,i=n("button",{type:"button",class:"popup-close",onclick:()=>e.command({type:"popupClose",popup:"modal",reason:"button"},ue)},n("img",{alt:"",src:e.icon("close")})),{panel:p,body:o,title:d,header:s}=Z(e,"modal",{closeButton:!1});s.append(i);let r=n("div",{class:"modal-message"}),b=n("div",{class:"modal-tip"}),h=n("div",{class:"popup-actions"});return o.append(r,b,h),{kind:"modal",el:p,update(u){let m=u.modal;p.hidden=!m,m&&(t=m.dismissible,p.dataset.dismissible=String(t),l(),i.hidden=!t,i.setAttribute("aria-label",e.i18n().t("aria.close")),z(d,m.title??""),d.hidden=!m.title,p.setAttribute("aria-label",m.title||m.message),p.setAttribute("aria-modal",String(m.blocking!==!1)),z(r,m.message),z(b,m.tip??""),b.hidden=!m.tip,Q(h,m.buttons,y=>y.id,y=>fe("","primary-btn",()=>e.command({type:"modalButton",id:y.id},ue)),(y,x)=>{z(y,x.label),y.className=x.primary?"primary-btn":"secondary-btn",G(y,!x.enabled)}))},onLayout:l};function l(){let u=e.layout()==="mobile-landscape"?o:s;d.parentElement!==u&&u.prepend(d)}}function Ie(e,t){switch(e){case"autoplay":case"betSelect":case"menu":return{dismissOutside:!0,fader:!0};case"miniPaytable":return{dismissOutside:!0,fader:!1};case"modal":return{dismissOutside:!!(t.modal?.closeOnOutsideClick??t.modal?.dismissible),fader:t.modal?.blocking!==!1};case"freeRoundsIssued":case"freeRoundsRestored":case"freeRoundsWon":return{dismissOutside:!1,fader:!0};default:return{dismissOutside:!1,fader:!0}}}function Yp(e,t){switch(t){case"autoplay":return Si(e);case"betSelect":return zi(e);case"buyBonus":return Ei(e);case"menu":return _i(e);case"miniPaytable":return Ti(e);case"realityCheck":return Ri(e);case"logout":return Pi(e);case"modal":return Ai(e);case"freeRoundsIssued":case"freeRoundsRestored":case"freeRoundsWon":return Mi(e,t)}}function Ui(e){let t=x=>{let w=n("div",{class:"fader"}),v=n("div",{class:"popup-slot"});return{el:n("div",{class:`popup-layer popup-layer--${x}`,hidden:!0},w,v),fader:w,slot:v,current:null}},i=t("main"),p=t("system"),o=n("div",{class:"popups"},i.el,p.el),d=!1,s=null,r=x=>w=>{if(w.target!==x.slot&&w.target!==x.fader)return;let v=x.current?.kind;!v||!Ie(v,e.state()).dismissOutside||e.command({type:"popupClose",popup:v,reason:"outside"},{source:"pointer",context:ze(v)})};i.el.addEventListener("click",r(i)),p.el.addEventListener("click",r(p));let b=x=>{let w=p.current;w?.kind!=="modal"||!p.el.classList.contains("is-nonblocking")||!Ie("modal",e.state()).dismissOutside||x.composedPath().includes(w.el)||e.command({type:"popupClose",popup:"modal",reason:"outside"},{source:"pointer",context:ze("modal")})};document.addEventListener("click",b,!0);function h(x,w,v){x.current?.kind!==w?(x.current&&(u(x.current.kind,v),x.current.destroy?.(),x.current.el.remove(),x.current=null),w&&(x.current=Yp(e,w),x.slot.append(x.current.el),x.current.update(v,"all"),l(w,v))):x.current&&x.current.update(v,"all"),x.el.hidden=!x.current;let E=x.current?Ie(x.current.kind,v):null;x.fader.classList.toggle("is-transparent",!E?.fader),x.el.dataset.kind=x.current?.kind??"",x.el.classList.toggle("is-nonblocking",x.current?.kind==="modal"&&v.modal?.blocking===!1)}function l(x,w){switch(x){case"autoplay":return H("game_ui_autospins_panel_opened",void 0);case"betSelect":return H("game_ui_bet_panel_opened",void 0);case"buyBonus":return H("BUY_BONUS_SCREEN_SHOWN",{source:"UI",type:"Buy Bonus"});case"menu":return H("MODAL_SHOWN",{trigger:"UI"}),s=null,m(w.menuContent.tab);case"modal":return H("MODAL_SHOWN",{trigger:"UI"})}}function u(x,w){switch(x){case"autoplay":return H("game_ui_autospins_panel_closed",void 0);case"betSelect":return H("game_ui_bet_panel_closed",void 0);case"buyBonus":return H("BUY_BONUS_SCREEN_CLOSED",{type:"Buy Bonus"});case"menu":return m(null),H("MODAL_CLOSED",{trigger:"UI"});case"modal":return H("MODAL_CLOSED",{trigger:"UI"})}}function m(x){x!==s&&(s==="paytable"&&H("game_ui_paytable_closed",void 0),s==="about"&&(H("HELP_SCREEN_CLOSED",void 0),H("game_ui_rules_closed",void 0)),s==="settings"&&H("game_ui_settings_closed",void 0),s=x,x==="paytable"&&H("game_ui_paytable_opened",void 0),x==="about"&&(H("HELP_SCREEN_SHOWN",void 0),H("game_ui_rules_opened",void 0)),x==="settings"&&H("game_ui_settings_opened",void 0))}function y(x){let w=x.popup.main==="miniPaytable"&&!x.miniPaytable?null:x.popup.main,v=x.popup.system==="modal"&&!x.modal?null:x.popup.system;h(i,w,x),h(p,v,x),i.current?.kind==="menu"&&m(x.menuContent.tab);let E=!!i.current&&i.current.kind!=="miniPaytable"||!!p.current;E!==d&&(d=E,H("UI_OVERLAPPED",d))}return{el:o,update:x=>y(x),onLayout(x){i.current?.onLayout?.(x),p.current?.onLayout?.(x)},escape(){let w=(p.current?p:i.current?i:null)?.current?.kind;return w?(Ie(w,e.state()).dismissOutside&&e.command({type:"popupClose",popup:w,reason:"escape"},{source:"keyboard",context:ze(w)}),!0):!1},blocksInput:()=>!!i.current||!!p.current&&!p.el.classList.contains("is-nonblocking"),destroy(){document.removeEventListener("click",b,!0),i.current?.destroy?.(),p.current?.destroy?.()}}}var Bi=`/* \u0421\u0431\u0440\u043E\u0441 \u043D\u0430\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0441\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B: \u0432\u043D\u0443\u0442\u0440\u044C shadow tree \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430\u0441\u043B\u0435\u0434\u0443\u0435\u043C\u044B\u0435 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430. */
:host {
	all: initial;
}

.stage {
	position: absolute;
	left: 0;
	top: 0;
	/* The fitted stage is never a scroll container; focus changes inside menus must not shift the whole UI. */
	overflow: clip;
	pointer-events: none;
	font-family: var(--bgui-font);
	font-size: 20px;
	font-weight: 400;
	line-height: 1.2;
	letter-spacing: normal;
	color: var(--bgui-text);
	direction: ltr;
	text-align: left;
	user-select: none;
	-webkit-user-select: none;
	-webkit-font-smoothing: antialiased;
	-webkit-tap-highlight-color: transparent;
	box-sizing: border-box;
}

.stage:is(.l-mobile-portrait, .l-mobile-landscape) {
	touch-action: none;
}

/* The mobile scrollers own their gestures and keep scroll from chaining into the game page. */
.stage:is(.l-mobile-portrait, .l-mobile-landscape) :where(.popup-body, .pixi-scroll-target, .bb-list) {
	touch-action: pan-x pan-y;
	overscroll-behavior: contain;
}

.stage *,
.stage *::before,
.stage *::after {
	box-sizing: border-box;
}

.stage [hidden] {
	display: none !important;
}

button {
	font: inherit;
	color: inherit;
	background: none;
	border: 0;
	margin: 0;
	padding: 0;
	cursor: pointer;
	text-align: inherit;
	-webkit-tap-highlight-color: transparent;
	touch-action: manipulation;
}

button:disabled {
	cursor: default;
}

button:focus-visible {
	outline: 2px solid var(--bgui-accent);
	outline-offset: 2px;
}

img {
	display: block;
	max-width: none;
	-webkit-user-drag: none;
	user-select: none;
	pointer-events: none;
}

input {
	font: inherit;
	color: inherit;
	margin: 0;
}

/* \u041C\u0430\u0442\u043E\u0432\u043E\u0435 \u0441\u0442\u0435\u043A\u043B\u043E: blur canvas \u043F\u043E\u0434 \u043F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u043C \u0444\u043E\u043D\u043E\u043C */
.glass,
.middle-bg,
.bet-panel-bg,
.bet-step-bg,
.icon-btn .bg,
.pill-btn,
.popup-panel,
.balance-pill {
	-webkit-backdrop-filter: blur(var(--bgui-blur));
	backdrop-filter: blur(var(--bgui-blur));
}

.theme {
	display: contents;
}

/* \u0417\u0430\u043C\u0435\u0440 env(safe-area-inset-*) \u0432\u043D\u0435 \u0437\u0443\u043C\u0430 \u0441\u0446\u0435\u043D\u044B */
.safe-probe {
	position: fixed;
	left: 0;
	top: 0;
	width: 0;
	height: 0;
	visibility: hidden;
	pointer-events: none;
	padding-left: env(safe-area-inset-left, 0px);
	padding-right: env(safe-area-inset-right, 0px);
}
`;var Ii=a("assets/mobile/dac97470fe5eff9646d8eca1.png");var Hi=a("assets/mobile/b7b1ffa082ce2082d445bb77.png");var Oi=a("assets/shared/827c87e1101af267cd003e38.png");var $i=a("assets/shared/1dcb442a5e3c248dc302f1c4.png");var Fi=a("assets/mobile/ac4924c1b93dbf83f4f92a84.png");var Ni=a("assets/mobile/eb42cfde03c0b41ad28039c1.png");var Vi=a("assets/shared/a4ad56bd392ce3ad57d69e46.png");var qi=a("assets/shared/aa2a83991b37d1576135c588.png");var Di=a("assets/desktop/fd8d8e6dc5731868a20d17db.png");var ji=a("assets/desktop/c63e0c9f24532b77ba1e347a.png");var Ki=a("assets/mobile/bbbc951cd08cdd807d58363e.png");var Wi=a("assets/mobile/de47afa435cac42461b28d3b.png");var Gi=a("assets/mobile/47f3a2f77269f5fcedf1777a.png");var Yi=a("assets/shared/45a4474868ae0c3e75be35a0.png");var Xi=a("assets/shared/00eccbcf8a6ee3d7018ce5bc.png");var Ji=a("assets/shared/e684d7bfb2efcb0325dc60aa.png");var Qi=a("assets/shared/1e96e52f3f597408aef82082.png");var Zi=a("assets/shared/fa6114cc975053ae547888cc.png");var ep=a("assets/mobile/feea9522ad0012c890ddfffa.png");var tp=a("assets/shared/4c6d4ff4bd2c52def02617fd.png");var ip=a("assets/shared/99f662123c4e1f2189357c62.png");var pp=a("assets/shared/b862430eb0d0205434edb030.png");var ap=a("assets/shared/8057edab77cca3ac12a52ac5.png");var op=a("assets/shared/5ca50efe10bdc9cfca30b5c4.png");var np=a("assets/shared/cbda00f1d0f28af2eeaba935.png");var sp=a("assets/mobile/08f9bdb9759ba8fed82b463f.png");var rp=a("assets/mobile/6bebe41e9ab3681a1472d809.png");var bp=a("assets/mobile/7b6d924b8f9e95b2a8475090.png");var dp=a("assets/mobile/027ac426100eb83ffefd5df2.png");var lp=a("assets/mobile/a7bbd5532f0cdc655d504377.png");var cp=a("assets/shared/6594d9bb280b9b46ed14b9b6.png");var xp=a("assets/shared/50a942d92aed30bacda1066a.png");var up=a("assets/shared/bd918eacc2d513d9bd08e9a2.png");var gp=a("assets/shared/0783d8389a3208160e8e17fb.png");var mp=a("assets/mobile/46730e7a819de39b1049724d.png");var hp=a("assets/mobile/286104f4fce5fd03f514b7a4.png");var fp=a("assets/shared/15cdb283146bfcd250f6fade.png");var yp=a("assets/mobile/3f61e892ec549770a2222e01.png");function vp(e){for(let[t,i]of Object.entries({"--pixi-modeFade":Ii,"--pixi-errorPopup":Hi,"--pixi-keyboardBackspace":Oi,"--pixi-keyboardCheck":$i,"--pixi-buySidebar":Fi,"--pixi-buyCard":Ni,"--pixi-scrollTrack":Vi,"--pixi-scrollThumb":qi,"--pixi-desktopScrollThumb":Di,"--pixi-inputBackground":ji,"--pixi-mobileInputBackground":Ki,"--pixi-mobileTabs":Wi,"--pixi-landscapeTabs":Gi,"--pixi-sliderTrack":Yi,"--pixi-sliderFill":Xi,"--pixi-sliderCap":Ji,"--pixi-mobileSliderTrack":Qi,"--pixi-mobileSliderFill":Zi,"--pixi-mobileSliderCap":ep,"--pixi-autoIcon":tp,"--pixi-settingsIcon":ip,"--pixi-circle":Me,"--pixi-spin":pp,"--pixi-bet":ap,"--pixi-step":op,"--pixi-popup":np,"--pixi-mobileCircle":Ae,"--pixi-mobileSpin":sp,"--pixi-mobileBet":rp,"--pixi-mobileStep":bp,"--pixi-mobilePopup":dp,"--pixi-portraitPopup":lp,"--pixi-mobilePlus":cp,"--pixi-mobileMinus":xp,"--pixi-checkbox":up,"--pixi-checkboxSelected":gp,"--pixi-mobileCheckbox":mp,"--pixi-mobileCheckboxSelected":hp,"--pixi-close":fp,"--pixi-mobileClose":yp}))e.style.setProperty(t,`url("${i}")`)}var wp=`/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 \u043E\u0431\u0449\u0435\u0435 \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043E\u043A \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.bar {
	position: absolute;
	inset: 0;
	/* \u0441\u0432\u043E\u0439 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043D\u0430\u043B\u043E\u0436\u0435\u043D\u0438\u044F: z-index \u0438\u043A\u043E\u043D\u043E\u043A \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0430\u043D\u0435\u043B\u0438 \u043D\u0435 \u0434\u043E\u043B\u0436\u0435\u043D \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0441\u043B\u043E\u0439 \u043F\u043E\u043F\u0430\u043F\u043E\u0432 */
	z-index: 0;
	pointer-events: none;
}

.bar button {
	pointer-events: auto;
}

.skip-zone {
	position: absolute;
	inset: 0;
	opacity: 0;
	pointer-events: none !important;
	cursor: default;
}

.skip-zone.is-on {
	pointer-events: auto !important;
}

.top {
	position: absolute;
	left: 0;
	top: 0;
	right: 0;
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	padding: 22px 0;
	pointer-events: none;
}

.logo {
	width: 36px;
	height: 43px;
	margin: 0 22px;
	object-fit: contain;
}

.top-right {
	display: flex;
	align-items: flex-start;
	margin-right: 3px;
}

.mute {
	width: 23px;
	height: 20px;
	margin: 3px 0 3px 19px;
}

.mute img {
	width: 100%;
	height: 100%;
	object-fit: contain;
}

.time {
	height: 20px;
	margin: 0 12px 0 22px;
	font-size: 20px;
	line-height: 20px;
	display: flex;
	align-items: center;
	font-variant-numeric: tabular-nums;
}

.game-name {
	width: 28px;
	margin: 6px 0 6px 12px;
	font-size: 20px;
	line-height: 1.1;
	text-transform: uppercase;
	writing-mode: vertical-rl;
	transform: none;
	letter-spacing: 0.02em;
	white-space: nowrap;
}

.game-info {
	position: absolute;
	top: 26px;
	left: 50%;
	transform: translateX(-50%);
	font-size: 16px;
	color: var(--bgui-text-secondary);
	white-space: nowrap;
	text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
}

.label {
	font-size: 20px;
	font-weight: 500;
	line-height: 1.1;
	white-space: nowrap;
}

.value {
	font-size: 20px;
	font-weight: 400;
	line-height: 1.2;
	white-space: nowrap;
}

.value-currency {
	color: var(--bgui-text-secondary);
}

/* \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043A\u043D\u043E\u043F\u043A\u0438: \u0444\u043E\u043D CSS, \u0438\u043A\u043E\u043D\u043A\u0430 \u043F\u043E\u0432\u0435\u0440\u0445 */
.icon-btn {
	position: absolute;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 88px;
	height: 88px;
	overflow: visible;
}

.icon-btn .bg {
	position: absolute;
	inset: 0;
	background: var(--bgui-glass);
	border-radius: 50%;
	box-shadow: var(--bgui-ring);
	pointer-events: none;
}

.icon-btn:hover:not(:disabled) .bg {
	background: var(--bgui-glass-hover);
}

.icon-btn:active:not(:disabled) .bg {
	background: var(--bgui-glass-active);
}

.icon-btn .fg {
	position: relative;
	z-index: 1;
	object-fit: contain;
}

.icon-btn:disabled .fg {
	opacity: 0.3;
}

.icon-btn:active:not(:disabled) .fg {
	opacity: 0.7;
}

.menu-btn .fg {
	width: 48px;
	height: 48px;
}

.spin-btn {
	width: 184px;
	height: 184px;
	position: relative;
}

.spin-btn .bg {
	background: var(--bgui-spin-bg);
}

.spin-btn:hover:not(:disabled) .bg {
	background: var(--bgui-spin-hover);
}

.spin-btn:disabled .bg {
	background: var(--bgui-spin-disabled);
}

.spin-btn[data-tone='bonus'] .bg {
	background: var(--bgui-spin-bonus);
}

.spin-btn[data-tone='chance'] .bg {
	background: var(--bgui-spin-chance);
}

.spin-btn .fg {
	width: 118px;
	height: 126px;
}

.spin-wrap {
	position: absolute;
	width: 184px;
	height: 184px;
	touch-action: manipulation;
}

.spin-controls {
	position: absolute;
	display: flex;
	flex-direction: column-reverse;
	align-items: center;
	row-gap: 12px;
	pointer-events: none;
}

.spin-controls .icon-btn {
	position: relative;
	flex: 0 0 88px;
}

.qs-btn .fg {
	width: 28px;
	height: 28px;
}

/* idle \u2014 \u043A\u0440\u0443\u0433 88; \u0448\u0438\u0440\u043E\u043A\u0430\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0441 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u043C \u0441\u0447\u0451\u0442\u0447\u0438\u043A\u043E\u043C (.is-on) */
.auto-btn {
	border-radius: 50%;
}

.auto-btn .bg {
	border-radius: inherit;
}

.auto-btn .fg {
	width: 48px;
	height: 48px;
}

.auto-btn.is-on {
	width: 136px;
	border-radius: 44px;
}

.auto-btn.is-on .bg {
	background: var(--bgui-auto-on);
}

.auto-btn.is-on .fg {
	position: absolute;
	left: 20px;
	top: 50%;
	transform: translateY(-50%);
}

.auto-count {
	position: absolute;
	right: 18px;
	top: 50%;
	transform: translateY(-50%);
	font-size: 20px;
	font-weight: 500;
	line-height: 1;
	z-index: 2;
	display: none;
}

.auto-btn.is-on .auto-count:not(:empty) {
	display: block;
}

/* \u043F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u0442\u0438\u043D\u0442 \u2014 \u0438\u043D\u0430\u0447\u0435 backdrop-filter \u043D\u0435 \u0432\u0438\u0434\u0435\u043D */
.bonus-btn {
	--bonus-color: var(--bgui-bonus-idle);
}

.bonus-btn[data-mode='bought'] {
	--bonus-color: var(--bgui-bonus-bought);
}

.bonus-btn[data-mode='chance'] {
	--bonus-color: var(--bgui-bonus-chance);
}

.bonus-btn .bg {
	background: color-mix(in srgb, var(--bonus-color) 72%, transparent);
}

.bonus-btn:hover:not(:disabled) .bg {
	background: color-mix(in srgb, var(--bonus-color) 85%, transparent);
}

.bonus-btn:active:not(:disabled) .bg {
	background: color-mix(in srgb, var(--bonus-color) 92%, transparent);
}

.bonus-btn:disabled .bg {
	opacity: 0.5;
}

.bonus-btn .fg {
	width: 53px;
	height: 53px;
	filter: brightness(0);
}

.bonus-btn:disabled .fg {
	opacity: 0.5;
}

/* \u0441\u0442\u0430\u0432\u043A\u0430 */
.middle-bg {
	position: absolute;
	inset: 0;
	background: var(--bgui-glass);
	border-radius: 44px;
	box-shadow: var(--bgui-ring);
	pointer-events: none;
}

.balance {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: flex-start;
	position: relative;
	z-index: 1;
}

.bet-block {
	display: grid;
	align-content: center;
	position: relative;
	z-index: 1;
}

.bet-panel {
	position: relative;
	display: flex;
	flex-direction: column;
	justify-content: center;
	padding: 0 20px;
	text-align: left;
}

.bet-panel-bg {
	position: absolute;
	inset: 0;
	background: var(--bgui-glass-soft);
	border-radius: 16px;
	box-shadow: var(--bgui-ring);
	pointer-events: none;
}

.bet-panel > :not(.bet-panel-bg) {
	position: relative;
	z-index: 1;
}

/* \u043D\u0435 opacity \u043D\u0430 \u043A\u043D\u043E\u043F\u043A\u0435: \u043E\u043D\u0430 \u043F\u0440\u0435\u0434\u043E\u043A \u0444\u043E\u043D\u0430 \u0441 backdrop-filter \u0438 \u0441\u043B\u043E\u043C\u0430\u043B\u0430 \u0431\u044B \u0440\u0430\u0437\u043C\u044B\u0442\u0438\u0435 */
.bet-panel:disabled > :not(.bet-panel-bg) {
	opacity: 0.6;
}

.bet-step {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
}

.bet-step-bg {
	position: absolute;
	inset: 0;
	background: var(--bgui-glass-soft);
	border-radius: 10px;
	box-shadow: var(--bgui-ring);
	pointer-events: none;
}

.bet-step-icon {
	width: 18px;
	height: 12px;
	position: relative;
	z-index: 1;
	opacity: 0.3;
}

.bet-step:not(:disabled) .bet-step-icon {
	opacity: 1;
}

.bet-minus .bet-step-icon {
	transform: scaleY(-1);
}

/* \u0438\u043D\u0444\u043E\u043B\u0430\u0439\u043D */
.infoline {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	text-align: center;
	position: relative;
	z-index: 1;
	min-width: 0;
	overflow: hidden;
	color: var(--bgui-info-default);
	white-space: nowrap;
}

.infoline[data-tone='win'] .info-primary,
.infoline[data-tone='win'] .info-secondary {
	color: var(--bgui-info-win);
}

.infoline[data-tone='bonus'] .info-primary {
	color: var(--bgui-info-bonus);
}

.info-secondary {
	font-size: 16px;
	opacity: 0.85;
}

.total-cost {
	display:flex;
	flex-direction:column;
	align-items:center;
	justify-content:center;
	white-space: nowrap;
	color: var(--bgui-info-default);
}
.total-cost-value { white-space:pre; }

.total-cost:empty {
	display: none;
}

.total-cost[data-tone='bonus'] {
	color: var(--bgui-info-bonus);
}

.total-cost[data-tone='chance'] {
	color: var(--bgui-info-chance);
}

/* gamble / collect */
.gamble-wrap {
	position: absolute;
	display: flex;
	gap: 12px;
	pointer-events: none;
}

.pill-btn {
	min-width: 160px;
	height: 56px;
	padding: 0 24px;
	border-radius: 28px;
	background: var(--bgui-glass);
	box-shadow: var(--bgui-ring);
	font-size: 20px;
	font-weight: 500;
	text-transform: uppercase;
	text-align: center;
	pointer-events: auto;
}

.pill-btn:hover:not(:disabled) {
	background: var(--bgui-glass-hover);
}

.pill-btn:disabled {
	opacity: 0.5;
}

.collect-btn {
	background: color-mix(in srgb, var(--bgui-accent) 70%, transparent);
	color: #000;
}

.footer {
	display: none;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 desktop (\u043F\u0435\u0440\u0435\u043D\u043E\u0441 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u0430) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.l-desktop .menu-btn {
	left: 24px;
	bottom: 24px;
}

.l-desktop .middle {
	position: absolute;
	left: 124px;
	right: 220px;
	bottom: 24px;
	height: 88px;
	display: flex;
	align-items: center;
	pointer-events: auto;
}

.l-desktop .balance {
	width: 224px;
	height: 88px;
	padding-left: 40px;
	flex: 0 0 auto;
}

.l-desktop .bet-block {
	width: 250px;
	height: 88px;
	flex: 0 0 auto;
	grid-template-columns: 204px 46px;
	grid-template-rows: 38px 38px;
	row-gap: 4px;
}

.l-desktop .bet-panel {
	grid-column: 1;
	grid-row: 1 / 3;
	height: 80px;
	margin: 0 4px;
}

.l-desktop .bet-plus {
	grid-column: 2;
	grid-row: 1;
}

.l-desktop .bet-minus {
	grid-column: 2;
	grid-row: 2;
}

.l-desktop .infoline {
	flex: 1 1 40%;
	height: 88px;
	padding: 0 20px;
}

/* total cost \u043D\u0430 desktop \u2014 \u0432\u043C\u0435\u0441\u0442\u043E \u0438\u043D\u0444\u043E\u043B\u0430\u0439\u043D\u0430, \u043A\u0430\u043A \u0432 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u0435 */
.l-desktop .infoline.has-total-cost .info-primary,
.l-desktop .infoline.has-total-cost .info-secondary,
.l-desktop .total-cost--bet,
.l-desktop .total-cost--footer {
	display: none;
}

.l-desktop .spin-wrap {
	right: 24px;
	bottom: 24px;
}

.l-desktop .spin-controls {
	right: 24px;
	bottom: 208px;
	padding-bottom: 2px;
}

.l-desktop .gamble-wrap {
	right: 220px;
	bottom: 124px;
}

/* Original Pixi artwork includes the antialiased rim. Do not add a second CSS rim. */
.icon-btn .bg { background: var(--pixi-circle) center / 100% 100% no-repeat; box-shadow: none; opacity: .5; backdrop-filter: none; -webkit-backdrop-filter: none; }
.icon-btn:hover:not(:disabled) .bg { background: var(--pixi-circle) center / 100% 100% no-repeat; opacity: .6; }
.icon-btn:active:not(:disabled) .bg { background: var(--pixi-circle) center / 100% 100% no-repeat; opacity: .7; }
.spin-btn .bg, .spin-btn:hover:not(:disabled) .bg, .spin-btn:disabled .bg { background-image: var(--pixi-spin); }
.bonus-btn .bg, .bonus-btn:hover:not(:disabled) .bg, .bonus-btn:active:not(:disabled) .bg { background: var(--bonus-color); opacity: 1; }
.qs-btn.is-on .bg, .auto-btn.is-on .bg { opacity: .6; }
.middle-bg { background: var(--pixi-circle) center / 100% 100% no-repeat; border-radius: 0; border: 44px solid transparent; border-image: var(--pixi-circle) 45 fill / 44px stretch; background: none; box-shadow: none; opacity: .5; backdrop-filter: none; -webkit-backdrop-filter: none; }
.bet-panel-bg { border-radius: 0; background: var(--pixi-bet) center / 100% 100% no-repeat; box-shadow: none; opacity: .3; backdrop-filter: none; -webkit-backdrop-filter: none; }
.bet-step-bg { border-radius: 0; background: var(--pixi-step) center / 100% 100% no-repeat; box-shadow: none; opacity: .3; backdrop-filter: none; -webkit-backdrop-filter: none; }
.bet-caret { display: none; }

/* Mobile uses Pixi design pixels directly: ui-mobile.p.json, no extra scale factor. */
:is(.l-mobile-landscape, .l-mobile-portrait) .middle,
:is(.l-mobile-landscape, .l-mobile-portrait) .spin-controls { display: contents; }
:is(.l-mobile-landscape, .l-mobile-portrait) :is(.balance, .bet-block, .infoline, .spin-controls .icon-btn) { position: absolute; }
:is(.l-mobile-landscape, .l-mobile-portrait) .icon-btn { width: 144px; height: 144px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .icon-btn .bg { background-image: var(--pixi-mobileCircle); }
:is(.l-mobile-landscape, .l-mobile-portrait) :is(.spin-wrap, .spin-btn) { width: 216px; height: 216px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .spin-btn .bg { background-image: var(--pixi-mobileSpin); }
:is(.l-mobile-landscape, .l-mobile-portrait) .spin-btn .fg { width: 120px; height: 128px; }
:is(.l-mobile-landscape, .l-mobile-portrait) :is(.menu-btn, .auto-btn) .fg { width: 72px; height: 72px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .qs-btn .fg { width: 53px; height: 54px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bonus-btn .fg { width: 81px; height: 72px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bonus-btn .bg { background-image: none; background-color: var(--bonus-color); }
:is(.l-mobile-landscape, .l-mobile-portrait) .auto-btn.is-on { width: 228px; border-radius: 72px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .auto-count { font-size: 33px; right: 30px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .auto-btn.is-on .fg { left: 30px; }
:is(.l-mobile-landscape, .l-mobile-portrait) :is(.label, .value) { font-size: 33px; font-weight: 400; line-height: 1.2; }
:is(.l-mobile-landscape, .l-mobile-portrait) .logo { width: 48px; height: 60px; margin: 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .mute { width: 36px; height: 30px; margin: 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .time { font-size: 31px; height: 34px; line-height: 34px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-block { width: 672px; grid-template-columns: 144px 372px 144px; column-gap: 4px; grid-template-rows: 100%; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-panel { min-width: 0; padding: 0 40px; align-items: center; text-align: center; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-panel-bg { background-image: var(--pixi-mobileBet); opacity: .5; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-step-bg { border-radius: 0; background-image: var(--pixi-mobileStep); opacity: .5; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-plus .bet-step-bg { transform: scaleX(-1); }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-step-icon { width: 72px; height: 72px; background: center / contain no-repeat; object-position: -9999px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-plus .bet-step-icon { background-image: var(--pixi-mobilePlus); }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-minus .bet-step-icon { background-image: var(--pixi-mobileMinus); transform: none; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-caret { display: block; position: absolute; right: 13px; top: calc(50% - 10px); width: 29px; height: 20px; background: var(--pixi-mobilePlus); opacity: .5; clip-path: polygon(0 0, 100% 0, 50% 100%); background: currentColor; }
:is(.l-mobile-landscape, .l-mobile-portrait) .infoline { font-size: 33px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .info-secondary { font-size: 33px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .total-cost--infoline { display: none; }

/* Landscape: bottom strip and right-hand column from ui-mobile.p.json. */
.l-mobile-landscape .top { padding: 24px; bottom: 24px; width: 183px; display: block; }
.l-mobile-landscape .top-right { position: absolute; inset: 24px 0 0 24px; margin: 0; display: block; }
.l-mobile-landscape .mute { position: absolute; left: 0; top: 85px; }
.l-mobile-landscape .time { position: absolute; left: 74px; top: 0; margin: 0; }
.l-mobile-landscape .game-name { position: absolute; top: calc(50% - 24px); left: -24px; margin: 0; width:36px; font-size: 30px; line-height:36px; letter-spacing:0; opacity: .5; transform: translateY(-50%) rotate(180deg); }
.l-mobile-landscape .spin-wrap { right: 26px; bottom: 492px; }
.l-mobile-landscape .menu-btn { right: 26px; bottom: 156px; }
.l-mobile-landscape .qs-btn { right: 26px; bottom: 324px; }
.l-mobile-landscape .auto-btn { right: 26px; bottom: 732px; }
.l-mobile-landscape .bonus-btn { right: 26px; bottom: 900px; }
.l-mobile-landscape .middle-bg { inset: auto 708px 32px 24px; height: 120px; border-width: 60px; border-image-width: 60px; border-image-source: var(--pixi-mobileCircle); border-image-slice: 74 fill; }
.l-mobile-landscape .balance { left: 24px; bottom: 32px; height: 120px; width: 260px; padding-left: 48px; }
.l-mobile-landscape .bet-block { right: 24px; bottom: 32px; height: 120px; }
.l-mobile-landscape .infoline { left: 284px; right: 708px; bottom: 32px; height: 120px; padding: 0 20px; }
.l-mobile-landscape .bet-panel-bg { border-radius: 16px; }
.l-mobile-landscape .bet-block.is-locked { width: 380px; grid-template-columns: 372px; }
.l-mobile-landscape .bet-block.is-locked .bet-step { display: none; }
.l-mobile-landscape .total-cost--bet { font-size: 24px; }
.l-mobile-landscape .total-cost--footer { display: none; }
.l-mobile-landscape .gamble-wrap { right: 26px; bottom: 516px; }

/* Portrait: 126px footer, 144px bottom row, 36px gaps, 216px fixed Spin. */
.l-mobile-portrait .middle-bg { display: none; }
.l-mobile-portrait .top { padding: 24px; height: 105px; }
.l-mobile-portrait .top-right { align-items: center; margin: 0; gap: 24px; }
.l-mobile-portrait .time { width: 87px; margin: 0; }
.l-mobile-portrait .game-name { display: none; }
.l-mobile-portrait .footer { display: flex; position: absolute; bottom: 0; left: 0; right: 0; height: 126px; padding: 24px; justify-content: flex-end; align-items: flex-end; gap: 24px; }
.l-mobile-portrait .footer-name { width: 189px; text-align: right; font-size: 33px; line-height: 1.2; opacity: .5; text-transform: uppercase; }
.l-mobile-portrait .balance { left: 24px; bottom: 24px; height: 78px; width: 300px; }
.l-mobile-portrait .bet-block { left: 50%; transform: translateX(-50%); bottom: 126px; height: 144px; }
.l-mobile-portrait .menu-btn { left: max(36px, calc(50% - 514px)); bottom: 126px; }
.l-mobile-portrait .auto-btn { left: max(36px, calc(50% - 514px)); bottom: 306px; }
.l-mobile-portrait .qs-btn { right: max(36px, calc(50% - 514px)); bottom: 126px; }
.l-mobile-portrait .bonus-btn { right: max(36px, calc(50% - 514px)); bottom: 306px; }
.l-mobile-portrait .infoline { width: 530px; left: 50%; transform: translateX(-50%); bottom: 306px; height: 144px; white-space: normal; font-weight: 600; }
.l-mobile-portrait .info-primary { max-width: 376px; }
.l-mobile-portrait .spin-wrap { left: calc(50% - 108px); bottom: 486px; }
.l-mobile-portrait .total-cost--bet { display: none; }
.l-mobile-portrait .total-cost--footer { position: absolute; left: 324px; right: 324px; bottom: 24px; min-height: 78px; text-align: center; font-size: 33px; white-space: normal; }
.l-mobile-portrait .gamble-wrap { bottom: 486px; left: 50%; transform: translateX(-50%); }
/* Token overrides remain available on top of the original artwork. */
.theme[data-custom-glass] :is(.icon-btn:not(.spin-btn):not(.bonus-btn) .bg, .middle-bg) { background: var(--bgui-glass); opacity: 1; border: 0; border-image: none; box-shadow: var(--bgui-ring); border-radius: 999px; backdrop-filter: blur(var(--bgui-blur)); -webkit-backdrop-filter: blur(var(--bgui-blur)); }
.theme[data-custom-glass] .icon-btn:not(.spin-btn):not(.bonus-btn):hover .bg { background: var(--bgui-glass-hover); }
.theme[data-custom-glass] .icon-btn:not(.spin-btn):not(.bonus-btn):active .bg { background: var(--bgui-glass-active); }
.theme[data-custom-glass] :is(.bet-panel-bg, .bet-step-bg) { background: var(--bgui-glass-soft); opacity: 1; box-shadow: var(--bgui-ring); border-radius: 10px; }
.theme[data-custom-spin] .spin-btn .bg { background: var(--bgui-spin-bg); opacity: 1; box-shadow: var(--bgui-ring); }
.theme[data-custom-spin] .spin-btn:hover .bg { background: var(--bgui-spin-hover); }
.theme[data-custom-spin] .spin-btn:disabled .bg { background: var(--bgui-spin-disabled); }
.theme[data-custom-autoplay] .auto-btn.is-on .bg { background: var(--bgui-auto-on); opacity: 1; }

/* Autoplay keeps its idle anchor; the original 9-slice grows left or upward. */
.l-desktop .auto-btn.is-on { width: 88px; }
.auto-btn.is-on .bg {
	background: none !important;
	border: 44px solid transparent;
	border-image: var(--pixi-circle) 45 fill / 44px stretch;
	left: -49px;
	right: auto;
	width: var(--pi-bg-width);
	height: var(--pi-bg-height);
	border-radius: 0;
}
.auto-btn.is-on:not(:disabled) .bg { pointer-events: auto; }
.l-desktop .auto-btn.is-on .fg { left: 17px; top: 18px; transform: none; }
/* Pixi's first stop texture is laid out at its natural 52px before pointer states apply. */
.l-desktop .bar .spin-controls button.auto-btn.is-on.is-fresh-on:not([data-preview-state]) img.fg { width: 52px !important; height: 52px !important; }
.l-desktop .auto-count { left: -29px; right: auto; top: 28px; width: 45px; height: 30px; line-height: 30px; font-size: 24px; font-weight: 700; text-align: center; transform: none; }
:is(.l-mobile-portrait,.l-mobile-landscape) .auto-btn.is-on { width: 144px; border-radius: 0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .auto-btn.is-on .bg { border-width: 72px; border-image: var(--pixi-mobileCircle) 75 fill / 72px stretch; }
:is(.l-mobile-portrait,.l-mobile-landscape) .auto-btn.is-on .fg { left: 36px; top: 36px; transform: none; }
.l-mobile-landscape .auto-btn.is-on .bg { left: -84px; top: 0; }
.l-mobile-landscape .auto-count { left: -86px; right: auto; top: 51.5px; width: 120px; height: 41px; line-height: 41px; font-size: 33px; font-weight: 700; text-align: center; transform: none; }
.l-mobile-portrait .auto-btn.is-on .bg { left: 0; top: -45px; }
.l-mobile-portrait .auto-count { left: 0; right: auto; top: -20px; width: 145px; height: 40px; line-height: 40px; font-size: 33px; font-weight: 400; opacity: .99; text-align: center; transform: none; }
.theme[data-custom-autoplay] .auto-btn.is-on .bg { border: 0; border-radius: 999px; background: var(--bgui-auto-on) !important; }
.theme[data-custom-quick-spin] .qs-btn.is-on .bg { background: var(--bgui-qs-on); opacity: 1; }
.spin-btn[data-tone='bonus'] .bg { background: var(--bgui-spin-bonus); opacity: 1; }
.spin-btn[data-tone='chance'] .bg { background: var(--bgui-spin-chance); opacity: 1; }
/* UIMobile.updatePadding(): tall phones reserve 100/20 design pixels. */
.l-mobile-portrait .bar { --portrait-padding-top: 0px; --portrait-padding-bottom: 0px; }
.l-mobile-portrait.is-tall .bar { --portrait-padding-top: 100px; --portrait-padding-bottom: 20px; }
.l-mobile-portrait .top { top: var(--portrait-padding-top); }
.l-mobile-portrait .balance { bottom: calc(24px + var(--portrait-padding-bottom)); }
.l-mobile-portrait :is(.bet-block,.menu-btn,.qs-btn) { bottom: calc(126px + var(--portrait-padding-bottom)); }
.l-mobile-portrait :is(.auto-btn,.bonus-btn,.infoline) { bottom: calc(306px + var(--portrait-padding-bottom)); }
.l-mobile-portrait .spin-wrap { bottom: calc(486px + var(--portrait-padding-bottom)); }
.l-mobile-portrait .footer { bottom: var(--portrait-padding-bottom); }
/* Landscape UIMobile adds 140/20px padding on wide phones. */
.l-mobile-landscape .top { left: var(--safe-l, 0px); }
.l-mobile-landscape :is(.menu-btn,.qs-btn,.auto-btn,.bonus-btn,.spin-wrap) { right: calc(26px + var(--safe-r, 0px)); }
.l-mobile-landscape .bet-block { width: 626px; grid-template-columns: 144px 330px 144px; right: calc(24px + var(--safe-r, 0px)); bottom: 20px; }
.l-mobile-landscape .balance { left: calc(24px + var(--safe-l, 0px)); bottom: 20px; }
.l-mobile-landscape .middle-bg { left: calc(24px + var(--safe-l, 0px)); right: calc(662px + var(--safe-r, 0px)); bottom: 20px; }
.l-mobile-landscape .infoline { left: calc(284px + var(--safe-l, 0px)); right: calc(662px + var(--safe-r, 0px)); bottom: 20px; }
.l-mobile-landscape .bet-block.is-locked { width: 338px; grid-template-columns: 330px; }
.game-info { left: 0; right: 0; top: 0; height: 30px; transform: none; display: flex; justify-content: space-between; align-items: center; padding: 0 20px; background: rgba(0,0,0,.8); font-size: 16px; text-shadow: none; }
.l-desktop .bar.has-game-info .top { top: 30px; }
.l-mobile-portrait .game-info { top: auto; bottom: 0; height: 60px; font-size: 25px; }
.l-mobile-portrait .has-game-info :is(.footer,.balance,.bet-block,.menu-btn,.qs-btn,.auto-btn,.bonus-btn,.infoline,.spin-wrap) { translate: 0 -60px; }
.l-mobile-landscape .game-info { left: auto; top: 0; right: 0; bottom: 0; width: 80px; height: 100%; flex-direction: column; justify-content: space-around; font-size: 25px; writing-mode: vertical-rl; }
.l-mobile-landscape .bar.has-game-info :is(.spin-wrap,.menu-btn,.qs-btn,.auto-btn,.bonus-btn,.bet-block) { translate: -80px 0; }
/* SpinVM tints the arrows, while the original button background stays black. */
.spin-btn:is([data-tone='bonus'],[data-tone='chance']) .bg { background: var(--pixi-spin) center / 100% 100% no-repeat; opacity: .5; }
:is(.l-mobile-landscape,.l-mobile-portrait) .spin-btn:is([data-tone='bonus'],[data-tone='chance']) .bg { background-image: var(--pixi-mobileSpin); }
.spin-tint { position: absolute; pointer-events: none; }
.spin-btn[data-tone='bonus'] { --spin-icon-color: var(--bgui-spin-bonus); }
.spin-btn[data-tone='chance'] { --spin-icon-color: var(--bgui-spin-chance); }
.spin-btn:is([data-tone='bonus'],[data-tone='chance']) .fg { filter: var(--spin-tint); }
.l-mobile-portrait .bet-panel .label { font-size:27.225px; line-height:33px; margin:3px 0; }
.l-mobile-portrait .bet-panel .value { line-height:40px; margin:3px 0; }
.l-mobile-portrait .balance .label { color:white; opacity:.5; line-height:40px; }
.l-mobile-portrait .balance .value { line-height:40px; }
.l-desktop :is(.balance,.bet-panel) .label { font-size:20px; font-weight:500; line-height:24px; }
.l-desktop :is(.balance,.bet-panel) .value { font-size:24px; font-weight:400; line-height:29px; }
`;var kp=`/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 \u0441\u043B\u043E\u0438 \u043F\u043E\u043F\u0430\u043F\u043E\u0432 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.popups {
	position: absolute;
	inset: 0;
	z-index: 1;
	pointer-events: none;
}

.popup-layer {
	position: absolute;
	inset: 0;
	pointer-events: auto;
}

.popup-layer.is-nonblocking {
	pointer-events: none;
}

.popup-layer.is-nonblocking .popup-panel {
	pointer-events: auto;
}

.fader {
	position: absolute;
	inset: 0;
	background: var(--bgui-fader);
}

.fader.is-transparent {
	background: transparent;
}

.popup-slot {
	position: absolute;
	inset: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 40px;
}

.popup-panel {
	position: relative;
	display: flex;
	flex-direction: column;
	width: 960px;
	max-width: 100%;
	max-height: 100%;
	background: var(--bgui-glass-active);
	border-radius: 24px;
	box-shadow: var(--bgui-ring), 0 20px 60px rgba(0, 0, 0, 0.5);
	overflow: hidden;
	user-select: text;
	-webkit-user-select: text;
}

.popup-header {
	display: flex;
	align-items: center;
	gap: 16px;
	min-height: 80px;
	padding: 0 24px 0 36px;
	border-bottom: 1px solid var(--bgui-ring-color);
	flex: 0 0 auto;
}

.popup-title {
	flex: 1 1 auto;
	font-size: 26px;
	font-weight: 600;
	text-transform: uppercase;
	letter-spacing: 0.02em;
	min-width: 0;
}

.popup-close,
.menu-home {
	width: 52px;
	height: 52px;
	border-radius: 50%;
	background: var(--bgui-btn-secondary);
	display: flex;
	align-items: center;
	justify-content: center;
	flex: 0 0 auto;
}

.popup-close img,
.menu-home img {
	width: 22px;
	height: 22px;
	object-fit: contain;
}

.popup-close:hover,
.menu-home:hover {
	background: color-mix(in srgb, var(--bgui-btn-secondary) 60%, white 15%);
}

.popup-body {
	flex: 1 1 auto;
	overflow-y: auto;
	overscroll-behavior: contain;
	padding: 28px 36px 36px;
	scrollbar-width: thin;
	scrollbar-color: var(--bgui-ring-color) transparent;
}

.section-title {
	font-size: 18px;
	font-weight: 600;
	text-transform: uppercase;
	color: var(--bgui-text-secondary);
	margin: 8px 0 16px;
}

.section-title:not(:first-child) {
	margin-top: 32px;
}

.primary-btn,
.secondary-btn {
	min-height: 60px;
	padding: 0 32px;
	border-radius: 30px;
	font-size: 20px;
	font-weight: 600;
	text-transform: uppercase;
	text-align: center;
}

.primary-btn {
	background: var(--bgui-btn-primary);
	color: #000;
}

.secondary-btn {
	background: var(--bgui-btn-secondary);
}

.primary-btn:hover:not(:disabled) {
	background: color-mix(in srgb, var(--bgui-btn-primary) 85%, white);
}

.secondary-btn:hover:not(:disabled) {
	background: color-mix(in srgb, var(--bgui-btn-secondary) 60%, white 15%);
}

.primary-btn:disabled,
.secondary-btn:disabled {
	opacity: 0.4;
}

.popup-actions {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 16px;
	margin-top: 28px;
}

/* \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C-\u0441\u0442\u0440\u043E\u043A\u0430 */
.check-row {
	display: flex;
	align-items: center;
	gap: 16px;
	min-height: 56px;
	width: 100%;
	text-align: left;
}

.check-box {
	width: 36px;
	height: 36px;
	flex: 0 0 36px;
	border-radius: 10px;
	background: var(--bgui-btn-secondary);
	box-shadow: inset 0 0 0 2px var(--bgui-ring-color);
	display: flex;
	align-items: center;
	justify-content: center;
}

.check-mark {
	width: 20px;
	height: 20px;
	object-fit: contain;
	visibility: hidden;
}

.check-row.is-on .check-box {
	background: var(--bgui-btn-primary);
}

.check-row.is-on .check-mark {
	visibility: visible;
	filter: brightness(0);
}

.check-label {
	font-size: 20px;
}

.check-row:disabled {
	opacity: 0.4;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 autoplay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.popup--autoplay {
	width: 880px;
}

.count-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
	gap: 12px;
}

.count-btn {
	height: 64px;
	border-radius: 16px;
	background: var(--bgui-btn-secondary);
	font-size: 24px;
	font-weight: 600;
	text-align: center;
}

.count-btn:hover {
	background: var(--bgui-btn-primary);
	color: #000;
}

.toggles {
	display: flex;
	flex-wrap: wrap;
	gap: 0 32px;
	margin-top: 20px;
}

.toggles .check-row {
	width: auto;
}

.condition-list {
	display: flex;
	flex-direction: column;
	gap: 4px;
}

.condition-row {
	display: flex;
	align-items: center;
	gap: 16px;
}

.condition-row .check-row {
	flex: 1 1 auto;
}

.num-field {
	flex: 0 0 200px;
}

.num-input {
	width: 100%;
	height: 52px;
	padding: 0 16px;
	border: 0;
	border-radius: 12px;
	background: var(--bgui-btn-secondary);
	box-shadow: inset 0 0 0 2px var(--bgui-ring-color);
	font-size: 20px;
	text-align: right;
	outline: none;
	user-select: text;
	-webkit-user-select: text;
}

.num-input:focus,
.num-field.is-editing .num-input {
	box-shadow: inset 0 0 0 2px var(--bgui-btn-primary);
}

.keypad {
	position: sticky;
	bottom: -36px;
	margin: 24px -36px -36px;
	padding: 16px 36px 24px;
	background: var(--bgui-glass-active);
	border-top: 1px solid var(--bgui-ring-color);
	display: flex;
	gap: 16px;
}

.keypad-grid {
	flex: 1 1 auto;
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 10px;
}

.keypad-key,
.keypad-done {
	height: 64px;
	border-radius: 14px;
	background: var(--bgui-btn-secondary);
	font-size: 28px;
	display: flex;
	align-items: center;
	justify-content: center;
}

.keypad-key img,
.keypad-done img {
	width: 28px;
	height: 28px;
	object-fit: contain;
}

.keypad-done {
	width: 96px;
	height: auto;
	background: var(--bgui-btn-primary);
}

.keypad-done img {
	filter: brightness(0);
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 bet select \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.popup--betSelect {
	width: 820px;
}

.bet-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
	gap: 12px;
}

.bet-option {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 0 12px;
	overflow: hidden;
	height: 64px;
	border-radius: 16px;
	background: var(--bgui-btn-secondary);
	font-size: 22px;
	text-align: center;
	white-space: nowrap;
}

.bet-option-label {
	flex: none;
}

.bet-option:hover {
	background: color-mix(in srgb, var(--bgui-btn-secondary) 60%, white 15%);
}

.bet-option.is-selected {
	background: var(--bgui-btn-primary);
	color: #000;
	font-weight: 600;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 buy bonus \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.popup--buyBonus {
	width: 1280px;
}

.bb-balance {
	font-size: 20px;
	white-space: nowrap;
}

.bb-balance-label {
	color: var(--bgui-text-secondary);
}

.bb-list {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
	gap: 20px;
}

.bb-card {
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
	gap: 10px;
	padding: 20px;
	border-radius: 20px;
	background: var(--bgui-btn-secondary);
	box-shadow: inset 0 0 0 2px transparent;
}

.bb-card[data-kind='buy'] {
	--card-color: var(--bgui-bonus-bought);
}

.bb-card[data-kind='chance'] {
	--card-color: var(--bgui-bonus-chance);
}

.bb-card.is-active {
	box-shadow: inset 0 0 0 3px var(--card-color);
}

.bb-image-wrap {
	width: 100%;
	aspect-ratio: 4 / 3;
	border-radius: 14px;
	overflow: hidden;
	background: rgba(0, 0, 0, 0.3);
}

.bb-image {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.bb-title {
	font-size: 22px;
	font-weight: 600;
	text-transform: uppercase;
}

.bb-desc {
	font-size: 17px;
	color: var(--bgui-text-secondary);
	flex: 1 1 auto;
}

.bb-price {
	font-size: 24px;
	font-weight: 600;
	color: var(--card-color);
}

.bb-action {
	width: 100%;
	background: var(--card-color);
}

.bb-card.is-unavailable .bb-image,
.bb-card.is-unavailable .bb-price {
	opacity: 0.5;
}

.bb-bet {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 12px;
	margin-top: 28px;
}

.round-btn {
	width: 60px;
	height: 60px;
	border-radius: 50%;
	background: var(--bgui-btn-secondary);
	display: flex;
	align-items: center;
	justify-content: center;
}

.round-btn img {
	width: 22px;
	height: 22px;
	object-fit: contain;
}

.round-btn:disabled {
	opacity: 0.35;
}

.bb-bet-panel {
	min-width: 240px;
	height: 60px;
	padding: 0 24px;
	border-radius: 30px;
	background: var(--bgui-btn-secondary);
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.bb-bet-panel .label {
	font-size: 15px;
	color: var(--bgui-text-secondary);
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 \u043C\u0435\u043D\u044E \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.popup--menu {
	width: 1280px;
	height: 860px;
}

.menu-tabs {
	display: flex;
	gap: 8px;
	padding: 12px 24px;
	border-bottom: 1px solid var(--bgui-ring-color);
	flex: 0 0 auto;
	overflow-x: auto;
}

.menu-tab {
	display: flex;
	align-items: center;
	gap: 10px;
	height: 52px;
	padding: 0 20px;
	border-radius: 26px;
	font-size: 18px;
	white-space: nowrap;
	color: var(--bgui-text-secondary);
}

.menu-tab img {
	width: 26px;
	height: 26px;
	object-fit: contain;
	opacity: 0.7;
}

.menu-tab.is-selected {
	background: var(--bgui-btn-secondary);
	color: var(--bgui-text);
}

.menu-tab.is-selected img {
	opacity: 1;
}

.pt-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
	gap: 16px;
}

.pt-symbol {
	display: flex;
	align-items: center;
	gap: 16px;
	padding: 16px;
	border-radius: 18px;
	background: var(--bgui-btn-secondary);
}

.pt-symbol-art {
	position: relative;
	width: 96px;
	height: 96px;
	flex: 0 0 96px;
}

.pt-symbol-img {
	width: 100%;
	height: 100%;
	object-fit: contain;
}

.pt-role {
	position: absolute;
	left: 50%;
	bottom: -6px;
	transform: translateX(-50%);
	padding: 2px 10px;
	border-radius: 10px;
	background: var(--bgui-accent);
	color: #000;
	font-size: 13px;
	font-weight: 700;
	text-transform: uppercase;
	white-space: nowrap;
}

.pt-pays {
	display: flex;
	flex-direction: column;
	gap: 2px;
	min-width: 0;
}

.pt-pay {
	display: flex;
	gap: 12px;
	font-size: 18px;
	white-space: nowrap;
}

.pt-count {
	min-width: 20px;
	font-weight: 600;
	color: var(--bgui-accent);
}

.pt-lines {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
	gap: 14px;
}

.pt-line {
	display: flex;
	flex-direction: column;
	gap: 6px;
	align-items: center;
}

.pt-line-label {
	font-size: 14px;
	color: var(--bgui-text-secondary);
}

.pt-line-grid {
	display: grid;
	gap: 3px;
	width: 100%;
}

.pt-cell {
	aspect-ratio: 1;
	border-radius: 3px;
	background: rgba(255, 255, 255, 0.12);
}

.pt-cell.is-on {
	background: var(--bgui-accent);
}

.pt-section {
	margin-top: 32px;
}

.game-html {
	font-size: 18px;
	line-height: 1.5;
	color: var(--bgui-text);
}

.game-html img {
	max-width: 100%;
	display: inline-block;
}

.game-html a {
	color: var(--bgui-accent);
}

.rules-status {
	padding: 60px 0;
	text-align: center;
	color: var(--bgui-text-secondary);
}

.tab-settings {
	display: flex;
	flex-direction: column;
	gap: 4px;
	max-width: 640px;
}

.volume-row {
	display: flex;
	align-items: center;
	gap: 24px;
	min-height: 64px;
}

.volume-row .check-label {
	min-width: 120px;
}

.volume-slider {
	flex: 1 1 auto;
	height: 36px;
	appearance: none;
	-webkit-appearance: none;
	background: transparent;
	cursor: pointer;
}

.volume-slider::-webkit-slider-runnable-track {
	height: 8px;
	border-radius: 4px;
	background: linear-gradient(to right, var(--bgui-btn-primary) var(--fill, 50%), var(--bgui-btn-secondary) var(--fill, 50%));
}

.volume-slider::-moz-range-track {
	height: 8px;
	border-radius: 4px;
	background: linear-gradient(to right, var(--bgui-btn-primary) var(--fill, 50%), var(--bgui-btn-secondary) var(--fill, 50%));
}

.volume-slider::-webkit-slider-thumb {
	-webkit-appearance: none;
	width: 28px;
	height: 28px;
	margin-top: -10px;
	border-radius: 50%;
	background: #fff;
}

.volume-slider::-moz-range-thumb {
	width: 28px;
	height: 28px;
	border: 0;
	border-radius: 50%;
	background: #fff;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 mini paytable \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.popup--miniPaytable {
	width: auto;
	background: var(--bgui-glass-active);
	border-radius: 24px;
}

.popup--miniPaytable .pt-symbol {
	background: transparent;
	padding: 24px 32px;
	gap: 28px;
}

.popup--miniPaytable .pt-symbol-art {
	width: 180px;
	height: 180px;
	flex-basis: 180px;
}

.popup--miniPaytable[data-size='2'] .pt-symbol-art {
	height: 260px;
}

.popup--miniPaytable .pt-pay {
	font-size: 26px;
}

.mini-coin {
	position: absolute;
	left: 50%;
	top: 50%;
	transform: translate(-50%, -50%);
	font-size: 28px;
	font-weight: 700;
	text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0435 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.popup--realityCheck,
.popup--logout,
.popup--freeRounds,
.popup--modal {
	width: 720px;
}

.popup--logout .popup-header,
.popup--freeRounds .popup-header {
	border-bottom: 0;
	padding: 36px 36px 0;
	text-align: center;
}

.popup--logout .popup-title,
.popup--freeRounds .popup-title {
	text-transform: none;
	text-align: center;
	font-size: 26px;
	line-height: 1.35;
}

.rc-desc,
.modal-message {
	font-size: 20px;
	line-height: 1.45;
}

.modal-tip {
	margin-top: 12px;
	font-size: 17px;
	color: var(--bgui-text-secondary);
}

.rc-table {
	margin-top: 20px;
	border-radius: 16px;
	background: var(--bgui-btn-secondary);
	padding: 8px 24px;
}

.rc-row {
	display: flex;
	justify-content: space-between;
	padding: 12px 0;
	font-size: 20px;
}

.rc-row + .rc-row {
	border-top: 1px solid var(--bgui-ring-color);
}

.rc-label {
	color: var(--bgui-text-secondary);
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 mobile \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.l-mobile-landscape .popup-slot,
.l-mobile-portrait .popup-slot {
	padding: 16px;
}

.l-mobile-landscape .popup--menu,
.l-mobile-landscape .popup--buyBonus,
.l-mobile-landscape .popup--autoplay,
.l-mobile-landscape .popup--betSelect {
	width: 100%;
	height: 100%;
}

.l-mobile-landscape .popup-body {
	padding: 20px 28px 28px;
}

.l-mobile-landscape .bb-list {
	grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.l-mobile-portrait .popup-slot {
	align-items: flex-end;
	padding: 0;
}

.l-mobile-portrait .popup-panel {
	width: 100%;
	max-height: calc(100% - 80px);
	border-radius: 28px 28px 0 0;
}

.l-mobile-portrait .popup--menu {
	height: calc(100% - 80px);
}

.l-mobile-portrait .popup--realityCheck,
.l-mobile-portrait .popup--logout,
.l-mobile-portrait .popup--freeRounds,
.l-mobile-portrait .popup--modal,
.l-mobile-portrait .popup--miniPaytable {
	align-self: center;
	width: calc(100% - 48px);
	border-radius: 24px;
}

.l-mobile-portrait .popup-body {
	padding: 20px 24px 32px;
}

.l-mobile-portrait .menu-tab-label {
	display: none;
}

.l-mobile-portrait .menu-tabs {
	justify-content: space-around;
}

.l-mobile-portrait .bb-list {
	grid-template-columns: 1fr 1fr;
	gap: 14px;
}

.l-mobile-portrait .pt-grid {
	grid-template-columns: 1fr 1fr;
}

.l-mobile-portrait .popup--miniPaytable .pt-symbol {
	flex-direction: column;
}

.l-mobile-portrait .condition-row {
	flex-wrap: wrap;
}

.l-mobile-portrait .num-field {
	flex: 1 1 100%;
	margin: 0 0 8px 52px;
}

/* Dimensions and artwork from ui-lib prefabs; popup texture includes its own shadow. */
.popup-slot { padding: 24px 40px 55px; }
.popup-panel { padding: 40px; background: none; border-radius: 0; box-shadow: none; overflow: visible; isolation: isolate; backdrop-filter: blur(var(--bgui-blur)); -webkit-backdrop-filter: blur(var(--bgui-blur)); }
.popup-panel::before { content: ''; position: absolute; inset: -24px -40px -55px; border: solid transparent; border-width: 50px 50px 70px; border-image: var(--pixi-popup) 50 50 70 50 fill / 50px 50px 70px stretch; pointer-events: none; z-index: -1; }
.popup-header { min-height: 34px; padding: 0; margin-bottom: 30px; border: 0; }
.popup-title { color: var(--bgui-accent); text-align: center; font-size: 28px; font-weight: 700; line-height: 1.2; letter-spacing: normal; }
.popup-close { position: absolute; top: 0; right: 0; width: 40px; height: 40px; border-radius: 0; background: var(--pixi-close) center / contain no-repeat; }
.popup-close img { display: none; }
.popup-close:hover { background: var(--pixi-close) center / contain no-repeat; filter: brightness(1.15); }
.popup-body { padding: 0; min-height: 0; }
.popup--autoplay { width: 521px; }
.popup--betSelect { width: 540px; }
.popup--betSelect .popup-body { max-height: 700px; }
.count-grid { grid-template-columns: repeat(4, 101px); gap: 12px; justify-content: center; }
.count-btn { height: 48px; border-radius: 8px; font-size: 20px; font-weight: 700; }
.section-title { font-size: 20px; font-weight: 500; color: var(--bgui-text); text-transform: none; margin: 0 0 12px; }
.rounds-title { display: flex; align-items: center; gap: 8px; padding-top: 20px; border-top: 1px solid var(--bgui-ring-color); }
.rounds-title::before { content: ''; width: 26px; height: 26px; background: var(--pixi-autoIcon) center / contain no-repeat; }
.stop-title { display: flex; align-items: center; gap: 8px; padding-top: 20px; border-top: 1px solid var(--bgui-ring-color); }
.stop-title::before { content: ''; width: 22px; height: 20px; background: var(--pixi-settingsIcon) center / contain no-repeat; }
.section-title:not(:first-child) { margin-top: 20px; }
.toggles { flex-direction: column; gap: 20px; padding-top: 20px; border-top: 1px solid var(--bgui-ring-color); }
.check-row { min-height: 24px; gap: 10px; }
.check-box { width: 24px; height: 24px; flex: 0 0 24px; border-radius: 0; box-shadow: none; background: var(--pixi-checkbox) center / contain no-repeat; }
.check-row.is-on .check-box { background: var(--pixi-checkboxSelected) center / contain no-repeat; }
.check-mark { display: none; }
.condition-list { gap: 8px; }
.condition-row { gap: 10px; min-height: 48px; }
.condition-row .check-row { min-width: 0; }
.condition-row .check-label { font-size: 20px; line-height: 1.15; }
.num-field { flex: 0 0 92px; }
.num-input { height: 48px; border-radius: 8px; font-size: 15px; font-weight: 700; padding: 10px; }
.bet-grid { grid-template-columns: repeat(3, 139px); justify-content: center; gap: 12px; }
.bet-option { height: 48px; border-radius: 8px; font-size: 20px; font-weight: 700; }
.popup--menu { width: 1180px; height: 98%; padding: 4px 16px 0; }
.popup--menu .popup-header { min-height: 150px; margin: 0; }
.popup--menu .popup-title { font-size: 28px; }
.menu-home { position: absolute; top: 0; left: 0; background: none; }
.menu-tabs { justify-content: space-around; flex: 0 0 auto; border-bottom: 0; border-top: 1px solid var(--bgui-ring-color); padding: 0; gap: 0; margin: 0 -16px; }
.menu-tab { flex: 1; height: 80px; border-radius: 0; justify-content: center; flex-direction: column; gap: 4px; font-size: 16px; padding: 8px 12px; }
.menu-tab img { width: 32px; height: 32px; }
.popup--realityCheck { width: 521px; }
.popup--logout, .popup--modal, .popup--freeRounds { width: 520px; }
.popup--logout .popup-header, .popup--freeRounds .popup-header { padding: 0; }
.popup--logout .popup-title, .popup--freeRounds .popup-title { font-size: 28px; text-transform: uppercase; }
.popup--realityCheck .popup-actions { flex-direction: column; gap: 24px; }
.primary-btn, .secondary-btn { min-height: 56px; border-radius: 8px; font-size: 20px; }
.rc-table { border-radius: 0; background: none; padding: 0; }

:is(.l-mobile-landscape, .l-mobile-portrait) .popup-slot { padding: 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup-panel { padding: 60px; border-radius: 0; background: none; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup-panel::before { inset: 0; border-width: 75px; border-image: var(--pixi-mobilePopup) 74 fill / 75px stretch; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup-header { min-height: 72px; padding: 0; margin-bottom: 60px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup-title { font-size: 60px; font-weight: 600; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup-close { top: 60px; right: 60px; width: 54px; height: 54px; background-image: var(--pixi-mobileClose); }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup-body { padding: 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .section-title { font-size: 45px; margin-bottom: 36px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .rounds-title { padding-top: 0; border-top: 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .rounds-title::before { width: 54px; height: 54px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .stop-title::before { width: 44px; height: 39px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .count-grid { grid-template-columns: repeat(auto-fit, 194px); gap: 36px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .count-btn { height: 144px; font-size: 45px; border-radius: 24px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-grid { grid-template-columns: repeat(auto-fit, 295px); gap: 36px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-option { height: 144px; font-size: 45px; border-radius: 24px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .check-row { gap: 30px; min-height: 72px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .check-label { font-size: 45px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .check-box { width: 72px; height: 72px; flex-basis: 72px; background-image: var(--pixi-mobileCheckbox); }
:is(.l-mobile-landscape, .l-mobile-portrait) .check-row.is-on .check-box { background-image: var(--pixi-mobileCheckboxSelected); }
:is(.l-mobile-landscape, .l-mobile-portrait) .toggles { gap: 60px; margin-top: 60px; padding-top: 60px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .stop-title { margin-top: 60px; padding-top: 60px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .condition-list { gap: 24px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .condition-row { gap: 30px; min-height: 144px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .condition-row .check-label { font-size: 40px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .num-field { flex-basis: 276px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .num-input { height: 144px; font-size: 45px; border-radius: 24px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .primary-btn,
:is(.l-mobile-landscape, .l-mobile-portrait) .secondary-btn { min-height: 144px; font-size: 45px; border-radius: 24px; }
.l-mobile-landscape .popup-panel { max-height: 100%; }
.l-mobile-landscape .popup--menu { height: 100%; }
.l-mobile-portrait .popup-panel { max-height: 100%; }
.l-mobile-portrait .popup-panel::before { border-image-source: var(--pixi-portraitPopup); }
.l-mobile-portrait .popup--autoplay, .l-mobile-portrait .popup--menu { height: 100%; }
.l-mobile-portrait .popup--betSelect { padding-bottom: 90px; }
.l-mobile-portrait .popup--betSelect .popup-body { max-height: 864px; }
.l-mobile-portrait .condition-row { flex-wrap: nowrap; }
.l-mobile-portrait .num-field { margin: 0; flex: 0 0 276px; }
.l-mobile-portrait .popup--menu .popup-header { min-height: 150px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .menu-tab { height: 180px; font-size: 33px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .menu-tab img { width: 72px; height: 72px; }
.l-mobile-portrait .menu-tab-label { display: block; }
/* Selector tint and corner radii from the item-renderer timelines. */
.bet-option { background: #00000f; border-radius: 24px; }
.count-btn { background: #2e3143; border-radius: 24px; }
:is(.l-mobile-landscape, .l-mobile-portrait) :is(.bet-option, .count-btn) { border-radius: 72px; }
/* Buy bonus: vertical mobile cards, horizontal desktop cards. */
.l-desktop .popup--buyBonus { width: max-content; max-width: min(1528px, 100%); }
.bb-list { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }
.bb-card { width: 280px; min-height: 428px; padding: 16px; gap: 0; background: #2e3143; border-radius: 20px; }
.bb-image-wrap { width: 150px; height: 150px; aspect-ratio: auto; border-radius: 0; background: none; margin-bottom: 28px; }
.bb-image { object-fit: contain; }
.bb-title { font-size: 20px; font-weight: 500; margin-bottom: 8px; }
.bb-desc { font-size: 14px; color: var(--bgui-text); }
.bb-price { font-size: 20px; font-weight: 700; color: var(--bgui-accent); margin: 12px 0; }
.bb-action { width: 240px; min-height: 48px; background: var(--bgui-accent); border-radius: 24px; font-size: 20px; }
.bb-bet { gap: 4px; margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--bgui-ring-color); }
.round-btn { width: 80px; height: 80px; }
.bb-bet-panel { min-width: 220px; height: 80px; border-radius: 10px; }
.bb-bet-panel .label { font-size: 20px; color: var(--bgui-text); }
.bb-balance { margin-top: 20px; text-align: center; font-size: 26px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup--buyBonus { height: 100%; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup--buyBonus .popup-body { display: flex; flex-direction: column; overflow: hidden; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-list { display: flex; flex-direction: column; flex-wrap: nowrap; justify-content: flex-start; gap: 20px; overflow-y: auto; min-height: 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-card { flex: 0 0 auto; width: 100%; padding: 50px; gap: 0; border-radius: 36px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-image-wrap { width: 420px; height: 420px; margin-bottom: 30px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-title { font-size: 50px; font-weight: 700; margin-bottom: 30px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-desc { font-size: 42px; min-height: 200px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-price { font-size: 50px; margin: 30px 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-action { width: 100%; min-height: 144px; font-size: 45px; border-radius: 72px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-bet { flex-shrink: 0; margin-top: 30px; gap: 12px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-bet-panel { min-width: 372px; height: 144px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-bet-panel .label { font-size: 33px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .round-btn { width: 144px; height: 144px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .round-btn img { width: 54px; height: 54px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .bb-balance { font-size: 33px; flex-shrink: 0; }
.l-mobile-landscape .bb-card { display: grid; grid-template-columns: 420px 1fr; column-gap: 50px; }
.l-mobile-landscape .bb-image-wrap { grid-column: 1; grid-row: 1 / 4; }
.l-mobile-landscape .bb-action { grid-column: 1 / 3; }
.l-mobile-landscape .bb-desc { min-height: 100px; }
.l-mobile-landscape .bb-title { font-size: 66px; }
.l-mobile-landscape .bb-price { font-size: 60px; }
.menu-game-logo { width: 250px; height: 150px; object-fit: contain; margin: 0 auto; }
.l-mobile-portrait .popup--menu { padding: 0 36px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .menu-game-logo { width: 500px; height: 300px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .popup--menu .popup-header { min-height: 300px; margin: 0; }
:is(.l-mobile-landscape, .l-mobile-portrait) .tab-settings { max-width: none; gap: 60px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .volume-row { min-height: 144px; gap: 60px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .volume-slider { height: 72px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .volume-slider::-webkit-slider-runnable-track { height: 24px; border-radius: 12px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .volume-slider::-webkit-slider-thumb { width: 72px; height: 72px; margin-top: -24px; }
:is(.l-mobile-landscape, .l-mobile-portrait) :is(.rc-desc,.modal-message,.rc-row) { font-size: 45px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .modal-tip { font-size: 40px; }
:is(.l-mobile-landscape, .l-mobile-portrait) .rc-row { padding: 24px 0; }
.l-mobile-portrait :is(.popup--realityCheck,.popup--logout,.popup--freeRounds,.popup--modal) { align-self: auto; width: 100%; padding-bottom: 90px; }
.l-mobile-landscape .popup--modal { width: 56%; }
.l-mobile-landscape .popup--freeRounds { width: 1080px; }
/* Landscape panel is a 10\xD710 flat texture, unlike the 150\xD7150 portrait sheet. */
.l-mobile-landscape .popup-panel::before,
.l-mobile-portrait :is(.popup--autoplay,.popup--menu,.popup--buyBonus)::before { border-width: 5px; border-image: var(--pixi-mobilePopup) 4 fill / 5px stretch; }
:is(.l-mobile-landscape,.l-mobile-portrait) .keypad { bottom: 0; margin: 30px 0 0; padding: 30px 0; gap: 24px; background: #22242f; }
:is(.l-mobile-landscape,.l-mobile-portrait) .keypad-grid { gap: 24px; }
:is(.l-mobile-landscape,.l-mobile-portrait) .keypad-key { height: 120px; font-size: 54px; border-radius: 24px; }
:is(.l-mobile-landscape,.l-mobile-portrait) .keypad-done { width: 144px; }
:is(.l-mobile-landscape,.l-mobile-portrait) .keypad img { width: 54px; height: 54px; }
`;var Sp='.theme { --pb-tex-d2f6f11b5eb9:url("'+a("assets/desktop/d39ec6fa7f798202265f5d9d.png")+'"); --pb-tex-effc0b505863:url("'+a("assets/desktop/d7ce4028db036ebd9e0eb586.png")+'"); --pb-tex-7968d2ad0602:url("'+a("assets/desktop/d7f827e9c3557e5146667585.png")+'"); --pb-tex-68901c6c2a63:url("'+a("assets/desktop/f9727e883385bae89ed223f3.png")+'"); --pb-tex-9df836c84018:url("'+a("assets/desktop/2afdb233c43edfdc58722644.png")+'"); --pb-tex-5f4cee84d10c:url("'+a("assets/desktop/b8b9315fcc4f4d9e5d9ffd5f.png")+'"); --pb-tex-6eda18d8cc11:url("'+a("assets/desktop/6df625bfc0e844451b7bd7bd.png")+'"); --pb-tex-14835a3bb385:url("'+a("assets/desktop/4cccd2b641c184fc95c3ceda.png")+'"); --pb-tex-3767af05e7e6:url("'+a("assets/desktop/32e7a8db69bf6f4da31f45ad.png")+'"); --pb-tex-50115a4eb244:url("'+a("assets/desktop/8e2550e3c30b8e2d8dc99aaf.png")+'"); --pb-tex-fa81328ad6a5:url("'+a("assets/shared/dfb56081e829319263d52a43.png")+'"); --pb-tex-05e85187fac1:url("'+a("assets/shared/78697dd5b0899f5126bacf6e.png")+'"); --pb-tex-e1442e986a40:url("'+a("assets/shared/fb967c56901ffddb7fcfe3bd.png")+'"); --pb-tex-708f845b3d8b:url("'+a("assets/shared/5ca3d8e337536e2166e02d36.png")+'"); --pb-tex-9273d78ef319:url("'+a("assets/desktop/6b791c63c02170b86f6825f6.png")+'"); --pb-tex-a4bb880edd7a:url("'+a("assets/desktop/7d82c63d79871ffabbddee53.png")+'"); --pb-tex-7cd66fe53199:url("'+a("assets/desktop/11d75d3e9f89f72b5e76c4b4.png")+'"); --pb-tex-bca5dc63a530:url("'+a("assets/desktop/ef86d6438a7a726f28242f74.png")+'"); --pb-tex-0202d403fd7e:url("'+a("assets/desktop/454457aac9b2f3812caf4c6d.png")+'"); --pb-tex-60caf0d29683:url("'+a("assets/shared/15cdb283146bfcd250f6fade.png")+'"); --pb-tex-ecb2697b89f1:url("'+a("assets/desktop/98d6f556e6561248dd5f8e77.png")+'"); --pb-tex-bd9b54773020:url("'+a("assets/desktop/c58c0fc7cac85e62bf5617bb.png")+'"); --pb-tex-d0594442b674:url("'+a("assets/desktop/5ff143d7f999247cee242fc5.png")+'"); --pb-tex-f160d269caeb:url("'+a("assets/desktop/94f59edbf8ad3ddd9fef475b.png")+'"); --pb-tex-684afc631d2d:url("'+a("assets/desktop/0583a062394c73a6422e3e04.png")+'"); --pb-tex-94937526e5ba:url("'+a("assets/shared/bd918eacc2d513d9bd08e9a2.png")+'"); --pb-tex-b021c17730c8:url("'+a("assets/desktop/9bc9d44f9ea86d4de0ce83d9.png")+'"); --pb-tex-52cfdeb4cd7d:url("'+a("assets/mobile/ecf3be4e1b11ad4f3b2e5c81.png")+'"); --pb-tex-e098a590093e:url("'+a("assets/mobile/b3a80cafa0c15a130c9e5d70.png")+'"); --pb-tex-f73006832d3a:url("'+a("assets/mobile/9c9910178bf12cd63f7d4243.png")+'"); --pb-tex-0b204a17b06e:url("'+a("assets/mobile/3a7ac10f8bb8b7e080109bbc.png")+'"); --pb-tex-89556a241934:url("'+a("assets/mobile/098d0176722ffd71d33b1a46.png")+'"); --pb-tex-124d03ecca7a:url("'+a("assets/mobile/2d068b731833534ff1148e86.png")+'"); --pb-tex-c3d4347cb815:url("'+a("assets/mobile/7b11393ec922f2f37b1daa65.png")+'"); --pb-tex-5af06ad0a8d0:url("'+a("assets/mobile/0d59f7440a0251e6c13d4a1f.png")+'"); --pb-tex-96fbc73a0ec3:url("'+a("assets/mobile/c8611f7e58a87f206ac9eef1.png")+'"); --pb-tex-fc9ccafa5c76:url("'+a("assets/mobile/1e9ae91985f61f6a23be0191.png")+'"); --pb-tex-b6e8392e1cec:url("'+a("assets/mobile/429d7d1d6ed4d086a54199c6.png")+'"); --pb-tex-db60c28372f3:url("'+a("assets/mobile/e87243c900d907a24ce486e2.png")+'"); --pb-tex-7a537b77aac1:url("'+a("assets/mobile/36009347534b9abe38fcd8a6.png")+'"); --pb-tex-a95af714adf1:url("'+a("assets/mobile/9934fc6203ae2f2b10633410.png")+'"); --pb-tex-1c2e4e38121a:url("'+a("assets/mobile/3f61e892ec549770a2222e01.png")+'"); --pb-tex-584e0d5cbc85:url("'+a("assets/mobile/ce4f0999ba97f8355e2d07ca.png")+'"); --pb-tex-21cc1e273f24:url("'+a("assets/mobile/aa06090a784ddc80bda11331.png")+'"); --pb-tex-d3494bf0914f:url("'+a("assets/mobile/e312361887d4a6ed3fe520d3.png")+'"); --pb-tex-b261d6f3afb9:url("'+a("assets/mobile/46730e7a819de39b1049724d.png")+'"); --pb-tex-b2b3787983c0:url("'+a("assets/mobile/d9f9b9e78e920249f52c5c72.png")+'"); --pb-tex-fef2ac82e32f:url("'+a("assets/shared/9b532467245ed70cc233340e.png")+'"); --pb-tex-729eeecec653:url("'+a("assets/mobile/a29a4b20d0a238070e4ff461.png")+'"); --pb-tex-29f6b5ba8830:url("'+a("assets/mobile/91142c40d8c7ca6d034ec760.png")+'"); --pb-tex-206b9478800f:url("'+a("assets/mobile/14cc29626eeaaba5213b06c1.png")+'"); --pb-tex-3f23a7c6d210:url("'+a("assets/mobile/30f8d561f2eec60fa8d935e3.png")+'"); --pb-tex-e7254350f7b9:url("'+a("assets/mobile/6e56554896ca810f948070dc.png")+'"); --pb-tex-e1a80574d7df:url("'+a("assets/mobile/78ea2a19b3d19d2cc0114212.png")+'"); --pb-tex-a4a221a84fcd:url("'+a("assets/mobile/f49019048e1de6f4a11b2e8e.png")+'"); --pb-tex-5dc89ad9dfd9:url("'+a("assets/mobile/c693d3b65efe47174d0a6e30.png")+'"); --pb-tex-f3e47902eccc:url("'+a("assets/desktop/a4a170a4da19e702b2b8fd31.png")+'"); --pb-tex-9c2eef10dce6:url("'+a("assets/desktop/5c28082ab0be66b67eeb4ab9.png")+'"); --pb-tex-14e129d0b049:url("'+a("assets/mobile/a94f020f764531d6609d3ce2.png")+'"); --pb-tex-eb29f5cab1ed:url("'+a("assets/mobile/ea35ecdd076f55a07e923011.png")+'"); --pb-tex-6b3c563e650a:url("'+a("assets/desktop/2090f3d7f447c65162f64317.png")+'"); --pb-tex-9171207fbdaf:url("'+a("assets/desktop/70b30eb78820c9450e6c25dc.png")+'"); --pb-tex-700892fbc79a:url("'+a("assets/mobile/622bb6afcc5292a0ff778ac5.png")+'"); --pb-tex-3fb069cfe8f4:url("'+a("assets/mobile/4097458ee576255fbeea8e0e.png")+'"); --pb-tex-faaaf23dc918:url("'+a("assets/desktop/b49262321f2bbdf95b145118.png")+'"); --pb-tex-e6a466f1e347:url("'+a("assets/desktop/133b65c0bac2d28210f93966.png")+'"); --pb-tex-ffc7e20c3691:url("'+a("assets/mobile/42154ed7cdae1128f0f3a1eb.png")+'"); --pb-tex-7efe10c7d15b:url("'+a("assets/mobile/3a2b67bb0f722c831b9ca45c.png")+'"); --pb-tex-b094e1b6020e:url("'+a("assets/desktop/01198f47e44aa073b80a7522.png")+'"); --pb-tex-f8e21b51e3f5:url("'+a("assets/desktop/f447901657519b8b648670fc.png")+'"); --pb-tex-b42be2a1482e:url("'+a("assets/mobile/70dea6cdbc523c7bfc533803.png")+'"); --pb-tex-66536a10f0ac:url("'+a("assets/desktop/24c7f2d23af5096d302f741f.png")+'"); --pb-tex-ec79a6d502d5:url("'+a("assets/shared/6594d9bb280b9b46ed14b9b6.png")+'"); --pb-tex-064ab82e8822:url("'+a("assets/desktop/30edcba61a36d127f54de8e8.png")+'"); --pb-tex-dfc9967db99f:url("'+a("assets/shared/50a942d92aed30bacda1066a.png")+'"); --pb-tex-0d4fea3175ad:url("'+a("assets/mobile/79ab8e0d18e5b63e650efbf9.png")+'"); --pb-tex-a011c8d0e626:url("'+a("assets/mobile/bf14dc46c6085bb38de2a137.png")+'"); --pb-tex-2d7cdb025876:url("'+a("assets/mobile/dc58e054fad44001037d7996.png")+'"); --pb-tex-36d8b3c16e72:url("'+a("assets/mobile/fd93eef734e8ce758c17ca97.png")+'"); --pb-tex-9c4610d65562:url("'+a("assets/shared/8b52b341a47c87900a2a8cc9.png")+'"); --pb-tex-e772fde2de76:url("'+a("assets/mobile/beb8399a3f2cd4ef8585240a.png")+'"); --pb-tex-9954e3d2408f:url("'+a("assets/mobile/b2e2a63f9f2939ec954a2aac.png")+'"); --pb-tex-885e124e25cd:url("'+a("assets/mobile/55b952dd85602fb37ff049a4.png")+'"); --pb-tex-f3e230a518c7:url("'+a("assets/mobile/9972e22587f8a87d710584ef.png")+`"); }
/* Generated from original Pixi timeline labels by scripts/pixi-button-states.mjs. */
.l-desktop .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d2f6f11b5eb9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(60 64 86); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-effc0b505863); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d2f6f11b5eb9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d2f6f11b5eb9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7968d2ad0602); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 222 55); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-68901c6c2a63); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7968d2ad0602); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7968d2ad0602); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9df836c84018); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9df836c84018); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9df836c84018); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9df836c84018); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5f4cee84d10c); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5f4cee84d10c); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5f4cee84d10c); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5f4cee84d10c); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-6eda18d8cc11); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 254 / 1); }
.l-desktop .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(54 57 79); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-14835a3bb385); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-6eda18d8cc11); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-6eda18d8cc11); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3767af05e7e6); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-50115a4eb244); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3767af05e7e6); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3767af05e7e6); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .primary-btn { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3767af05e7e6); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .primary-btn:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-50115a4eb244); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .primary-btn:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3767af05e7e6); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--modal .primary-btn:is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3767af05e7e6); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
.l-desktop .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 196 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-05e85187fac1); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
.l-desktop .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 0.9; --pb-opacity: 0.5; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
.l-desktop .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
.l-desktop .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-708f845b3d8b); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
.l-desktop .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
.l-desktop .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 0.5; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
.l-desktop .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9273d78ef319); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9273d78ef319); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9273d78ef319); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9273d78ef319); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9273d78ef319); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9273d78ef319); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 40); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4bb880edd7a); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 40); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4bb880edd7a); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7cd66fe53199); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bca5dc63a530); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: bold; font-size: 20px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(253 252 252); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0202d403fd7e); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-60caf0d29683); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(209 209 209); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-ecb2697b89f1); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(176 176 176); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bd9b54773020); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(253 252 252); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0202d403fd7e); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-60caf0d29683); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(209 209 209); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-ecb2697b89f1); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(176 176 176); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-bd9b54773020); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d0594442b674); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d0594442b674); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(209 209 209); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f160d269caeb); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(176 176 176); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-684afc631d2d); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d0594442b674); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d0594442b674); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(209 209 209); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f160d269caeb); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(176 176 176); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-684afc631d2d); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-desktop .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-94937526e5ba); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-94937526e5ba); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-94937526e5ba); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-94937526e5ba); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b021c17730c8); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b021c17730c8); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b021c17730c8); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b021c17730c8); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-52cfdeb4cd7d); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-52cfdeb4cd7d); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-52cfdeb4cd7d); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-52cfdeb4cd7d); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e098a590093e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e098a590093e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e098a590093e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .count-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e098a590093e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f73006832d3a); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f73006832d3a); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f73006832d3a); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(0 0 15); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f73006832d3a); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0b204a17b06e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0b204a17b06e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0b204a17b06e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0b204a17b06e); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-89556a241934); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 254 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(54 57 79); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-124d03ecca7a); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-89556a241934); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-89556a241934); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-c3d4347cb815); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5af06ad0a8d0); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-c3d4347cb815); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-c3d4347cb815); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .primary-btn { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-c3d4347cb815); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .primary-btn:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5af06ad0a8d0); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .primary-btn:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-c3d4347cb815); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .primary-btn:is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-c3d4347cb815); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 196 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-05e85187fac1); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1442e986a40); --pb-bg-opacity: 0.9; --pb-opacity: 0.5; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-708f845b3d8b); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .primary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 0.9; --pb-opacity: 0.5; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 0.9; --pb-text: rgb(0 0 0 / 0.9); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fc9ccafa5c76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fc9ccafa5c76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fc9ccafa5c76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fc9ccafa5c76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fc9ccafa5c76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fc9ccafa5c76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-96fbc73a0ec3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 40); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b6e8392e1cec); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-db60c28372f3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-db60c28372f3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-db60c28372f3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 40); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b6e8392e1cec); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-db60c28372f3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-db60c28372f3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-db60c28372f3); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7a537b77aac1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a95af714adf1); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-1c2e4e38121a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-584e0d5cbc85); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-584e0d5cbc85); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(209 209 209); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-21cc1e273f24); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(176 176 176); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d3494bf0914f); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-584e0d5cbc85); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-584e0d5cbc85); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(209 209 209); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-21cc1e273f24); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(176 176 176); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-d3494bf0914f); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b261d6f3afb9); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b261d6f3afb9); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b261d6f3afb9); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b261d6f3afb9); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b2b3787983c0); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b2b3787983c0); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b2b3787983c0); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .check-row:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b2b3787983c0); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .popup--freeRounds .primary-btn { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--freeRounds .primary-btn:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-708f845b3d8b); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--freeRounds .primary-btn:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-desktop .popup--freeRounds .primary-btn:is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-fa81328ad6a5); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 24 24 24 24 fill; --pb-border: 24px 24px 24px 24px; font-weight: 700; font-size: 24px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--freeRounds .primary-btn { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--freeRounds .primary-btn:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3f23a7c6d210); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--freeRounds .primary-btn:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--freeRounds .primary-btn:is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 0.7; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 0.7; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-key:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e7254350f7b9); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 0.7; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 0.7; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .keypad-done:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e1a80574d7df); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 75 75 75 75 fill; --pb-border: 75px 75px 75px 75px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="buy"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 153 0); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a4a221a84fcd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-mobile-landscape .bb-card[data-kind="chance"] .bb-action:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-5dc89ad9dfd9); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 65 0 65 fill; --pb-border: 0px 65px 0px 65px; font-weight: bold; font-size: 45px; --pb-text-opacity: 0.2; --pb-text: rgb(0 0 0 / 0.2); }
.l-desktop .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f3e47902eccc); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f3e47902eccc); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f3e47902eccc); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f3e47902eccc); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9c2eef10dce6); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9c2eef10dce6); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9c2eef10dce6); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9c2eef10dce6); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-14e129d0b049); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-14e129d0b049); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-14e129d0b049); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-14e129d0b049); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-eb29f5cab1ed); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-eb29f5cab1ed); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-eb29f5cab1ed); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="paytable"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-eb29f5cab1ed); --pb-bg-opacity: 0.6; --pb-opacity: 0.6; }
.l-desktop .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-6b3c563e650a); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-6b3c563e650a); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-6b3c563e650a); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-6b3c563e650a); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9171207fbdaf); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9171207fbdaf); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9171207fbdaf); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9171207fbdaf); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-700892fbc79a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-700892fbc79a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-700892fbc79a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-700892fbc79a); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3fb069cfe8f4); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3fb069cfe8f4); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3fb069cfe8f4); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="about"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3fb069cfe8f4); --pb-bg-opacity: 0.6; --pb-opacity: 0.6; }
.l-desktop .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-faaaf23dc918); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-faaaf23dc918); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-faaaf23dc918); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-faaaf23dc918); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e6a466f1e347); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e6a466f1e347); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e6a466f1e347); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e6a466f1e347); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-ffc7e20c3691); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-ffc7e20c3691); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-ffc7e20c3691); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-ffc7e20c3691); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7efe10c7d15b); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7efe10c7d15b); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7efe10c7d15b); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="settings"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-7efe10c7d15b); --pb-bg-opacity: 0.6; --pb-opacity: 0.6; }
.l-desktop .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b094e1b6020e); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b094e1b6020e); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b094e1b6020e); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b094e1b6020e); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-desktop .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f8e21b51e3f5); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f8e21b51e3f5); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f8e21b51e3f5); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
.l-desktop .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f8e21b51e3f5); --pb-bg-opacity: 1; --pb-opacity: 1; font-weight: 400; font-size: 20px; --pb-text-opacity: 1; --pb-text: rgb(255 204 41 / 1); }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab="history"]:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-b42be2a1482e); --pb-bg-opacity: 1; --pb-opacity: 1; }
.l-desktop .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:21.200000000000003px; --pi-icon-height:17.6px; --pi-icon-x:1.4000000000000001px; --pi-icon-y:1.6px; }
.l-desktop .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:22.259999999999998px; --pi-icon-height:18.48px; --pi-icon-x:1.05px; --pi-icon-y:1.26px; }
.l-desktop .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.9; --pi-icon-width:21.200000000000003px; --pi-icon-height:17.6px; --pi-icon-x:1.4000000000000001px; --pi-icon-y:1.6px; }
.l-desktop .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.5; --pi-icon-width:21.200000000000003px; --pi-icon-height:17.6px; --pi-icon-x:1.4000000000000001px; --pi-icon-y:1.6px; }
.l-desktop .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:22px; --pi-icon-height:17.2px; --pi-icon-x:1.4000000000000001px; --pi-icon-y:1.6px; }
.l-desktop .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:23.099999999999998px; --pi-icon-height:18.06px; --pi-icon-x:1.05px; --pi-icon-y:1.26px; }
.l-desktop .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.9; --pi-icon-width:22px; --pi-icon-height:17.2px; --pi-icon-x:1.4000000000000001px; --pi-icon-y:1.6px; }
.l-desktop .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.5; --pi-icon-width:22px; --pi-icon-height:17.2px; --pi-icon-x:1.4000000000000001px; --pi-icon-y:1.6px; }
.l-desktop .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:1; --pi-icon-width:117.85199999999999px; --pi-icon-height:125.58px; --pi-icon-x:33.534px; --pi-icon-y:29.733999999999998px; }
.l-desktop .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:1; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:31.5px; --pi-icon-y:27.55px; }
.l-desktop .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:0.7; --pi-icon-width:117.85199999999999px; --pi-icon-height:125.58px; --pi-icon-x:33.534px; --pi-icon-y:29.733999999999998px; }
.l-desktop .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:0.3; --pi-icon-width:117.85199999999999px; --pi-icon-height:125.58px; --pi-icon-x:33.534px; --pi-icon-y:29.733999999999998px; }
.l-desktop .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:1; --pi-icon-width:117.85199999999999px; --pi-icon-height:125.58px; --pi-icon-x:33.534px; --pi-icon-y:29.733999999999998px; }
.l-desktop .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:1; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:31.5px; --pi-icon-y:27.55px; }
.l-desktop .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:0.7; --pi-icon-width:117.85199999999999px; --pi-icon-height:125.58px; --pi-icon-x:33.534px; --pi-icon-y:29.733999999999998px; }
.l-desktop .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:185.9784946236559px; --pi-bg-x:-1.9784946236559138px; --pi-bg-height:185.9784946236559px; --pi-bg-y:-1.9784946236559138px; --pi-icon-alpha:0.3; --pi-icon-width:117.85199999999999px; --pi-icon-height:125.58px; --pi-icon-x:33.534px; --pi-icon-y:29.733999999999998px; }
.l-desktop .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:47.996px; --pi-icon-height:47.996px; --pi-icon-x:20px; --pi-icon-y:20px; }
.l-desktop .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:52px; --pi-icon-height:52px; --pi-icon-x:18px; --pi-icon-y:18px; }
.l-desktop .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:47.996px; --pi-icon-height:47.996px; --pi-icon-x:20px; --pi-icon-y:20px; }
.l-desktop .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:47.996px; --pi-icon-height:47.996px; --pi-icon-x:20px; --pi-icon-y:20px; }
.l-desktop .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:47.996px; --pi-icon-height:47.996px; --pi-icon-x:20px; --pi-icon-y:20px; }
.l-desktop .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:52px; --pi-icon-height:52px; --pi-icon-x:18px; --pi-icon-y:18px; }
.l-desktop .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:47.996px; --pi-icon-height:47.996px; --pi-icon-x:20px; --pi-icon-y:20px; }
.l-desktop .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:47.996px; --pi-icon-height:47.996px; --pi-icon-x:20px; --pi-icon-y:20px; }
.l-desktop .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:48px; --pi-icon-height:48px; }
.l-desktop .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:52px; --pi-icon-height:52px; }
.l-desktop .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:48px; --pi-icon-height:48px; }
.l-desktop .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:48px; --pi-icon-height:48px; }
.l-desktop .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:136px; --pi-bg-x:-24px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:49.92px; --pi-icon-height:49.92px; }
.l-desktop .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:136px; --pi-bg-x:-24px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:54.08px; --pi-icon-height:54.08px; }
.l-desktop .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:136px; --pi-bg-x:-24px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:49.92px; --pi-icon-height:49.92px; }
.l-desktop .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:136px; --pi-bg-x:-24px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:49.92px; --pi-icon-height:49.92px; }
.l-desktop .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:28.0035px; --pi-icon-height:28.448px; --pi-icon-x:32.99925px; --pi-icon-y:29.7775px; }
.l-desktop .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:30.491999999999997px; --pi-icon-height:30.976px; --pi-icon-x:31.466px; --pi-icon-y:28.58px; }
.l-desktop .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:28.0035px; --pi-icon-height:28.448px; --pi-icon-x:32.99925px; --pi-icon-y:29.7775px; }
.l-desktop .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:28.0035px; --pi-icon-height:28.448px; --pi-icon-x:32.99925px; --pi-icon-y:29.7775px; }
.l-desktop .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:28.0035px; --pi-icon-height:28.448px; --pi-icon-x:32.99925px; --pi-icon-y:29.7775px; }
.l-desktop .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:30.491999999999997px; --pi-icon-height:30.976px; --pi-icon-x:31.466px; --pi-icon-y:28.58px; }
.l-desktop .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:28.0035px; --pi-icon-height:28.448px; --pi-icon-x:32.99925px; --pi-icon-y:29.7775px; }
.l-desktop .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:30.491999999999997px; --pi-icon-height:30.976px; --pi-icon-x:31.466px; --pi-icon-y:28.58px; }
.l-desktop .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:1; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:53.04px; --pi-icon-height:53.04px; --pi-icon-x:17.49px; --pi-icon-y:18.94px; }
.l-desktop .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.8; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:56.160000000000004px; --pi-icon-height:56.160000000000004px; --pi-icon-x:15.46px; --pi-icon-y:16.759999999999998px; }
.l-desktop .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:53.04px; --pi-icon-height:53.04px; --pi-icon-x:17.49px; --pi-icon-y:18.94px; }
.l-desktop .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:53.04px; --pi-icon-height:53.04px; --pi-icon-x:17.49px; --pi-icon-y:18.94px; }
.l-desktop .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:1; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:49.998000000000005px; --pi-icon-height:49.998000000000005px; --pi-icon-x:18px; --pi-icon-y:19.51925px; }
.l-desktop .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.8; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:54.001999999999995px; --pi-icon-height:54.001999999999995px; --pi-icon-x:16px; --pi-icon-y:18.48075px; }
.l-desktop .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:49.998000000000005px; --pi-icon-height:49.998000000000005px; --pi-icon-x:18px; --pi-icon-y:19.51925px; }
.l-desktop .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:49.998000000000005px; --pi-icon-height:49.998000000000005px; --pi-icon-x:18px; --pi-icon-y:19.51925px; }
.l-desktop .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.3; --pi-bg-width:46px; --pi-bg-x:0px; --pi-bg-height:38px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:18px; --pi-icon-height:12px; --pi-icon-x:14px; --pi-icon-y:13px; }
.l-desktop .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.7; }
.l-desktop .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.3; }
.l-desktop .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.7; }
.l-desktop .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-66536a10f0ac); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 80 fill; --pb-border: 0px 0px 0px 80px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.3; }
.l-desktop .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.7; }
.l-desktop .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.3; }
.l-desktop .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-desktop .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.7; }
.l-desktop .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-064ab82e8822); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.3; }
.l-desktop .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:56px; --pi-icon-height:44px; --pi-icon-x:16px; --pi-icon-y:22px; }
.l-desktop .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:59.976px; --pi-icon-height:47.123999999999995px; --pi-icon-x:14px; --pi-icon-y:20px; }
.l-desktop .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:56px; --pi-icon-height:44px; --pi-icon-x:16px; --pi-icon-y:22px; }
.l-desktop .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:56px; --pi-icon-height:44px; --pi-icon-x:16px; --pi-icon-y:22px; }
.l-desktop .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:56px; --pi-icon-height:44px; --pi-icon-x:16px; --pi-icon-y:22px; }
.l-desktop .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:59.976px; --pi-icon-height:47.123999999999995px; --pi-icon-x:14px; --pi-icon-y:20px; }
.l-desktop .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:56px; --pi-icon-height:44px; --pi-icon-x:16px; --pi-icon-y:22px; }
.l-desktop .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:88px; --pi-bg-x:0px; --pi-bg-height:88px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:56px; --pi-icon-height:44px; --pi-icon-x:16px; --pi-icon-y:22px; }
.l-desktop .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:78px; --pi-icon-height:78px; --pi-icon-x:53px; --pi-icon-y:53px; }
.l-desktop .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:81.978px; --pi-icon-height:81.978px; --pi-icon-x:51px; --pi-icon-y:51px; }
.l-desktop .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:78px; --pi-icon-height:78px; --pi-icon-x:53px; --pi-icon-y:53px; }
.l-desktop .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:0.5; --pi-bg-alpha:0.5; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:78px; --pi-icon-height:78px; --pi-icon-x:53px; --pi-icon-y:53px; }
.l-desktop .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:78px; --pi-icon-height:78px; --pi-icon-x:53px; --pi-icon-y:53px; }
.l-desktop .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:81.978px; --pi-icon-height:81.978px; --pi-icon-x:51px; --pi-icon-y:51px; }
.l-desktop .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:78px; --pi-icon-height:78px; --pi-icon-x:53px; --pi-icon-y:53px; }
.l-desktop .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:0.5; --pi-bg-alpha:0.5; --pi-bg-width:184px; --pi-bg-x:0px; --pi-bg-height:184px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:78px; --pi-icon-height:78px; --pi-icon-x:53px; --pi-icon-y:53px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:31.799999999999997px; --pi-icon-height:26.4px; --pi-icon-x:2.1px; --pi-icon-y:2.4px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:31.799999999999997px; --pi-icon-height:26.4px; --pi-icon-x:2.1px; --pi-icon-y:2.4px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.5; --pi-icon-width:31.799999999999997px; --pi-icon-height:26.4px; --pi-icon-x:2.1px; --pi-icon-y:2.4px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.5; --pi-icon-width:31.799999999999997px; --pi-icon-height:26.4px; --pi-icon-x:2.1px; --pi-icon-y:2.4px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:33px; --pi-icon-height:25.8px; --pi-icon-x:2.1px; --pi-icon-y:2.6999999999999997px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:1; --pi-icon-width:33px; --pi-icon-height:25.8px; --pi-icon-x:2.1px; --pi-icon-y:2.6999999999999997px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.5; --pi-icon-width:33px; --pi-icon-height:25.8px; --pi-icon-x:2.1px; --pi-icon-y:2.6999999999999997px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .mute:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-icon-alpha:0.5; --pi-icon-width:33px; --pi-icon-height:25.8px; --pi-icon-x:2.1px; --pi-icon-y:2.6999999999999997px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:1; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .spin-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:216px; --pi-bg-x:0px; --pi-bg-height:216px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:122px; --pi-icon-height:130px; --pi-icon-x:47px; --pi-icon-y:43px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:0.8; --pi-bg-alpha:1; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:0.5; --pi-bg-alpha:1; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:228px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:228px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:0.8; --pi-bg-alpha:1; --pi-bg-width:228px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:0.5; --pi-bg-alpha:1; --pi-bg-width:228px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:192px; --pi-bg-y:-45px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:192px; --pi-bg-y:-45px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:192px; --pi-bg-y:-45px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-portrait .auto-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:192px; --pi-bg-y:-45px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .qs-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:53px; --pi-icon-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:1; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.8; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:1; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.71; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bonus-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:81px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-plus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-150px; --pi-bg-x:144px; --pi-bg-height:150px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-minus:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:144px; --pi-bg-x:0px; --pi-bg-height:144px; --pi-bg-y:0px; --pi-icon-alpha:0.3; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.7; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.3; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.7; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.3; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.7; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.3; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.7; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-0d4fea3175ad); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 0 fill; --pb-border: 0px 0px 0px 0px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.3; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .gamble-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:168.00000000000003px; --pi-bg-x:0px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:90px; --pi-icon-height:70px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.6; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.7; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:0.5; --pi-bg-alpha:0.5; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:1; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pi-opacity:1; --pi-bg-alpha:0.5; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .collect-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pi-opacity:0.5; --pi-bg-alpha:0.5; --pi-bg-width:-168.00000000000003px; --pi-bg-x:168.00000000000003px; --pi-bg-height:168.00000000000003px; --pi-bg-y:0px; --pi-icon-alpha:0.7; --pi-icon-width:72px; --pi-icon-height:72px; }
.l-mobile-landscape .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.7; }
.l-mobile-landscape .bb-bet .round-btn:first-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.3; }
.l-mobile-landscape .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.7; }
.l-mobile-landscape .bb-bet .round-btn:first-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-dfc9967db99f); --pb-icon-opacity: 0.3; }
.l-mobile-landscape .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.7; }
.l-mobile-landscape .bb-bet .round-btn:last-child:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.3; }
.l-mobile-landscape .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.6; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 1; }
.l-mobile-landscape .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.7; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.7; }
.l-mobile-landscape .bb-bet .round-btn:last-child:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(46 49 67); --pb-flip-x: -1; --pb-flip-y: 1; --pb-image: var(--pb-tex-a011c8d0e626); --pb-bg-opacity: 0.5; --pb-opacity: 1; --pb-slice: 0 0 0 200 fill; --pb-border: 0px 0px 0px 200px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); --pb-icon-image: var(--pb-tex-ec79a6d502d5); --pb-icon-opacity: 0.3; }
.l-mobile-portrait .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-portrait .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.6; --pb-opacity: 0.6; }
.l-mobile-portrait .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.8; --pb-opacity: 0.8; }
.l-mobile-portrait .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-portrait .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-portrait .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.6; --pb-opacity: 0.6; }
.l-mobile-portrait .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.8; --pb-opacity: 0.8; }
.l-mobile-portrait .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-landscape .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-landscape .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.6; --pb-opacity: 0.6; }
.l-mobile-landscape .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.8; --pb-opacity: 0.8; }
.l-mobile-landscape .bet-panel:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-landscape .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-landscape .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.6; --pb-opacity: 0.6; }
.l-mobile-landscape .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.8; --pb-opacity: 0.8; }
.l-mobile-landscape .bet-panel:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 255 255); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-2d7cdb025876); --pb-bg-opacity: 0.5; --pb-opacity: 0.5; }
.l-mobile-portrait .popup--freeRounds .primary-btn { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .popup--freeRounds .primary-btn:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-9954e3d2408f); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .popup--freeRounds .primary-btn:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .popup--freeRounds .primary-btn:is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-729eeecec653); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 254 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(54 57 79); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-29f6b5ba8830); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-729eeecec653); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-729eeecec653); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3f23a7c6d210); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .secondary-btn:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .primary-btn { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .primary-btn:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(245 205 71); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-3f23a7c6d210); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .primary-btn:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-landscape .popup--modal .primary-btn:is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-206b9478800f); --pb-bg-opacity: 1; --pb-opacity: 0.5; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: 700; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-885e124e25cd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-885e124e25cd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-history:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-885e124e25cd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-885e124e25cd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-history:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-885e124e25cd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(49 51 69); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-885e124e25cd); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-leave:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(47 49 67); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-36d8b3c16e72); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(255 255 255 / 1); }
.l-mobile-portrait .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]) { --pb-tint: rgb(255 204 40); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f3e230a518c7); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-continue:not(.is-selected):not(.is-on):not([aria-pressed="true"]):not([aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]) { --pb-tint: rgb(255 204 40); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-f3e230a518c7); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .rc-continue:is(.is-selected,.is-on,[aria-pressed="true"],[aria-checked="true"]):is(:disabled,[data-preview-state="disabled"]) { --pb-tint: rgb(255 204 41); --pb-flip-x: 1; --pb-flip-y: 1; --pb-image: var(--pb-tex-e772fde2de76); --pb-bg-opacity: 1; --pb-opacity: 1; --pb-slice: 72 72 72 72 fill; --pb-border: 72px 72px 72px 72px; font-weight: bold; font-size: 45px; --pb-text-opacity: 1; --pb-text: rgb(0 0 0 / 1); }
.l-mobile-portrait .bet-panel { --bet-label-alpha:1; --bet-value-alpha:1; --bet-bg-alpha:0.5; }
.l-mobile-portrait .bet-panel:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --bet-label-alpha:1; --bet-value-alpha:1; --bet-bg-alpha:0.5; }
.l-mobile-portrait .bet-panel:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --bet-label-alpha:0.7; --bet-value-alpha:0.7; --bet-bg-alpha:0.5; }
.l-mobile-portrait .bet-panel:is(:disabled,[data-preview-state="disabled"]) { --bet-label-alpha:1; --bet-value-alpha:1; --bet-bg-alpha:0.5; }
.l-desktop .bet-panel { --bet-label-alpha:1; --bet-value-alpha:1; --bet-bg-alpha:0.3; }
.l-desktop .bet-panel:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --bet-label-alpha:1; --bet-value-alpha:1; --bet-bg-alpha:0.5; }
.l-desktop .bet-panel:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --bet-label-alpha:0.7; --bet-value-alpha:0.7; --bet-bg-alpha:0.6; }
.l-desktop .bet-panel:is(:disabled,[data-preview-state="disabled"]) { --bet-label-alpha:1; --bet-value-alpha:1; --bet-bg-alpha:0.3; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet-panel { --bet-label-alpha:1; --bet-value-alpha:1;  }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet-panel:is([data-ui-hovered],[data-preview-state="hover"]):not(:disabled):not([data-ui-pressed]):not([data-preview-state="pressed"]):not([data-preview-state="disabled"]) { --bet-label-alpha:1; --bet-value-alpha:1;  }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet-panel:is([data-ui-pressed],[data-preview-state="pressed"]):not(:disabled):not([data-preview-state="disabled"]) { --bet-label-alpha:0.7; --bet-value-alpha:0.7;  }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet-panel:is(:disabled,[data-preview-state="disabled"]) { --bet-label-alpha:1; --bet-value-alpha:1;  }

.icon-btn .bg { opacity:var(--pi-bg-alpha,.5) !important; }
.icon-btn,.bet-step { opacity:var(--pi-opacity,1) !important; }
.icon-btn .fg { opacity:var(--pi-icon-alpha,1) !important; width:var(--pi-icon-width) !important; height:var(--pi-icon-height) !important; }
.spin-btn .bg { left:var(--pi-bg-x,0); top:var(--pi-bg-y,0); right:auto; bottom:auto; width:var(--pi-bg-width,100%); height:var(--pi-bg-height,100%); }
.l-desktop :is(.spin-btn,.menu-btn,.bonus-btn,.qs-btn) .fg { position:absolute; left:var(--pi-icon-x); top:var(--pi-icon-y); }
.bet-step .bet-step-bg { opacity:var(--pi-bg-alpha,.3); }
.bar .bet-step .bet-step-icon { opacity:var(--pi-icon-alpha,1); width:var(--pi-icon-width); height:var(--pi-icon-height); }
.l-desktop .bet-step .bet-step-icon { position:absolute; left:var(--pi-icon-x); top:var(--pi-icon-y); }
.mute img { opacity:var(--pi-icon-alpha,1); width:var(--pi-icon-width); height:var(--pi-icon-height); }
.bet-panel-bg:not(.glass-backdrop) { opacity:var(--bet-bg-alpha,.5); }
.bb-bet-panel>.label { opacity:var(--bet-label-alpha,1); }
.bb-bet-panel>.value { opacity:var(--bet-value-alpha,1); }
.bet-panel .bet-caret { opacity:var(--pb-opacity,.5); }
.pill-btn { position:relative; isolation:isolate; background:none; box-shadow:none; opacity:var(--pi-opacity,1); }
.pill-btn:disabled { opacity:var(--pi-opacity,1); }
.pill-btn::before { content:''; position:absolute; inset:0; border-radius:inherit; z-index:-1; pointer-events:none; background:var(--pixi-circle) center / 100% 100% no-repeat; opacity:var(--pi-bg-alpha,.5); }
.pill-btn:hover:not(:disabled) { background:none; }
.pill-label { opacity:var(--pi-icon-alpha,1); }
.menu-tab img { background:var(--pb-image) center / contain no-repeat; object-position:-9999px; opacity:1 !important; }
.menu-tab { opacity:var(--pb-opacity,1); }
.l-desktop .menu-tab img { opacity:var(--pb-bg-opacity,1) !important; }
.menu-tab.is-selected { color:var(--bgui-accent); background:none; }
.menu-tab:not(.is-selected) { color:white; background:none; }
.popup-close { width:84px; height:84px; }
.menu-home { width:56px; height:56px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-close { width:54px; height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-home { width:168px; height:168px; }
:is(.count-btn,.bet-option,.primary-btn,.secondary-btn,.round-btn,.keypad-key,.keypad-done) { position:relative; isolation:isolate; background:none !important; color:var(--pb-text,white) !important; opacity:var(--pb-opacity,1) !important; box-shadow:none; }
:is(.count-btn,.bet-option,.primary-btn,.secondary-btn,.round-btn,.keypad-key,.keypad-done)::before { content:''; position:absolute; inset:0; z-index:-1; pointer-events:none; border:solid transparent; border-width:var(--pb-border,24px); border-image:var(--pb-image) var(--pb-slice,24 fill) / var(--pb-border,24px) stretch; opacity:var(--pb-bg-opacity,1); transform:scale(var(--pb-flip-x,1),var(--pb-flip-y,1)); }
:is(.count-btn,.bet-option,.bb-action,.keypad-key,.keypad-done,.popup--freeRounds .primary-btn,.popup--modal .primary-btn,.popup--modal .secondary-btn,.popup--logout .primary-btn,.popup--realityCheck .primary-btn,.popup--realityCheck .secondary-btn)::before { border:0; background:var(--pb-image) center / 100% 100% no-repeat; }
.popup-close,.menu-home { background:var(--pb-image) center / contain no-repeat !important; opacity:var(--pb-bg-opacity,1); filter:none !important; }
.menu-home img { visibility:hidden; }
.check-row .check-box { background:var(--pb-image) center / contain no-repeat !important; opacity:var(--pb-bg-opacity,1); }
.round-btn img { object-position:-9999px; background:var(--pb-icon-image) center / contain no-repeat; opacity:var(--pb-icon-opacity,1); }
:is(.primary-btn,.secondary-btn,.round-btn,.keypad-key,.keypad-done):disabled { opacity:var(--pb-opacity,1); }

`;var zp=`/* Menu structure follows the separate Pixi paytable/about/settings prefabs. */
.l-desktop .menu-tabs { height:104px; }
.l-desktop .menu-tab { height:104px; font-size:20px; gap:4px; padding:0; }
.l-desktop .menu-tab img { width:40px; height:40px; }
.menu-tab.is-selected { background:none; color:var(--bgui-accent); }
.popup--menu .menu-game-logo.is-banner { width:calc(100% - 120px); height:auto; max-height:100%; object-fit:contain; }
.popup--menu .popup-header { flex-shrink:0; }
.l-desktop .popup--menu[data-tab='settings'] .popup-header { min-height:0; height:0; margin:0; }
.l-desktop .popup--menu[data-tab='settings'] .popup-body { display:flex; justify-content:center; align-items:center; }
.l-desktop .tab-settings { width:320px; max-width:100%; gap:28px; }
.volume-row { width:100%; flex-direction:column; align-items:flex-start; gap:10px; min-height:0; }
.volume-slider { width:100%; height:10px; flex:none; }
.volume-slider::-webkit-slider-runnable-track { height:10px; background-color:#2e3143; }
.volume-slider::-moz-range-track { height:10px; background-color:#2e3143; }
.check-row:disabled { opacity:1; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab { flex:none; height:168px; width:168px; padding:0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab-label { display:none; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab img { width:64px; height:64px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab='settings'] img { width:70px; height:72px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--menu .menu-home { top:0; left:0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--menu[data-tab='settings'] .popup-title { color:white; }
:is(.l-mobile-portrait,.l-mobile-landscape) .volume-row { gap:42px; min-height:0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .volume-slider { height:30px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .volume-slider::-webkit-slider-runnable-track { height:30px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .volume-slider::-moz-range-track { height:30px; }
.l-mobile-landscape .popup--menu { --menu-sidebar-width:228px; padding:0 var(--menu-sidebar-width) 0 0; }
.l-mobile-landscape .popup--menu .popup-header { min-height:162px; height:162px; margin:0; padding:23px 0 9px; }
.l-mobile-landscape .menu-game-logo { width:220px; height:130px; }
.l-mobile-landscape .popup--menu .popup-body { padding:0 16px; }
.l-mobile-landscape .menu-tabs { position:absolute; right:0; top:240px; bottom:36px; width:var(--menu-sidebar-width); height:auto; flex-direction:column; justify-content:space-around; align-items:center; border:0; padding:0; margin:0; overflow:visible; }
.l-mobile-landscape .popup--menu::after { content:''; position:absolute; right:0; top:0; bottom:0; width:var(--menu-sidebar-width); background:var(--pixi-landscapeTabs) center / 100% 100%; z-index:-1; }
.l-mobile-landscape .popup--menu .popup-close { width:168px; height:168px; top:36px; right:30px; background-size:54px 54px !important; }
.l-mobile-landscape .popup--menu[data-tab='settings'] { padding:60px calc(var(--menu-sidebar-width) + 60px) 60px 60px; }
.l-mobile-landscape .popup--menu[data-tab='settings'] .popup-header { min-height:72px; height:72px; padding:0; margin-bottom:120px; }
.l-mobile-landscape .popup--menu[data-tab='settings'] .popup-body { padding:0; }
.l-mobile-portrait .popup--menu { padding:0 0 168px; }
.l-mobile-portrait .popup--menu .popup-header { min-height:183px; height:183px; padding:3px 0 0; margin:0; }
.l-mobile-portrait .menu-game-logo { width:420px; height:180px; }
.l-mobile-portrait .popup--menu .popup-body { padding:0 16px; }
.l-mobile-portrait .menu-tabs { position:absolute; left:0; right:0; bottom:0; height:168px; margin:0; padding:0 252px 0 84px; display:flex; flex-direction:row; justify-content:space-around; align-items:center; gap:0; border:0; overflow:visible; background:var(--pixi-mobileTabs) center / 100% 100%; }
.l-mobile-portrait .popup--menu .popup-close { top:auto; bottom:0; right:84px; width:168px; height:168px; z-index:2; background-size:54px 54px !important; }
.l-mobile-portrait .popup--menu[data-tab='settings'] { height:auto; padding:60px 60px 258px; }
.l-mobile-portrait .popup--menu[data-tab='settings']::before { border-width:75px; border-image:var(--pixi-portraitPopup) 74 fill / 75px stretch; }
.l-mobile-portrait .popup--menu[data-tab='settings'] .popup-header { height:72px; min-height:72px; padding:0; margin-bottom:60px; }
.l-mobile-portrait .popup--menu[data-tab='settings'] .popup-body { padding:0; }
.l-mobile-portrait .popup--menu[data-tab='settings'] .menu-tabs { left:-60px; right:-60px; }
.l-mobile-portrait .popup--menu[data-tab='settings'] .popup-close { right:24px; }
.l-desktop .bb-bet .round-btn img { width:25px; height:25px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn { width:160px; height:160px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-bet .round-btn img { width:75px; height:75px; }
`;var Ep=`/* Dimensions in the original 1920\xD71080 / 1080\xD71920 design coordinates. */
.l-desktop .popup-slot { padding:0; }
.l-desktop .popup-panel { max-width:calc(100% - 80px); max-height:100%; }
.l-desktop .popup--betSelect { width:521px; }
.l-desktop .popup--betSelect .popup-title { font-weight:500; }
.l-desktop .popup--menu { max-height:98%; }
.section-title { text-transform:uppercase; }
.l-desktop .bet-block { width:254px; grid-template-columns:208px 46px; }
.l-desktop .popup--menu .popup-title { font-weight:500; }
.l-desktop .popup--menu[data-tab='settings'] { padding:0; }
.l-desktop .popup--menu[data-tab='settings'] .menu-tabs { margin:0; }
.l-desktop .menu-tabs { overflow:visible; }
.l-desktop .tab-settings .check-row { width:max-content; white-space:nowrap; }
.bet-grid { display:flex; flex-wrap:wrap; justify-content:center; }
.bet-option { width:139px; flex:none; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-option { width:295px; padding-inline:24px; }
.l-desktop .popup--autoplay .popup-header { min-height:35px; margin-bottom:20px; }
.l-desktop .rounds-title { font-size:24px; line-height:29px; padding-top:20px; margin:0 0 12px; border-color:#393c47; }
.l-desktop .rounds-title::before { width:28px; height:28px; flex:none; }
.l-desktop .toggles { margin-top:20px; padding-top:20px; border-color:#393c47; }
.l-desktop .stop-title { font-size:24px; line-height:29px; border-color:#393c47; margin-top:20px; padding-top:20px; margin-bottom:20px; }
.l-desktop .condition-row { height:48px; min-height:48px; }
.l-desktop .num-input { box-shadow:none; border-radius:0; background:none; border:solid transparent; border-width:11px; border-image:var(--pixi-inputBackground) 11 fill / 11px stretch; padding:0; text-align:center; }
.l-desktop .num-field { height:48px; }
.l-desktop .check-label { line-height:24px; font-weight:400; }
.l-desktop .count-grid { width:440px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup-title { line-height:73px; }
:is(.l-mobile-portrait,.l-mobile-landscape) :where(.popup-panel:not(.popup--menu)) .popup-close { top:69.5px; }
.l-mobile-portrait .popup--betSelect { background:#212330; border-radius:75px 75px 0 0; }
.popup--realityCheck .rc-desc { font-size:24px; line-height:29px; font-weight:500; }
.popup--realityCheck .rc-label { color:white; }
.popup--realityCheck .rc-row { line-height:24px; border-color:#393c47; }
.popup--realityCheck .rc-session .rc-value { font-size:24px; line-height:29px; }
.popup--realityCheck .popup-header { margin-bottom:40px; }
.popup--realityCheck .popup-actions { margin-top:40px; }
.popup--realityCheck .popup-actions button { width:440px; }
.popup--freeRounds .popup-header { margin:0; min-height:0; }
.popup--freeRounds .popup-title { line-height:34px; }
.popup--freeRounds .popup-body { text-align:center; width:100%; overflow:visible; }
.fr-value { font-size:36px; line-height:44px; font-weight:700; }
.fr-subtitle { font-size:28px; line-height:34px; font-weight:700; color:var(--bgui-accent); text-transform:uppercase; }
.popup--freeRounds .popup-actions { margin-top:40px; }
.popup--freeRounds .primary-btn { width:100%; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--freeRounds .popup-title { font-size:60px; line-height:73px; font-weight:700; }
:is(.l-mobile-portrait,.l-mobile-landscape) .fr-value { font-size:108px; line-height:130px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .fr-subtitle { font-size:60px; line-height:73px; }
.l-mobile-portrait :is(.popup--realityCheck,.popup--freeRounds,.popup--modal,.popup--logout) { width:100%; align-self:auto; padding-bottom:90px; background:#212330; border-radius:75px 75px 0 0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--realityCheck .rc-desc { font-size:45px; line-height:54px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--realityCheck .rc-row { font-size:45px; line-height:54px; padding:24px 0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--realityCheck .rc-row + .rc-row { border-top-width:3px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--realityCheck .rc-session .rc-value { font-size:54px; line-height:65px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--realityCheck .rc-table { margin-top:60px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--realityCheck .popup-header { margin-bottom:60px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--realityCheck .popup-actions { margin-top:60px; gap:36px; }
.l-mobile-portrait .popup--realityCheck .popup-actions button { width:960px; }
.l-mobile-portrait .popup--realityCheck .popup-actions:has(.rc-history[hidden]):has(.rc-leave[hidden]) { margin-top:24px; margin-bottom:36px; }
.l-mobile-landscape .popup--realityCheck { width:100%; height:100%; }
.l-mobile-landscape .popup--realityCheck .popup-body { width:1728px; max-width:100%; }
.l-mobile-landscape .popup--realityCheck .popup-actions { flex-direction:row; }
.l-mobile-landscape .popup--realityCheck .popup-actions button { width:552px; }
.l-mobile-landscape .popup--freeRounds { width:1080px; padding:40px; }
.l-mobile-landscape .popup--freeRounds .primary-btn { width:462px; height:132px; min-height:132px; }
.l-mobile-portrait .popup--freeRounds .primary-btn { width:960px; }
.popup--modal .popup-body { display:flex; flex-direction:column; gap:40px; overflow:visible; }
.popup--modal .popup-header { margin-bottom:40px; }
.popup--modal .modal-message { font-size:24px; font-weight:500; line-height:29px; text-align:center; }
.popup--modal .modal-tip { font-size:20px; line-height:24px; margin:0; text-align:center; }
.popup--modal .popup-actions { margin:0; gap:24px; flex-wrap:nowrap; }
.popup--modal .popup-actions button { flex:1; min-width:0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .popup-body { gap:60px; align-items:center; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .popup-header { margin-bottom:60px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .modal-message { font-size:45px; line-height:54px; max-width:898px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .modal-tip { font-size:42px; line-height:51px; max-width:527px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .popup-actions { width:100%; gap:60px; }
.l-mobile-landscape .popup--modal { width:56%; }
:is(.l-mobile-portrait,.l-mobile-landscape) :is(.popup--modal,.popup--realityCheck,.popup--buyBonus,.popup--logout) .popup-title { font-weight:700; }
:is(.l-mobile-portrait,.l-mobile-landscape) .fr-value { line-height:132px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--menu[data-tab='settings'] .popup-title { color:var(--bgui-accent); }
.l-mobile-portrait .menu-tabs { background:none; border:5px solid transparent; border-image:var(--pixi-mobileTabs) 5 fill / 5px stretch; }
.l-mobile-landscape .popup--menu::after { background:none; border:5px solid transparent; border-image:var(--pixi-landscapeTabs) 5 fill / 5px stretch; }
.volume-slider::-webkit-slider-thumb { background:var(--pixi-sliderCap) center / 100% 100%; width:26px; height:26px; margin-top:-8px; }
.volume-slider::-moz-range-thumb { background:var(--pixi-sliderCap) center / 100% 100%; width:26px; height:26px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .volume-slider::-webkit-slider-thumb { background-image:var(--pixi-mobileSliderCap); width:78px; height:78px; margin-top:-24px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .volume-slider::-moz-range-thumb { background-image:var(--pixi-mobileSliderCap); width:78px; height:78px; }
.l-mobile-portrait .popup--menu[data-tab='settings'] { background:#212330; border-radius:75px 75px 0 0; }

.l-mobile-portrait .menu-tabs { border:0; border-image:none; background:linear-gradient(#373945 0 3px,#212330 3px); }
.l-mobile-landscape .popup--menu::after { border:0; border-image:none; background:#212330; border-left:3px solid #373945; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .popup-body { display:flex; flex-direction:column; min-height:0; }
.l-mobile-portrait .popup--autoplay .popup-body { padding-bottom:20px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .toggles { flex-direction:column-reverse; }
.l-mobile-portrait .popup--autoplay { padding-top:60px; padding-bottom:20px; }
.l-mobile-portrait.is-tall .popup--autoplay { padding-top:160px; }
.l-mobile-portrait .popup--autoplay .popup-close { top:69.5px; }
.l-mobile-portrait.is-tall .popup--autoplay .popup-close { top:169.5px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .rounds-title { height:117px; min-height:117px; border-top:3px solid #424242; padding-top:60px; margin:0 0 60px; line-height:54px; font-size:45px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .rounds-title::before { flex:none; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .toggles { margin-top:60px; padding-top:60px; border-top:3px solid #424242; gap:60px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .stop-title { border-top:3px solid #424242; padding-top:60px; margin:60px 0; height:117px; min-height:117px; line-height:54px; font-size:45px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay :is(.rounds-title,.stop-title) { gap:20px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .condition-row { height:108px; min-height:108px; gap:30px; padding-right:30px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .condition-row .check-label { font-size:45px; line-height:54px; font-weight:500; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .num-field { height:108px; flex:0 0 216px; margin:0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .num-input { height:108px; padding:10px; background:none; box-shadow:none; border:36px solid transparent; border-radius:0; border-image:var(--pixi-mobileInputBackground) 36 fill / 36px stretch; text-align:center; }
.l-mobile-portrait .popup--autoplay .count-grid { flex:none; }
.l-mobile-portrait .popup--autoplay .popup-header { flex:none; }
.l-mobile-portrait .popup--autoplay .condition-list { flex:none; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--autoplay .toggles .check-row { flex:none; }
.popup--autoplay .keypad { position:static; display:grid; grid-template-columns:minmax(0,6fr) minmax(0,1fr); gap:12px; width:auto; height:auto; margin:12px 30px; padding:20px; border:0; border-radius:36px; background:#212330; }
.popup--autoplay .keypad-grid { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:12px; }
.popup--autoplay .keypad-key { width:100%; height:96px; font-size:48px; border-radius:48px; }
.popup--autoplay .keypad-done { position:static; width:100%; height:auto; border-radius:48px; }
.keypad-key img,.keypad-done img { width:70px; height:70px; }
.pixi-scroll-target { scrollbar-width:none; }
.pixi-scroll-target::-webkit-scrollbar { display:none; }
.pixi-scrollbar { position:absolute; width:12px; right:6px; background:var(--pixi-scrollTrack) center / 100% 100%; border-radius:6px; touch-action:none; }
.pixi-scroll-thumb { position:absolute; top:0; left:0; right:0; border:6px solid transparent; border-image:var(--pixi-scrollThumb) 6 fill / 6px stretch; }
.l-desktop .pixi-scroll-thumb { border-width:2px; border-image:var(--pixi-desktopScrollThumb) 2 fill / 2px stretch; }
.stage { --popup-scrollbar-inset:18px; --popup-scrollbar-width:12px; }
.stage.l-desktop { --popup-scrollbar-inset:12px; --popup-scrollbar-width:4px; }
/* The rail's right edge follows the popup content pane across tabs. */
.pixi-scrollbar--viewport {
	right:calc(var(--popup-scrollbar-inset) + var(--menu-sidebar-width, var(--popup-right, 0px)));
	width:var(--popup-scrollbar-width);
	z-index:1;
}
.stage .pixi-scrollbar--viewport .pixi-scroll-thumb { border:0; border-radius:6px; background:#ffca2b; }
.bb-bet-panel { background:none; box-shadow:none; }
.bb-title { text-transform:none; }
.l-desktop .bb-card { height:428px; padding:0; }
.l-desktop .bb-image-wrap { margin-top:16px; margin-bottom:20px; flex:none; }
.l-desktop .bb-title { width:216px; height:48px; font-size:18px; line-height:22px; flex:none; margin-bottom:8px; }
.l-desktop .bb-desc { width:216px; height:64px; flex:none; font-size:13px; line-height:16px; }
.l-desktop .bb-price { font-size:20px; line-height:25px; margin:12px 0; }
.l-desktop .popup--buyBonus .popup-header { padding-bottom:20px; margin-bottom:20px; }
.l-desktop .popup--buyBonus { --bb-bet-width:388px; width:calc(max(var(--bb-list-width,1448px), var(--bb-bet-width)) + 80px); }
.l-desktop .popup--buyBonus .popup-body { overflow:visible; }
.l-desktop .popup--buyBonus .bb-list { flex-wrap:nowrap; }
.l-desktop .bb-list { padding-top:47px; padding-bottom:35px; border-top:1px solid #424242; }
.l-desktop .bb-bet { width:var(--bb-bet-width); margin:0 auto; padding-top:20px; border:0; position:relative; }
.l-desktop .bb-bet::before { content:''; position:absolute; left:calc((var(--bb-bet-width) - var(--bb-list-width,1448px))/2); top:0; width:var(--bb-list-width,1448px); height:1px; background:#424242; }
.l-desktop .bb-balance { font-size:20px; line-height:26px; margin-top:20px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-title { line-height:61px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-desc { flex:none; font-size:42px; line-height:51px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-price { line-height:61px; }
.l-mobile-portrait .popup--buyBonus { padding:40px 0; }
.l-mobile-portrait.is-tall .popup--buyBonus { padding-top:140px; }
.l-mobile-portrait .popup--buyBonus .popup-header { width:100%; height:73px; min-height:73px; margin-bottom:30px; }
.l-mobile-portrait .popup--buyBonus .popup-close { top:52px; right:50px; }
.l-mobile-portrait.is-tall .popup--buyBonus .popup-close { top:152px; }
.l-mobile-portrait .popup--buyBonus .popup-body { flex:1; width:100%; overflow:visible; }
.l-mobile-portrait .bb-list { width:100%; flex:1; padding:15px 53px 0; align-items:center; }
.l-mobile-portrait .bb-card { width:974px; flex:none; min-height:1106px; }
.l-mobile-portrait .bb-action { width:874px; }
.l-mobile-portrait .bb-bet { position:relative; height:170px; padding:10px 50px 0; margin:50px 0 0; border:0; gap:0; justify-content:space-between; }
.l-mobile-portrait .bb-bet::before { content:''; position:absolute; top:-50px; left:0; right:0; height:50px; background:#212330; border-radius:75px 75px 0 0; }
.l-mobile-portrait .bb-bet-panel { min-width:520px; width:520px; height:160px; }
.l-mobile-portrait .bb-bet-panel .label { font-size:41.6px; line-height:50px; font-weight:400; }
.l-mobile-portrait .bb-bet-panel .value { font-size:42px; line-height:52px; font-weight:700; }
.l-mobile-portrait .bb-balance { height:50px; margin:10px 0 0; font-size:26px; line-height:32px; }
.l-mobile-portrait .bb-balance-label { color:white; }
.l-mobile-portrait .popup--buyBonus .pixi-scrollbar { top:143px; bottom:320px; }
.l-mobile-portrait.is-tall .popup--buyBonus .pixi-scrollbar { top:243px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card { position:relative; isolation:isolate; background:none; border-radius:0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bb-card::before { content:''; position:absolute; inset:0; z-index:-1; border:40px solid transparent; border-image:var(--pixi-buyCard) 40 fill / 40px stretch; }
.l-desktop .bb-action { width:240px; }
.l-desktop .bb-card { justify-content:center; padding-bottom:12px; }
.l-desktop .popup--buyBonus .popup-title { line-height:35px; }
.l-desktop .bb-list { border:0; padding-top:48px; background:none; }
.l-desktop .bb-bet { padding-top:21px; }
.l-desktop .bb-balance { font-size:21.125px; }
.popup--logout { width:520px; padding:40px; }
.popup--logout .popup-header { margin:0 0 40px; min-height:0; }
.popup--logout .popup-title { max-width:388.2px; margin:0 auto; font-size:28px; line-height:35px; font-weight:700; }
.popup--logout .popup-actions { margin:0; }
.popup--logout .primary-btn { width:440px; height:56px; min-height:56px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout { width:520px; padding:40px; align-self:center; background:none; border-radius:0; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout .popup-title { font-size:28px; line-height:35px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--logout::before { inset:-24px -40px -55px; border-width:50px 50px 70px; border-image:var(--pixi-popup) 50 50 70 50 fill / 50px 50px 70px stretch; }
.bb-sidebar,.bb-summary,.bb-copy,.bb-bet-steps { display:contents; }
.l-desktop .bb-bet { display:grid; grid-template-columns:80px 220px 80px; grid-template-rows:80px; gap:4px; justify-content:start; }
.l-desktop .bb-bet-panel .label { font-size:21.125px; line-height:26px; font-weight:400; }
.l-desktop .bb-bet-panel .value { font-size:22px; line-height:27px; font-weight:400; }
.l-mobile-portrait .bb-bet { display:grid; grid-template-columns:160px 520px 160px; grid-template-rows:160px; gap:0; }
:is(.l-desktop,.l-mobile-portrait) .bb-bet-panel { grid-column:2; grid-row:1; }
:is(.l-desktop,.l-mobile-portrait) .bb-bet-steps .round-btn:first-child { grid-column:1; grid-row:1; }
:is(.l-desktop,.l-mobile-portrait) .bb-bet-steps .round-btn:last-child { grid-column:3; grid-row:1; }
.l-mobile-landscape .popup--buyBonus { padding:40px 20px 20px 100px; justify-content:center; }
.l-mobile-landscape .popup--buyBonus .popup-header { height:123px; min-height:123px; padding:25px 50px; margin:0; flex:none; }
.l-mobile-landscape .popup--buyBonus .popup-close { top:calc(4% + 10.6px); right:70px; }
.l-mobile-landscape .popup--buyBonus .popup-body { display:grid; grid-template-columns:67% 33%; grid-template-rows:100%; flex:0 0 92%; padding:0 30px 0 50px; width:100%; overflow:visible; }
.l-mobile-landscape .bb-list { width:calc(100% - 16px); height:100%; padding:0 10px; gap:20px; }
.l-mobile-landscape .bb-card { display:flex; flex-direction:column; padding:50px; gap:0; }
.l-mobile-landscape .bb-summary { display:flex; width:100%; justify-content:space-around; align-items:center; }
.l-mobile-landscape .bb-image-wrap { position:relative; width:420px; height:420px; margin:0; flex:none; }
.l-mobile-landscape .bb-image { position:absolute; top:0; left:0; width:300px; height:300px; }
.l-mobile-landscape .bb-copy { display:flex; flex-direction:column; width:62%; max-width:62%; align-items:flex-start; text-align:left; padding:20px 0; }
.l-mobile-landscape .bb-title { font-size:66px; line-height:80px; font-weight:500; margin-bottom:30px; }
.l-mobile-landscape .bb-desc { min-height:100px; }
.l-mobile-landscape .bb-price { font-size:60px; line-height:73px; margin:50px 0; }
.l-mobile-landscape .bb-action { flex:none; }
.l-mobile-landscape .bb-sidebar { position:relative; isolation:isolate; display:flex; height:100%; flex-direction:column; align-items:center; justify-content:flex-end; padding:20px 40px 70px; }
.l-mobile-landscape .bb-sidebar::before { content:''; position:absolute; inset:0 20px 50px; z-index:-1; border:50px solid transparent; border-image:var(--pixi-buySidebar) 50 fill / 50px stretch; }
.l-mobile-landscape .bb-bet,.l-mobile-landscape .bb-bet-panel { display:contents; }
.l-mobile-landscape .bb-bet-panel .label { height:70px; line-height:54px; font-size:45px; font-weight:400; margin:0 0 10px; }
.l-mobile-landscape .bb-bet-panel .value { height:55px; font-size:45px; line-height:55px; font-weight:700; margin-bottom:50px; }
.l-mobile-landscape .bb-bet-steps { display:flex; width:410px; height:140px; gap:10px; margin:10px 0; flex:none; }
.l-mobile-landscape .bb-bet .round-btn { width:200px; height:140px; flex:none; }
.l-mobile-landscape .bb-bet .round-btn img { width:70px; height:70px; }
.l-mobile-landscape .bb-balance { width:300px; max-width:300px; height:140px; margin:30px 0 0; font-size:45px; line-height:54px; white-space:normal; }
.l-mobile-landscape :is(.bb-balance-label,.bb-balance-value) { display:block; color:white; }
.l-mobile-landscape .popup--buyBonus .pixi-scrollbar { top:calc(4% + 99.1px); bottom:0; right:calc((100% - 200px)*.33 + 54px); }
.l-mobile-landscape .bb-action::before { border:0; background:var(--pb-tint); border-radius:72px; }
.l-mobile-landscape .bb-bet .round-btn::before { border:0; background:var(--pb-image) center / 100% 100% no-repeat; }
.keypad-key img { object-position:-9999px; background:var(--pixi-keyboardBackspace) center / contain no-repeat; }
.keypad-done img { object-position:-9999px; background:var(--pixi-keyboardCheck) center / contain no-repeat; }
:is(.l-mobile-portrait,.l-mobile-landscape) .tab-settings { width:100%; max-width:100%; gap:60px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--menu[data-tab='settings'] .popup-header { height:73px; min-height:73px; }
.num-input:focus,.num-field.is-editing .num-input { box-shadow:none; }
.volume-slider::-webkit-slider-runnable-track { background:linear-gradient(to right,var(--bgui-accent) var(--fill,50%),rgba(0,0,0,.4) var(--fill,50%)); }
.volume-slider::-moz-range-track { background:linear-gradient(to right,var(--bgui-accent) var(--fill,50%),rgba(0,0,0,.4) var(--fill,50%)); }
.l-mobile-landscape { --popup-left:0px; --popup-right:0px; }
.l-mobile-landscape.is-wide { --popup-left:100px; --popup-right:20px; }
.l-mobile-landscape .popup--buyBonus { padding-left:var(--popup-left); padding-right:var(--popup-right); }
.l-mobile-landscape .popup--buyBonus .popup-close { right:calc(var(--popup-right) + 50px); }
.l-mobile-landscape .popup--buyBonus .pixi-scrollbar { right:calc((100% - var(--popup-left) - var(--popup-right) - 80px)*.33 + var(--popup-right) + 34px); }
.l-mobile-landscape .popup--autoplay { padding:60px calc(var(--popup-right) + 57px) 0 calc(var(--popup-left) + 30px); }
.l-mobile-landscape .popup--autoplay .popup-header { position:relative; flex:none; height:136px; min-height:136px; margin:0; padding-bottom:63px; }
.l-mobile-landscape .popup--autoplay .popup-header::after { content:''; position:absolute; left:0; right:0; bottom:0; height:3px; background:#424242; }
.l-mobile-landscape .popup--autoplay .popup-close { position:fixed; top:69.5px; right:calc(var(--popup-right) + 60px); }
.l-mobile-landscape .popup--autoplay .toggles { flex-direction:row; gap:60px; }
.l-mobile-landscape .popup--autoplay .toggles .check-row:first-child { min-width:50%; }
.l-mobile-landscape .popup--autoplay .toggles .check-row:last-child { min-width:45%; flex:1; }
.l-mobile-landscape .popup--autoplay .popup-close { position:absolute; top:9.5px; right:3px; }
.l-mobile-landscape .popup--autoplay .popup-header::after { right:3px; }
.l-mobile-landscape .popup--autoplay .popup-title { margin-right:3px; }
.l-mobile-portrait :is(.popup--betSelect,.popup--realityCheck,.popup--freeRounds,.popup--modal,.popup--menu[data-tab='settings'])::before { border-width:75px; border-image:var(--pixi-portraitPopup) 75 fill / 75px stretch; }
.l-mobile-landscape :is(.popup--modal,.popup--freeRounds) { background:#212330; border-radius:75px; }
.l-mobile-landscape :is(.popup--modal,.popup--freeRounds)::before { border-width:75px; border-image:var(--pixi-errorPopup) 75 fill / 75px stretch; }
.popup--modal .popup-actions { gap:30px; flex-wrap:wrap; }
.popup--modal .popup-actions:empty { display:none; }
.popup--modal .popup-actions button { flex:0 1 auto; width:208px; }
.popup--modal :is(.modal-message,.modal-tip) { white-space:pre-line; }
.l-desktop :is(.popup--modal,.popup--realityCheck) .popup-title { line-height:35px; }
.l-desktop .rc-row + .rc-row { border:0; padding-top:13px; background:linear-gradient(#424242 0 1px,transparent 1px); }
.l-desktop .rc-session .rc-value { font-size:20px; line-height:24px; }
.l-desktop .popup--realityCheck .popup-actions { align-items:center; }
.l-desktop .popup--realityCheck .popup-actions:has(.rc-history[hidden]):has(.rc-leave[hidden]) .rc-continue { translate:0 -24px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .rc-row + .rc-row { border:0; padding-top:27px; background:linear-gradient(#424242 0 3px,transparent 3px); }
.l-mobile-portrait .rc-desc { max-width:941.2px; }
.l-mobile-landscape .rc-desc { max-width:1679.1px; }
.l-mobile-landscape .popup--realityCheck { justify-content:center; align-items:center; padding-bottom:90px; }
.l-mobile-landscape .popup--realityCheck .popup-header { position:relative; width:100%; height:0; min-height:0; flex:none; margin-bottom:60px; }
.l-mobile-landscape .popup--realityCheck .popup-title { position:absolute; top:-36.5px; left:0; right:0; }
.l-mobile-landscape .popup--realityCheck .popup-close { top:-27px; right:0; }
.l-mobile-landscape .popup--realityCheck .popup-body { flex:none; }
.l-mobile-landscape .popup--modal { align-items:center; padding-bottom:90px; }
.l-mobile-landscape .popup--modal .popup-header { width:100%; height:0; min-height:0; flex:none; justify-content:flex-end; }
.l-mobile-landscape .popup--modal[data-dismissible='true'] .popup-header { height:54px; }
.l-mobile-landscape .popup--modal .popup-header .popup-close { position:static; }
.l-mobile-landscape .popup--modal .popup-body { width:960px; max-width:100%; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .popup-body { flex:0 1 auto; min-height:0; overflow:auto; }
.l-mobile-portrait .popup-layer.is-nonblocking .popup-slot { bottom:calc(var(--ui-occupied-bottom, 0px) + 24px); }
.l-mobile-landscape .popup--modal .popup-title { flex:none; max-width:292px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .popup-actions { gap:60px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--modal .popup-actions button { width:462px; }
.l-mobile-landscape .popup--modal .popup-actions button { height:132px; min-height:132px; }
.l-mobile-portrait .popup--modal .popup-header { position:relative; height:auto; min-height:0; }
.l-mobile-portrait .popup--modal .popup-header .popup-close { top:calc(50% - 27px); right:0; }
.l-mobile-landscape .tab-settings { width:960px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .bet-grid { width:calc(100% - 36px); }
.l-mobile-landscape .popup--menu[data-tab='settings'] { padding-bottom:180px; }
.l-mobile-landscape .popup--menu .menu-tabs { top:204px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .menu-tab[data-tab='about'] img { width:76px; height:72px; }
.tab-about:has(> .rules-html > .casino-modal), .rules-html:has(> .casino-modal) { height:100%; min-height:0; }
.rules-html > .casino-modal { width:100%; height:100%; zoom:calc(1 / var(--ui-scale)); font-size:16px; overflow:auto; }
.rules-html .casino-modal :is(p,ul,ol,li) { margin:0; padding:0; }
.rules-html .casino-modal,.rules-html .casino-modal * { box-sizing:content-box; }
.rules-html .casino-modal img { display:inline; }
.l-desktop .rules-html { width:calc(100% - 128px); margin-left:64px; }
:is(.l-mobile-portrait,.l-mobile-landscape) .rules-html { width:calc(100% - 82.8px); margin-left:36px; }
:is(.l-mobile-portrait,.l-mobile-landscape) :is(.rules-html:not(:has(> .casino-modal)),.tab-paytable .game-html) {
	font-size:max(18px, calc(16px / var(--ui-scale)));
	line-height:1.45;
	overflow-wrap:anywhere;
}
:is(.l-mobile-portrait,.l-mobile-landscape) .tab-paytable :is(.pt-pay,.pt-role,.pt-line-label) {
	font-size:max(18px, calc(14px / var(--ui-scale)));
}
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--menu .menu-game-logo {
	max-height:calc(100% - 20px);
}
.l-mobile-portrait .popup--menu:is([data-tab='about'],[data-tab='paytable']) .popup-header {
	padding-top:24px;
}
:is(.l-mobile-portrait,.l-mobile-landscape) .popup--menu:is([data-tab='about'],[data-tab='paytable']) .popup-header { margin-bottom:60px; }
.rules-status { position:absolute; inset:0; padding:0; display:flex; align-items:center; justify-content:center; color:white; font-size:20px; font-weight:400; }
:is(.l-mobile-portrait,.l-mobile-landscape) .rules-status { font-size:30px; }
.l-mobile-portrait .popup--menu[data-tab='settings'] .menu-tabs { left:0; right:0; }
.l-mobile-portrait .popup--menu[data-tab='settings'] .popup-close { right:84px; }
.menu-tab-label { color:var(--pb-text,inherit); }
.theme[data-custom-accent] .menu-tab.is-selected .menu-tab-label { color:var(--bgui-accent); }
.theme[data-custom-accent] .menu-tab.is-selected img { background:var(--bgui-accent); mask:var(--pb-image) center / contain no-repeat; -webkit-mask:var(--pb-image) center / contain no-repeat; }
.l-desktop .popup--freeRounds .popup-title,.l-desktop .fr-subtitle { line-height:35px; }
.l-desktop .popup--menu:not([data-tab='settings']) .popup-header { height:153px; min-height:153px; padding-top:3px; }
.game-content-slot { position:relative; width:100%; height:100%; min-height:0; overflow:hidden; }
.popup--menu.has-game-paytable[data-tab='paytable'] .popup-body { padding:0; overflow:clip; }
.l-mobile-landscape .popup--menu[data-tab='paytable'] .popup-body { padding-right:calc(var(--popup-scrollbar-inset) + var(--popup-scrollbar-width)); }
/* Legacy native renderer exposes a scroll viewport; other game renderers keep ownership of their surface. */
.game-content-slot.legacy-paytable-content { overflow:auto; overscroll-behavior:contain; touch-action:pan-y; }
.popup--miniPaytable.has-game-content { width:max-content; height:max-content; padding:0; background:none; overflow:visible; }
.popup--miniPaytable.has-game-content::before { display:none; }
/* Khonsu main scene fader: alpha 0.8. The game fades its canvas beneath the highlights. */
.bar.has-mini-paytable { opacity:.2; }
.l-desktop .total-cost-label { font-size:20px; font-weight:500; line-height:24px; }
.l-desktop .total-cost-value { font-size:24px; font-weight:400; line-height:29px; white-space:normal; }
.l-mobile-portrait .total-cost { line-height:40px; }
.l-mobile-portrait .total-cost-value { font-weight:700; }
.l-mobile-landscape .bar.has-total-cost .bet-block { width:899px; grid-template-columns:144px 603px 144px; }
.l-mobile-landscape .bar.has-total-cost .bet-panel { display:grid; grid-template-columns:273px 330px; grid-template-rows:40px 40px; align-content:center; padding:0; }
.l-mobile-landscape .bar.has-total-cost .bet-panel>.label { grid-column:2; grid-row:1; position:relative; top:-3px; margin:0; line-height:40px; }
.l-mobile-landscape .bar.has-total-cost .bet-panel>.value { grid-column:2; grid-row:2; margin:0; line-height:40px; }
.l-mobile-landscape .total-cost--bet { grid-column:1; grid-row:1 / 3; padding-left:50px; font-size:33px; line-height:40px; }
.l-mobile-landscape .bar.has-total-cost :is(.middle-bg,.infoline) { right:calc(935px + var(--safe-r,0px)); }
.l-mobile-portrait .footer-name { width:auto; white-space:nowrap; text-transform:none; font-size:33px; line-height:40px; }
.theme[data-custom-popup-buttons] .primary-btn::before { border:0; background:var(--bgui-btn-primary); border-radius:inherit; }
.theme[data-custom-popup-buttons] .secondary-btn::before { border:0; background:var(--bgui-btn-secondary); border-radius:inherit; }
.theme[data-custom-accent] :is(.count-btn,.bet-option).is-selected::before { border:0; background:var(--bgui-accent); border-radius:inherit; }
.theme[data-custom-spin] .spin-btn .bg,
.theme[data-custom-glass] .icon-btn:not(.spin-btn):not(.bonus-btn) .bg { opacity:1 !important; }
.theme[data-custom-autoplay] .auto-btn.is-on .bg,
.theme[data-custom-quick-spin] .qs-btn.is-on .bg { opacity:1 !important; }
/* Pixi's 36px FR amount has a 45px text box; this also centers the complete panel. */
.l-desktop .popup--freeRounds .fr-value { line-height:45px; }
.l-mobile-portrait .popup--freeRounds .primary-btn { height:132px; min-height:132px; }
`;var Cp=`/* Original UI has distinct win and counter groups in FS / casino free rounds. */
.has-mode-infoline .infoline { display:flex; flex-direction:row; overflow:visible; }
.mode-wins { display:flex; align-items:center; justify-content:space-around; flex:1; min-width:0; color:white; }
.mode-line { display:flex; flex-direction:column; align-items:center; white-space:nowrap; }
.mode-amount { white-space:pre; }
.mode-counter { display:flex; flex-direction:column; align-items:flex-end; justify-content:center; flex:none; color:white; white-space:nowrap; }
.mode-counter[data-tone='bonus'] { color:var(--bgui-info-bonus); }
.bar .bet-panel:disabled>:is(.label,.value,.total-cost) { opacity:1; }
.bar .bet-panel:disabled>.bet-caret { opacity:.5; }
.l-desktop .has-mode-infoline .infoline { padding:0 20px; }
.l-desktop .bar .bet-block { width:250px; grid-template-columns:204px 46px; }
.l-desktop .mode-wins { flex-direction:row-reverse; font-size:24px; line-height:29px; }
.l-desktop .mode-line>.mode-label { font-size:20px; line-height:24px; font-weight:400; }
.l-desktop .mode-line>.mode-amount { font-weight:700; }
.l-desktop .mode-counter { width:110px; font-size:24px; line-height:30px; }
.l-desktop .mode-counter>.mode-label { font-size:20px; line-height:24px; }
.l-desktop .bar[data-mode='freeSpins'] .infoline { justify-content:space-between; }
.l-desktop .bar[data-mode='freeSpins'] .infoline::before { content:''; flex:none; width:5%; }
.l-desktop .bar[data-mode='freeSpins'] .mode-wins { flex:none; width:75%; }
.l-desktop .bar[data-mode='freeRounds'] .mode-wins { flex:none; width:86%; }
.l-desktop .bar[data-mode='freeRounds'] .infoline { justify-content:space-between; }
.l-desktop .bar[data-mode='freeRounds'] .mode-counter { width:150px; padding-right:20px; }
.l-desktop .bar[data-mode='freeRounds'] .mode-win { align-items:flex-start; }
/* Price belongs to the left edge beside Bet throughout the infoline lifecycle.
   Keep it outside the win/counter flex flow, as in the Pixi left column. */
.l-desktop .total-cost--infoline { position:absolute; left:20px; top:0; height:100%; align-items:flex-start; }

.l-mobile-landscape .bar { --bet-group-width:626px; }
.l-mobile-landscape .bar.has-total-cost { --bet-group-width:899px; }
.l-mobile-landscape .bar:has(.bet-block.is-locked) { --bet-group-width:381.4px; }
.l-mobile-landscape .bar.has-total-cost:has(.bet-block.is-locked) { --bet-group-width:704.4px; }
.l-mobile-landscape .bar .bet-block,
.l-mobile-landscape .bar.has-total-cost .bet-block { width:var(--bet-group-width); }
.l-mobile-landscape .bar .bet-block.is-locked { grid-template-columns:373.4px; }
.l-mobile-landscape .bar .bet-block.is-locked { padding:0 4px; }
.l-mobile-landscape .bar.has-total-cost .bet-block.is-locked { grid-template-columns:696.4px; }
.l-mobile-landscape .bar .bet-panel>:is(.label,.value) { justify-self:center; }
.l-mobile-landscape .bar .bet-block:not(.is-locked) .bet-panel>:is(.label,.value) { translate:-10px 0; line-height:40px; }
.l-mobile-landscape .bar .bet-block:not(.is-locked) .bet-panel>.value { margin:3px 0; }
.l-mobile-landscape .bar.has-total-cost .bet-block:not(.is-locked) .bet-panel { grid-template-rows:40px 46px; }
.l-mobile-landscape .bar.has-total-cost .bet-block:not(.is-locked) .bet-panel>.label { top:0; }
.l-mobile-landscape .bar .bet-block.is-locked .bet-panel { padding:0; }
.l-mobile-landscape .bar.has-total-cost .bet-block.is-locked .bet-panel { grid-template-columns:323px 373.4px; grid-template-rows:39px 46px; }
.l-mobile-landscape .bar .bet-block.is-locked .bet-panel>.label { font-size:27.225px; line-height:33px; margin:3px 0; top:0; }
.l-mobile-landscape .bar .bet-block.is-locked .bet-panel>.value { line-height:40px; margin:3px 0; }
.l-mobile-landscape .bar .bet-block.is-locked .bet-panel>:not(.bet-panel-bg) { opacity:1; }
.l-mobile-landscape .bar .bet-block.is-locked .bet-panel-bg { background:none; border:60px solid transparent; border-image:var(--pixi-mobileCircle) 74 fill / 60px stretch; }
.l-mobile-landscape .bar .bet-block.is-locked .bet-caret { display:none; }
.l-mobile-landscape .bar .bet-block.is-locked .total-cost--bet { padding-left:100px; }
.l-mobile-landscape .bar :is(.middle-bg,.infoline),
.l-mobile-landscape .bar.has-total-cost :is(.middle-bg,.infoline) { right:calc(var(--bet-group-width) + 36px + var(--safe-r,0px)); }
.l-mobile-landscape .bar.has-mode-infoline .infoline { padding:0 48px 0 0; }
.l-mobile-landscape .mode-wins { font-size:32.175px; line-height:39px; }
.l-mobile-landscape .bar[data-mode='freeSpins'] .mode-wins { flex-direction:column; }
.l-mobile-landscape .bar[data-mode='freeSpins'] .mode-line { flex-direction:row; }
.l-mobile-landscape .mode-counter { width:153px; font-size:33px; line-height:40px; }
.l-mobile-landscape .bar[data-mode='freeRounds'] .mode-counter { width:200px; }

.l-mobile-portrait .has-mode-infoline .infoline { justify-content:center; }
:is(.l-mobile-portrait,.l-desktop) .bar .bet-panel>.label { opacity:var(--bet-label-alpha,1); }
:is(.l-mobile-portrait,.l-desktop) .bar .bet-panel>.value { opacity:var(--bet-value-alpha,1); }
.l-mobile-portrait .bar .bet-block { column-gap:6px; }
/* The 150px FS counter replaces a 144px button in the original left column. */
.l-mobile-portrait .bar[data-mode='freeSpins'] :is(.infoline,.bet-block) { left:calc(50% + 3px); }
.l-mobile-portrait .bar[data-mode='freeSpins'] .spin-wrap { bottom:calc(456px + var(--portrait-padding-bottom)); }
.l-mobile-portrait .mode-wins { flex-direction:column; font-size:33px; line-height:41px; font-weight:600; gap:9px; translate:0 -4.5px; }
.l-mobile-portrait .mode-line { flex-direction:row; }
.l-mobile-portrait .mode-line>.mode-amount { font-weight:700; }
.l-mobile-portrait .mode-counter { position:absolute; left:max(36px,calc(50% - 514px)); bottom:calc(309px + var(--portrait-padding-bottom)); width:150px; align-items:flex-start; gap:6px; font-size:33px; line-height:40px; font-weight:400; }
.l-mobile-portrait .mode-counter>.mode-label { width:100%; white-space:normal; }
.l-mobile-portrait .mode-counter::before { content:''; position:absolute; left:0; top:calc(-50% + 3px); width:150%; height:200%; background:var(--pixi-modeFade) center / 100% 100% no-repeat; opacity:.05; pointer-events:none; }
.l-mobile-portrait .mode-counter>.mode-amount { font-size:52px; font-weight:700; line-height:64px; }
.l-mobile-portrait .bar[data-mode='freeRounds'] .mode-counter { width:200px; bottom:calc(486px + var(--portrait-padding-bottom)); }
.l-mobile-portrait .bar[data-mode='freeSpins']:has(.auto-btn:not([hidden])) .mode-counter { bottom:calc(486px + var(--portrait-padding-bottom)); }
.l-mobile-portrait .bar[data-mode='freeRounds'] .mode-counter[data-initial='true'] { translate:0 -3px; }
/* The main-game total remains on screen after closing the FS total-win popup. */
.l-desktop .bar[data-mode='main'] .mode-wins { flex:none; width:80%; order:-1; }
.l-mobile-landscape .bar[data-mode='main'] .mode-wins { font-size:33px; line-height:40px; font-weight:400; }
.l-mobile-landscape .bar[data-mode='main'] .mode-line>.mode-amount { font-weight:400; }
.l-mobile-portrait .bar[data-mode='main'] .mode-wins { gap:0; translate:0 0; }
.l-mobile-portrait .bar[data-mode='main'] .mode-line { flex-direction:column; }
.l-mobile-portrait .bar[data-mode='main'] .has-two-wins .mode-line { flex-direction:row; }
`;var Lp=`/* Share the original background's geometry and hover/selected sizing, but keep its PNG tint on a separate layer. */
.bar .glass-backdrop {
	z-index: -1;
	pointer-events: none !important;
	opacity: 1 !important;
	background: none !important;
	border-image: none !important;
	border-color: transparent !important;
	box-shadow: none !important;
	border-radius: 999px;
	-webkit-backdrop-filter: blur(var(--bgui-blur));
	backdrop-filter: blur(var(--bgui-blur));
}
.bar :is(.bet-panel-bg, .bet-step-bg).glass-backdrop { border-radius: 8px; }
/* Match the mobile art, including the outer caps of the bet controls. */
.theme:not([data-custom-glass]) :is(.l-mobile-landscape, .l-mobile-portrait) .bet-panel-bg.glass-backdrop { border-radius: 16px; }
.l-mobile-landscape .bet-block.is-locked .bet-panel-bg.glass-backdrop { border-radius: 60px; }
.theme:not([data-custom-glass]) :is(.l-mobile-landscape, .l-mobile-portrait) .bet-minus .bet-step-bg.glass-backdrop {
	border-radius: 50% 12px 12px 50% / 50% 10px 10px 50%;
}
.theme:not([data-custom-glass]) :is(.l-mobile-landscape, .l-mobile-portrait) .bet-plus .bet-step-bg.glass-backdrop {
	border-radius: 12px 50% 50% 12px / 10px 50% 50% 10px;
}
/* Mirror the plus artwork only, keeping the cached scene pixels in place. */
:is(.l-mobile-landscape, .l-mobile-portrait) .bet-plus .bet-step-bg.glass-backdrop { transform: none; }
/* Active autoplay uses square 9-slice paint geometry; its blur still follows the capsule. */
.bar .auto-btn.is-on .bg.glass-backdrop { border-radius: 999px; }
/* The tint is a single native-art bitmap. Blur remains on the separate backdrop above. */
.theme:not([data-custom-glass]) .middle-bg.has-panel-paint {
	border: 0 !important;
	border-image: none !important;
	background: none !important;
}
.panel-paint { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.theme[data-custom-glass] .panel-paint { display: none; }
/* Theme overrides may also put a filter on the paint layer. Keep exactly one blur pass. */
.bar :is(.icon-btn .bg, .middle-bg, .bet-panel-bg, .bet-step-bg):not(.glass-backdrop) {
	-webkit-backdrop-filter: none !important;
	backdrop-filter: none !important;
}

/* No live backdrop work remains in off/cached mode, including theme overrides and pseudo-elements. */
:host([data-blur-mode='off']) *,
:host([data-blur-mode='off']) *::before,
:host([data-blur-mode='off']) *::after,
:host([data-blur-mode='cached']) *,
:host([data-blur-mode='cached']) *::before,
:host([data-blur-mode='cached']) *::after {
	-webkit-backdrop-filter: none !important;
	backdrop-filter: none !important;
}
:host([data-blur-mode='cached']) :is(.glass-backdrop, .glass, .pill-btn, .popup-panel, .balance-pill) { isolation: isolate; }
.bgui-cached-blur { position: absolute; display: block; z-index: -2; pointer-events: none; border-radius: inherit; border: 0; max-width: none; }
`;var pt=f,Xp=`${Bi}
${wp}
${kp}
${Sp}
${zp}
${Ep}
${Cp}
${Lp}`,Jp={bonus:"cart",bonusOff:"cartOff"},Qp=new Set(["spinHold"]),Zp=["autoplay","bet","bonus","gamble","game","gameInfo","infoline","popup","quickSpin","spin","totalCost"],He=Symbol.for("bgaming-ui.active-mount");function Le(e,t){throw H("HTML_UI_ERROR",{code:e,message:t,sdk_version:"1.0.25"}),new Error(`[bgaming-ui] ${t}`)}function ea(e){let t=window;t[He]&&Le("state_invalid","mount: destroy the active UI before mounting another"),t[He]=!0;try{return ta(e,()=>{delete t[He]})}catch(i){throw delete t[He],i}}function ta(e,t){pt.includes(e.contract)||Le("contract_unsupported",`contract ${e.contract} is not supported by 1.0.25 (supports ${pt.join(", ")})`),e.anchor instanceof HTMLElement||Le("state_invalid","mount: anchor must be an HTMLElement");let i=C=>{["live","off","cached"].includes(C)||Le("state_invalid","blur: expected live, off or cached")};i(e.blur??"live");let p=Qt.filter(C=>!(C in(e.state??{})));p.length&&Le("state_invalid",`mount: state is missing groups: ${p.join(", ")}`);let o=e.state,d=Ge(e.locale,e.strings),s=!1,r=0,b=new Set,h=new Set,l=Ye(e.platform,e.anchor,e.designSize),{host:u,root:m}=mt(e.container??document.body,e.zIndex??20,Xp),y=n("div",{class:`stage l-${l.kind}`}),x=n("div",{class:"theme"},y),w=n("div",{class:"safe-probe"});m.append(x,w);let v=gt(u,y,e.anchor,()=>l.scale,()=>parseFloat(x.style.getPropertyValue("--bgui-blur"))||0,C=>{H("HTML_UI_ERROR",{code:"blur_snapshot_failed",message:String(C),sdk_version:"1.0.25"})});v.setMode(e.blur??"live");let E={},L="",T="";function I(C){let A=pi(C);A.errors.length&&(H("HTML_UI_ERROR",{code:"theme_invalid",message:A.errors.join("; "),sdk_version:"1.0.25"}),console.warn("[bgaming-ui] theme_invalid:",A.errors));let O=oi(A.tokens);T=O,x.setAttribute("style",ai({...A.tokens,font:{...A.tokens.font,family:O}})),vp(x);let K=typeof C=="string"?{}:C.tokens??{};x.toggleAttribute("data-custom-glass",!!K.glass||!!K.ring),x.toggleAttribute("data-custom-spin",!!K.spin),x.toggleAttribute("data-custom-autoplay",!!K.autoplay),x.toggleAttribute("data-custom-quick-spin",!!K.quickSpin),x.toggleAttribute("data-custom-popup-buttons",!!K.popupButton),x.toggleAttribute("data-custom-accent",!!K.accent),v.theme(),E=ni(A.tokens),L=A.name}let P="",S=!1,g=0,k={content:e.content,state:()=>o,layout:()=>l.kind,scale:()=>l.scale,i18n:()=>d,icon:C=>E[C]??Kt[Jp[C]??C]??"",command:N,requestLayoutReport:()=>J()},_=ci(k),R=Ui(k);y.append(_.el,R.el);let U=ui(y,()=>o,e.feedback),M=fi(e.platform,()=>({state:o,fontFamily:T,imageUrls:Object.values(E),fontText:Object.keys(ke).map(C=>d.t(C)).join(" ")}),e.lazyLoading);function N(C,A){if(s)return;let O={...A,...C};!Qp.has(O.type)&&!(O.type==="autoplayCondition"&&O.value!==void 0)&&H("UI_BUTTON_CLICKED",{button_name:O.type,button_props:{source:O.source,context:O.context,..."mode"in O?{mode:O.mode}:{},sdk_version:"1.0.25"}}),b.forEach(K=>{try{K(O)}catch(W){console.error("[bgaming-ui] command handler failed",W),H("HTML_UI_ERROR",{code:"command_handler_failed",message:String(W),sdk_version:"1.0.25"})}})}function V(){let C=getComputedStyle(w);return{left:parseFloat(C.paddingLeft)||0,right:parseFloat(C.paddingRight)||0}}function B(C=!1){if(s)return;let A=y.dataset.layout?y.dataset.layout:null;if(l=Ye(e.platform,e.anchor,e.designSize),Wt(u,y,l),y.className=`stage l-${l.kind}`,y.classList.toggle("is-tall",l.kind==="mobile-portrait"&&l.width/l.height<.5),y.classList.toggle("is-wide",l.kind==="mobile-landscape"&&l.height/l.width<.5),y.dataset.layout=l.kind,l.kind==="mobile-landscape"){let O=V(),K=l.rect.height/l.rect.width<.5,W=O.left?O.left/l.scale:K?140:0,Te=O.right?O.right/l.scale:K?20:0;_.el.style.setProperty("--safe-l",`${Math.round(W)}px`),_.el.style.setProperty("--safe-r",`${Math.round(Te)}px`)}A!==l.kind&&(_.onLayout?.(l.kind),R.onLayout?.(l.kind),et(m)),J(C)}function q(){g||s||(g=requestAnimationFrame(()=>{g=0,J()}))}function J(C=!1){if(s||S)return;v.layout();let A={kind:l.kind,occupied:Gt(y,l.rect)};y.style.setProperty("--ui-occupied-bottom",`${A.occupied.bottom/l.scale}px`);let O=JSON.stringify(A);if(!(!h.size||!C&&O===P)){P=O,S=!0;try{h.forEach(K=>{try{K(A)}catch(W){console.error("[bgaming-ui] layout handler failed",W)}})}finally{S=!1}}}function X(C){_.update(o,C),R.update(o,C),U.update(),(C==="all"||["buyBonus","paytable","menuContent"].some(A=>C.has(A)))&&M.update(),(C==="all"||["popup","menuContent","settings","autoplaySetup","betList","buyBonus"].some(A=>C.has(A)))&&et(m),(!o.input.spaceToSpin||!o.spin.visible||!o.spin.enabled&&!o.spin.inProgress||R.blocksInput())&&Y()}let j=!1;function Y(){j&&(j=!1,N({type:"spinHold",pressed:!1},{source:"keyboard",context:"bar"}))}let ae=C=>{C.code==="Space"&&(j&&C.preventDefault(),Y())},te=()=>{document.hidden&&Y()},$=C=>{if(s||C.defaultPrevented||C.repeat||ia(C)&&C.composedPath()[0]!==y.querySelector(".spin-btn"))return;if(C.code==="Escape"){R.escape()&&C.preventDefault();return}let A=o;C.code!=="Space"||l.kind!=="desktop"||R.blocksInput()||(A.input.spaceToCollect&&A.gamble.collectVisible&&A.gamble.collectEnabled?(C.preventDefault(),U.activate(y.querySelector(".collect-btn")),N({type:"collect"},{source:"keyboard",context:"bar"})):A.input.spaceToSpin&&A.spin.visible&&(A.spin.enabled||A.spin.inProgress)&&(C.preventDefault(),U.activate(y.querySelector(".spin-btn")),j=!0,N({type:"spinHold",pressed:!0},{source:"keyboard",context:"bar"}),N({type:"spin",mode:A.spin.inProgress?"skip":"spin"},{source:"keyboard",context:"bar"})))};window.addEventListener("keydown",$),window.addEventListener("keyup",ae),window.addEventListener("blur",Y),document.addEventListener("visibilitychange",te),I(e.theme),X("all"),B();let _e=e.platform==="mobile"?Xt(e.anchor,u):void 0,ye=Yt(e.anchor,B),ve=()=>{s||J()};document.fonts.addEventListener("loadingdone",ve),q();function ie(){H("HTML_UI_READY",{sdk_version:"1.0.25",contract:e.contract,theme:L,layout:l.kind})}function ge(){M.whenReady().then(()=>{s||(r=requestAnimationFrame(()=>{if(r=0,!s&&(M.isReady()&&B(),!s)){if(!M.isReady()){ge();return}ie()}}))},C=>{s||H("HTML_UI_ERROR",{code:"asset_load_failed",message:String(C),sdk_version:"1.0.25"})})}return e.lazyLoading===!1?ge():ie(),{version:"1.0.25",contract:1,setState(C){if(s)return;let A=Jt(o,C);A.changed.size&&(o=A.state,X(A.changed),Zp.some(O=>A.changed.has(O))&&q())},on(C,A){let O=C==="command"?b:h;return O.add(A),()=>O.delete(A)},setLocale(C,A){d=Ge(C,A??e.strings),X("all")},setTheme(C){I(C),_.onLayout?.(l.kind),X("all")},setBlur(C){s||(i(C),v.setMode(C))},updateBlurSnapshot(C){return v.update(C)},relayout:()=>B(!0),destroy(){s||(Y(),_.destroy?.(),s=!0,cancelAnimationFrame(r),cancelAnimationFrame(g),_e?.(),ye(),document.fonts.removeEventListener("loadingdone",ve),window.removeEventListener("keydown",$),window.removeEventListener("keyup",ae),window.removeEventListener("blur",Y),document.removeEventListener("visibilitychange",te),v.destroy(),U.destroy(),M.destroy(),R.destroy?.(),b.clear(),h.clear(),u.remove(),t())}}}function ia(e){let t=e.composedPath()[0]??e.target;if(!t||!(t instanceof HTMLElement))return!1;if(t.isContentEditable)return!0;let i=t.tagName;return i==="INPUT"||i==="TEXTAREA"||i==="SELECT"||i==="BUTTON"}var Oe={version:"1.0.25",contracts:pt,mount:ea};var $e=window;console.info(`UI SDK ${Oe.version}`);$e.BGamingUI?.__register?$e.BGamingUI.__register(Oe):$e.BGamingUI||($e.BGamingUI={loaderVersion:"inline",load:()=>Promise.resolve(Oe)});})();
