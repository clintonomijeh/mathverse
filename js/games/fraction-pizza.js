/* Fraction Pizza game registration and its adjacent original helper code. */
GAMES.push({id:'frac',name:'Fraction Pizza',icon:'🍕',desc:'Slice and serve the exact fraction.',c1:'#ff7a8f',c2:'#c2285a',
start(st){let r=0,miss=0,n,k,sel;const TOT=6+Math.ceil(STAGE/2);st.innerHTML=`<div class="q" id="tg"></div><svg class="pizza" viewBox="-110 -110 220 220" id="pz"></svg><button class="btn cy" id="go" style="width:min(300px,80%)">Serve</button><div class="msg" id="m"></div>`;const pz=$('#pz'),m=$('#m');
 function nq(){n=pick(r<3?[2,3,4]:r<6?[4,6,8]:[8,10,12]);k=rnd(1,n-1);sel=new Set();let tn=k,td=n;if(r>=4){const g=pick([2,3]);}const sh=r>=3&&k%1===0&&(()=>{for(const f of[2,3]){if(k%f===0&&n%f===0)return f}return 0})();if(sh){tn=k/sh;td=n/sh}
  $('#tg').innerHTML='Serve <span style="color:var(--gold)">'+tn+'/'+td+'</span>';const sl=Array.from({length:n},(_,i)=>{const a0=i/n*6.2832-1.5708,a1=(i+1)/n*6.2832-1.5708,am=(a0+a1)/2,x0=Math.cos(a0)*96,y0=Math.sin(a0)*96,x1=Math.cos(a1)*96,y1=Math.sin(a1)*96,big=(a1-a0)>Math.PI?1:0,A='A96 96 0 '+big+' 1 '+x1.toFixed(2)+' '+y1.toFixed(2);return{d:'M0 0L'+x0.toFixed(2)+' '+y0.toFixed(2)+A+'Z',arc:'M'+x0.toFixed(2)+' '+y0.toFixed(2)+A,dx:(Math.cos(am)*9).toFixed(1),dy:(Math.sin(am)*9).toFixed(1),px:Math.cos(am)*58,py:Math.sin(am)*58,qx:Math.cos(am+.35)*74,qy:Math.sin(am+.35)*74,kx:Math.cos(am)*66,ky:Math.sin(am)*66}});
  pz.innerHTML='<circle r="106" fill="#f6f1e7" stroke="#d8cfbc" stroke-width="2"/>'+sl.map((s,i)=>'<g class="sl" data-i="'+i+'" style="--dx:'+s.dx+'px;--dy:'+s.dy+'px"><path class="sf" d="'+s.d+'"/><path class="cr" d="'+s.arc+'"/><circle cx="'+s.px.toFixed(1)+'" cy="'+s.py.toFixed(1)+'" r="'+(n>8?6:9)+'" fill="#c8372d"/><circle cx="'+s.qx.toFixed(1)+'" cy="'+s.qy.toFixed(1)+'" r="'+(n>8?3.5:5)+'" fill="#3f7a2a"/><text class="ck" x="'+s.kx.toFixed(1)+'" y="'+s.ky.toFixed(1)+'">✓</text></g>').join('');
  const upd=()=>msg(m,'Selected '+sel.size+' of '+n+' slices · you need '+k,'');
  pz.querySelectorAll('.sl').forEach(p=>p.onclick=()=>{const i=+p.dataset.i;sfx.pop();if(sel.has(i)){sel.delete(i);p.classList.remove('on')}else{sel.add(i);p.classList.add('on')}upd()});
  api.hud('ORDER '+(r+1)+' / '+TOT);msg(m,'Tap the slices to select them. You need '+k+'.')}
 $('#go').onclick=()=>{if(sel.size===k){sfx.cheer();api.add(20);api.burst(W/2,H/2,30);r++;msg(m,'Delicious!','good');if(r>=TOT)setTimeout(()=>api.end(0,'Pizza master','All orders served.',acc(TOT,miss)),700);else setTimeout(nq,700)}else{miss++;api.bad();msg(m,'You selected '+sel.size+' of '+n+' slices.','bad')}};nq()}});

/* ===== Photoreal asset pipeline ===== */
const CDN3='https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/';
const PH='https://dl.polyhaven.org/file/ph-assets/';
const GUNBASE='https://cdn.jsdelivr.net/gh/HrshD1eux/open-light-wars-ar@main/web/public/models/weapons/';
const ASSETS={
 ferrari:'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/ferrari.glb',
 soldier:'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/Soldier.glb',
 hdriDay:[PH+'HDRIs/hdr/1k/kloofendal_48d_partly_cloudy_puresky_1k.hdr',PH+'HDRIs/hdr/2k/kloofendal_48d_partly_cloudy_puresky_2k.hdr'],
 hdriDusk:[PH+'HDRIs/hdr/1k/venice_sunset_1k.hdr',PH+'HDRIs/hdr/1k/kloofendal_48d_partly_cloudy_puresky_1k.hdr']};
