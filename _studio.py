SITE="yudatv.com"
FILES={
'album.css':r'''body{--ink:#23352c;--action:#116344;--paper:#fff6dc;--detail:#f9b72c}
body.town{--ink:#38254c;--action:#663d96;--paper:#f5efff;--detail:#f595a8}
body .nav{background:white;box-shadow:none;border-bottom:1px solid #0001}
body .nav-in{max-width:1232px;padding-inline:24px}
.nav .brand span{color:var(--ink);background:none;-webkit-text-fill-color:currentColor}
body .marquee,body .scroll-progress,body .hero-copy,.hero-sparkles,.hero-sky,.hero>.fdecor,.wave-hero,.band-hero>.wave{display:none!important}
body main>section[aria-labelledby=heroTitle],body main .hero{min-height:0;padding:0;margin:0;display:block;background:none;max-width:none}
body#top .cover{position:relative;background:var(--paper);color:var(--ink);isolation:isolate}
.spread{max-width:1232px;padding:42px 24px;margin:auto;display:grid;grid-template-columns:1.08fr 1fr;align-items:center;gap:4vw}
body#top .intro{padding-left:3%}
body#top .cover h1{font:400 clamp(48px,5.6vw,82px)/1.13 Studio,sans-serif;letter-spacing:-.055em;margin:20px 0;color:inherit;text-shadow:none}
body#top .cover h1 span{color:var(--action);position:relative;white-space:nowrap}
body#top .cover h1 span:after{content:"";position:absolute;inset:auto 0 0;height:14%;background:var(--detail);border-radius:50%;transform:rotate(-2deg);z-index:-1}
body#top .intro p{font-size:clamp(16px,1.4vw,20px);line-height:1.65;letter-spacing:-.035em;word-break:keep-all}
body#top .intro small{font:16px Studio,sans-serif;letter-spacing:.1em;color:var(--action)}
.artwork{width:100%;aspect-ratio:1;object-fit:cover;border-radius:49% 51% 45% 55%/57% 45% 55% 43%;box-shadow:0 0 0 7px white,0 12px 0 6px #eba92342;display:block}
.town .artwork{border-radius:50% 50% 12% 12%;box-shadow:0 0 0 7px white,0 12px 0 6px #8657af2b}
.actions{display:flex;gap:10px;margin-top:28px}
.actions a,.actions button{display:inline-flex;align-items:center;justify-content:center;border-radius:40px;font:750 16px 'Pretendard Variable',sans-serif;padding:0 24px;height:54px;background:white;color:var(--action);border:1px solid currentColor;text-decoration:none;cursor:pointer}
.actions a:first-child{background:var(--action);color:white;border-color:var(--action)}
.actions>*:hover{transform:translateY(-2px)}
body .hero-stage{margin:auto;padding:32px 0;width:min(94%,580px)}
body .hero-stage[hidden]{display:none!important}
body #latest-videos{background:#fff!important;color:var(--ink)!important;padding:56px max(5%,(100% - 1120px)/2)!important;text-align:left!important;scroll-margin-top:90px}
body #latest-videos h2{font:400 clamp(28px,3vw,42px) Studio,sans-serif!important;letter-spacing:-.04em}
#latest-videos>p{display:none}
body #latest-videos .clips{max-width:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
body #latest-videos .clips a{max-width:none;text-decoration:none;line-height:1.45;font-size:18px;letter-spacing:-.02em}
.clips span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.clips a:hover span{text-decoration:underline}
#latest-videos>.btn{background:var(--action);color:white;box-shadow:none;border:none}
body .section .sec-head h2{word-break:keep-all;text-wrap:balance}
body .section .sec-head p{word-break:keep-all;text-wrap:pretty}
@media(max-width:800px){
body .nav-in{height:auto;display:flex;flex-direction:column;gap:4px;padding:8px 4px}
body .nav .nav-links{display:flex;gap:0;justify-content:space-evenly;width:100%;max-width:520px}
body .nav .nav-links a{font-size:14px;white-space:nowrap;padding:9px 3px}
.spread{display:flex;flex-direction:column;padding:28px 12px 36px;gap:25px;text-align:center}
body#top .intro{padding:0}body#top .cover h1{font-size:clamp(37px,10vw,54px);margin:10px auto}
body#top .intro small{font-size:13px}body#top .intro p{font-size:15px}
.actions{justify-content:center;margin-top:16px;gap:7px}
.actions a,.actions button{height:46px;font-size:14px;padding:0 14px}
.artwork{width:min(74vw,335px)}
body #latest-videos{padding:32px 5%!important}
body #latest-videos .clips{grid-template-columns:1fr;gap:16px}
body #latest-videos .clips a{display:grid;grid-template-columns:42% 1fr;gap:3px 14px;font-size:15px;align-items:center}
body #latest-videos .clips img{grid-row:1/3;border-radius:12px}
body #latest-videos .clips small{align-self:end;margin:0}
.clips span{align-self:start}
main section[id]{scroll-margin-top:110px!important}
}
body#top .intro{text-align:center;padding:0}.actions{justify-content:center}body#top.town .cover h1{font-size:clamp(42px,5vw,72px)}@media(max-width:800px){body#top.town .cover h1{font-size:clamp(32px,9.4vw,50px)}}
@font-face{font-family:Studio;src:url(/fonts/PretendardVariable.woff2) format('woff2');font-weight:45 920;font-display:swap}
html[data-studio]{--tone:#126246;--sheet:#fff5d8;--text:#20352d;--line:#e2e7df}
html[data-studio=oni]{--tone:#674096;--sheet:#f3edff;--text:#332841;--line:#e7e0ee}
html[data-studio] body{font-family:Studio,system-ui,sans-serif;letter-spacing:-.018em}
html[data-studio] :focus-visible{outline:3px solid #296aec;outline-offset:3px}
html[data-studio] .actions{flex-wrap:wrap}
html[data-studio] #greetBtn{display:block;margin:12px auto 0;background:none;border:0;color:var(--tone);font:700 15px Studio;cursor:pointer;text-decoration:underline;text-underline-offset:5px;padding:10px}
html[data-studio] body#top .intro small{letter-spacing:.13em}
html[data-view] body{max-width:1260px;margin:auto;padding:20px clamp(16px,4vw,56px) 60px;background:#fffefa;color:var(--text);overflow-wrap:anywhere}
html[data-view] a{color:var(--tone);text-underline-offset:4px}
html[data-view] h1{font-size:clamp(34px,5vw,68px);line-height:1.16;letter-spacing:-.045em;text-wrap:balance}
html[data-view=watch] h1{font-size:clamp(23px,3.2vw,42px);max-width:38em}
html[data-view] h2{letter-spacing:-.035em;text-wrap:balance}
html[data-view] p{line-height:1.78;text-wrap:pretty;max-width:66ch}
html[data-view] main>header,html[data-view] .profile{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;background:var(--sheet);padding:clamp(22px,4vw,52px);margin:26px auto;border-radius:36px;gap:4vw}
html[data-view] .profile>img,html[data-view] main>header>img{width:100%;max-width:440px;aspect-ratio:1;object-fit:contain;height:auto;max-height:none;border-radius:26px;margin:auto}
html[data-view=home] main>header>img{border-radius:48% 52% 48% 52%;border:6px solid white}
html[data-view=home][data-studio=oni] main>header>img{border-radius:49% 49% 14% 14%}
html[data-view] main>header a{background:var(--tone);color:white;padding:11px 18px;border-radius:36px}
html[data-view] main>article:has(>a>img){grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:32px 20px}
html[data-view] article>a img{display:block;margin-bottom:10px}
html[data-view] time{font-size:14px;color:#696273;font-variant-numeric:tabular-nums}
html[data-view] section:not(.story)>a:has(img){box-shadow:0 3px 16px #30112c08;border:1px solid var(--line)}
html[data-view] section>a:hover img{transform:scale(1.025)}
html[data-view] footer{border-top:1px solid var(--line);padding-top:24px}
html[data-view] nav:has(a[lang]),body#top nav[aria-label="언어 선택"]{font-size:0!important;line-height:1.4!important;text-align:center}
html[data-view] nav a[lang],body#top nav a[lang]{display:inline-flex;font:600 14px Studio,system-ui,sans-serif;align-items:center;min-height:40px;padding:0 9px;border-radius:18px;color:var(--tone);text-decoration:none}
nav a[lang][aria-current=page]{background:var(--sheet)}
html[data-view] iframe{max-width:100%}
html[data-view] main>img{max-width:100%;height:auto;max-height:560px;object-fit:contain}
html[data-view=watch] main{max-width:960px;margin:24px auto}
html[data-view=watch] main>a:first-child,html[data-view=cast] main>a:first-child{display:inline-block;margin-top:20px}
@media(max-width:760px){
html[data-view] main>header,html[data-view] .profile{grid-template-columns:1fr;border-radius:24px;gap:18px}
html[data-view] main>header>img,html[data-view] .profile>img{max-width:min(72vw,320px)}
html[data-view] main>header h1,html[data-view] .profile h1{margin:8px 0}
html[data-view] nav:has(a[lang]){white-space:nowrap;overflow:auto;max-width:100%}
html[data-view=home] section{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
html[data-view=home] section img{height:32vw}
html[data-view] body{font-size:16px}
}
#top .nav-in{position:relative}
#top .brand{margin-right:auto}
#top .nav-links{margin-right:24px}
#top .langPick{font:650 14px Studio,sans-serif;background:white;border:1px solid #deddd9;border-radius:30px;min-height:40px;padding:0 10px;color:var(--text);max-width:118px}
body#top .cover{background-color:#fffae9;background-image:radial-gradient(#dea43432 .9px,transparent 1px);background-size:19px 19px}
body#top.town .cover{background-color:#f6f1ff;background-image:radial-gradient(#8757ab20 .9px,transparent 1px)}
#top .spread{grid-template-columns:1.05fr 1fr;padding:clamp(38px,5vw,74px) 5%;max-width:1330px;gap:4%}
#top .cover .intro{text-align:left;padding:0 0 0 4%}
#top .cover .intro small{display:flex;align-items:center;gap:12px;letter-spacing:.16em;font:850 14px Studio,sans-serif;color:var(--tone)}
#top .intro small:before{content:"";width:34px;height:3px;border-radius:3px;background:currentColor}
body#top .cover h1{font-size:clamp(56px,6.6vw,95px);line-height:1.09;letter-spacing:-.055em;margin:24px 0}
body#top.town .cover h1{font-size:clamp(37px,4.88vw,69px);line-height:1.18}
#top .intro p{font:540 clamp(17px,1.45vw,21px)/1.64 Studio,sans-serif;color:var(--text)}
#top .actions{justify-content:flex-start;flex-wrap:wrap}
#top .actions a:first-child{background:var(--tone);color:white;gap:10px}
#top .actions a:first-child:before{content:"";border-left:11px solid white;border-top:7px solid transparent;border-bottom:7px solid transparent}
html[data-studio] #top #greetBtn{margin:9px 0 0;padding:10px 0;text-decoration:none}
.printbook{width:100%;margin:auto;position:relative;max-width:510px;text-align:center;min-width:0}
.printbook .sheet{display:block;position:relative;width:94%;margin:0 auto;background:white;border:0;border-radius:8% 8% 8% 8%;padding:2%;transform:rotate(2.7deg);box-shadow:0 22px 34px -17px #824d2640,0 2px 5px #48282414;cursor:zoom-in}
.town .printbook .sheet{transform:rotate(-2.7deg)}
.printbook .sheet:before{content:"";position:absolute;z-index:1;top:-3%;left:36%;width:28%;height:7%;background:repeating-linear-gradient(120deg,#ffcc52da 0 9px,#ffe69dda 9px 16px);transform:rotate(-6deg);clip-path:polygon(0 0,100% 0,98% 23%,100% 50%,98% 75%,100% 100%,0 100%,2% 72%,0 50%,2% 26%)}
.town .printbook .sheet:before,html[data-studio=oni] .sheet:before{background:repeating-linear-gradient(120deg,#f89dbbd9 0 9px,#ffd1dfdd 9px 16px);transform:rotate(7deg)}
.printbook .sheet img{display:block;width:100%;aspect-ratio:1;object-fit:contain;border-radius:7%;background-color:var(--sheet);margin:0;height:auto}
.printbook .sheet:after{content:"⤢";position:absolute;right:5%;bottom:5%;display:grid;place-items:center;border-radius:50%;width:40px;height:40px;background:#fffffff2;color:var(--tone);font:700 24px system-ui}
.bookTabs{display:flex;margin:26px auto 0;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap}
.bookTabs button{display:flex;gap:6px;align-items:center;font:680 15px Studio,sans-serif;color:var(--text);padding:5px 12px 5px 6px;background:transparent;border:1px solid transparent;border-radius:44px;cursor:pointer;min-height:44px}
.bookTabs img,html[data-view] .bookTabs img{border-radius:50%;width:32px;height:32px;object-fit:cover;margin:0}
.bookTabs [aria-pressed=true]{background:white;border-color:var(--tone);color:var(--tone);box-shadow:0 3px 6px #3123240a}
#top #latest-videos{position:relative}
#top #latest-videos>.btn{position:absolute;right:max(5%,(100% - 1120px)/2);top:57px;background:none;color:var(--tone);padding:0;font:720 16px Studio;transform:none;min-height:38px;height:auto}
#latest-videos .clips img{transition:filter .2s}
#latest-videos .clips a:hover img{filter:brightness(.9)}
#top .clips small{font:540 14px Studio;color:#645e66}
#top .friend-pic a{display:block;height:100%;width:100%}
#top .friend-pic a img{object-fit:contain}
#top .ep{cursor:zoom-in}
#top .ep:focus-visible{outline-offset:-4px}
#top .shop-awning{display:none}
#top .show-piece,#top .goods-card{box-shadow:none;border-radius:20px}
#top .show-name{font:750 18px Studio,sans-serif}
#top .show-sub{font:500 14px Studio,sans-serif}
#artLight{margin:auto;width:min(92vw,740px);max-height:96dvh;padding:12px;border:none;background:#fffefa;border-radius:24px;color:var(--text);box-shadow:0 12px 80px #1610284a}
#artLight::backdrop{background:#1d142cd9;backdrop-filter:blur(7px)}
body:has(#artLight[open]){overflow:hidden}
#artLight img{display:block;max-width:100%;width:100%;height:min(73dvh,800px);object-fit:contain;touch-action:pan-y pinch-zoom;background:var(--sheet);border-radius:16px;margin:0}
#artLight footer{display:flex;padding:10px 0 0;gap:12px;align-items:center;justify-content:space-between;margin:0;border:none;background:none}
#artLight button{font:600 24px Studio;border:0;color:white;background:var(--tone);border-radius:50%;width:44px;height:44px;cursor:pointer;flex:none}
#artLight .closeArt{position:absolute;right:18px;top:18px;background:white;color:var(--tone);box-shadow:0 3px 12px #29152826}
#artLight output{font:650 16px/1.4 Studio,sans-serif;text-align:center;word-break:keep-all}
.findArt{margin:22px 0;display:flex;align-items:center;gap:14px}
.findArt input{width:min(100%,520px);height:50px;border-radius:16px;border:1px solid #ccc9c0;padding:0 16px;font:500 17px Studio;color:var(--text);background:white;min-width:0}
.findArt output{white-space:nowrap;font:650 15px Studio;color:var(--tone)}
html .noMatch,html #grid a[hidden]{display:none!important}
html[data-view] .friendRoute{display:inline-flex;align-items:center;min-height:46px;padding:0 18px;margin-top:8px;border-radius:28px;background:white;color:var(--tone);font:720 16px Studio}
html[data-view=home] main>header{grid-template-columns:1fr 1fr}
html[data-view=home] main>header h1{font-size:clamp(32px,4.1vw,58px);line-height:1.22}
html[data-view=home] main>header a{margin:4px 6px 4px 0}
html[data-view] .printbook .sheet img{max-height:none}
html[data-view] nav a[lang]:hover,.bookTabs button:hover{background:white;text-decoration:underline}
@media(max-width:800px){
#top .brand{margin:0}
#top .langPick{position:absolute;top:6px;right:12px;max-width:87px;font-size:12px;min-height:36px}
#top .nav-links{margin:0}
#top .spread{display:flex;flex-direction:column;padding:29px 14px 24px;gap:25px}
#top .cover .intro{text-align:center;padding:0}
#top .cover .intro small,#top .actions{justify-content:center}
#top .cover .intro small{font-size:12px}
#top .intro small:before{display:none}
body#top .cover h1{font-size:clamp(44px,11.5vw,60px);margin:10px auto 12px;line-height:1.1}
body#top.town .cover h1{font-size:clamp(32px,8.8vw,49px)}
#top .intro p{font-size:15px}
html[data-studio] #top #greetBtn{margin:4px auto -4px;font-size:14px}
.printbook{max-width:375px}
.printbook .sheet{width:min(78vw,330px);max-width:100%}
.bookTabs{margin-top:18px;gap:2px}
.bookTabs button{font-size:14px;padding:4px 9px 4px 5px}
.bookTabs img,html[data-view] .bookTabs img{width:28px;height:28px}
#top #latest-videos>.btn{position:static;font-size:15px}
#top #latest-videos .clips{margin-bottom:14px}
html[data-view=home] main>header{grid-template-columns:1fr}
}
@media(min-width:801px) and (max-width:980px){#top .nav-links{gap:14px;margin-right:8px}#top .nav-in{gap:8px}}
body#top .cover,body#top.town .cover{background-image:none}
html[data-view] footer a+a{margin-inline-start:14px}
html[data-view] nav a[lang],body#top nav a[lang]{margin:2px}
#top .nav-in{justify-content:space-between}
#top .friend-pic a{display:grid;place-items:center}
#top #latest-videos h2{margin:0;line-height:1.2!important}
#top #latest-videos>.btn{margin:0;line-height:1.35;box-shadow:none;animation:none}
#top #latest-videos>.btn:after,#top #latest-videos>.btn:before{display:none}
@media(min-width:801px){#top #latest-videos{display:grid;grid-template-columns:1fr auto;align-items:center;gap:24px}#top #latest-videos>.btn{position:static;grid-area:1/2}#top #latest-videos .clips{grid-column:1/-1;margin:0;width:100%}}
@media(max-width:800px){#top .nav-in{align-items:center}#top .nav-links{margin:0;justify-content:space-around}}
@font-face{font-family:"Pretendard Variable";font-style:normal;font-weight:45 920;font-display:swap;src:url("/fonts/PretendardVariable.woff2") format("woff2")}
html[data-studio] body,html[data-studio] body *{font-family:"Pretendard Variable",Pretendard,system-ui,sans-serif!important}
html[data-studio] body{font-weight:450;-webkit-font-smoothing:antialiased}
html[data-studio] :is(h1,h2,h3,h4,.brand,.brand span){font-weight:760!important;letter-spacing:-.042em;text-shadow:none!important}
html[data-studio] button,html[data-studio] .btn{font-weight:650!important;letter-spacing:-.02em;text-shadow:none!important}
body#top .nav-links a{font-weight:590;letter-spacing:-.025em}
body#top .cover{background:#faf9f4}
body#top.town .cover{background:#f8f7fb}
body#top .cover h1,body#top.town .cover h1{font-weight:790!important;color:#1c2522;line-height:1.11;letter-spacing:-.056em}
body#top.town .cover h1{line-height:1.19;color:#272431}
body#top .cover h1 span{color:inherit}
body#top .cover h1 span:after,body#top .intro small:before,.printbook .sheet:before,#top .head-sparks,#top .sec-head .eyebrow,#top .section:before,#top .section:after,#top .foot-decor,#top .foot-hills,#top .section>.wave,#top .fdecor,#top .shop-awning,#top .decor,#top .eb-shine{display:none!important}
#top .cover .intro small{font-weight:700;letter-spacing:.055em}
#top .cover .intro p{font-weight:450;color:#525657;letter-spacing:-.025em}
#top .spread{padding-block:clamp(34px,4vw,64px)}
#top .printbook .sheet,html[data-view] .printbook .sheet{padding:0;transform:none;box-shadow:none;border-radius:20px;background:transparent}
.printbook .sheet img{border-radius:20px}
#top .actions a{border-radius:11px;font-weight:650;letter-spacing:-.022em;box-shadow:none}
#top .actions a+a{background:transparent;border:1px solid #c5c8c6;color:var(--text)}
#top .actions a:first-child:before{display:none}
#top .langPick{border-radius:9px}
html[data-studio] .bookTabs{margin-top:14px;gap:12px}
html[data-studio] .bookTabs button{font-size:15px;box-shadow:none;border:0;border-radius:0;border-bottom:2px solid transparent;padding:4px;background:none;color:#626361}
html[data-studio] .bookTabs [aria-pressed=true]{color:var(--tone);border-color:currentColor}
#top .section{background:#fff!important;border-top:1px solid #ecebe7}
#top .sec-head h2,#top #latest-videos h2{font-size:clamp(26px,2.6vw,38px)!important;line-height:1.3!important;letter-spacing:-.045em;color:#252525!important;-webkit-text-fill-color:currentColor!important;background:none!important}
#top .sec-sub{font-size:17px;line-height:1.65;color:#5f6163;font-weight:450}
#top :is(.friend,.piece-card,.game,.show-piece,.goods-card,.hl-card,.ep,.btn,.story-cover){box-shadow:none!important;border-radius:16px!important;animation:none!important}
#top :is(.friend,.game,.show-piece,.goods-card,.hl-card){border:1px solid #e8e7e4!important;background:#fff!important}
#top .foot{background:#f6f6f4!important;color:#343538!important}
#top .foot :is(p,button){color:#454548!important;text-shadow:none!important}
html[data-view] main>header,html[data-view] .profile{border-radius:20px;background:#f7f6f2}
html[data-view][data-studio=oni] main>header,html[data-view][data-studio=oni] .profile{background:#f7f6fb}
@media(max-width:800px){#top .spread{padding:24px 14px 26px;gap:19px}#top .cover .intro p{font-size:16px}html[data-studio] .bookTabs{gap:10px;margin-top:10px}html[data-studio] .bookTabs button{font-size:14px}#top .sec-sub{font-size:15px}}
#top #latest-videos h2{font-family:"Pretendard Variable",Pretendard,system-ui,sans-serif!important;font-weight:740!important}
#top .languageSlot{display:flex;align-items:center;position:relative;justify-content:center;height:40px;width:90px;color:var(--text);font-size:14px;font-weight:600;letter-spacing:-.02em;border:1px solid #e3e2df;border-radius:9px}
#top .languageSlot:focus-within{outline:2px solid var(--tone)}
#top .languageSlot .langPick{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
@media(max-width:800px){#top .languageSlot{position:absolute;top:5px;right:10px;width:76px;height:36px;font-size:13px}}

/* Language menus and reading rhythm */
html[data-studio] .locales{display:block;text-align:center;margin:12px auto;max-width:960px;padding-inline:12px}
html[data-studio] .locales summary{display:none}
html[data-studio] .locales nav:has(a[lang]){display:flex!important;justify-content:center;flex-wrap:wrap!important;white-space:normal;position:static!important;height:auto!important;gap:2px;padding:8px 0!important;margin:auto;overflow:visible;background:transparent;box-shadow:none}
html[data-studio] .locales nav a[lang]{margin:0;padding:0 8px;white-space:nowrap;letter-spacing:0}
html[data-studio] .application{display:block;flex-basis:100%;margin:14px auto 0;padding:0 8px;font-size:13px;line-height:1.65;letter-spacing:0;color:#575860;text-align:center;text-wrap:balance}
.application bdi{white-space:nowrap;font-variant-numeric:tabular-nums}
html[data-studio] :is(h1,h2,h3){text-wrap:balance;overflow-wrap:anywhere}
html[data-studio] :is(main p,article p,.clips span){text-wrap:pretty;overflow-wrap:anywhere}
html[data-studio]:lang(ko) :is(h1,h2,h3,p,.clips span){word-break:keep-all;overflow-wrap:anywhere}
html[data-studio]:is(:lang(ja),:lang(zh)) :is(h1,h2,h3,p){word-break:normal;line-break:strict;letter-spacing:0}
html[data-studio]:lang(th) :is(h1,h2,h3,p,a){letter-spacing:0;line-height:1.6}
html[data-view=watch] main h1{font-size:clamp(22px,3vw,38px);line-height:1.32;margin:16px 0 22px}
html[data-view=watch][data-long] main h1{font-size:clamp(19px,2.4vw,30px);line-height:1.48;letter-spacing:-.015em}
html[data-view=watch] main p{line-height:1.75}
html[data-view] main :is(small,time,a){overflow-wrap:anywhere}
#top .clips a{min-width:0}
#top .clips span{display:block;overflow:visible;-webkit-line-clamp:unset}
@media(max-width:1000px){
html[data-studio] .locales summary{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:42px;padding:0 16px;border:1px solid #dddde0;border-radius:12px;font-size:15px;font-weight:600;color:#36363b;cursor:pointer;background:white}
.locales summary::-webkit-details-marker{display:none}
.locales summary:after{content:"";width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg)}
.locales[open] summary:after{transform:translateY(2px) rotate(225deg)}
html[data-view=watch] main{margin:12px auto 24px}
}
''',
'album.js':r'''(()=>{
const one=(s,el=document)=>el.querySelector(s),all=(s,el=document)=>[...el.querySelectorAll(s)],lang=document.documentElement.lang.toLowerCase();
const labels={ko:'영상 검색|이전|다음|닫기|그림 크게 보기',en:'Search videos|Previous|Next|Close|Enlarge image',ja:'動画を検索|前へ|次へ|閉じる|絵を拡大','zh-hans':'搜索视频|上一张|下一张|关闭|查看大图','zh-hant':'搜尋影片|上一張|下一張|關閉|查看大圖',es:'Buscar vídeos|Anterior|Siguiente|Cerrar|Ampliar imagen','pt-br':'Buscar vídeos|Anterior|Próximo|Fechar|Ampliar imagem',vi:'Tìm video|Trước|Tiếp theo|Đóng|Phóng to ảnh',id:'Cari video|Sebelumnya|Berikutnya|Tutup|Perbesar gambar',th:'ค้นหาวิดีโอ|ก่อนหน้า|ถัดไป|ปิด|ขยายภาพ',ru:'Поиск видео|Назад|Далее|Закрыть|Увеличить изображение'};
const [find,prev,next,close,zoom]=(labels[lang]||labels.en).split('|');
const placeholder='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const dialog=document.createElement('dialog');dialog.id='artLight';dialog.ariaLabel=zoom;
dialog.innerHTML='<img alt="'+zoom+'" src="'+placeholder+'"><button class="closeArt">×</button><footer><button>‹</button><output aria-live="polite"></output><button>›</button></footer>';
document.body.append(dialog);
const [x,left,right]=all('button',dialog),lightImg=one('img',dialog);x.ariaLabel=close;left.ariaLabel=prev;right.ariaLabel=next;
let current=[],at=0,drag;
function show(list,n){
 current=list;at=(n+list.length)%list.length;const a=list[at],im=lightImg;im.src=a.src;im.alt=a.alt;
 one('output',dialog).textContent=(at+1)+' / '+list.length+'　'+a.alt;
 if(!dialog.open)dialog.showModal()
}
dialog.addEventListener('close',()=>{lightImg.src=placeholder;lightImg.alt=zoom;one('output',dialog).textContent=''});
x.onclick=()=>dialog.close();left.onclick=()=>show(current,at-1);right.onclick=()=>show(current,at+1);
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')left.click();if(e.key==='ArrowRight')right.click()};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const swipe=(el,fn)=>{el.addEventListener('touchstart',e=>drag=e.touches.length===1?e.touches[0]:null,{passive:true});el.addEventListener('touchend',e=>{if(!drag)return;const t=e.changedTouches[0],dx=t.clientX-drag.clientX;if(Math.abs(dx)>Math.max(46,Math.abs(t.clientY-drag.clientY)*1.3))fn(dx<0?1:-1);drag=null},{passive:true})};
swipe(one('img',dialog),k=>show(current,at+k));
const sheet=one('.sheet'),tabs=all('.bookTabs button');
if(sheet){
 const img=one('img',sheet),items=tabs.map(b=>({src:one('img',b).src,alt:b.textContent.trim()}));items[0].alt=img.alt;
 let selected=0;
 const pick=n=>{selected=(n+items.length)%items.length;img.src=items[selected].src;img.alt=items[selected].alt;tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));sheet.ariaLabel=zoom+' '+img.alt};
 tabs.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);sheet.onclick=()=>show(items,selected);swipe(sheet,k=>pick(selected+k))
}
const eps=all('#epTrack .ep img');
eps.forEach((img,i)=>{const li=img.parentElement;li.tabIndex=0;li.setAttribute('role','button');li.ariaLabel=img.alt+' 크게 보기';li.onclick=()=>show(eps,i);li.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();li.click()}}});
const pick=one('.langPick');if(pick)pick.onchange=()=>location.assign(pick.value);
const list=one('#grid')||one('html[data-view=videos] main article')||one('#cast-languages ~ .all')||one('html[data-view=home] main>section');
if(list&&list.children.length>10){
 const input=document.createElement('input'),row=document.createElement('div'),out=document.createElement('output');
 row.className='findArt';input.type='search';input.placeholder=list.matches('.all')?'캐릭터 이름 검색':list.matches('section')?one('#cast').textContent+'…':find;input.ariaLabel=input.placeholder;
 row.append(input,out);list.before(row);const cards=[...list.children];
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
 function filter(){let count=0;const term=norm(input.value);for(let a of cards){let hit=norm(a.textContent).includes(term);a.classList.toggle('noMatch',!hit);if(hit&&!a.hidden)count++}out.textContent=count+' / '+cards.length}
 input.oninput=filter;all('.filters button').forEach(b=>b.addEventListener('click',()=>queueMicrotask(filter)));filter()
}
})();

document.querySelectorAll('details.locales').forEach(box=>{
 const narrow=matchMedia('(max-width:1000px)');
 const adapt=()=>{box.open=!narrow.matches};
 adapt();narrow.addEventListener('change',adapt);
});
''',
}
from pathlib import Path
import re,html,json
host=Path('CNAME').read_text().strip()
assert host==SITE
oni=host=='oniclover.com'
brand='ONICLOVER' if oni else 'YUDA TV'
cast=['rover','nyango'] if oni else ['yuda','toni']
out=Path('studio')
out.mkdir(exist_ok=True)
for k,v in FILES.items():
    (out/k).write_text(v)
