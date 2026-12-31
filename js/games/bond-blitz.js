/* Bond Blitz game registration and its adjacent original helper code. */
GAMES.push({id:'bond',name:'Bond Blitz',icon:'🧩',desc:'Tap two tiles that add up to the target.',c1:'#65eaff',c2:'#1d6fd8',
start(st){let T=[10,20,50,100][G()],hits=0,left=60,NEED=6+STAGE*2,sel=null,t0;const N=12;let tiles=[];
 st.innerHTML=`<div class="q" id="tg"></div><div class="tiles" id="tl"></div><div class="msg" id="m"></div>`;
 const tl=$('#tl'),m=$('#m');
 function fill(){tiles=[];while(tiles.length<N){const a=rnd(1,T-1);tiles.push(a,T-a)}shuffle(tiles);render()}
 function render(){$('#tg').innerHTML='Make <span style="color:var(--gold)">'+T+'</span>';tl.innerHTML='';tiles.forEach((v,i)=>{const b=document.createElement('button');b.className='tile';b.textContent=v;b.onclick=()=>tap(i,b);tl.appendChild(b)})}
 function tap(i,b){sfx.tap();if(sel===null){sel=i;b.classList.add('sel');return}if(sel===i){sel=null;b.classList.remove('sel');return}
  const els=tl.children,a=sel;sel=null;if(tiles[a]+tiles[i]===T){const x=rnd(1,T-1);tiles[a]=x;tiles[i]=T-x;[a,i].forEach((k,j)=>{els[k].classList.remove('sel');els[k].textContent=tiles[k];els[k].classList.remove('pop');void els[k].offsetWidth;els[k].classList.add('pop')});sfx.match();api.add(10);hits++;if(hits>=NEED){clearInterval(iv);setTimeout(()=>api.end(0,'Target reached','You made '+hits+' bonds.',100),350)};const r=b.getBoundingClientRect();api.burst(r.left+r.width/2,r.top,18);left=Math.min(75,left+2);if(hits%8===0){T=T===10?20:T===20?50:100;fill();msg(m,'Target up!','good')}}
  else{els[a].classList.remove('sel');[els[a],els[i]].forEach(e=>{e.classList.add('bad');setTimeout(()=>e.classList.remove('bad'),400)});api.bad();left=Math.max(0,left-3)}}
 fill();t0=Date.now();const iv=setInterval(()=>{left-=.1;api.hud('TIME '+Math.max(0,Math.ceil(left))+'s');if(left<=0){clearInterval(iv);api.end(0,'Time up','You made '+hits+' of '+NEED+' bonds.',Math.min(100,Math.round(100*hits/NEED)))}},100);return()=>clearInterval(iv)}});
/* 3 Prime Hunter */
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