const HF='https://huggingface.co/datasets/codepawl/quaternius-glb/resolve/main/engine/';const hf=k=>HF+k+'/'+k+'.glb';
ASSETS.zombies=['animatedzombie__Zombie','animatedzombie__ZombieSmooth'];ASSETS.men=['animatedmen__Male_Casual','animatedmen__Male_LongSleeve'];ASSETS.buildings=['buildings__Building1_Large','buildings__Building2_Large','buildings__Building3_Big','buildings__Building4','buildings__Building1_Small','buildings__House1'];
const AS={},ASTAT={};
function aload(key,fn){if(!AS[key])AS[key]=Promise.race([fn(),new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),30000))]).then(v=>{ASTAT[key]='ok';return v}).catch(e=>{ASTAT[key]='fail';console.warn('asset failed',key,e&&e.message);delete AS[key];return null});return AS[key]}
const PR=()=>S.set.pr!==0;
const ADD={};const loadAddon=n=>ADD[n]||(ADD[n]=import('three/addons/'+n).catch(e=>{delete ADD[n];throw e}));
function gltfAsset(key,url){if(!PR())return Promise.resolve(null);return aload(key,async()=>{const{GLTFLoader}=await loadAddon('loaders/GLTFLoader.js'),{DRACOLoader}=await loadAddon('loaders/DRACOLoader.js'),l=new GLTFLoader(),d=new DRACOLoader();d.setDecoderPath(CDN3+'libs/draco/gltf/');l.setDRACOLoader(d);l.setCrossOrigin('anonymous');return new Promise((res,rej)=>l.load(url,res,undefined,rej))})}
function hdriAsset(key,urls){if(!PR()||Q().pr<1)return Promise.resolve(null);return aload(key,async()=>{const{RGBELoader}=await loadAddon('loaders/RGBELoader.js'),T=await loadThree();let err;for(const u of urls){try{const tx=await new Promise((res,rej)=>new RGBELoader().load(u,res,undefined,rej));tx.mapping=T.EquirectangularReflectionMapping;tx.userData.url=u;return tx}catch(e){err=e}}throw err})}
function phPBR(name){if(!PR())return Promise.resolve(null);return aload('tex_'+name,async()=>{const T=await loadThree(),B=PH+'Textures/jpg/1k/'+name+'/'+name,tl=new T.TextureLoader();tl.setCrossOrigin('anonymous');const ld=(s,srgb)=>new Promise((res,rej)=>tl.load(B+s,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;res(t)},undefined,rej));const[map,normalMap,arm]=await Promise.all([ld('_diff_1k.jpg',true),ld('_nor_gl_1k.jpg'),ld('_arm_1k.jpg').catch(()=>null)]);return{map,normalMap,arm}})}
function pbrMat(T,p,rx,ry,list,extra){const mk=t=>{if(!t)return null;const c=t.clone();c.needsUpdate=true;c.repeat.set(rx,ry);if(list)list.push(c);return c};return new T.MeshStandardMaterial(Object.assign({map:mk(p.map),normalMap:mk(p.normalMap),roughnessMap:mk(p.arm),aoMap:mk(p.arm),roughness:1,metalness:0},extra||{}))}
function envFrom(T,rd,hdr){const pm=new T.PMREMGenerator(rd),e=pm.fromEquirectangular(hdr).texture;pm.dispose();return e}
function fogFor(hdr){return hdr&&/sunset/.test(hdr.userData.url||'')?0xe2b891:0xcfdde8}
/* helpers */
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};const pip=n=>[...Array(9)].map((_,k)=>PIP[n].includes(k)?'<u></u>':'<s></s>').join('');
const opts4=(ans,sp=[-10,-2,-1,1,2,10,5,-5,3,-3])=>{const s=new Set([ans]);let n=0;while(s.size<4&&n++<80){const c=ans+pick(sp);if(ans<0||c>=0)s.add(c)}return shuffle([...s])};
function quiz(st,o){let i=0,miss=0,combo=0,alive=true;st.innerHTML='<div class="vis" id="vis"></div><div class="q" id="qq"></div><div class="opts" id="op"></div><div class="msg" id="m"></div>';const m=$('#m');
 function next(){if(!alive)return;if(i>=o.total){if(o.done)o.done(miss);return api.end(0,o.title||'Complete!',o.text||'Great work.',acc(o.total,miss))}
  const g=o.gen(i);api.hud((o.label||'QUESTION')+' '+(i+1)+' / '+o.total);$('#vis').innerHTML=g.vis||'';$('#qq').textContent=g.q;$('#qq').style.fontSize=g.q.length>24?'clamp(16px,4.6vw,24px)':'';msg(m,'');if(g.show)setTimeout(()=>alive&&g.show($('#vis')),30);$('#op').innerHTML='';
  g.opts.forEach(v=>{const b=document.createElement('button');b.className='btn';b.textContent=v;b.onclick=()=>{if(b.disabled)return;if(String(v)===String(g.ans)){b.classList.add('ok');combo++;api.add(10+Math.min(combo,5)*2);combo>=3?sfx.combo(combo):sfx.coin();api.burst(W/2,H/2,20);i++;[...$('#op').children].forEach(x=>x.disabled=true);setTimeout(next,700)}else{b.classList.add('no');b.disabled=true;miss++;combo=0;sfx.bad();msg(m,'Try again','bad')}};$('#op').appendChild(b)})}
 next();return()=>{alive=false}}