def apply(file):
    s=file.read_text()
    if 'data-studio=' in s:return
    lang=re.search('<html lang="([^"]+)"',s)[1]
    local=lang=='ko'
    root=Path('.') if local else Path(lang.lower())
    kind='cast' if 'characters' in file.parts else 'watch' if 'watch' in file.parts else 'videos' if file.name=='videos.html' else 'home'
    slug=file.parent.name
    home=local and kind=='home'
    props='data-studio="'+('oni' if oni else 'yuda')+'"'
    if not home:props+=' data-view="'+kind+'"'
    s=s.replace('<html lang=', '<html '+props+' lang=',1)
    s=s.replace('</head>','<link rel="stylesheet" href="/studio/site.css"><script defer src="/studio/client.js"></script></head>',1)
    button=''
    if home:
        s=s.replace('<body id="top">','<body id="top" class="town">' if oni else '<body id="top">')
        s=s.replace('aria-label="주요 메뉴">','aria-label="주요 메뉴"><a href="#latest-videos">영상</a>')
        a=s.index('<!-- public-video-start');b=s.index('<!-- public-video-end -->')+len('<!-- public-video-end -->')
        clips=s[a:b];s=s[:a]+s[b:]
        k=s.index('</section>',s.index('<main'))+10;s=s[:k]+clips+s[k:]
        title,desc,alt=('네 마음에 필요한<br><span>한 조각</span>을 찾아줄게','로버와 친구들이 사는 해피타운.<br>손으로 그린 이야기와 영상으로 만나요.','해피타운 친구들과 로버') if oni else ('내 그림이<br><span>움직여!</span>','슬라임으로 변신하는 유다와 토니의<br>말랑세계에 놀러 와요.','토니를 안고 있는 유다와 컬러 슬라임')
        s=re.sub('<h1 id="heroTitle">.*?</h1>','',s)
        hero=f'<div class="cover"><div class="spread"><div class="intro"><small>{brand}</small><h1 id="heroTitle">{title}</h1><p>{desc}</p><div class="actions">{button}<a href="#latest-videos">영상 보기</a><a href="#friends">친구 도감</a></div><button type="button" aria-expanded="false" aria-controls="greet" id="greetBtn">친구들과 인사하기 ↓</button></div><img class="artwork" src="/studio/cover.webp" alt="{alt}" fetchpriority="high"></div></div>'
        assert '<div class="hero-stage">' in s
        s=s.replace('<div class="hero-stage">',hero+'<div class="hero-stage" hidden id="greet">')
        s=s.replace('</body>',"""<script>
document.querySelector('#greetBtn').onclick=function(){
const panel=document.querySelector('#greet');panel.hidden=!panel.hidden;
this.setAttribute('aria-expanded',String(!panel.hidden));this.textContent=panel.hidden?'친구들과 인사하기 ↓':'접기 ↑';
if(!panel.hidden)panel.scrollIntoView({block:'center'})}
</script></body>""")
    elif kind=='home':
        s=re.sub(r'<header><img [^>]+>',f'<header><img src="/studio/cover.webp" alt="{brand}"><div>',s,1).replace('</header>',button+'</div></header>',1)
    elif kind=='cast' and not local:
        m=re.search('(<h1>.*?</h1>)(<img [^>]+>)(<small.*?</small>)(<p>.*?</p>)',s)
        if m:
            s=s.replace(m[0],'<div class="profile">'+m[2]+'<div>'+m[3]+m[1]+m[4]+button+'</div></div>')
            pic=re.search('src="([^"]+)"',m[2])[1]
            s=re.sub('<img loading="lazy" [^>]*src="'+re.escape(pic)+'">','',s)

    if kind=='home':
        s=re.sub('(<meta property="og:image" content=")[^"]+',r'\g<1>https://'+host+'/studio/cover.webp',s)
    if kind in ('watch','cast') and slug!='characters':
        canonical='https://'+host+'/'+file.parent.as_posix()+'/'
        h=re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S)
        title=html.unescape(re.sub('<[^>]+>','',h[1])).strip()
        crumb={'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':brand,'item':'https://'+host+'/'+('' if local else lang.lower()+'/')},{'@type':'ListItem','position':2,'name':title,'item':canonical}]}
        if '"BreadcrumbList"' not in s:s=s.replace('</head>','<script type="application/ld+json">'+json.dumps(crumb,ensure_ascii=False).replace('<',r'\u003c')+'</script></head>')
    s=re.sub(r'(<a [^>]*? lang="'+re.escape(lang)+'")>',r'\1 aria-current="page">',s)
    file.write_text(s)
