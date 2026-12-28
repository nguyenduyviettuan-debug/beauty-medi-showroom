// Showroom Beauty Medi tren trinh duyet: WebGL2 thuan, anh sang nuong san tu Blender. He truc: u ra duong, v ngang, z len (met).
'use strict';
const $=i=>document.getElementById(i),cv=$('c'),TH=new URLSearchParams(location.search),gl=cv.getContext('webgl2',{antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:TH.has('thu')});
const cham=matchMedia('(pointer:coarse)').matches,loi=t=>{$('tin').textContent=t;$('cho').className='';};
// ---- toan
const M={mul(a,b){const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];r[i*4+j]=s}return r},
 id:()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),
 phoi(f,a,n,x){const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(x+n)/(n-x),-1,0,0,2*x*n/(n-x),0])},
 nhin(e,y,p){const cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p),f=[cy*cp,sy*cp,sp],r=[sy,-cy,0],u=[-cy*sp,-sy*sp,cp];const d=(a)=>-(a[0]*e[0]+a[1]*e[1]+a[2]*e[2]);return new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,d(r),d(u),-d(f),1])},
 quayZ(p,g,t=[0,0,0]){const c=Math.cos(g),s=Math.sin(g);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,p[0]-c*p[0]+s*p[1]+t[0],p[1]-s*p[0]-c*p[1]+t[1],t[2],1])}};
const kep=(x,a,b)=>Math.min(b,Math.max(a,x)),em=x=>x*x*(3-2*x),toi=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
// ---- shader
const VS=`#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec4 aN;layout(location=2)in vec2 aT;layout(location=3)in vec4 aX;layout(location=4)in vec4 aC;layout(location=5)in float aI;
uniform mat4 uVP,uM;uniform vec3 uB0,uB1;uniform vec4 uU;uniform float uLM,uAn,uChon,uT;uniform vec4 uNg;uniform bool uLat;out vec3 P,Nn,A;out vec2 T,L;out vec4 C;out float S;
void main(){vec3 p=uB0+aP*uB1,n=aN.xyz;T=uU.xy+aT*uU.zw;L=aX.xy;A=aX.xyz;C=aC;S=(uChon>.5&&abs(aI-uChon)<.5)?1.:0.;
 if(uNg.w>0.){float c=cos(uNg.z),s=sin(uNg.z);vec3 l=p-vec3(uNg.xy,0.);l=vec3(c*l.x+s*l.y,-s*l.x+c*l.y,l.z);float h=clamp(l.z/1.65,0.,1.),a=(uNg.w-1.)*.34*smoothstep(.98,1.28,l.z),z=l.z-.98,f=uNg.x*7.;vec3 b=vec3(0.,-(z*sin(a))+l.y*(cos(a)-1.),z*(cos(a)-1.)+l.y*sin(a));float w=sin(uT*.71+f)*.6+sin(uT*1.13+f*2.3)*.4,k=smoothstep(.95,1.2,l.z)*(1.-smoothstep(1.28,1.4,l.z)),m=sin(uT*1.55+f);b+=vec3(w*.0075*h*h,sin(uT*.53+f*1.7)*.0045*h*h+m*.0016*k*sign(l.y),m*.001*k);p+=vec3(c*b.x-s*b.y,s*b.x+c*b.y,b.z);}
 vec4 w=uM*vec4(p,1.);P=w.xyz;Nn=mat3(uM)*n;gl_Position=uVP*w;if(uAn>.5&&abs(aI-uAn)<.5)gl_Position=vec4(2.,2.,2.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DArray;in vec3 P,Nn,A;in vec2 T,L;in vec4 C;in float S;out vec4 O;
uniform sampler2D uA,uS,uG;uniform sampler2DArray uE;uniform vec3 uCam,uMau,uPhat;uniform float uNham,uKim,uPhu,uDen,uMx,uSang,uTao,uSac,uMo,uSB;uniform int uKieu;uniform bool uCoA,uCoLM,uCoC,uPA,uGuong,uCat,uSan;uniform vec2 uCo;uniform highp float uT;uniform float uNuoc,uPhun;
vec3 giai(vec3 c,float g,float m){return pow(c,vec3(g))*m;}
vec3 mt(vec3 d,float k,float r){vec2 q=vec2(.5+atan(d.x,d.y)/6.2831853,.5-asin(clamp(d.z,-1.,1.))/3.1415927);return giai(textureLod(uE,vec3(q,k),r).rgb,2.6,16.);}
vec3 env(vec3 d,float r){float l=r*6.5;float a=smoothstep(18.8,19.8,P.x);if(a>.99)return mt(d,0.,l);float b=smoothstep(12.,15.5,P.x),c=smoothstep(6.,9.,P.x);vec3 t=b>.01?mt(d,1.,l)*b:vec3(0.);if(b<.99){if(c>.01)t+=mt(d,2.,l)*(1.-b)*c;if(c<.99)t+=mt(d,3.,l)*(1.-b)*(1.-c);}t*=mix(.16,1.,uDen);return a>.01?mix(t,mt(d,0.,l),a):t;}
vec3 agx(vec3 v){v=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*v;v=clamp((log2(max(v,1e-10))+12.47393)/16.5,0.,1.);vec3 a=v*v,b=a*a;v=15.5*b*a-40.14*b*v+31.96*b-6.868*a*v+.4298*a+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(uTao));l=dot(v,vec3(.2126,.7152,.0722));v=l+uSac*(v-l);return clamp(mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*v,0.,1.);}
void main(){if(uCat&&P.z<.004)discard;vec3 V=normalize(uCam-P),N=normalize(Nn);if(!gl_FrontFacing)N=-N;if(dot(N,V)<0.)N=normalize(N+V*(1e-3-dot(N,V)));float nv=clamp(dot(N,V),0.,1.),tr=1.-smoothstep(19.2,19.35,P.x),den=mix(1.,mix(.2,1.,uDen),tr);
 vec4 tx=uCoA?texture(uA,T):vec4(1.);
 if(uKieu==2){if(uNuoc>1.5){float a=texture(uA,T+vec2(.05*sin(uT*.5+P.x*9.),-.03*sin(uT*.37))).r,c=texture(uA,T*.7+vec2(.15+uT*.021,-uT*.043)).r+texture(uA,T*.55+vec2(-uT*.017,.4-uT*.035)).r;tx.r=a*(.45+1.3*c)*uPhun;}else if(uNuoc>.5)tx.r=texture(uA,vec2(T.x,T.y*.8+uT*1.5)).r*(.6+.5*texture(uA,vec2(T.x*.6+.2,T.y*1.7+uT*2.3)).r)*uPhun;O=vec4(agx(uPhat*uSang)*1.,tx.r);O.rgb=pow(O.rgb,vec3(1.));return;}
 if(uNuoc<-.5){vec2 g=T*vec2(34.,96.)+vec2(0.,uT*9.),i=floor(g);float h=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453),k=smoothstep(.72,1.,h)*(1.-length(fract(g)-.5)*1.3);tx.rgb*=mix(.35,1.+max(k,0.)*1.5+.12*sin(uT*3.+T.y*30.),uPhun);}
 vec3 b=uMau;if(uCoA)b*=tx.rgb;if(uCoC)b*=C.rgb*C.rgb;
 if(uKieu==1){float f=.04+.96*pow(1.-nv,5.);vec3 r=env(reflect(-V,N),uNham);float a=clamp(uMo+f,0.,1.);O=vec4(agx((r*f*1.0+b*uMo*.8*den)/max(a,.02)),a);return;}
 vec3 l=(uCoLM?giai(texture(uS,L).rgb,2.2,uMx):giai(A,2.2,uMx))*den;
 vec3 F0=mix(vec3(.04),b,uKim);float g=1.-uNham;vec4 q0=uNham*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(q0.x*q0.x,exp2(-9.28*nv))*q0.x+q0.y;vec2 ab=vec2(-1.04,1.04)*a4+q0.zw;vec3 F=F0*uSB*ab.x+ab.y*uSB;vec3 R=reflect(-V,N);float che=clamp(dot(l,vec3(.33))*1.6+.12,0.,1.);
 vec3 r=env(R,uNham);if(uSan&&uGuong){vec2 q=gl_FragCoord.xy/uCo;vec3 s=vec3(0.);float e=.0022;s+=texture(uG,q).rgb*2.;s+=texture(uG,q+vec2(e,0.)).rgb;s+=texture(uG,q-vec2(e,0.)).rgb;s+=texture(uG,q+vec2(0.,e*2.)).rgb;s+=texture(uG,q-vec2(0.,e*2.)).rgb;s/=6.;r=mix(s*s*4.,r,.12);che=1.;F=vec3(.045+.55*pow(1.-nv,4.));}
 vec3 c=b*(1.-uKim)*l+r*F*mix(che,1.,uKim*.35);if(uPhu>0.){float f=(.04+.96*pow(1.-nv,5.))*uPhu;c=c*(1.-f)+env(R,.04)*f*che;}
 vec3 ph=uPhat;if(uPA)ph*=tx.rgb;c+=ph*mix(1.,mix(.04,1.,uDen),tr);if(S>.5)c+=vec3(1.,.8,.5)*(.05+.7*pow(1.-nv,2.5));
 if(uCat){O=vec4(sqrt(clamp(c*uSang/4.,0.,1.)),1.);return;}O=vec4(agx(c*uSang)+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/200.,1.);}`;