const dstr=o=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const mul32=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* Daily Challenge */
const optsW=(ans,w=[])=>{const s=new Set([ans]);w.forEach(x=>{if(s.size<4&&Number.isInteger(x)&&x!==ans&&(ans<0||x>=0))s.add(x)});let n=0;while(s.size<4&&n++<80){const c=ans+pick([-10,-5,-2,-1,1,2,5,10]);if(ans<0||c>=0)s.add(c)}return shuffle([...s])};
function qBank(r,g){const R=(a,b)=>Math.floor(r()*(b-a+1))+a,m=[10,20,50,100][g];
 const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},P=a=>a[R(0,a.length-1)];
 const K={
 add(){const a=R(m,m*3),b=R(m,m*3);return{q:a+' + '+b,ans:a+b,w:[a+b+10,a+b-10,a+b+1]}},
 sub(){const a=R(m*2,m*4),b=R(m,m*2);return{q:a+' − '+b,ans:a-b,w:[a-b+10,a-b-10,a+b]}},
 mul(){const a=R(3,10+g*3),b=R(3,12);return{q:a+' × '+b,ans:a*b,w:[a*b+a,a*b-b,a+b]}},
 eq(){if(g===0){const x=R(2,15),a=R(2,20);return{q:'x + '+a+' = '+(x+a)+'.  x = ?',ans:x,w:[x+a,x+2,x-1]}}const a=R(2,4+g*2),x=R(2,12),b=R(1,20);return{q:a+'x + '+b+' = '+(a*x+b)+'.  x = ?',ans:x,w:[a*x,x+b,x+1]}},
 pct(){const p=P([10,20,25,50]),n=R(1,10)*20;return{q:p+'% of '+n,ans:n*p/100,w:[n/p,n-n*p/100,p]}},
 seq(){if(g>=1&&R(0,1)){const a=R(1,4),f=P([2,3]);return{q:[a,a*f,a*f*f,'?'].join(', '),ans:a*f**3,w:[a*f*f+f,a*f**3+a]}}const s=R(2,9),d=R(2,9);return{q:s+', '+(s+d)+', '+(s+2*d)+', ?',ans:s+3*d,w:[s+2*d+1,s+4*d]}},
 sqr(){const a=R(3,12+g);return g<2||R(0,1)?{q:a+'²',ans:a*a,w:[a*2,a*a+a,a*a-a]}:{q:'√'+a*a,ans:a,w:[a*2,a+1,a*a/2|0]}},
 ooo(){const a=R(2,9),b=R(2,9),c=R(2,9);if(g>=2){const d=R(1,9);return{q:'('+a+' + '+b+') × '+c+' − '+d,ans:(a+b)*c-d,w:[a+b*c-d,(a+b)*(c-d)]}}return{q:a+' + '+b+' × '+c,ans:a+b*c,w:[(a+b)*c,a*b+c]}},
 frac(){const den=P([2,3,4,5]),num=R(1,den-1),base=den*R(2,8);return{q:num+'/'+den+' of '+base,ans:base/den*num,w:[base/den,base-base/den*num,num*base]}},
 avg(){const mm=R(8,40),d1=R(1,6),d2=R(1,6);return{q:'Average of '+[mm-d1,mm+d1,mm-d2,mm+d2].join(', ')+'?',ans:mm,w:[mm+1,mm-1,mm+d1]}},
 area(){const l=R(3,12),w=R(2,9);return R(0,1)||g===0?{q:'Rectangle '+l+' by '+w+'. Area?',ans:l*w,w:[2*(l+w),l+w]}:{q:'Rectangle '+l+' by '+w+'. Perimeter?',ans:2*(l+w),w:[l*w,l+w]}},
 money(){const n=R(2,6),p=R(2,9+g*3),pay=Math.ceil((n*p+1)/10)*10;return{q:n+' books at $'+p+' each. You pay $'+pay+'. Change?',ans:pay-n*p,w:[n*p,pay-n*p+p,pay-p]}},
 time(){const hh=R(1,5),mi=P([10,15,20,30,40,45]);return{q:hh+' h '+mi+' min = how many minutes?',ans:hh*60+mi,w:[hh*100+mi,hh*60+mi+10,hh+mi]}},
 miss(){const a=R(3,9+g*2),b=R(3,12);return{q:'? × '+a+' = '+a*b,ans:b,w:[b+1,b-1,a]}},
 lcm(){const[p,q,l]=P([[4,6,12],[3,5,15],[6,8,24],[4,10,20],[6,9,18],[5,6,30]]);return{q:'Smallest number both '+p+' and '+q+' divide into?',ans:l,w:[p*q,l+p,l/2]}},
 fac(){const n=P([12,18,20,24,30,36]);let c=0;for(let i=1;i<=n;i++)if(n%i===0)c++;return{q:'How many factors does '+n+' have?',ans:c,w:[c+1,c-1,c+2]}},
 ratio(){const a=R(1,4),b=R(2,5),k=R(2,9);return{q:'Red:blue = '+a+':'+b+'. There are '+(a+b)*k+' marbles. How many red?',ans:a*k,w:[b*k,(a+b)*k/2|0,k]}},
 neg(){const a=R(2,15),b=R(a+1,25);return{q:'−'+a+' − '+b,ans:-a-b,w:[b-a,a-b,a+b]}}};
 const pools=[['add','sub','mul','eq','seq','money','time','miss','area','frac'],['add','sub','mul','eq','seq','money','time','miss','area','frac','pct','ooo','avg','sqr','lcm'],['mul','eq','seq','money','miss','frac','pct','ooo','avg','sqr','lcm','fac','ratio','neg','area'],['mul','eq','seq','miss','frac','pct','ooo','avg','sqr','lcm','fac','ratio','neg','area','money']];
 return{K,pools,sh}}
