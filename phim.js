// Trinh phat phim dau trang. PHIM.mo() phat tu dau, PHIM.dung() tam dung; goi PHIM.khiHet khi phim het
'use strict';
const PHIM=(()=>{
const g=i=>document.getElementById(i),v=g('vd'),hop=g('phim'),doc=()=>innerWidth<innerHeight,IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
// ten tep: {muc net: tep}; muc dau danh sach la net nhat
const REEL={mach:{dai:50,net:{ngang:[1080,720],doc:[810,540]},canh:[[0,'Mặt tiền'],[6,'Lối vào'],[10,'Lễ tân'],[14,'Sảnh chính'],[18,'Bàn trải nghiệm'],[26,'Góc lễ hội'],[28,'Hòn non bộ'],[30.5,'Tennenbi'],[35,'Daishiro'],[37.5,'Thang máy'],[42.5,'Beauty Insider']]},
 reel:{dai:50,net:{ngang:[1440,1080,720],doc:[1080,720]},canh:[[0,'Mặt tiền'],[5,'Cổng chào'],[8.4,'Lối vào'],[13.4,'Sảnh chính'],[23.4,'Quầy trải nghiệm'],[26.7,'Góc lễ hội'],[31.7,'Khu trưng bày'],[35,'Daishiro'],[38.4,'Beauty Insider'],[43.4,'Kết']]}};
const TOC=[.5,.75,1,1.25,1.5,2];
let phim='mach',huong=null,net='tu',toc=1,vua=false,lap=false,mo_='',an=0,keo=false,dangNguon='',nhoTieng=.8,loiLan=0;
const khoHuong=()=>huong||(doc()?'doc':'ngang');
function chonNet(){const h=khoHuong(),L=REEL[phim].net[h],thap=L[L.length-1];if(L.includes(+net))return +net;const c=navigator.connection||{},yeu=c.saveData||/2g|3g/.test(c.effectiveType||'')||c.downlink<4,can=(h==='doc'?innerWidth:innerHeight)*(devicePixelRatio||1);if(yeu||can<=(phim==='mach'&&h==='doc'?540:760))return thap;return L[0]===1440&&(can<=1300||c.downlink<9)?1080:L[0]}
const tep=()=>{const h=khoHuong(),n=chonNet();return phim==='mach'?`video/${h}${n===REEL.mach.net[h][0]?'':'_'+n}.mp4`:`video/reel_${h}_${n}.mp4`},anhBia=()=>`video/${phim==='mach'?'':'reel_'}${khoHuong()}.jpg`;
function nguon(giu){const t=tep();if(t===dangNguon)return;const s=giu?v.currentTime:0,chay=!v.paused;dangNguon=t;v.poster=anhBia();v.src=t;v.playbackRate=v.defaultPlaybackRate=toc;
 if(s>0)v.addEventListener('loadedmetadata',()=>{v.currentTime=Math.min(s,v.duration-.05)},{once:true});if(chay&&giu)v.play().catch(()=>{});moc();ve()}
const gio=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const HINH={phat:'<path d="M7 4.5v15l12-7.5z"/>',nghi:'<path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/>',lui:'<path d="M12 5V1.8L7 6l5 4.2V7a5.5 5.5 0 1 1-5.5 5.5h-2A7.5 7.5 0 1 0 12 5z"/>',toi:'<path d="M12 5V1.8L17 6l-5 4.2V7a5.5 5.5 0 1 0 5.5 5.5h2A7.5 7.5 0 1 1 12 5z"/>',to:'<path d="M4 9v6h4l5 4.5v-15L8 9zM15.5 8.3v7.4a4.2 4.2 0 0 0 0-7.4zM15.5 4.3v2.1a6 6 0 0 1 0 11.2v2.1a8 8 0 0 0 0-15.4z"/>',cam:'<path d="M4 9v6h4l5 4.5v-15L8 9zM21 9.4 19.6 8 17.5 10.1 15.4 8 14 9.4l2.1 2.1-2.1 2.1 1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.1-2.1z"/>',canh:'<path d="M4 6h3v3H4zM9 6.7h11v1.7H9zM4 10.8h3v3H4zM9 11.4h11v1.7H9zM4 15.6h3v3H4zM9 16.2h11v1.7H9z"/>',chinh:'<path d="M4 6.2h8.2a2.6 2.6 0 0 1 5 0H20v1.7h-2.8a2.6 2.6 0 0 1-5 0H4zM4 16.1h2.8a2.6 2.6 0 0 1 5 0H20v1.7h-8.2a2.6 2.6 0 0 1-5 0H4z"/>',nho:'<path d="M3 5h18v14H3zm1.8 1.8v10.4h14.4V6.8zM12 11.5h6V16h-6z" fill-rule="evenodd"/>',toan:'<path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/>',thu:'<path d="M8 4h2v6H4V8h4zM14 4h2v4h4v2h-6zM4 14h6v6H8v-4H4zM14 14h6v2h-4v4h-2z"/>',tai:'<path d="M11 4h2v8l3-3 1.4 1.4L12 15.8l-5.4-5.4L8 9l3 3zM5 18h14v2H5z"/>'};
const hinh=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${HINH[k]}</svg>`,nut=(id,k,ten)=>`<button id="${id}" type="button" aria-label="${ten}" title="${ten}">${hinh(k)}</button>`;
g('dk').innerHTML=`<div id="tua"><div id="ray"><i id="dem"></i><i id="da"></i><span id="moc"></span></div><input id="keo" type="range" min="0" max="1000" value="0" step="1" aria-label="Tua phim"><output id="chi" hidden></output></div>
<div id="hang">${nut('p_phat','nghi','Tạm dừng')}${nut('p_lui','lui','Lùi 5 giây')}${nut('p_toi','toi','Tới 5 giây')}<span id="am">${nut('p_am','cam','Bật tiếng')}<input id="to" type="range" min="0" max="100" value="80" aria-label="Âm lượng"></span><span id="gio"></span><b></b>${nut('p_canh','canh','Chọn cảnh')}${nut('p_chinh','chinh','Tùy chỉnh')}${nut('p_nho','nho','Cửa sổ nhỏ')}<a id="p_tai" download aria-label="Tải phim về" title="Tải phim về">${hinh('tai')}</a>${nut('p_toan','toan','Toàn màn hình')}</div>`;
const dai=()=>v.duration||REEL[phim].dai,dat=(id,k,ten)=>{const b=g(id);if(b.dataset.k!==k+ten){b.dataset.k=k+ten;b.innerHTML=hinh(k);b.setAttribute('aria-label',ten);b.title=ten}};
function moc(){g('moc').innerHTML=REEL[phim].canh.slice(1).map(c=>`<i style="left:${c[0]/dai()*100}%"></i>`).join('')}
const canhTai=t=>REEL[phim].canh.filter(c=>c[0]<=t+.02).pop();
function ve(){const d=dai(),t=v.currentTime,cam=v.muted||!v.volume;g('da').style.width=t/d*100+'%';if(!keo)g('keo').value=t/d*1000;const c=canhTai(t);g('keo').setAttribute('aria-valuetext',gio(t)+' trên '+gio(d)+(c?', '+c[1]:''));g('gio').textContent=gio(t)+' / '+gio(d);
 dat('p_phat',v.paused?'phat':'nghi',v.paused?'Phát':'Tạm dừng');dat('p_am',cam?'cam':'to',cam?'Bật tiếng':'Tắt tiếng');g('to').value=v.muted?0:v.volume*100;g('to').style.setProperty('--x',(v.muted?0:v.volume*100)+'%');const tg=!!(document.fullscreenElement||document.webkitFullscreenElement);dat('p_toan',tg?'thu':'toan',tg?'Thu nhỏ':'Toàn màn hình');
 g('tieng').hidden=!v.muted||v.paused;g('p_tai').href=dangNguon;g('p_tai').download='beauty-medi-'+dangNguon.split('/').pop()}
v.ontimeupdate=v.onplay=v.onpause=v.onvolumechange=v.ondurationchange=()=>{ve();if(v.paused)hien()};
v.onprogress=()=>{const b=v.buffered;if(b.length)g('dem').style.width=b.end(b.length-1)/dai()*100+'%'};
(function lien(){if(!v.paused&&!keo)g('da').style.width=v.currentTime/dai()*100+'%';requestAnimationFrame(lien)})();
function hien(){hop.classList.add('dk');clearTimeout(an);an=setTimeout(()=>{if(!v.paused&&!mo_&&!keo&&!g('dk').contains(document.activeElement?.matches(':focus-visible')?document.activeElement:null))hop.classList.remove('dk')},2600)}
const batTat=()=>{v.paused?v.play().catch(()=>{}):v.pause();hien()},nhay=s=>{v.currentTime=Math.min(dai()-.05,Math.max(0,v.currentTime+s));hien();ve()};
function tieng(x){if(x===undefined)x=v.muted||!v.volume;v.muted=!x;if(x&&!v.volume)v.volume=nhoTieng;hien()}
function toLen(x){v.volume=Math.min(1,Math.max(0,x));v.muted=!v.volume;if(v.volume)nhoTieng=v.volume;hien()}
function toan(){const e=document.fullscreenElement||document.webkitFullscreenElement,r=document.documentElement;if(e)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(r.requestFullscreen)r.requestFullscreen().catch(()=>{});else if(r.webkitRequestFullscreen)r.webkitRequestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()}
// ---- bang chon
function dong(){if(!mo_)return;const b=g(mo_==='canh'?'p_canh':'p_chinh');mo_='';g('bang').hidden=true;b.setAttribute('aria-expanded',false);b.focus({preventScroll:true})}
const lua=(ten,k,ds,dang)=>`<fieldset><legend>${ten}</legend><div>${ds.map(([x,t])=>`<button type="button" data-k="${k}" data-x="${x}" aria-pressed="${String(x)===String(dang)}">${t}</button>`).join('')}</div></fieldset>`;
function bang(k){const h=khoHuong();g('bang').innerHTML=k==='canh'?`<div class="ds">${REEL[phim].canh.map((c,i)=>`<button type="button" data-k="canh" data-x="${c[0]}" ${canhTai(v.currentTime)===c?'aria-current="true"':''}><span>${c[1]}</span><time>${gio(c[0])}</time></button>`).join('')}</div>`:
 lua('Phim','phim',[['mach','Tham quan'],['reel','Nhẹ nhàng']],phim)+(REEL[phim]?lua('Chất lượng','net',[['tu',`Tự động (${chonNet()}p)`],...REEL[phim].net[h].map(x=>[x,x+'p'])],net):'')+lua('Tốc độ','toc',TOC.map(x=>[x,x===1?'Thường':String(x).replace('.',',')+'x']),toc)+lua('Khổ phim','huong',[['','Theo màn hình'],['ngang','Ngang'],['doc','Dọc']],huong||'')+lua('Khung hình','vua',[['0','Lấp đầy'],['1','Vừa khung']],vua?1:0)+lua('Hết phim','lap',[['0','Dừng lại'],['1','Phát lặp lại']],lap?1:0)}
function moBang(k){if(mo_===k)return dong();mo_=k;bang(k);g('bang').hidden=false;g('bang').scrollTop=0;for(const[b,x]of[['p_canh','canh'],['p_chinh','chinh']])g(b).setAttribute('aria-expanded',x===k);hien()}
g('bang').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,x=b.dataset.x;
 if(k==='canh'){v.currentTime=+x+.02;v.play().catch(()=>{});dong();return hien()}
 if(k==='phim'){phim=x;nguon(false);v.play().catch(()=>{})}if(k==='net'){net=x;nguon(true)}if(k==='toc'){toc=+x;v.playbackRate=v.defaultPlaybackRate=toc}if(k==='huong'){huong=x||null;vua=!!huong&&huong!==(doc()?'doc':'ngang');nguon(true)}if(k==='vua')vua=x==='1';if(k==='lap')v.loop=lap=x==='1';
 v.style.objectFit=vua?'contain':'cover';const y=g('bang').scrollTop;bang('chinh');g('bang').scrollTop=y;g('bang').querySelector(`[data-k="${k}"][data-x="${x}"]`)?.focus({preventScroll:true});ve();hien()};
// ---- thao tac
g('p_phat').onclick=batTat;g('p_lui').onclick=()=>nhay(-5);g('p_toi').onclick=()=>nhay(5);g('p_am').onclick=()=>tieng();g('tieng').onclick=()=>tieng(true);g('to').oninput=e=>toLen(e.target.value/100);g('p_canh').onclick=()=>moBang('canh');g('p_chinh').onclick=()=>moBang('chinh');g('p_toan').onclick=toan;
const coNho=document.pictureInPictureEnabled&&v.requestPictureInPicture;g('p_nho').hidden=!coNho;g('p_nho').onclick=()=>document.pictureInPictureElement?document.exitPictureInPicture():v.requestPictureInPicture().catch(()=>{});if(IOS)g('to').hidden=true;
const K=g('keo');K.oninput=()=>{keo=true;const t=K.value/1000*dai();v.currentTime=t;g('da').style.width=K.value/10+'%';chi(K.value/1000);hien()};K.onchange=()=>{keo=false;g('chi').hidden=true;ve()};
function chi(x){const o=g('chi'),t=x*dai(),c=canhTai(t);o.hidden=false;o.textContent=(c?c[1]+'  ':'')+gio(t);const w=g('tua').clientWidth,m=o.offsetWidth/2;o.style.left=Math.min(w-m,Math.max(m,x*w))+'px'}
g('tua').onpointermove=e=>{if(e.pointerType==='mouse'){const r=g('ray').getBoundingClientRect();chi(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)))}};g('tua').onpointerleave=()=>{if(!keo)g('chi').hidden=true};
let cham1=0;v.onclick=e=>{if(mo_)return dong();if(e.pointerType==='mouse'||e.pointerType===undefined&&!matchMedia('(pointer:coarse)').matches)return batTat();
 const t=performance.now();if(t-cham1<320){cham1=0;const x=e.clientX/innerWidth;return x<.35?nhay(-5):x>.65?nhay(5):batTat()}cham1=t;hop.classList.contains('dk')&&!v.paused?hop.classList.remove('dk'):hien()};v.ondblclick=e=>{if(!matchMedia('(pointer:coarse)').matches)toan()};
hop.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')hien()});g('dk').addEventListener('focusin',hien);
const dangMo=()=>!hop.classList.contains('het')&&!g('hop').classList.contains('hien');
addEventListener('keydown',e=>{if(!dangMo()||e.metaKey||e.ctrlKey||e.altKey)return;const o=e.target,truot=o.type==='range',bam=o.closest&&o.closest('button,a');let d=true;
 if(e.code==='Escape'&&mo_)dong();else if((e.code==='Space'&&!bam)||e.code==='KeyK')batTat();else if(e.code==='ArrowLeft'&&o!==g('to'))nhay(-5);else if(e.code==='ArrowRight'&&o!==g('to'))nhay(5);else if(e.code==='ArrowUp'&&!truot)toLen((v.muted?0:v.volume)+.1);else if(e.code==='ArrowDown'&&!truot)toLen((v.muted?0:v.volume)-.1);else if(e.code==='KeyM')tieng();else if(e.code==='KeyF')toan();else if(/^Digit\d$/.test(e.code)){v.currentTime=dai()*+e.code[5]/10;hien()}else d=false;if(d){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('fullscreenchange',ve);document.addEventListener('webkitfullscreenchange',ve);
let xoay=0;addEventListener('resize',()=>{clearTimeout(xoay);xoay=setTimeout(()=>{if(!huong)nguon(dangMo())},350)});
const P={khiHet(){},mo(){loiLan=0;nguon(false);v.currentTime=0;v.loop=lap;hien();return v.play()},dung(){v.pause();dong();document.pictureInPictureElement&&document.exitPictureInPicture()}};
v.onended=()=>{dong();P.khiHet()};v.onerror=()=>{if(loiLan++<1){net=REEL[phim].net[khoHuong()].at(-1);dangNguon='';nguon(false);v.play().catch(()=>P.khiHet())}else P.khiHet()};
nguon(false);return P})();