function chuong(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}}
// ---- tai du lieu
const BAN='?v=6',PHAN=4; // canh.bin (gzip) cat 4 phan de tai song song
async function tai(){
 const kq=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u);return r},J=await(await kq('canh.json'+BAN)).json();let da=0,tong=0;
 const R=await Promise.all([...Array(PHAN).keys()].map(i=>kq('canh.'+i+'.bin'+BAN)));for(const r of R)tong+=+r.headers.get('content-length')||0;
 const L=await Promise.all(R.map(async r=>{const d=r.body.getReader(),a=[];for(;;){const{done,value}=await d.read();if(done)return new Blob(a);a.push(value);da+=value.length;if(tong)$('thanh').firstChild.style.width=Math.min(80,da/tong*80)+'%'}}));
 return[J,new Uint8Array(await new Response(new Blob(L).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())]}
function mo(B,off,n,cot,bit){const K=bit/8,A=bit===32?new Uint32Array(n*cot):bit===16?new Uint16Array(n*cot):new Uint8Array(n*cot);let o=off;for(let c=0;c<cot;c++){let v=0;for(let i=0;i<n;i++){let z=B[o+i];if(K>1)z|=B[o+n+i]<<8;if(K>2)z=(z|B[o+2*n+i]<<16|B[o+3*n+i]<<24)>>>0;v+=(z>>>1)^-(z&1);A[i*cot+c]=v}o+=n*K}return A}
const anhTrang=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));return t};
async function hinh(f,lat=true,w=0){const r=await fetch('anh/'+f+'.webp'+BAN);if(!r.ok)throw Error(f);return createImageBitmap(await r.blob(),{...(w?{resizeWidth:w,resizeHeight:w,resizeQuality:'high'}:{}),imageOrientation:lat?'flipY':'none',premultiplyAlpha:'none',colorSpaceConversion:'none'})}
// dien thoai dung ban do sang 2048 (tep _dt) va mat nhan vien 1024: bot gan mot nua bo nho hinh
const SANG=i=>'sang_'+i+(cham?'_dt':'');
async function anh(f,srgb=true,lat=true){const b=await hinh(f,lat,cham&&/^nv_mat_\d/.test(f)?1024:0),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,srgb?gl.SRGB8_ALPHA8:gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));b.close();return t}
// ---- video gioi thieu: phat truoc, du lieu 3D tai ngam; dung hinh 3D chi bat dau khi video nghi de khong lam giat
const vd=$('vd');let nghi,muon=false,xong=false;const phimNghi=new Promise(r=>nghi=r);
function hop(){$('hop').classList.add('hien');$('qua').hidden=true;nghi()}
function chieu(){$('hop').classList.remove('hien');$('qua').hidden=false;$('phim').classList.remove('het');PHIM.mo().catch(e=>{if(e.name==='NotAllowedError'){$('lai').textContent='Xem video';hop()}})}
function thamQuan(){muon=true;PHIM.dung();nghi();$('phim').classList.add('het');if(xong)vao()}
$('cach').textContent=cham?'Cần gạt trái để đi, vuốt màn hình để nhìn, chạm vào cửa và sản phẩm để tương tác.':'Phím W A S D để đi, chuột để nhìn. Bấm vào cửa, sản phẩm, ghế để tương tác.';
PHIM.khiHet=()=>{$('lai').textContent='Xem lại video';hop()};$('tham').onclick=$('qua').onclick=thamQuan;$('lai').onclick=chieu;
if(TH.has('thu'))thamQuan();else if(matchMedia('(prefers-reduced-motion:reduce)').matches){$('lai').textContent='Xem video';hop()}else chieu();
// ---- khoi dong
let J,PR,K=[],LUOI,ENV,TR,GU=null;const V={p:[29.6,-1.9,0],yaw:Math.PI,pit:.02,cao:1.58,z:-1.4,vx:0,vy:0,buoc:0},TTr=[];let den=1,denD=1,cam=null,ngoi=null,chon=null,t0=0,tg=0,chay=false,tBao=-9,dpr=1,guongBat=true;
let TA=1.1,SA=1.15,SG=1.2; // do theo anh Blender cung goc
async function dau(){
 if(!gl)return loi('Trình duyệt này chưa hỗ trợ WebGL 2. Bạn thử Chrome, Edge hoặc Safari bản mới nhé.');if(!('DecompressionStream'in window))return loi('Trình duyệt hơi cũ. Bạn cập nhật lên bản mới giúp nhé.');
 if(!muon)await Promise.race([phimNghi,new Promise(r=>{vd.oncanplaythrough=r})]);let B;[J,B]=await tai();for(const i of[0,1])fetch('anh/'+SANG(i)+'.webp'+BAN);await phimNghi;PR=chuong(VS,FS);
 const G=J.luoi,o=mo(B,G.o,G.nu*G.nv,1,8);LUOI={...G,o};TR=anhTrang();const TX={},LM=[];
 const vb=(l,a,n,ty,nz,st=0)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,ty,nz,st,0)};
 // them mot byte dem cho cac cot 3 kenh 8 bit (WebGL thich boi so 4)
 const b4=(a,n)=>{const r=new Uint8Array(n*4);for(let i=0;i<n;i++){r[i*4]=a[i*3];r[i*4+1]=a[i*3+1];r[i*4+2]=a[i*3+2];r[i*4+3]=255}return r};
 for(let i=0;i<J.khoi.length;i++){const k=J.khoi[i],a=gl.createVertexArray();gl.bindVertexArray(a);vb(0,mo(B,k.p,k.nv,3,16),3,gl.UNSIGNED_SHORT,true,6);vb(1,b4(mo(B,k.n,k.nv,3,8),k.nv),4,gl.BYTE,true);vb(2,mo(B,k.t,k.nv,2,16),2,gl.UNSIGNED_SHORT,true);
  if(k.l==='L')vb(3,mo(B,k.x,k.nv,2,16),2,gl.UNSIGNED_SHORT,true);else if(k.l==='V')vb(3,b4(mo(B,k.x,k.nv,3,8),k.nv),4,gl.UNSIGNED_BYTE,true);if(k.c!==undefined)vb(4,b4(mo(B,k.c,k.nv,3,8),k.nv),4,gl.UNSIGNED_BYTE,true);if(k.i!==undefined)vb(5,mo(B,k.i,k.nv,1,16),1,gl.UNSIGNED_SHORT,false);
  const D=mo(B,k.ix,k.ni,1,32);let mx=0;for(let q=0;q<D.length;q++){const v=mx+1-D[q];D[q]=v;if(v>mx)mx=v}const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,D,gl.STATIC_DRAW);
  const m=J.vl[k.m],r=Math.hypot(k.b[3],k.b[4],k.b[5])/2,x={a,k,m,ni:k.ni,c:[k.b[0]+k.b[3]/2,k.b[1]+k.b[4]/2,k.b[2]+k.b[5]/2],r,tt:k.k.startsWith('TT_')?+k.k.slice(3)-1:-1};K.push(x);if(i%12===0){$('thanh').firstChild.style.width=80+8*i/J.khoi.length+'%';await new Promise(r=>setTimeout(r))}}
 gl.bindVertexArray(null);
 let ten=new Set;for(const x of K)if(x.m.tex)ten.add(x.m.tex.replace(/\.\d{3}$/,'').replace(/\.\w+$/,''));ten.add('da');ten.add('gach');let q=0;const L=[...ten];
 await Promise.all([...L.map(async f=>{TX[f]=await anh(f,!/^quang/.test(f));$('thanh').firstChild.style.width=88+10*(++q)/L.length+'%'}),(async()=>{LM[0]=await anh(SANG(0),false);LM[1]=await anh(SANG(1),false)})(),(async()=>{const I=await Promise.all([0,1,2,3].map(i=>hinh('moi_truong_'+i,false)));ENV=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,ENV);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGBA8,I[0].width,I[0].height,4);I.forEach((b,i)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,b.width,b.height,1,gl.RGBA,gl.UNSIGNED_BYTE,b));gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0)})()]);
 for(const x of K){const m=x.m,n=x.k.m;x.lm=x.k.l==='L'?LM[x.k.ng]:null;x.tx=m.tex?TX[m.tex.replace(/\.\d{3}$/,'').replace(/\.\w+$/,'')]:n==='Da_thach_anh'?TX.da:n==='Gach_kem_bong'?TX.gach:null;x.kieu=m.chu?2:m.glass?1:0;x.san=n==='Gach_kem_bong';x.col=m.attr||x.tx?[1,1,1]:m.col;if(n==='Gach_kem_bong')x.col=[.98,.95,.92];x.ph=m.chu||m.em||[0,0,0];x.nuoc=n==='Nuoc_tia'?1:n==='Suong_mo'?2:n==='Nuoc_thac'||n==='Nuoc_ho_vach'?-1:0;if(n==='Cau_mau_doi')CAU=x;if(n==='Da_non_bo'){const b=x.k.b;NB=[[b[0],b[1],b[2]],[b[0]+b[3],b[1]+b[4],b[2]+b[5]]]}x.nham=x.san?.12:kep(m.rough||.5,.03,1);x.kim=m.metal||0;x.sb=/^NV_vai/.test(n)?.15:/^NV_(toc|da)|^Nhung|^Vai|^Tham|^La_|^Canh/.test(n)?.45:n==='Guong_long'?.7:1;x.phu=x.san?0:n==='Kinh_cam_bong'?.3:(m.coat||0);x.mo=n==='Mica_canh'?.45:n==='Thuy_tinh_ho_phach'?.6:n==='Kinh_ri'?.10:n==='Mica_khay'?.10:.03}
 K.sort((a,b)=>a.kieu-b.kieu);J.sp.forEach(s=>{s.doan=s.r;s.c=[0,1,2].map(a=>(s.mn[a]+s.mx[a])/2);s.r=Math.hypot(...[0,1,2].map(a=>s.mx[a]-s.mn[a]))/2;});
 J.tt.forEach((t,i)=>TTr.push({t,mo:0,dich:0,cui:0,da:-1,tr:null,i}));
 for(const t of TTr)if(t.t.loai==='cua'||t.t.loai==='truot')t.o=oCua(t.t);
 if(cham)document.body.classList.add('cam');
 co();datCho('b1');khung();requestAnimationFrame(vong);$('cho').classList.add('het');xong=true;if(muon)vao()}
