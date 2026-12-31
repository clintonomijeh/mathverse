/* Code Vault game registration and its adjacent original helper code. */
GAMES.push({id:'vault',name:'Code Vault',icon:'🔐',desc:'Crack the secret code with math clues and logic.',c1:'#b39ddb',c2:'#4527a0',
start(st){const L=G()===0?3:STAGE>=8?5:4,MAX=Math.max(6,10-Math.floor(STAGE/2));let alive=true,guess=[],tries=[];const pool=shuffle([1,2,3,4,5,6,7,8,9]),code=pool.slice(0,L);
 const sum=code.reduce((a,b)=>a+b,0),clue=['Digits add up to '+sum,'Largest digit is '+Math.max(...code),'First digit is '+(code[0]%2?'odd':'even'),'Digits never repeat'];
 st.innerHTML=`<div class="gl" style="text-align:center">${clue.join(' · ')}</div><div class="hist" id="hs"></div><div class="pegs" id="cur"></div><div class="keys" id="ky"></div><div class="msg" id="m"></div>`;const m=$('#m');
 const hd=()=>api.hud('ATTEMPT '+Math.min(tries.length+1,MAX)+' / '+MAX);
 function draw(){$('#hs').innerHTML=tries.map(t=>`<div class="pegs">${t.g.map(d=>`<div class="dg">${d}</div>`).join('')}<div style="display:grid;grid-template-columns:repeat(2,14px);gap:4px;margin-left:8px">${[...Array(L)].map((_,i)=>`<div class="pg ${i<t.e?'g':i<t.e+t.n?'y':''}"></div>`).join('')}</div></div>`).join('');$('#hs').scrollTop=1e5;$('#cur').innerHTML=[...Array(L)].map((_,i)=>`<div class="dg ${guess[i]?'':'e'}">${guess[i]||'·'}</div>`).join('');
  $('#ky').innerHTML='';for(let d=1;d<=9;d++){const b=document.createElement('button');b.className='btn';b.textContent=d;b.disabled=guess.includes(d)||guess.length>=L;b.onclick=()=>{guess.push(d);sfx.tap();draw()};$('#ky').appendChild(b)}
  const bk=document.createElement('button');bk.className='btn cy';bk.textContent='⌫';bk.onclick=()=>{guess.pop();sfx.tap();draw()};const go=document.createElement('button');go.className='btn';go.textContent='OK';go.style.gridColumn='span 2';go.disabled=guess.length<L;go.onclick=sub;$('#ky').append(bk,go);hd()}
 function sub(){const e=guess.filter((d,i)=>code[i]===d).length,n=guess.filter(d=>code.includes(d)).length-e;tries.push({g:guess.slice(),e,n});guess=[];if(e===L){sfx.unlock();alive=false;api.add(40+(MAX-tries.length)*10);api.burst(W/2,H/2,60);draw();return api.end(0,'Vault cracked','Solved in '+tries.length+' attempts.',100-(tries.length-1)*30/(MAX-1))}sfx.step();msg(m,e+' in place · '+n+' misplaced','');if(tries.length>=MAX){alive=false;return api.end(0,'Vault locked','The code was '+code.join(''),40)}draw()}
 draw();return()=>{alive=false}}});
