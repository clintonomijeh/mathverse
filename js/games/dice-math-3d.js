/* Dice Math 3D game registration and its adjacent original helper code. */
GAMES.push({id:'dice',name:'Dice Math 3D',icon:'🎲',desc:'Roll 3D dice, then add, subtract or multiply.',c1:'#ff8fb1',c2:'#b3267a',
start(st){const F='⚀⚁⚂⚃⚄⚅';return quiz(st,{total:10,label:'ROLL',title:'Lucky roller!',text:'You can count on those dice.',
 gen(){const n=G()<2?2:3,v=Array.from({length:n},()=>rnd(1,6));const ops=[['What is the sum?',x=>x.reduce((p,c)=>p+c,0)]];if(G()>=1)ops.push(['What is the product?',x=>x.reduce((p,c)=>p*c,1)],['Biggest minus smallest?',x=>Math.max(...x)-Math.min(...x)]);const[q,f]=pick(ops),ans=f(v);
  const html='<div class="dice">'+v.map(()=>'<div class="cube">'+[1,2,3,4,5,6].map(i=>`<i class="f${i}">${pip(i)}</i>`).join('')+'</div>').join('')+'</div>';
  return{q,ans,opts:opts4(ans),vis:html,show(el){sfx.roll();const R={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],2:[-90,0],5:[90,0]};el.querySelectorAll('.cube').forEach((c,i)=>{const[rx,ry]=R[v[i]];c.style.transform=`rotateX(${rx+720}deg) rotateY(${ry+720}deg)`})}}}})}});
/* Angle Master */