GAMES.unshift({id:'daily',name:'Daily Challenge',icon:'🔥',desc:()=>(S.daily.last===dstr(0)?'Done today! ':'New today. ')+'Streak: '+(S.daily.streak||0),c1:'#ff9f43',c2:'#ee3b3b',
start(st){let h=0;for(const c of dstr(0)+G())h=(h*31+c.charCodeAt(0))|0;const r=mul32(h),g=G(),{K,pools,sh}=qBank(r,g);
 const kinds=sh(pools[g].slice()).slice(0,8);
 return quiz(st,{total:8,label:'DAILY',title:'Daily complete!',text:'Come back tomorrow to keep your streak.',
  done(){const t=dstr(0);if(S.daily.last!==t){S.daily.streak=S.daily.last===dstr(-1)?(S.daily.streak||0)+1:1;S.daily.last=t;S.daily.hist=[...(S.daily.hist||[]),t].slice(-30);api.add(50+10*Math.min(S.daily.streak,10))}save()},
  gen(i){const x=K[kinds[i]]();return{q:x.q,ans:x.ans,opts:optsW(x.ans,x.w)}}})}});
const raceStart2D=function(st){const TOT=8+Math.ceil(STAGE/2),hiN=[6,10,12,15][G()];let passed=0,lives=3,d=1,mode='drive',ox=0,tx=0,scroll=0,ecol=0,flash=0,shake=0,crashT=0,run=true,miss=0,a,b,ans,pf=false,last=performance.now(),warn=0,eng=0;
 st.innerHTML=`<canvas id="rc" style="width:min(480px,100%);height:min(42vh,290px);border-radius:18px;box-shadow:0 14px 30px #000a"></canvas><div class="q" id="qq"></div><div class="opts" id="op"></div><div class="msg" id="m"></div>`;
 const cv=$('#rc'),c=cv.getContext('2d'),m=$('#m'),cw=cv.clientWidth||340,chh=cv.clientHeight||260;cv.width=cw*D;cv.height=chh*D;c.setTransform(D,0,0,D,0,0);
 const hy=chh*.36,bot=chh*.88,cols=['#e63946','#f4a261','#2a9df4','#9b5de5','#06d6a0','#eeeeee'];
 const sOf=x=>x>=0?1/(1+x*8):1+(-x)*6,Y=s=>hy+(bot-hy)*s,LW=s=>cw*.3*s;
 const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()};
 function quad(xl,z0,z1,wd,col){const s0=1/z0,s1=1/z1,y0=Y(s0),y1=Y(s1);c.fillStyle=col;c.beginPath();c.moveTo(cw/2+(xl-wd)*LW(s0),y0);c.lineTo(cw/2+(xl+wd)*LW(s0),y0);c.lineTo(cw/2+(xl+wd)*LW(s1),y1);c.lineTo(cw/2+(xl-wd)*LW(s1),y1);c.fill()}
 function car(x,y,w,col,front){const h=w*.6;c.fillStyle='#0007';c.beginPath();c.ellipse(x,y,w*.58,h*.12,0,0,7);c.fill();c.fillStyle='#111';rr(x-w*.52,y-h*.26,w*.17,h*.26,w*.03);rr(x+w*.35,y-h*.26,w*.17,h*.26,w*.03);c.fillStyle=col;rr(x-w*.5,y-h*.66,w,h*.5,w*.09);rr(x-w*.34,y-h,w*.68,h*.46,w*.1);c.fillStyle=front?'#a8e6ff':'#30506e';rr(x-w*.28,y-h*.94,w*.56,h*.3,w*.06);
  if(front){c.fillStyle='#fff6b0';c.beginPath();c.arc(x-w*.34,y-h*.42,w*.07,0,7);c.arc(x+w*.34,y-h*.42,w*.07,0,7);c.fill()}else{c.fillStyle='#ff2b2b';rr(x-w*.46,y-h*.5,w*.2,h*.1,3);rr(x+w*.26,y-h*.5,w*.2,h*.1,3)}}
 function nq(){a=rnd(2,hiN);b=rnd(2,hiN);ans=a*b;$('#qq').textContent=a+' × '+b+' = ?';$('#op').innerHTML='';opts4(ans,[-a,a,-b,b,-1,1,10,-10,2,-2]).forEach(v=>{const x=document.createElement('button');x.className='btn';x.textContent=v;x.onclick=()=>{if(mode!=='drive'||x.disabled)return;if(v===ans){x.classList.add('ok');mode='dodge';tx=Math.random()<.5?-1:1;pf=false;api.add(10+passed*2);sfx.whoosh();sfx.ok()}else{x.classList.add('no');x.disabled=true;miss++;d-=.2;sfx.horn();msg(m,'Car is getting closer!','bad');if(d<=.05)crash()}};$('#op').appendChild(x)})}
 function hd(){api.hud('PASSED '+passed+'/'+TOT+'   '+'♥'.repeat(lives)+'♡'.repeat(3-lives))}
 function crash(){lives--;flash=1;shake=.5;mode='crash';crashT=1;sfx.crash();hd();[...$('#op').children].forEach(x=>x.disabled=true)}
 function respawn(){d=1;mode='drive';tx=0;ecol=rnd(0,5);msg(m,'');nq()}
 function frame(now){if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;const sp=[.05,.065,.08,.1][G()]+passed*.004+STAGE*.003;
  if(mode==='drive'){d-=dt*sp;if(d<=.05)crash();else{warn-=dt;if(d<.35&&warn<=0){sfx.warn();warn=.25+d}}}
  else if(mode==='dodge'){d-=dt*1.1;if(!pf&&d<0){pf=true;sfx.pass();api.burst(W/2,H/2,16)}if(d<-.14){passed++;hd();if(passed>=TOT){run=false;return api.end(0,'Finish line','You dodged '+TOT+' cars.',[0,72,86,100][lives])}respawn()}}
  else if(mode==='crash'){crashT-=dt;if(crashT<=0){if(lives<=0){run=false;return api.end(0,'Crashed','You dodged '+passed+' cars.',Math.round(60*passed/TOT))}respawn()}}
  ox+=(tx-ox)*Math.min(1,dt*6);scroll=(scroll+dt*(1.2+(1-Math.max(d,0))*1.2))%2;eng-=dt;if(eng<=0){sfx.engine(1-Math.max(0,d));eng=.18}flash=Math.max(0,flash-dt*1.5);shake=Math.max(0,shake-dt);
  const sx=shake?(Math.random()-.5)*shake*16:0,sy=shake?(Math.random()-.5)*shake*16:0;c.save();c.translate(sx,sy);
  let g=c.createLinearGradient(0,0,0,hy+10);g.addColorStop(0,'#1a2a6c');g.addColorStop(.7,'#b24592');g.addColorStop(1,'#f6a04d');c.fillStyle=g;c.fillRect(-10,-10,cw+20,hy+20);
  c.fillStyle='#ffd98a';c.beginPath();c.arc(cw*.72,hy-10,22,0,7);c.fill();c.fillStyle='#3a1f5c';c.beginPath();c.moveTo(0,hy);for(let i=0;i<=8;i++)c.lineTo(i*cw/8,hy-14-((i*37)%5)*7);c.lineTo(cw,hy);c.fill();
  g=c.createLinearGradient(0,hy,0,chh);g.addColorStop(0,'#14513a');g.addColorStop(1,'#0a2b20');c.fillStyle=g;c.fillRect(-10,hy,cw+20,chh);
  const sB=(chh-hy)/(bot-hy);c.fillStyle='#2a3250';c.beginPath();c.moveTo(cw/2,hy);c.lineTo(cw/2+1.6*LW(sB),chh);c.lineTo(cw/2-1.6*LW(sB),chh);c.fill();
  for(let i=0;i<16;i++){const z=i-scroll+1;if(z<.4)continue;const s=1/z;if(i%2===0){quad(-.5,Math.max(z,.4),z+.5,.03,'#ffe27a');quad(.5,Math.max(z,.4),z+.5,.03,'#ffe27a')}const x1=cw/2-2.05*LW(s),x2=cw/2+2.05*LW(s),y=Y(s),ph=LW(s)*.9;c.fillStyle='#0008';c.fillRect(x1-LW(s)*.03,y-ph,LW(s)*.06,ph);c.fillRect(x2-LW(s)*.03,y-ph,LW(s)*.06,ph);c.fillStyle='#ffd36b';c.beginPath();c.arc(x1,y-ph,LW(s)*.08,0,7);c.arc(x2,y-ph,LW(s)*.08,0,7);c.fill()}
  quad(-1.5,.4,16,.04,'#fff');quad(1.5,.4,16,.04,'#fff');
  const es=sOf(d),ey=Y(es),ew=LW(es)*.72,ex=cw/2+0*LW(es);
  if(d>0||d>-.12){c.globalAlpha=d>.9?Math.max(0,(1-d)*10):1;car(ex,ey,ew,cols[ecol],true);c.globalCompositeOperation='lighter';const gr=c.createRadialGradient(ex,ey-ew*.25,0,ex,ey-ew*.25,ew*1.3);gr.addColorStop(0,'#fff8c8aa');gr.addColorStop(1,'#fff8c800');c.fillStyle=gr;c.fillRect(ex-ew*1.5,ey-ew*1.6,ew*3,ew*2);c.globalCompositeOperation='source-over';c.globalAlpha=1}
  car(cw/2+ox*LW(1),chh*.97,LW(1)*.72,'#ffd36b',false);
  if(d<.3&&d>0&&mode==='drive'){c.fillStyle='rgba(255,255,255,'+(.3-d)*.8+')';c.fillRect(0,0,cw,chh)}
  if(flash){c.fillStyle='rgba(255,40,60,'+flash*.6+')';c.fillRect(0,0,cw,chh)}
  c.restore();requestAnimationFrame(frame)}
 hd();nq();requestAnimationFrame(frame);return()=>{run=false}};
