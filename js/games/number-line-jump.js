/* Number Line Jump game registration and its adjacent original helper code. */
GAMES.push({id:'nl',name:'Number Line Jump',icon:'🐸',desc:'Hop along the line to land on the answer.',c1:'#a6e22e',c2:'#2a8a3e',
start(st){const[lo,hi]=[[0,10],[0,20],[-10,10],[-20,20]][G()],TOT=6+Math.ceil(STAGE/2);let r=0,miss=0,pos,tgt,path,alive=true,lock=false;
 st.innerHTML='<div class="q" id="qq" style="font-size:clamp(17px,4.8vw,24px);padding:0 8px"></div><div class="nl" id="nl"></div><div class="msg" id="m"></div>';const nl=$('#nl'),m=$('#m');
 nl.innerHTML=Array.from({length:hi-lo+1},(_,i)=>`<button class="nt" data-v="${lo+i}">${lo+i}</button>`).join('')+'<div class="frog" id="fg">🐸</div>';const fg=$('#fg');
 const place=v=>{const e=nl.querySelector(`[data-v="${v}"]`);fg.style.left=e.offsetLeft+e.offsetWidth/2+'px';fg.style.top=e.offsetTop-6+'px'};
 nl.querySelectorAll('.nt').forEach(b=>b.onclick=()=>{if(lock)return;const v=+b.dataset.v;if(v===tgt){lock=true;sfx.coin();let i=0;const hop=()=>{if(!alive)return;if(i<path.length){sfx.hop();place(path[i++]);setTimeout(hop,550)}else{sfx.cheer();api.add(20);api.burst(W/2,H/2,30);r++;setTimeout(()=>{if(!alive)return;r>=TOT?api.end(0,'Frog champion','You nailed the number line.',acc(TOT,miss)):nq()},600)}};hop()}else{miss++;sfx.bad();b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400)}});
 function nq(){lock=false;let s,j;do{s=rnd(lo,hi);j=[];let p=s;path=[];for(let i=0;i<(G()?2:1);i++){let sg=rnd(0,1)?1:-1,mag=rnd(1,Math.min(9,hi-lo-1));if(p+sg*mag>hi||p+sg*mag<lo)sg=-sg;if(p+sg*mag>hi||p+sg*mag<lo)continue;j.push(sg*mag);p+=sg*mag;path.push(p)}tgt=p}while(!j.length);
  pos=s;$('#qq').innerHTML='Start at <b>'+s+'</b>. '+j.map(x=>'Jump <b>'+(x>0?'+':'−')+Math.abs(x)+'</b>').join(', then ')+'. Where do you land?';api.hud('HOP '+(r+1)+' / '+TOT);msg(m,'');setTimeout(()=>alive&&place(s),30)}
 nq();return()=>{alive=false}}});
/* Memory Match */