const GR=['Grades 1–3 · ages 6–8','Grades 4–6 · ages 9–11','Grades 7–9 · ages 12–14','Grades 10+ · ages 15+'];
const MP=[];
/* Split-screen duel */
MP.push({id:'duel',mp:1,tag:'Same phone',name:'Split-Screen Duel',icon:'⚔️',desc:'2 players, 1 device. Fastest correct answer scores.',c1:'#ff6a88',c2:'#7b2ff7',
start(st){const R=10;let r=0,sc=[0,0],alive=true,lock=[0,0],done=false,ans;st.style.width='100%';
 st.innerHTML='<div class="duel"><div class="half p2" style="transform:rotate(180deg)"><div class="gl">PLAYER 2</div><div class="q"></div><div class="opts"></div></div><div class="mid" id="md"></div><div class="half p1"><div class="gl">PLAYER 1</div><div class="q"></div><div class="opts"></div></div></div>';
 const H=[...st.querySelectorAll('.half')],P=[H[1],H[0]];
 function nq(){if(!alive)return;if(r>=R){alive=false;const w=sc[0]>sc[1]?'Player 1':sc[1]>sc[0]?'Player 2':null;return api.end(w?3:2,w?w+' wins!':'It is a draw!','Final score '+sc[0]+' – '+sc[1])}
  r++;done=false;lock=[0,0];const x=mathQ(rnd(1,Math.min(3,1+G())));ans=x.ans;api.hud('ROUND '+r+' / '+R);$('#md').textContent='P1 '+sc[0]+'  —  '+sc[1]+' P2';
  P.forEach((el,p)=>{el.querySelector('.q').textContent=x.q;const o=el.querySelector('.opts');o.innerHTML='';x.opts.forEach(v=>{const b=document.createElement('button');b.className='btn';b.textContent=v;b.onclick=()=>{if(done||lock[p]||b.disabled)return;if(v===ans){done=true;sc[p]++;api.add(10);b.classList.add('ok');sfx.coin();api.burst(W/2,p?H_()*.3:H_()*.7,18);$('#md').textContent='P1 '+sc[0]+'  —  '+sc[1]+' P2';setTimeout(nq,800)}else{lock[p]=1;b.classList.add('no');sfx.bad();P[p].querySelectorAll('.btn').forEach(y=>y.disabled=true);if(lock[0]&&lock[1]){done=true;setTimeout(nq,700)}}};o.appendChild(b)})})}
 const H_=()=>innerHeight;nq();return()=>{alive=false;st.style.width=''}}});
/* Vs bot */
MP.push({id:'bot',mp:1,tag:'vs Bot',name:'Math Race vs Bot',icon:'🤖',desc:'Race a robot to 8 correct answers.',c1:'#35d0ba',c2:'#1b6ca8',
start(st){let alive=true,tm=null;st.innerHTML='<div class="q">Choose your rival</div><div class="opts3" id="lv"></div>';
 [['😎 Easy',[7000,10000],.6],['🤖 Medium',[4200,7000],.78],['🦾 Hard',[2600,4500],.92]].forEach(([n,tr,acc])=>{const b=document.createElement('button');b.className='btn';b.textContent=n;b.onclick=()=>{sfx.click();play(tr,acc)};$('#lv').appendChild(b)});
 function play(tr,acc){const GOAL=8;let me=0,bot=0,over=false,x;st.innerHTML='<div style="width:min(480px,100%)"><div class="lane"><span>🧑</span><div class="prog"><b id="pm"></b></div></div><div class="lane"><span>🤖</span><div class="prog"><b id="pb2"></b></div></div></div><div class="q" id="qq"></div><div class="opts" id="op"></div><div class="msg" id="m"></div>';const m=$('#m');
  const upd=()=>{$('#pm').style.width=me/GOAL*100+'%';$('#pb2').style.width=bot/GOAL*100+'%';api.hud('YOU '+me+' · BOT '+bot)};
  function nq(){if(!alive)return;clearTimeout(tm);x=mathQ(rnd(1,Math.min(3,1+G())));$('#qq').textContent=x.q;$('#op').innerHTML='';x.opts.forEach(v=>{const b=document.createElement('button');b.className='btn';b.textContent=v;b.onclick=()=>{if(over||b.disabled)return;if(v===x.ans){b.classList.add('ok');me++;api.add(15);sfx.coin();upd();if(me>=GOAL)return fin(true);msg(m,'');setTimeout(nq,300)}else{b.classList.add('no');sfx.bad();[...$('#op').children].forEach(y=>y.disabled=true);setTimeout(()=>{if(alive&&!over)[...$('#op').children].forEach(y=>{if(!y.classList.contains('no'))y.disabled=false})},1300)}};$('#op').appendChild(b)});tm=setTimeout(botTry,rnd(tr[0],tr[1]));upd()}
  function botTry(){if(!alive||over)return;if(Math.random()<acc){bot++;upd();sfx.hop();if(bot>=GOAL)return fin(false);msg(m,'Bot got it first!','bad');setTimeout(nq,500)}else msg(m,'Bot stumbled!','good')}
  function fin(w){over=true;clearTimeout(tm);api.end(w?(me-bot>=4?3:2):1,w?'You win!':'Bot wins','Final '+me+' – '+bot)}
  nq()}
 return()=>{alive=false;clearTimeout(tm)}}});