// ---- va cham: luoi 5 cm. o=255 la vuong, con lai la do cao san (cm+200)
function oLuoi(u,v){const G=LUOI,i=Math.floor((u-G.u0)/G.q),j=Math.floor((v-G.v0)/G.q);return i<0||j<0||i>=G.nu||j>=G.nv?255:G.o[j*G.nu+i]}
const san=(u,v)=>{const a=oLuoi(u,v);return a===255?null:a/100-2};
function vuong(u,v,z){for(let i=0;i<13;i++){const r=i?(i<5?.11:.2):0,a=i*Math.PI/(i<5?2:4),x=u+r*Math.cos(a),y=v+r*Math.sin(a),h=san(x,y);if(h===null||h>z+.32||h<z-.6)return true}
 for(const t of TTr)if(t.o){const p=t.t,d=t.mo;if(p.loai==='truot'){if(d<.6&&trongHop(u,v,p.mn,p.mx,.2))return true}else{const g=p.goc*Math.PI/180*em(d),c=Math.cos(-g),s=Math.sin(-g),x=u-p.p[0],y=v-p.p[1];if(trongHop(p.p[0]+c*x-s*y,p.p[1]+s*x+c*y,p.mn,p.mx,.17))return true}}
 else if(t.t.loai==='nguoi'&&Math.hypot(u-t.t.p[0],v-t.t.p[1])<.42)return true;
 return false}