/* Highway Dodge 3D */
let PP;const loadPost=()=>PP||(PP=Promise.all([import('three/addons/postprocessing/EffectComposer.js'),import('three/addons/postprocessing/RenderPass.js'),import('three/addons/postprocessing/UnrealBloomPass.js'),import('three/addons/postprocessing/ShaderPass.js'),import('three/addons/postprocessing/OutputPass.js')]).then(a=>({EffectComposer:a[0].EffectComposer,RenderPass:a[1].RenderPass,UnrealBloomPass:a[2].UnrealBloomPass,ShaderPass:a[3].ShaderPass,OutputPass:a[4].OutputPass})).catch(e=>{PP=null;throw e}));
const VIG={uniforms:{tDiffuse:{value:null},time:{value:0},vig:{value:.5},grain:{value:.045}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;uniform float time,vig,grain;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+time)*43758.5453);}void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=vUv-.5;float v=smoothstep(.85,.2,length(d)*1.15);c.rgb*=mix(1.,v,vig);c.rgb+=(h(vUv*800.)-.5)*grain;gl_FragColor=c;}'};
function attachPost(T,rd,sc,cam,w,h,o){return loadPost().then(P=>{const c=new P.EffectComposer(rd);c.setPixelRatio(rd.getPixelRatio());c.setSize(w,h);c.addPass(new P.RenderPass(sc,cam));if(S.set.q>=2||o.bloom)c.addPass(new P.UnrealBloomPass(new T.Vector2(w,h),o.bs||.32,.55,o.bt||.86));c.addPass(new P.ShaderPass(VIG));c.addPass(new P.OutputPass());return c})}
let T3;const loadThree=()=>T3||(T3=import('three').catch(e=>{T3=null;throw e}));

