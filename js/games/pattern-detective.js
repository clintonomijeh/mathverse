/* Pattern Detective game registration and its adjacent original helper code. */
GAMES.push({id:'pat',name:'Pattern Detective',icon:'🔍',desc:'Crack the sequence and find the missing number.',c1:'#3ddbd9',c2:'#0b6e99',
start(st){return quiz(st,{total:10,label:'CASE',title:'Case closed!',text:'You cracked every pattern.',
 gen(){const g=G(),k=rnd(0,[1,3,5,6][g]);let s=[];const a=rnd(1,12),d=rnd(2,9);
  if(k===0)for(let i=0;i<6;i++)s.push(a+d*i);else if(k===1){const r=pick([2,3]);for(let i=0;i<6;i++)s.push(Math.max(1,a%4+1)*r**i)}else if(k===2)for(let i=1;i<=6;i++)s.push((i+a%4)**2);
  else if(k===3){let x=rnd(1,4),y=rnd(2,6);for(let i=0;i<6;i++){s.push(x);[x,y]=[y,x+y]}}else if(k===4)for(let i=1;i<=6;i++)s.push(i*(i+1)/2+a);
  else if(k===5){let v=a;for(let i=0;i<6;i++){s.push(v);v+=i%2?-rnd(1,3)*0-2:d}}else for(let i=1;i<=6;i++)s.push(i**3);
  const h=rnd(3,5),ans=s[h];return{q:'What is the missing number?',ans,opts:opts4(ans,[-2,-1,1,2,3,-3,5,-5,10]),vis:s.map((v,i)=>`<div class="pt ${i===h?'qm':''}">${i===h?'?':v}</div>`).join('')}}})}});
/* Dice Math 3D */