const trongHop=(u,v,a,b,r)=>u>a[0]-r&&u<b[0]+r&&v>a[1]-r&&v<b[1]+r,oCua=()=>true;
// ---- ve
const NET=()=>Math.min(devicePixelRatio,cham?1.6:2);let cW=0,cH=0;function co(){cW=Math.max(2,Math.round(innerWidth*NET()*dpr));cH=Math.max(2,Math.round(innerHeight*NET()*dpr));if(TH.has('w')){cW=+TH.get('w');cH=+TH.get('h')}cv.width=cW;cv.height=cH;const w=Math.round(cW/(cham?3:2)),h=Math.round(cH/(cham?3:2));if(GU){gl.deleteTexture(GU.t);gl.deleteRenderbuffer(GU.d);gl.deleteFramebuffer(GU.f)}GU={t:gl.createTexture(),d:gl.createRenderbuffer(),f:gl.createFramebuffer(),w,h};gl.bindTexture(gl.TEXTURE_2D,GU.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.bindRenderbuffer(gl.RENDERBUFFER,GU.d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,GU.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,GU.t,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,GU.d);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function matPhang(m){const P=[];for(let i=0;i<3;i++)for(const s of[1,-1]){const a=[0,1,2,3].map(j=>m[j*4+3]+s*m[j*4+i]),l=Math.hypot(a[0],a[1],a[2]);P.push(a.map(x=>x/l))}return P}
// ---- hon non bo (bat tat nuoc, cau doi mau) va bang nut thang may
let CAU=null,NB=null,phun=1,phunD=1;const NUT=[[[1.62,-2.33,.6],[1.68,-2.07,1.88]],[[1.48,-1.60,.98],[1.60,-1.52,1.32]]];
function mauCau(){if(!CAU)return;const a=tg*.55,k=[0,2.09,4.19].map(p=>Math.pow(.5+.5*Math.cos(a+p),2.2));CAU.ph=[k[0]*1.9+.02,k[1]*1.1+.04,k[2]*2.3+.05].map(x=>x*(.04+.96*phun))}
let soVe=0,soTG=0;
function ve1(x,U,dau,dem){const m=x.m;gl.uniform3f(U.uB0,x.k.b[0],x.k.b[1],x.k.b[2]);gl.uniform3f(U.uB1,x.k.b[3],x.k.b[4],x.k.b[5]);gl.uniform4f(U.uU,...x.k.u);gl.uniform1i(U.uKieu,x.kieu);gl.uniform3f(U.uMau,...x.col);gl.uniform3f(U.uPhat,...x.ph);gl.uniform1f(U.uNham,x.nham);gl.uniform1f(U.uKim,x.kim);gl.uniform1f(U.uPhu,x.phu);gl.uniform1f(U.uMo,x.mo);gl.uniform1f(U.uSB,x.sb);gl.uniform1i(U.uCoA,x.tx?1:0);gl.uniform1i(U.uCoLM,x.lm?1:0);gl.uniform1i(U.uCoC,x.k.c!==undefined?1:0);gl.uniform1i(U.uPA,m.emtex?1:0);gl.uniform1i(U.uSan,x.san?1:0);gl.uniform1f(U.uNuoc,x.nuoc||0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x.tx||TR);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,x.lm||TR);gl.bindVertexArray(x.a);gl.drawElements(gl.TRIANGLES,dem??x.ni,gl.UNSIGNED_INT,(dau||0)*4);soVe++;soTG+=(dem??x.ni)/3}
const ID=M.id();let LAT;
function ve(vp,e,guong){const U=PR.u,F=matPhang(vp);gl.useProgram(PR.p);gl.uniformMatrix4fv(U.uVP,false,vp);gl.uniform3f(U.uCam,...e);gl.uniform1f(U.uDen,den);gl.uniform1f(U.uMx,J.maxl);gl.uniform1f(U.uT,tg);gl.uniform1f(U.uPhun,phun);gl.uniform1f(U.uTao,TA);gl.uniform1f(U.uSac,SA);gl.uniform1f(U.uSang,SG);gl.uniform1i(U.uA,0);gl.uniform1i(U.uS,1);gl.uniform1i(U.uE,2);gl.uniform1i(U.uG,3);gl.uniform1i(U.uCat,guong?1:0);gl.uniform1i(U.uGuong,!guong&&LAT?1:0);gl.uniform2f(U.uCo,cW,cH);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,ENV);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,guong?TR:GU.t);
 gl.vertexAttrib4f(4,1,1,1,1);gl.vertexAttrib4f(3,0,0,0,1);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);let mo_=false;const trongNha=V.p[0]<19.3;
 for(const x of K){if(guong&&(x.kieu||x.san||x.k.ng||x.r<.12))continue;const c=x.c,t=x.tt>=0?TTr[x.tt]:null;let bo=false;for(const p of F)if(p[0]*c[0]+p[1]*c[1]+p[2]*c[2]+p[3]<-x.r-(t?1.4:0)){bo=true;break}if(bo)continue;const xa=Math.hypot(c[0]-e[0],c[1]-e[1],c[2]-e[2])-x.r;if(xa>0&&x.r/xa<(cham?.009:.004))continue;
  if(x.kieu&&!mo_){mo_=true;gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}
  gl.uniformMatrix4fv(U.uM,false,t&&t.m||ID);gl.uniform4f(U.uNg,...(t&&t.t.loai==='nguoi'?[t.t.p[0],t.t.p[1],t.t.yaw,1+t.cui]:[0,0,0,0]));gl.uniform1f(U.uAn,x.k.k==='SP'&&cam?cam.i+1:0);gl.uniform1f(U.uChon,x.k.k==='SP'&&chon&&chon.sp!==undefined&&!cam?chon.sp+1:0);ve1(x,U)}
 gl.disable(gl.BLEND);gl.depthMask(true);
 if(cam&&!guong){gl.uniform4f(U.uNg,0,0,0,0);gl.uniform1f(U.uAn,0);gl.uniform1f(U.uChon,0);gl.uniformMatrix4fv(U.uM,false,cam.m);for(const[k,a,n]of J.sp[cam.i].doan){const x=K.find(x=>x.k===J.khoi[k]);if(x)ve1(x,U,a,n)}}gl.bindVertexArray(null)}
