/* Kingdom Conquest game registration and its adjacent original helper code. */
GAMES.push({id:'king',name:'Kingdom Conquest',icon:'🏰',desc:'Capture tiles. Harder tiles score more. Beat the enemy.',c1:'#e0b83a',c2:'#7a5a0a',
start(st){const N=5,ROUNDS=11;let own=Array(25).fill(0),tier=Array.from({length:25},()=>rnd(1,3)),round=1,alive=true,busy=false;own[20]=1;own[4]=2;tier[20]=tier[4]=1;
 st.innerHTML=`<div class="kg" id="kg"></div><div id="pn" style="width:min(480px,100%);text-align:center"></div><div class="msg" id="m"></div>`;const kg=$('#kg'),pn=$('#pn'),m=$('#m');
 const adj=i=>{const r=(i/N)|0,c=i%N,a=[];if(r>0)a.push(i-N);if(r<N-1)a.push(i+N);if(c>0)a.push(i-1);if(c<N-1)a.push(i+1);return a};
 const cnt=p=>own.filter(x=>x===p).length;
 const canTake=i=>own[i]!==1&&adj(i).some(j=>own[j]===1);
 function draw(){kg.innerHTML='';own.forEach((o,i)=>{const b=document.createElement('button');b.className='kt '+(o===1?'p':o===2?'e':'')+(!busy&&canTake(i)?' go':'');b.innerHTML=(o===1?'🏰':o===2?'🧟':'')+'<br>'+'★'.repeat(tier[i]);b.onclick=()=>pick_(i);kg.appendChild(b)});api.hud('ROUND '+Math.min(round,ROUNDS)+'/'+ROUNDS+'   YOU '+cnt(1)+' · FOE '+cnt(2))}
 function pick_(i){if(busy||!canTake(i))return;busy=true;sfx.click();draw();askPanel(pn,tier[i],ok=>{pn.innerHTML='';if(ok){own[i]=1;api.add(tier[i]*10);sfx.capture();api.burst(W/2,H*.35,24);msg(m,'Tile captured!','good')}else msg(m,'Assault failed!','bad');draw();setTimeout(enemy,700)},'ATTACK · '+'★'.repeat(tier[i])+' TILE')}
 function enemy(){if(!alive)return;const c=[];own.forEach((o,i)=>{if(o!==2&&adj(i).some(j=>own[j]===2))c.push(i)});if(c.length){c.sort((a,b)=>(own[b]===1)-(own[a]===1)+(tier[b]-tier[a])*.5+(Math.random()-.5));const k=Math.random()<(.5+STAGE*.04)?c[0]:pick(c);own[k]=2;sfx.bite();msg(m,'The enemy took a tile!','bad')}round++;busy=false;draw();if(round>ROUNDS||own.every(x=>x))fin()}
 function fin(){alive=false;const y=cnt(1),e=cnt(2);api.add(y*5);const NK=8+Math.floor(STAGE/3),pc=Math.min(100,Math.round(100*y/NK));api.end(0,y>e?'Victory':y===e?'Stalemate':'Defeated','Final tiles: you '+y+', enemy '+e+'.',y>e?Math.max(pc,70):Math.min(pc,69))}
 draw();return()=>{alive=false}}});
/* Number Maze */