for p in Path('.').rglob('*.html'):
    if not any(x.startswith('.') for x in p.parts):apply(p)
# Keep generated pages and existing Korean home in sync.
for file in Path('.').rglob('*.html'):
    if any(x.startswith('.') for x in file.parts):continue
    old=file.read_text()
    text=old.replace('/studio/site.css','/studio/edition.css').replace('/studio/client.js','/studio/room.js')
    if file==Path('index.html'):
        text=re.sub(r'<p class="(?:show-note reveal|goods-note reveal|eyebrow eyebrow-draft)">.*?</p>|<p class="foot-note">이 홈페이지는 개인 정보를.*?</p>|<span class="chip chip-preview">.*?</span>','',text)
        text=re.sub(r'<div class="faq-item">\s*<dt>(?:개인 정보는 어떻게 안내하나요|굿즈는 어디서 살 수 있나요)\?</dt>.*?</div>','',text,flags=re.S)
        text=re.sub(r'<p class="sec-sub">아직은 상상으로.*?</p>','',text)
        text=text.replace('원작 손그림 하이라이트와 굿즈 미리보기 시안을 한자리에 모았어요.','손그림부터 피규어와 스티커 디자인까지 한곳에 모았어요.').replace('굿즈 미리보기 시안','굿즈 갤러리').replace('미리보기 시안','굿즈 갤러리').replace('유다와 토니를 손안에, 부스에서도','유다와 토니의 굿즈 갤러리').replace('목업','디자인').replace('굿즈 미리보기','굿즈 갤러리')
    if text!=old:file.write_text(text)
