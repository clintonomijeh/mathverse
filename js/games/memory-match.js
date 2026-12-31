/* Memory Match game registration and its adjacent original helper code. */
GAMES.push({id:'mem',name:'Memory Match',icon:'🃏',desc:'Match each expression with its answer.',c1:'#8b7bff',c2:'#4326b8',
start(st){const P=[4,6,6,8][G()];const used=new Set(),cards=[];while(cards.length<P*2){const k=G()===0?0:rnd(0,G()===1?1:3);let q,v;if(k===0){const a=rnd(1,9),b=rnd(1,9);q=a+'+'+b;v=a+b}else if(k===1){const a=rnd(2,9),b=rnd(2,9);q=a+'×'+b;v=a*b}else if(k===2){const a=rnd(2,12);q=a+'²';v=a*a}else{const a=rnd(2,12);q='√'+a*a;v=a}if(used.has(v))continue;used.add(v);const id=cards.length/2;cards.push({id,t:q},{id,t:String(v)})}
 shuffle(cards);let open=[],moves=0,found=0,busy=false,alive=true;st.innerHTML='<div class="mgrid" id="mg"></div><div class="msg" id="m"></div>';const mg=$('#mg');
 mg.innerHTML=cards.map((c,i)=>`<button class="mcard" data-i="${i}"><div class="mi"><span class="mf">?</span><span class="mb">${c.t}</span></div></button>`).join('');
 const hd=()=>api.hud('MOVES '+moves+'   PAIRS '+found+'/'+P);hd();
 mg.querySelectorAll('.mcard').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(busy||b.classList.contains('fl'))return;b.classList.add('fl');sfx.flip();open.push(i);if(open.length<2)return;moves++;busy=true;const[x,y]=open;open=[];const els=mg.children;
  if(cards[x].id===cards[y].id){setTimeout(()=>{if(!alive)return;[x,y].forEach(k=>els[k].classList.add('done'));sfx.match();api.add(20);api.burst(W/2,H/2,24);found++;busy=false;hd();if(found===P)setTimeout(()=>alive&&api.end(0,'All matched','Solved in '+moves+' moves.',Math.min(100,Math.round(150*P/moves))),700)},450)}
  else setTimeout(()=>{if(!alive)return;sfx.bad();els[x].classList.remove('fl');els[y].classList.remove('fl');busy=false;hd()},900);hd()});
 return()=>{alive=false}}});
/* Pattern Detective */
