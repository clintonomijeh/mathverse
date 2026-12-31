/* MathVerse shared foundation: extracted from the supplied working build. */
const $=s=>document.querySelector(s),rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[rnd(0,a.length-1)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
let S;try{S=JSON.parse(localStorage.getItem('mathverse')||'')}catch(e){}S=S&&S.stars?S:{xp:0,stars:{}};S.set=Object.assign({snd:1,mot:1,vib:1},S.set);S.name=S.name||'Player';S.avatar=S.avatar||'🦊';S.plays=S.plays||{};S.mpWins=S.mpWins||0;S.played=S.played||0;S.prog=S.prog||{};if(S.set.vol==null)S.set.vol=80;if(S.set.pr==null)S.set.pr=1;if(S.set.bd==null)S.set.bd=1;if(S.set.fx==null)S.set.fx=1;if(S.set.q==null)S.set.q=(navigator.hardwareConcurrency||4)>=8&&(window.devicePixelRatio||1)<=3?2:1;S.g=S.g==null?1:S.g;S.daily=S.daily||{};
const save=()=>{try{localStorage.setItem('mathverse',JSON.stringify(S))}catch(e){}};
let AC,NB;
function ctx(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}
function tone(f,d=.12,t='sine',v=.07,at=0,f2){if(!S.set.snd)return;try{const c=ctx(),o=c.createOscillator(),g=c.createGain(),T=c.currentTime+at;o.type=t;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(v*S.set.vol/80,T);g.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(g);g.connect(c.destination);o.start(T);o.stop(T+d+.02)}catch(e){}}
function noise(d=.3,f1=800,f2=200,v=.1,at=0,q=1){if(!S.set.snd)return;try{const c=ctx(),T=c.currentTime+at;if(!NB){NB=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=c.createBufferSource();s.buffer=NB;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f1,T);f.frequency.exponentialRampToValueAtTime(f2,T+d);const g=c.createGain();g.gain.setValueAtTime(v*S.set.vol/80,T);g.gain.exponentialRampToValueAtTime(.001,T+d);s.connect(f);f.connect(g);g.connect(c.destination);s.start(T);s.stop(T+d+.02)}catch(e){}}
const vib=p=>{if(S.set.vib&&navigator.vibrate)navigator.vibrate(p)};
const sfx={
 tap(){tone(440,.05,'square',.03)},click(){tone(700,.05,'triangle',.05);tone(1000,.05,'triangle',.04,.04)},
 ok(){tone(660,.1,'triangle');tone(990,.16,'triangle',.07,.08);vib(15)},
 coin(){tone(988,.07,'square',.04);tone(1319,.22,'square',.04,.07);vib(10)},
 combo(n){for(let i=0;i<3;i++)tone(600+n*40+i*180,.1,'triangle',.06,i*.06);vib(20)},
 bad(){tone(180,.3,'sawtooth',.06,0,70);vib([40,30,40])},
 match(){tone(523,.1,'triangle');tone(784,.1,'triangle',.07,.08);tone(1046,.2,'triangle',.07,.16);vib(15)},
 flip(){noise(.12,2500,900,.05);tone(300,.06,'sine',.03)},
 clank(){tone(1200,.25,'triangle',.05,0,900);tone(1800,.15,'sine',.03,.02);noise(.08,4000,2000,.04)},
 cheer(){[523,659,784,1046,1318].forEach((f,i)=>tone(f,.18,'triangle',.06,i*.07));noise(.5,3000,6000,.03,.1)},
 hop(){tone(300,.18,'sine',.07,0,700)},
 roll(){for(let i=0;i<7;i++){noise(.05,1500+Math.random()*1500,800,.08,i*.09,3)}},
 whoosh(){noise(.6,300,3500,.12,0,.8)},pass(){noise(.5,3500,200,.14,0,.7);tone(220,.4,'sawtooth',.03,0,90)},
 horn(){tone(392,.45,'sawtooth',.05);tone(494,.45,'sawtooth',.05)},
 warn(){tone(880,.08,'square',.04)},crash(){noise(.7,1800,80,.3,0,.4);tone(110,.5,'sawtooth',.1,0,40);vib([120,40,120])},
 engine(r){tone(55+r*60,.16,'sawtooth',.022,0,45+r*55)},
 pop(){tone(500,.1,'sine',.07,0,1200)},
 levelup(){[392,523,659,784,1046,1318].forEach((f,i)=>tone(f,.25,'triangle',.07,i*.09))},
 win(){[523,659,784,1046].forEach((f,i)=>tone(f,.28,'triangle',.07,i*.1));noise(.7,3000,7000,.04,.3);vib([30,40,60])},
 lose(){[392,330,262,196].forEach((f,i)=>tone(f,.3,'triangle',.06,i*.14))},
 start(){tone(330,.08,'square',.04);tone(660,.14,'square',.04,.09)}};
/* background + fx */
const bg=$('#bg'),bx=bg.getContext('2d'),fx=$('#fx'),fc=fx.getContext('2d');let W,H,D,stars=[],px=0,py=0,parts=[];
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;[bg,fx].forEach(c=>{c.width=W*D;c.height=H*D});bx.setTransform(D,0,0,D,0,0);fc.setTransform(D,0,0,D,0,0);stars=Array.from({length:110},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*.9+.1,p:Math.random()*6}))}
addEventListener('resize',size);size();
addEventListener('pointermove',e=>{px=(e.clientX/W-.5);py=(e.clientY/H-.5)});