def enrich(file):
    old=file.read_text()
    s=old.replace('/studio/edition.css','/studio/album.css').replace('/studio/room.js','/studio/album.js')
    s=re.sub('<button class="spin-open"[^>]*>.*?</button>','',s)
    home=file==Path('index.html')
    if home:
        if 'class="langPick"' not in s:
            langs=re.findall(r'<a href="([^"]+)" hreflang="[^"]+" lang="[^"]+">([^<]+)</a>',s)
            if langs:
                options=''.join(f'<option value="{link}">{name}</option>' for link,name in langs)
                s=s.replace('</nav>','</nav><label class="languageSlot">한국어 ⌄<select aria-label="언어 선택" class="langPick">'+options+'</select></label>',1)
        s=s.replace('슬라임으로 변신하는 유다와 토니의','유다와 토니가 사는').replace('말랑세계에 놀러 와요.','말랑세계에 놀러 와요.')
        s=s.replace('<a href="#content">콘텐츠</a>','<a href="#content">이야기</a>')
        if 'class="friend-pic"><a' not in s:
            def friend(m):
                return '<div class="friend-pic"><a href="'+m[3]+'">'+m[1]+'</a></div>'+m[2]
            s=re.sub(r'<div class="friend-pic">(<img [^>]*>)</div>(\s*<h3><a [^>]*href="(/characters/[^"]+)"[^>]*>)',friend,s)
    if (home or 'data-view="home"' in s) and 'class="printbook"' not in s:
        names=[re.search(r'<h1[^>]*>([^<]+)',(file.parent/'characters'/x/'index.html').read_text())[1] for x in cast]
        images=['cover','art0','art1']
        titles=[brand,*names]
        m=re.search('<img [^>]*src="/studio/cover.webp"[^>]*>',s)
        if m:
            hero=m[0].replace('class="artwork" ','')
            tabs=''.join(f'<button type="button" aria-pressed="{str(i==0).lower()}"><img src="/studio/{img}.webp" alt="{title}" width="32" height="32" decoding="async">{title}</button>' for i,(img,title) in enumerate(zip(images,titles)))
            s=s.replace(m[0],'<div class="printbook"><button class="sheet" type="button">'+hero+'</button><div class="bookTabs">'+tabs+'</div></div>',1)
        if not home:
            label=re.search(r'<h2 id="cast">([^<]+)',s)
            if label:s=s.replace('</div></header>',f'<a class="friendRoute" href="#cast">{label[1]} ↓</a></div></header>',1)
    if s!=old:file.write_text(s)