// ---- chon vat dang ngam
function tia(o,d,a,b,r=0){let t0=0,t1=9;for(let i=0;i<3;i++){const s=1/(d[i]||1e-9);let x=(a[i]-r-o[i])*s,y=(b[i]+r-o[i])*s;if(x>y)[x,y]=[y,x];t0=Math.max(t0,x);t1=Math.min(t1,y);if(t0>t1)return null}return t0}
function tim(d){const e=mat();let g=null,gt=3.2;const thu=(t,o)=>{if(t!==null&&t<gt){gt=t;g=o}};
 J.sp.forEach((s,i)=>{if(Math.abs(s.c[0]-e[0])<3.6&&Math.abs(s.c[1]-e[1])<3.6)thu(tia(e,d,s.mn,s.mx,.012),{sp:i})});
 for(const t of TTr){const p=t.t;if(p.loai==='nguoi')thu(tia(e,d,p.mn,p.mx),{ng:t});else if(p.loai==='congtac')thu(tia(e,d,p.mn,p.mx,.03),{ct:1});else if(p.loai==='quay')continue;else if(p.loai==='truot')thu(tia(e,d,p.mn,p.mx),{cua:t});else{const g=-p.goc*Math.PI/180*em(t.mo),c=Math.cos(g),s=Math.sin(g),x=e[0]-p.p[0],y=e[1]-p.p[1];thu(tia([p.p[0]+c*x-s*y,p.p[1]+s*x+c*y,e[2]],[c*d[0]-s*d[1],s*d[0]+c*d[1],d[2]],p.mn,p.mx,.02),{cua:t})}}
 if(NB)thu(tia(e,d,...NB),{nc:1});for(const n of NUT)thu(tia(e,d,...n,.01),{tm:1});
 if(!ngoi)J.ghe.forEach(h=>thu((t=>t===null?null:t+.15)(tia(e,d,[h[0]-.23,h[1]-.23,h[2]-.2],[h[0]+.23,h[1]+.23,h[2]+.42])),{ghe:h}));
 if(g&&V.p[0]>19.3&&(g.sp!==undefined||g.ghe||g.ct||g.nc||g.tm)&&d[0]<0)return null;return g}