/* Challenge code */
MP.push({id:'code',mp:1,tag:'Shared code',name:'Challenge a Friend',icon:'🔗',desc:'Same 10 questions from a shared code. Compare scores.',c1:'#ffb347',c2:'#d9534f',
start(st){let cl=null;const mk=()=>[...Array(6)].map(()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[rnd(0,31)]).join('');
 st.innerHTML='<div class="q" style="font-size:22px">Challenge a friend</div><p class="sub" style="text-align:center;margin:0;max-width:340px">You both play the same 10 questions. Compare your points to see who wins.</p><button class="btn cy" id="nw" style="width:min(380px,100%)">Create new challenge</button><div class="gl">OR ENTER A FRIEND\'S CODE</div><input class="inp" id="ci" maxlength="6" placeholder="ABC123"><button class="btn" id="go" style="width:min(380px,100%)">Start</button>';
 function run(code){let h=0;for(const ch of code)h=(h*31+ch.charCodeAt(0))|0;const r=mul32(h),{K,pools,sh}=qBank(r,1),kinds=sh(pools[1].slice()).slice(0,10),t0=Date.now();let pts=0,sec=0;const res=()=>'MV-'+code+'-'+pts;
  cl=quiz(st,{total:10,label:'CODE '+code,title:'Challenge complete!',get text(){return 'Result code '+res()+' (copied). Send it to your friend, then use Compare results.'},
   done(miss){sec=Math.round((Date.now()-t0)/1000);pts=Math.max(0,(10-miss)*100-sec*3);api.add(pts/10|0);S.codes=S.codes||{};S.codes[code]={type:'mv',res:res(),pts,t:Date.now()};save();try{navigator.clipboard.writeText(res())}catch(e){}},
   gen(i){const x=K[kinds[i]]();return{q:x.q,ans:x.ans,opts:optsW(x.ans,x.w)}}})}
 $('#nw').onclick=()=>{sfx.click();run(mk())};$('#go').onclick=()=>{const c=$('#ci').value.trim().toUpperCase();if(c.length<4){sfx.bad();return}sfx.click();run(c)};
 return()=>{if(cl)cl()}}});

/* ===== New games ===== */
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pipMask={1:[0,0,0,0,1,0,0,0,0],2:[1,0,0,0,0,0,0,0,1],3:[1,0,0,0,1,0,0,0,1],4:[1,0,1,0,0,0,1,0,1],5:[1,0,1,0,1,0,1,0,1],6:[1,0,1,1,0,1,1,0,1]};
const pipHTML=v=>pipMask[v].map(o=>o?'<s class="pp'+(v===1?' r':'')+'"></s>':'<s></s>').join('');
function stageCanvas(st,cols,rows,maxCell){const cs=Math.max(24,Math.min(maxCell||48,Math.floor(Math.min(st.clientWidth||340,440)/cols),Math.floor(innerHeight*.46/rows)));const cv=document.createElement('canvas'),w=cols*cs,h=rows*cs;cv.width=w*D;cv.height=h*D;cv.style.cssText='width:'+w+'px;height:'+h+'px;border-radius:16px;box-shadow:0 14px 30px #000a;touch-action:none;max-width:100%';const c=cv.getContext('2d');c.setTransform(D,0,0,D,0,0);return{cv,c,cs,w,h}}
/* 1. Math Fortress (tower defense) */