for file in Path('.').rglob('*.html'):
    if not any(x.startswith('.') for x in file.parts):enrich(file)
# Remove separators from displayed text only. Leave the original records, scripts, URLs and attributes intact.
def clean_text(m):
    if m[0].startswith('<'):return m[0]
    return re.sub(r'[ \t]*(?:[·ㆍ•⋅‧・]|&middot;|&#183;|&#xB7;)[ \t]*',' ',m[0])
for file in Path('.').rglob('*.html'):
    if any(x.startswith('.') for x in file.parts):continue
    s=file.read_text()
    new=re.sub(r'<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->|<[^>]+>|[^<]+',clean_text,s,flags=re.S|re.I)
    if new!=s:file.write_text(new)

# Localised status, language control and readable long titles.
import html as markup
labels={'ko':'한국 상표 출원','en':'Korean trademark application','ja':'韓国商標出願番号','zh-hans':'韩国商标申请号','zh-hant':'韓國商標申請號','es':'Solicitud de marca en Corea del Sur','pt-br':'Pedido de marca na Coreia do Sul','id':'Permohonan merek di Korea Selatan','vi':'Đơn đăng ký nhãn hiệu tại Hàn Quốc','th':'คำขอจดทะเบียนเครื่องหมายการค้าในเกาหลีใต้','ru':'Заявка на товарный знак в Южной Корее'}
number='40-2026-0104283' if Path('index.html').read_text().find('data-studio="oni"')>=0 else '40-2026-0212209'
for file in Path('.').rglob('*.html'):
    if any(x.startswith('.') for x in file.parts):continue
    s=old=file.read_text()
    if 'data-studio=' not in s:continue
    lang=re.search(r'<html[^>]* lang="([^"]+)"',s)[1].lower()
    if 'class="application"' not in s:
        s=s.replace('</footer>',f'<small class="application">{labels[lang]} <bdi>{number}</bdi></small></footer>',1)
    if 'class="locales"' not in s:
        def menu(m):
            a=re.search(r'<a [^>]*?\blang="'+lang+r'"[^>]*>([^<]+)</a>',m[0],re.I)
            if not a and 'cast-languages' in m[0]:return '<details class="locales" open><summary>다른 언어 도감</summary>'+m[0]+'</details>'
            if not a:return m[0]
            return '<details class="locales" open><summary>'+a[1]+'</summary>'+m[0]+'</details>'
        s=re.sub(r'<nav[^>]*>\s*<a [^>]*?\blang="[^"]+".*?</nav>',menu,s,flags=re.S)
    if 'data-view="watch"' in s:
        title=re.search(r'<h1>(.*?)</h1>',s,re.S)
        if title:
            s=s.replace('<html data-long ', '<html ',1)
            if len(markup.unescape(title[1]))>=48:s=s.replace('<html ','<html data-long ',1)
    s=s.replace('/studio/album.css"','/studio/album.css?v=12"').replace('/studio/album.js"','/studio/album.js?v=12"').replace('/studio/album.css?v=11"','/studio/album.css?v=12"').replace('/studio/album.js?v=11"','/studio/album.js?v=12"')
    if s!=old:file.write_text(s)