let GL1,GL2;const glowTex=(T,rgb)=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(.3,'rgba('+rgb+',.35)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(cv)};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const glowSprite=(T,rgb,s,op)=>{const m=new T.SpriteMaterial({map:glowTex(T,rgb),blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:op||.9});const sp=new T.Sprite(m);sp.scale.set(s,s,1);return sp};
function noiseTex(T,w,h,base,spk,amt,rep){const c=cvs(w,h),x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<amt;i++){x.fillStyle=pick(spk);x.globalAlpha=Math.random()*.4;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}x.globalAlpha=1;const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;if(rep)t.repeat.set(rep[0],rep[1]);return t}
function makeEnv(T,rd,top,mid,hor,low){const es=new T.Scene(),c=cvs(8,256),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,top);g.addColorStop(.4,mid);g.addColorStop(.5,hor);g.addColorStop(.56,low);g.addColorStop(1,'#101018');x.fillStyle=g;x.fillRect(0,0,8,256);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;es.add(new T.Mesh(new T.SphereGeometry(50,24,16),new T.MeshBasicMaterial({map:tx,side:T.BackSide})));
 [[0,18,-12,24,5],[-20,10,10,10,4]].forEach(([px,py,pz,sw,sh])=>{const p=new T.Mesh(new T.PlaneGeometry(sw,sh),new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}));p.position.set(px,py,pz);p.lookAt(0,0,0);es.add(p)});
 const pm=new T.PMREMGenerator(rd),rt=pm.fromScene(es,.03);pm.dispose();return rt.texture}