const mat=()=>[V.p[0],V.p[1],V.z+V.cao],huong=(y=V.yaw,p=V.pit)=>[Math.cos(y)*Math.cos(p),Math.sin(y)*Math.cos(p),Math.sin(p)];
function bao(t){$('bao').textContent=t;tBao=tg}
function bam(g=chon){if(cam){if(cam.t>=1&&!cam.tra){cam.tra=true;cam.t=0}return}if(!g){if(ngoi)dung();return}
 if(g.sp!==undefined){const s=J.sp[g.sp];cam={i:g.sp,t:0,tra:false,q:[0,0],v:[0,0],z:1,m:M.id()};$('ten').textContent=s.ten}
 else if(g.cua){const n=g.cua.t.nhom,L=n?TTr.filter(t=>t.t.nhom===n):[g.cua],d=g.cua.dich?0:1;L.forEach(t=>t.dich=d)}
 else if(g.tm){const L=TTr.filter(t=>t.t.nhom==='ThangMay'),d=L[0].dich?0:1;L.forEach(t=>t.dich=d);bao(d?'Cửa thang máy đang mở':'Cửa thang máy đang đóng')}
 else if(g.nc)phunD=phunD?0:1;else if(g.ct)denD=denD?0:1;else if(g.ghe&&!ngoi)ngoi={h:g.ghe,t:0,tu:[V.p[0],V.p[1],V.z,V.cao],len:false};else if(g.ng){g.ng.da=0;bao(g.ng.t.loi)}}
function dung(){if(ngoi&&ngoi.t>=1&&!ngoi.len){ngoi.len=true;ngoi.t=0}}
function datCho(i){const C={b1:[29.6,-1.9,Math.PI,.09],b2:[15.6,-1.9,Math.PI*.93,-.05]}[i];ngoi=null;if(cam)cam=null;V.p=[C[0],C[1]];V.yaw=C[2];V.pit=C[3];V.z=san(C[0],C[1])??0;V.cao=1.58}
// ma tran xoay tu do quanh tam mon do (truc phai cua nguoi xem + truc dung)
function mCam(s){const E=em(kep(cam.tra?1-cam.t:cam.t,0,1)),d=huong(),xa=(s.r*3+.12)*cam.z,o=mat(),toi_=o.map((x,i)=>x+d[i]*xa),c=s.c.map((x,i)=>x+(toi_[i]-x)*E);
 const truoc=s.mt?s.yaw-Math.PI/2:Math.atan2(o[1]-s.c[1],o[0]-s.c[0]);let g=(V.yaw+Math.PI+(s.mt?.3:0))-truoc;g=Math.atan2(Math.sin(g),Math.cos(g));const a=(g+cam.q[0])*E,b=cam.q[1]*E,r=[Math.sin(V.yaw),-Math.cos(V.yaw),0];
 const cz=Math.cos(a),sz=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),t=1-cb,[x,y]=r,R=[t*x*x+cb,t*x*y,-sb*y,t*x*y,t*y*y+cb,sb*x,sb*y,-sb*x,cb],Z=[cz,sz,0,-sz,cz,0,0,0,1],Q=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)Q[i*3+j]=R[j]*Z[i*3]+R[3+j]*Z[i*3+1]+R[6+j]*Z[i*3+2];
 const p=[0,1,2].map(j=>c[j]-(Q[j]*s.c[0]+Q[3+j]*s.c[1]+Q[6+j]*s.c[2]));return new Float32Array([Q[0],Q[1],Q[2],0,Q[3],Q[4],Q[5],0,Q[6],Q[7],Q[8],0,...p,1])}