# Post-process generated pages after the public video sync: keep images accessible and Korean titles consistent.
def _esc(x):
    return html.escape(x, quote=True)
try:
    _langtitles=json.loads(Path('.github/languages.json').read_text()).get('titles',{})
except Exception:
    _langtitles={}
try:
    _videos=json.loads(Path('.github/public-videos.json').read_text())
except Exception:
    _videos={}
def _display_title(i):
    v=_langtitles.get(i)
    raw=_videos.get(i,[None])[0] if _videos.get(i) else None
    if oni and isinstance(v,list) and len(v)>1 and v[1].strip() and raw is not None and v[0]==raw:
        return v[1]
    return raw
_card=re.compile(r'<a href="/watch/([A-Za-z0-9_-]{11})/"><img loading="lazy" src="https://i\.ytimg\.com/vi/\1/hqdefault\.jpg" alt="">(<small>.*?</small>)<span>(.*?)</span></a>')
def _fix_card(m):
    i=m.group(1)
    t=_display_title(i) if oni else None
    if t is None:
        t=html.unescape(re.sub('<[^>]+>','',m.group(3)))
    e=_esc(t)
    return f'<a href="/watch/{i}/"><img loading="lazy" decoding="async" src="https://i.ytimg.com/vi/{i}/hqdefault.jpg" alt="{e}">{m.group(2)}<span>{e}</span></a>'