const CARS={sedan:{pts:[[-2,.25],[2,.25],[2.06,.55],[1.85,.8],[1,.9],[.5,1.4],[-.75,1.42],[-1.35,.97],[-2,.92],[-2.06,.5]],w:1.6,ws:[[1,.9],[.5,1.4]],rw:[[-.75,1.42],[-1.35,.97]],sg:[[[.95,.95],[.55,1.34],[.12,1.35],[.12,.95]],[[-.02,.95],[-.02,1.35],[-.7,1.36],[-1.25,.99]]],wr:.36,wy:.36,wx:1.25},
 sport:{pts:[[-2,.22],[2,.22],[2.1,.45],[1.9,.62],[.95,.72],[.35,1.12],[-.5,1.15],[-1.25,.86],[-2,.82],[-2.08,.45]],w:1.75,ws:[[.95,.72],[.35,1.12]],rw:[[-.5,1.15],[-1.25,.86]],sg:[[[.9,.76],[.4,1.08],[.1,1.09],[.1,.76]],[[-.05,.76],[-.05,1.09],[-.48,1.11],[-1.05,.82]]],wr:.34,wy:.34,wx:1.3},
 suv:{pts:[[-2,.3],[2,.3],[2.08,.7],[1.85,.98],[1.05,1.08],[.6,1.66],[-1.8,1.68],[-2.06,1],[-2.08,.55]],w:1.75,ws:[[1.05,1.08],[.6,1.66]],rw:[[-1.8,1.68],[-2,1.12]],sg:[[[1,1.12],[.62,1.6],[.1,1.62],[.1,1.12]],[[-.02,1.12],[-.02,1.62],[-1.7,1.62],[-1.9,1.14]]],wr:.43,wy:.43,wx:1.3}};
function buildCar(T,type,color,lights){const C=CARS[type],root=new T.Group(),inner=new T.Group();inner.rotation.y=Math.PI/2;root.add(inner);
 const paint=new T.MeshPhysicalMaterial({color,metalness:.55,roughness:.28,clearcoat:1,clearcoatRoughness:.06}),glass=new T.MeshPhysicalMaterial({color:0x0b1620,metalness:.9,roughness:.04}),dark=new T.MeshStandardMaterial({color:0x101114,roughness:.7}),chrome=new T.MeshStandardMaterial({color:0xd8dde6,metalness:1,roughness:.25}),hl=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff0b0,emissiveIntensity:3}),tl=new T.MeshStandardMaterial({color:0x550000,emissive:0xff1010,emissiveIntensity:2.5});
 const sh=pts=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();return s};
 const bg=new T.ExtrudeGeometry(sh(C.pts),{depth:C.w,bevelEnabled:true,bevelThickness:.07,bevelSize:.07,bevelSegments:3,curveSegments:1});bg.translate(0,0,-C.w/2);inner.add(new T.Mesh(bg,paint));
 C.sg.forEach(p=>{const gg=new T.ExtrudeGeometry(sh(p),{depth:C.w+.2,bevelEnabled:false});gg.translate(0,0,-(C.w+.2)/2);inner.add(new T.Mesh(gg,glass))});
 const gl=(P,Q)=>{let a=Math.atan2(Q[1]-P[1],Q[0]-P[0]),n=[-Math.sin(a),Math.cos(a)];if(n[1]<0){[P,Q]=[Q,P];a=Math.atan2(Q[1]-P[1],Q[0]-P[0]);n=[-Math.sin(a),Math.cos(a)]}const len=Math.hypot(Q[0]-P[0],Q[1]-P[1]),pv=new T.Group();pv.position.set((P[0]+Q[0])/2+n[0]*.085,(P[1]+Q[1])/2+n[1]*.085,0);pv.rotation.z=a;const pl=new T.Mesh(new T.PlaneGeometry(len,C.w*.88),glass);pl.rotation.x=-Math.PI/2;pv.add(pl);inner.add(pv)};gl(C.ws[0],C.ws[1]);gl(C.rw[0],C.rw[1]);
 const wheels=[];[[C.wx,1],[C.wx,-1],[-C.wx,1],[-C.wx,-1]].forEach(([x,s])=>{const w=new T.Group();w.position.set(x,C.wy,s*(C.w/2-.02));const tire=new T.Mesh(new T.CylinderGeometry(C.wr,C.wr,.3,28),dark);tire.rotation.x=Math.PI/2;const rim=new T.Mesh(new T.CylinderGeometry(C.wr*.66,C.wr*.66,.32,20),chrome);rim.rotation.x=Math.PI/2;w.add(tire,rim);for(let k=0;k<5;k++){const sp=new T.Mesh(new T.BoxGeometry(C.wr*1.1,.04,.34),dark);sp.rotation.z=k*Math.PI/5;w.add(sp)}inner.add(w);wheels.push(w)});
 const fx=C.pts[2][0]+.06,rx=C.pts[C.pts.length-1][0]-.06,hy=C.pts[2][1]+.1,ty=C.pts[C.pts.length-1][1]+.12;
 [-1,1].forEach(s=>{const h=new T.Mesh(new T.BoxGeometry(.14,.12,.4),hl);h.position.set(fx,hy,s*(C.w/2-.32));inner.add(h);const t=new T.Mesh(new T.BoxGeometry(.1,.12,.4),tl);t.position.set(rx,ty,s*(C.w/2-.32));inner.add(t);
  if(lights){const g1=glowSprite(T,'255,240,190',1.1,.85);g1.position.set(fx+.1,hy,s*(C.w/2-.32));inner.add(g1);const g2=glowSprite(T,'255,40,30',.8,.8);g2.position.set(rx-.1,ty,s*(C.w/2-.32));inner.add(g2)}
  const m=new T.Mesh(new T.BoxGeometry(.14,.09,.2),paint);m.position.set(C.ws[0][0]-.1,C.ws[0][1]+.04,s*(C.w/2+.2));inner.add(m)});
 const pl1=new T.Mesh(new T.BoxGeometry(.03,.14,.46),new T.MeshStandardMaterial({color:0xf4f4f0,roughness:.5}));pl1.position.set(fx+.02,.36,0);inner.add(pl1);const pl2=pl1.clone();pl2.position.x=rx-.02;inner.add(pl2);
 const gr=new T.Mesh(new T.BoxGeometry(.05,.16,C.w*.55),dark);gr.position.set(fx-.02,.42,0);inner.add(gr);const ub=new T.Mesh(new T.BoxGeometry(4.1,.14,C.w-.05),dark);ub.position.set(0,.2,0);inner.add(ub);
 root.traverse(o=>{if(o.isMesh)o.castShadow=true});root.userData={wheels,paint,wr:C.wr};return root}