// ---- dieu khien
const PH={};let dx=0,dy=0,khoa=false,gat=[0,0],nhinGan=false;
addEventListener('keydown',e=>{PH[e.code]=1;if(!chay)return;if(e.code==='KeyE')bam();if(e.code==='KeyQ'&&cam)bam();if(e.code==='KeyL')denD=denD?0:1;if(e.code==='Digit1')datCho('b1');if(e.code==='Digit2')datCho('b2');if(/^(Arrow|Space)/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>PH[e.code]=0);addEventListener('blur',()=>{for(const k in PH)PH[k]=0});
document.addEventListener('pointerlockchange',()=>{khoa=document.pointerLockElement===cv;if(!khoa&&chay&&!cham)$('huong').textContent='Bấm vào hình để tiếp tục nhìn bằng chuột'});
const khoaChuot=()=>{try{const p=cv.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch{}};
let keo=null;const NG=new Map,CAN=$('can'),datCan=(x,y)=>{CAN.style.transform=x===undefined?'':`translate(${x-CAN.offsetLeft-58}px,${y-CAN.offsetTop-58}px)`;CAN.classList.toggle('dung',x!==undefined)};
const haiNgon=()=>{const[a,b]=[...NG.values()].filter(n=>!n.g);return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0};
cv.addEventListener('pointerdown',e=>{if(!chay)return;if(e.pointerType==='mouse'){if(e.button===2){nhinGan=true;return}if(khoa)bam();else{keo={x:e.clientX,y:e.clientY,d:0};khoaChuot()}return}
 const trai=!cam&&e.clientX<innerWidth*.46&&e.clientY>innerHeight*.5&&![...NG.values()].some(n=>n.g);if(trai)datCan(e.clientX,e.clientY);NG.set(e.pointerId,{g:trai,x:e.clientX,y:e.clientY,d:0,t:performance.now()});cv.setPointerCapture(e.pointerId)});
addEventListener('pointermove',e=>{if(khoa){dx+=e.movementX;dy+=e.movementY;return}if(keo&&e.pointerType==='mouse'&&e.buttons&1){dx+=e.movementX;dy+=e.movementY;keo.d+=Math.abs(e.movementX)+Math.abs(e.movementY);return}
 const n=NG.get(e.pointerId);if(!n)return;const x=e.clientX-n.x,y=e.clientY-n.y;if(n.g){const l=Math.hypot(x,y);n.d=Math.max(n.d,l);const r=l<6?0:Math.min(1,l/46)/l;gat=[x*r,-y*r];CAN.firstChild.style.transform=`translate(${gat[0]*34}px,${-gat[1]*34}px)`}else{const l=haiNgon();n.d+=Math.abs(x)+Math.abs(y);n.x=e.clientX;n.y=e.clientY;if(l){if(cam)cam.z=kep(cam.z*l/Math.max(1,haiNgon()),.55,1.8)}else{dx+=x*2.1;dy+=y*2.1}}});
const tha=e=>{if(e.button===2)nhinGan=false;if(keo&&e.pointerType==='mouse'){keo=null;return}const n=NG.get(e.pointerId);if(!n)return;NG.delete(e.pointerId);if(n.g){gat=[0,0];CAN.firstChild.style.transform='';datCan()}if(e.type==='pointerup'&&n.d<10&&performance.now()-n.t<350){if(cam)bam();else{const X=e.clientX/innerWidth*2-1,Y=1-e.clientY/innerHeight*2,t=Math.tan(goc()/2),a=innerWidth/innerHeight,f=huong(),r=[Math.sin(V.yaw),-Math.cos(V.yaw),0],u=[-Math.cos(V.yaw)*Math.sin(V.pit),-Math.sin(V.yaw)*Math.sin(V.pit),Math.cos(V.pit)],d=f.map((q,i)=>q+r[i]*X*t*a+u[i]*Y*t),l=Math.hypot(...d);const g=tim(d.map(q=>q/l));if(g||ngoi)bam(g)}}};
addEventListener('pointerup',tha);addEventListener('pointercancel',tha);addEventListener('contextmenu',e=>e.preventDefault());addEventListener('wheel',e=>{if(cam)cam.z=kep(cam.z*(e.deltaY>0?1.08:.93),.55,1.8)},{passive:true});addEventListener('resize',()=>{if(J&&LUOI)co()});
cv.addEventListener('webglcontextlost',()=>{chay=false;$('phim').classList.add('het');loi('Showroom đã tạm nghỉ để nhẹ máy. Chạm để mở lại.');$('cho').onclick=()=>location.reload()});
function vao(){chay=true;$('cho').classList.add('het');$('tam').hidden=cham;$('nut').hidden=false;$('huong').textContent=cham?'Cần gạt để đi, vuốt để nhìn, chạm vào cửa và sản phẩm để tương tác':'W A S D đi  ·  Shift đi nhanh  ·  Chuột phải nhìn gần  ·  Bấm để tương tác  ·  L đèn';setTimeout(()=>$('huong').textContent='',cham?7000:14000);if(!cham&&!TH.has('thu'))khoaChuot()}
$('b4').onclick=()=>{chay=muon=false;document.exitPointerLock&&document.exitPointerLock();chieu()};$('b1').onclick=()=>datCho('b1');$('b2').onclick=()=>datCho('b2');$('b3').onclick=()=>denD=denD?0:1;
let fov=68;const goc=()=>{const a=innerWidth/innerHeight;return a<1?2*Math.atan(Math.tan(fov/68*Math.PI*47/360)/Math.max(a,.5)):fov*Math.PI/180};
// ---- vong lap
let tr=0,kh=[],cu=0,dprCu=1,thoi=false; // giam net ma khong nhanh hon (trinh duyet tu ham) thi tra lai nhu cu
function buoc(dt){tg+=dt;den=toi(den,denD,6,dt);phun=toi(phun,phunD,2.2,dt);mauCau();fov=toi(fov,nhinGan&&!cam?30:68,8,dt);const nh=.0021*fov/68;
 if(cam){const s=J.sp[cam.i];cam.t=Math.min(1,cam.t+dt*2.2);if(!cam.tra){cam.v[0]=toi(cam.v[0],dx*.008,14,dt);cam.v[1]=toi(cam.v[1],dy*.008,14,dt);cam.q[0]+=cam.v[0];cam.q[1]=kep(cam.q[1]+cam.v[1],-1.5,1.5)}cam.m=mCam(s);if(cam.tra&&cam.t>=1){cam=null;$('ten').textContent=''}}
 else if(chay){V.yaw-=dx*nh;V.pit=kep(V.pit-dy*nh,-1.35,1.35)}dx=dy=0;
 let f=(PH.KeyW||PH.ArrowUp?1:0)-(PH.KeyS||PH.ArrowDown?1:0)+gat[1],r=(PH.KeyD||PH.ArrowRight?1:0)-(PH.KeyA||PH.ArrowLeft?1:0)+gat[0];if(!chay||cam&&!cam.tra)f=r=0;const l=Math.hypot(f,r);if(l>1){f/=l;r/=l}
 if(ngoi){ngoi.t=Math.min(1,ngoi.t+dt*1.1);const E=em(ngoi.len?1-ngoi.t:ngoi.t),h=ngoi.h,a=ngoi.tu;V.p=[a[0]+(h[0]-a[0])*E,a[1]+(h[1]-a[1])*E];V.z=a[2]+(h[2]-a[2])*E;V.cao=a[3]+(.72-a[3])*E;if(ngoi.len&&ngoi.t>=1){V.cao=1.58;ngoi=null}else if(l>.2)dung()}
 else{const vt=PH.ShiftLeft||PH.ShiftRight?3.6:cham?2.2:1.75,c=Math.cos(V.yaw),s=Math.sin(V.yaw);V.vx=toi(V.vx,(c*f+s*r)*vt,9,dt);V.vy=toi(V.vy,(s*f-c*r)*vt,9,dt);const x=V.p[0]+V.vx*dt,y=V.p[1]+V.vy*dt;
  if(!vuong(x,y,V.z))V.p=[x,y];else if(!vuong(x,V.p[1],V.z)){V.p=[x,V.p[1]];V.vy=0}else if(!vuong(V.p[0],y,V.z)){V.p=[V.p[0],y];V.vx=0}else V.vx=V.vy=0;const h=san(V.p[0],V.p[1]);if(h!==null)V.z=toi(V.z,h,12,dt);const v=Math.hypot(V.vx,V.vy);V.buoc+=v*dt/.68;V.cao=1.58-.007*Math.min(1,v)*Math.abs(Math.cos(V.buoc*Math.PI))}
 for(const t of TTr){const p=t.t;if(p.loai==='cua'||p.loai==='truot'){t.mo=t.mo<t.dich?Math.min(1,t.mo+dt*.9):Math.max(t.dich,t.mo-dt*.9);const E=em(t.mo);t.m=p.loai==='cua'?M.quayZ(p.p,p.goc*Math.PI/180*E):M.quayZ([0,0,0],0,p.truot.map(x=>x*E).concat(0).slice(0,3))}
  else if(p.loai==='quay'){t.g=(t.g||0)+dt*1.1*phun;const c=Math.cos(t.g),s=Math.sin(t.g),x=-Math.sin(p.yaw),y=Math.cos(p.yaw),k=1-c,R=[k*x*x+c,k*x*y,-s*y,k*x*y,k*y*y+c,s*x,s*y,-s*x,c],o=p.p;t.m=new Float32Array([R[0],R[1],R[2],0,R[3],R[4],R[5],0,R[6],R[7],R[8],0,...[0,1,2].map(j=>o[j]-(R[j]*o[0]+R[3+j]*o[1]+R[6+j]*o[2])),1])}
  else if(p.loai==='nguoi'){const d=Math.hypot(V.p[0]-p.p[0],V.p[1]-p.p[1]);if(t.da<0){if(d<2.8&&V.p[0]<19.3&&tg-tBao>2.6){t.da=0;bao(p.loi)}}else if(t.da<90){t.da+=dt;const q=t.da/2.6;t.cui=q<1?Math.sin(q*Math.PI)**2:0;if(q>=1)t.da=99}else if(d>6)t.da=-1}}
 if(cham)document.body.classList.toggle('xem',!!cam);$('bao').style.opacity=kep(3.4-(tg-tBao),0,1);
 if(!cam&&chay){chon=cham?null:tim(huong());$('tam').className=chon?'co':'';$('goi').textContent=!chon?(ngoi&&ngoi.t>=1&&!ngoi.len?'Bước đi để đứng dậy':''):chon.sp!==undefined?J.sp[chon.sp].ten+'  ·  bấm để cầm lên xem':chon.cua?(chon.cua.dich?'Bấm để đóng cửa':'Bấm để mở cửa'):chon.ct?'Bấm để bật / tắt đèn':chon.nc?(phunD?'Bấm để tắt nước':'Bấm để mở nước'):chon.tm?'Bấm để mở / đóng cửa thang máy':chon.ghe?'Bấm để ngồi xuống':'Nhân viên lễ tân'}else $('goi').textContent=cam&&!cam.tra?(cham?'Vuốt để xoay, chạm để đặt lại':'Rê chuột để xoay, lăn để phóng to, bấm để đặt lại'):''}
function khung(){const e=mat(),a=cW/cH,P=M.phoi(goc(),a,.04,160),vp=M.mul(P,M.nhin(e,V.yaw,V.pit));soVe=soTG=0;const T=J.sky;
 LAT=guongBat&&e[0]<21.5&&e[2]>.05&&V.pit<.75;if(LAT){const g=[1,0,0,0,0,1,0,0,0,0,-1,0,0,0,0,1],v2=M.mul(vp,g);gl.bindFramebuffer(gl.FRAMEBUFFER,GU.f);gl.viewport(0,0,GU.w,GU.h);gl.clearColor(.35,.33,.32,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);ve(v2,[e[0],e[1],e[2]],true);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 gl.viewport(0,0,cW,cH);gl.clearColor(.86,.90,.95,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);ve(vp,e,false)}
function vong(t){const dt=Math.min(.05,(t-tr)/1000||.016),th=t-tr;tr=t;if(chay){buoc(dt);khung()}
 // tu giam do net khi may yeu, tang lai khi du suc
 if(chay&&document.visibilityState==='visible'&&th<300){kh.push(th);if(kh.length>=50){kh.sort((a,b)=>a-b);const m=kh[25];kh=[];if(!TH.has('w')){if(cu&&m>cu*.93){dpr=dprCu;cu=0;thoi=true;co()}else if(!thoi&&m>26){if(dpr>.5){cu=m;dprCu=dpr;dpr=Math.max(.5,dpr*.8);co()}else guongBat=false}else cu=0}window.FPS=1000/m}}
 requestAnimationFrame(vong)}
// kiem thu: ?thu=1 cho phep dat cho dung va doc trang thai tu ngoai
if(TH.has('thu'))window.THU={V,TTr,J:()=>J,buoc,khung,bam,tim,huong,PH,datCho,lay:()=>({soVe,soTG:Math.round(soTG),cW,cH,dpr,guongBat,LAT,chon,cam:cam&&cam.i,ngoi:!!ngoi,p:V.p,z:V.z}),den:x=>denD=x,mau:(a,b,c)=>{TA=a;SA=b;SG=c},vuong,san};
dau().catch(e=>{console.error(e);loi('Không tải được showroom: '+e.message)});