def _fix_ld_list(m):
    obj=json.loads(m.group(2))
    if isinstance(obj,dict) and obj.get('@type')=='ItemList':
        for it in obj.get('itemListElement',[]):
            vid=it.get('url','').rstrip('/').split('/')[-1]
            t=_display_title(vid)
            if t: it['name']=t
    return m.group(1)+json.dumps(obj,ensure_ascii=False).replace('<',r'\u003c')+m.group(3)
def _fix_dec(m):
    tag=m.group(0)
    if 'decoding=' in tag or 'fetchpriority="high"' in tag: return tag
    return tag[:-1].rstrip()+' decoding="async">'
def _alt_link(m):
    return m.group(0).replace('alt=""','alt="'+_esc(html.unescape(m.group(3)))+'"',1)
def _alt_time(m):
    return m.group(0).replace('alt=""','alt="'+_esc(html.unescape(m.group(4)))+'"',1)
def _alt_nav(m):
    return m.group(0).replace('alt=""','alt="'+_esc(html.unescape(m.group(2))+' 로고')+'"',1)
def _alt_header(m):
    return '<header><img '+m.group(1)+' alt="'+_esc(html.unescape(m.group(3))+' 로고')+'" decoding="async"><div>'+m.group(2)+'</div><h1>'+m.group(3)+'</h1>'
