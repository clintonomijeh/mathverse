/* Balance Temple game registration and its adjacent original helper code. */
GAMES.push({id:'bal',name:'Balance Temple',icon:'⚖️',desc:'Keep both sides equal and solve for x.',c1:'#ffb347',c2:'#c0561a',
start(st){let ch=0,miss=0,q;const TOT=5+Math.ceil(STAGE/2);st.innerHTML=`<div class="scene3d"><div class="post"></div><div class="beamwrap"><div class="beam" id="bm"><div class="pan l"><span id="L"></span></div><div class="pan r"><span id="R"></span></div></div></div><div class="base"></div></div><div class="q" id="eq"></div><div class="opts3" id="op"></div><div class="msg" id="m"></div>`;
 const bm=$('#bm'),m=$('#m');
 function gen(){const a=ch<2?1:rnd(2,3+G()),x=rnd(2,10+G()*5),b=rnd(1,10+G()*8);q={a,x,b,c:a*x+b,step:1}}
 function fmt(){return(q.a>1?q.a:'')+'x'+(q.b?' + '+q.b:'')}
 function draw(){const done=q.b===0&&q.a===1;$('#L').textContent=q.b===0&&q.a===1?'x':fmt().replace(/ \+ 0/,'');$('#R').textContent=q.c;$('#eq').innerHTML=$('#L').textContent+' = '+q.c;$('#op').innerHTML='';
  const opts=q.b?[['− '+q.b+' both sides','sub'],['+ '+q.b+' both sides','add'],['× '+q.b+' both sides','mul']]:[['÷ '+q.a+' both sides','div'],['− '+q.a+' both sides','sub2'],['× '+q.a+' both sides','mul2']];
  api.hud('CHAMBER '+(ch+1)+' / '+TOT);shuffle(opts).forEach(([t,k])=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=()=>pickOp(k,b);$('#op').appendChild(b)})}
 function pickOp(k,b){if(k==='sub'){q.c-=q.b;q.b=0;good()}else if(k==='div'){q.c/=q.a;q.a=1;good()}else{miss++;b.classList.add('no');bm.style.setProperty('--r',(Math.random()<.5?-9:9)+'deg');api.bad();msg(m,'That breaks the balance. Undo the operation with its opposite.','bad');setTimeout(()=>bm.style.setProperty('--r','0deg'),700)}}
 function good(){sfx.clank();api.add(10);if(q.b===0&&q.a===1){api.burst(W/2,H/2);api.add(20);msg(m,'x = '+q.c+'  ✔','good');$('#op').innerHTML='';$('#L').textContent='x';$('#R').textContent=q.c;ch++;setTimeout(()=>{if(ch>=TOT)api.end(0,'Chambers restored','You restored balance to the temple.',acc(TOT,miss));else{gen();draw();msg(m,'')}},1100)}else{msg(m,'Balanced! Keep going.','good');draw()}}
 gen();draw();}});
/* 2 Number Bonds Blitz */