function loop(t){bx.clearRect(0,0,W,H);for(const s of stars){s.y-=S.set.mot?s.z*.25:0;if(s.y<-5)s.y=H+5;const x=s.x+(S.set.mot?px*s.z*40:0),y=s.y+(S.set.mot?py*s.z*40:0),a=.35+.35*Math.sin(t/700+s.p);bx.globalAlpha=a*s.z+.15;bx.fillStyle=s.z>.7?'#ffe8a0':'#9fe9ff';bx.beginPath();bx.arc(x,y,s.z*2.1,0,7);bx.fill()}bx.globalAlpha=1;
 fc.clearRect(0,0,W,H);parts=parts.filter(p=>p.l>0);for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.l--;fc.globalAlpha=Math.min(1,p.l/25);fc.fillStyle=p.c;fc.fillRect(p.x,p.y,p.s,p.s*.6)}fc.globalAlpha=1;requestAnimationFrame(loop)}
requestAnimationFrame(loop);
function burst(x=W/2,y=H/2,n=40){if(!S.set.mot)return;const cs=['#ffd36b','#65eaff','#ff7ad9','#7dffb2','#fff'];for(let i=0;i<n;i++){const a=Math.random()*6.28,v=Math.random()*7+2;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,s:Math.random()*7+4,l:60+Math.random()*30,c:pick(cs)})}}
/* shell */
const GAMES=[];let cur=null,clean=null,score=0,ended=false,STAGE=1;const NST=10;
const G=()=>Math.min(3,S.g+(cur&&cur.staged?Math.floor((STAGE-1)/4):0));
const Q=()=>[{pr:1,sh:0,ss:512},{pr:1.5,sh:1,ss:1024},{pr:2,sh:1,ss:2048}][S.set.q==null?1:S.set.q];
const acc=(n,miss)=>Math.round(100*n/(n+miss));
const starsOfPct=p=>p>=90?3:p>=80?2:p>=70?1:0;
const progOf=g=>S.prog[g.id]||[];
const unlocked=(g,s)=>s===1||(progOf(g)[s-2]||0)>=70;
const cleared=g=>progOf(g).filter(p=>p>=70).length;
const nextStage=g=>{for(let s=1;s<=NST;s++)if(!((progOf(g)[s-1]||0)>=70))return s;return NST};
const lvlOf=()=>Math.floor(S.xp/150)+1;
function drawHub(){if(window.renderTab)renderTab()}
function show(id){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id===id))}
function launch(g,stage){if(history.state&&history.state.s==='play')nav.rep('play');else{const vs=curScreen();if(vs==='hub'||vs==='lvsel')playFrom=vs;nav.push('play')}cur=g;STAGE=g.staged?Math.max(1,Math.min(NST,stage||1)):1;score=0;ended=false;$('#modal').classList.remove('on');$('#sc').textContent='★ 0';$('#hud').textContent='';$('#stl').textContent=g.staged?'STAGE '+STAGE:'';show('play');if(clean)clean();$('#stage').innerHTML='';clean=g.start($('#stage'),api)||null;sfx.start()}
const api={add(n){score+=n;$('#sc').textContent='★ '+score},hud(t){$('#hud').textContent=t},ok:()=>sfx.ok(),bad:()=>sfx.bad(),burst,
 end(stars,title,text,pct){if(ended)return;ended=true;if(clean){clean();clean=null}
  if(pct==null)pct={3:100,2:85,1:50,0:30}[stars]||50;pct=Math.max(0,Math.min(100,Math.round(pct)));const st=starsOfPct(pct),pass=pct>=70,l0=lvlOf(),sg=cur.staged;
  const gain=Math.round(score/2)+st*10+(pass?10:0);S.xp+=gain;const td=S.today&&S.today.d===dstr(0)?S.today:(S.today={d:dstr(0),plays:0,xp:0,stages:0});td.plays++;td.xp+=gain;if(pass&&sg)td.stages++;
  if(sg){const p=S.prog[cur.id]=S.prog[cur.id]||[];for(let i=0;i<NST;i++)p[i]=p[i]||0;p[STAGE-1]=Math.max(p[STAGE-1],pct);S.stars[cur.id]=p.reduce((a,b)=>a+starsOfPct(b),0)}else S.stars[cur.id]=Math.max(S.stars[cur.id]||0,st);
  S.played=(S.played||0)+1;S.plays[cur.id]=(S.plays[cur.id]||0)+1;S.last=cur.id;S.totalScore=(S.totalScore||0)+score;S.best=S.best||{};S.best[cur.id]=Math.max(S.best[cur.id]||0,score);if(cur.mp){S.mpPlayed=(S.mpPlayed||0)+1;if(stars===3)S.mpWins=(S.mpWins||0)+1}save();
  pass?sfx.win():sfx.lose();if(lvlOf()>l0)setTimeout(sfx.levelup,900);if(pass)burst(W/2,H/3,90);
  const last=sg&&STAGE>=NST;$('#mt').textContent=sg?(pass?(last?'All stages cleared!':'Stage '+STAGE+' cleared!'):'Stage '+STAGE+' not cleared'):title;$('#ms').textContent='★'.repeat(st)+'☆'.repeat(3-st);
  $('#mp').innerHTML=(sg?title+'. ':'')+text+'<div class="prog" style="margin:12px auto 4px;position:relative"><b style="width:'+pct+'%"></b><i style="position:absolute;left:70%;top:-3px;bottom:-3px;width:2px;background:#fff"></i></div><small>Score '+pct+'% · '+(sg?(pass?(last?'Maximum reached!':'Next stage unlocked'):'Need 70% to unlock the next stage'):'')+'</small><br><small>+'+gain+' XP · '+score+' pts</small>';
  $('#mh').textContent=sg?'Stages':'Hub';const nx=$('#mn');nx.style.display=sg&&pass&&STAGE<NST?'':'none';$('#modal').classList.add('on')}};
$('#bk').onclick=()=>uiBack();
$('#mh').onclick=()=>uiBack();
$('#mr').onclick=()=>launch(cur,STAGE);
$('#mn').onclick=()=>launch(cur,STAGE+1);
function msg(el,t,c){el.textContent=t;el.className='msg '+(c||'')}
/* 1 Balance Temple */