for _f in Path('.').rglob('*.html'):
    if any(x.startswith('.') for x in _f.parts): continue
    _s=_f.read_text()
    _o=_s
    if _f.name in ('index.html','videos.html'):
        _s=_card.sub(_fix_card,_s)
    if oni and _f.name=='videos.html':
        _s=re.sub(r'(<script type="application/ld\+json">)(.*?)(</script>)',_fix_ld_list,_s,flags=re.S)
    _s=re.sub(r'<a href="([^"]+)"><img loading="lazy" alt="" src="([^"]+)"><time>([^<]*)</time><br>([^<]+)</a>',_alt_time,_s)
    _s=re.sub(r'<a href="([^"]+)"><img loading="lazy" alt="" src="([^"]+)">([^<]+)</a>',_alt_link,_s)
    _s=re.sub(r'<nav><a href="/"><img alt="" src="([^"]+)">([^<]+)</a>',_alt_nav,_s)
    _s=re.sub(r'<nav><a href="/"><img src="([^"]+)" alt=""([^>]*)>([^<]+)</a>',lambda m:'<nav><a href="/"><img src="'+m.group(1)+'" alt="'+_esc(html.unescape(m.group(3))+' 로고')+'"'+m.group(2)+'>'+m.group(3)+'</a>',_s)
    _s=re.sub(r'<header><img (src="[^"]+") alt=""><div>([^<]*)</div><h1>([^<]*)</h1>',_alt_header,_s)
    _s=re.sub(r'<img src="(/studio/[^"]+\.webp)" alt="" width="32" height="32"([^>]*)>([^<]+)</button>',lambda m:'<img src="'+m.group(1)+'" alt="'+_esc(html.unescape(m.group(3)))+'" width="32" height="32"'+m.group(2)+'>'+m.group(3)+'</button>',_s)
    _s=re.sub(r'<img\b[^>]*>',_fix_dec,_s)
    if _s!=_o: _f.write_text(_s)