function addHeadlights(T,root,pw){const sp=new T.SpotLight(0xfff1cc,pw||350,90,.5,.6,1.6);sp.position.set(0,.75,-2.3);sp.target.position.set(0,0,-30);root.add(sp);root.add(sp.target);return sp}
function roadTex(T,LW,Wd){const c=cvs(512,1024),x=c.getContext('2d');x.fillStyle='#2b2d35';x.fillRect(0,0,512,1024);for(let i=0;i<16000;i++){x.fillStyle=Math.random()<.5?'#3b3e48':'#1d1f26';x.globalAlpha=Math.random()*.5;x.fillRect(Math.random()*512,Math.random()*1024,1+Math.random()*2,1+Math.random()*2)}x.globalAlpha=1;const u=v=>(.5+v/Wd)*512;
 [-1,0,1].forEach(l=>{const gx=x.createLinearGradient(u(l*LW-.55),0,u(l*LW+.55),0);gx.addColorStop(0,'rgba(0,0,0,0)');gx.addColorStop(.5,'rgba(0,0,0,.28)');gx.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gx;x.fillRect(u(l*LW-.55),0,u(1.1)-u(0),1024)});
 x.fillStyle='#e9e9e9';[-1.5,1.5].forEach(s=>x.fillRect(u(s*LW)-5,0,10,1024));[-.5,.5].forEach(s=>{for(let k=0;k<4;k++)x.fillRect(u(s*LW)-4,k*256+20,8,113)});
 x.strokeStyle='#14151a';for(let i=0;i<10;i++){x.lineWidth=1;x.beginPath();let px=Math.random()*512,py=Math.random()*1024;x.moveTo(px,py);for(let k=0;k<6;k++){px+=(Math.random()-.5)*40;py+=Math.random()*40;x.lineTo(px,py)}x.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;t.repeat.set(1,12);return t}
function skyDome(T){const c=cvs(8,256),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#10102e');g.addColorStop(.3,'#2f2670');g.addColorStop(.45,'#b0488f');g.addColorStop(.5,'#ffb072');g.addColorStop(.53,'#f08a6a');g.addColorStop(.6,'#4a2f55');g.addColorStop(1,'#22162e');x.fillStyle=g;x.fillRect(0,0,8,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.SphereGeometry(400,24,16),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}))}
function mountains(T,col,y,z,seed){const c=cvs(1024,128),x=c.getContext('2d');x.fillStyle=col;x.beginPath();x.moveTo(0,128);let h=60;for(let i=0;i<=64;i++){h+=(Math.random()-.5)*34;h=Math.max(25,Math.min(105,h));x.lineTo(i*16,128-h)}x.lineTo(1024,128);x.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(700,70),new T.MeshBasicMaterial({map:t,transparent:true,fog:false}));m.position.set(0,y,z);return m}
