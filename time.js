// Blank back cover until the final print is supplied.
const backing=canvas(),nav=document.querySelector('nav');
{
 const p=backing.getContext('2d');p.fillStyle='#d9d9d9';p.fillRect(0,0,W,H);
}
let quickTurn=false,travelling=false,goal=null,restoreDate=false,hideTimer,touchY;
function reveal(){
 nav.classList.add('visible');clearTimeout(hideTimer);
 hideTimer=setTimeout(()=>nav.classList.remove('visible'),3800)
}
window.addEventListener('touchstart',e=>{touchY=e.touches[0].clientY},{passive:true});
window.addEventListener('touchmove',e=>{
 if(touchY-e.touches[0].clientY>20)reveal()
},{passive:true});
window.addEventListener('wheel',e=>{if(e.deltaY>0)reveal()},{passive:true});
nav.addEventListener('touchstart',reveal,{passive:true});
nav.addEventListener('click',e=>{if(e.target.closest('button')){reveal();e.target.closest('button').blur()}});
function calendarDate(d=new Date()){
 return d.getFullYear()<2027?[0,0]:d.getFullYear()>2027?[12,0]:[d.getMonth(),d.getDate()-1]
}
function past(){
 const from=travelling?goal:day;
 navigate(Math.max(0,from-1))
}
$('back').onclick=past;
$('today').onclick=()=>navigate(calendarDate()[0],true);
$('end').onclick=()=>navigate(12);
function navigate(target,today=false){
 if(!front)return;
 goal=target;restoreDate=today;
 if(travelling)return;
 if(fall)completeTurn();
 travelling=true;audioReady();clearTimeout(turnTimeout);cancelAnimationFrame(raf);raf=0;
 grab=sticker=null;drag=false;scratch.pause();queued=false;
 travel()
}
function travel(){
 if(goal===day){
  travelling=false;
  if(restoreDate){
   const [m,n]=calendarDate();
   for(let j=0;j<12;j++)progress[j]=j<m?days(j):j===m?n:0;
   november.sync(progress[10])
  }
  page(day);goal=null;return
 }
 const reverse=day>goal,dest=day+(reverse?-1:1),moving=Math.min(day,dest);
 const duration=Math.abs(day-goal)>1||restoreDate?335:reverse?1150:800;
 quickTurn=duration<500;
 front=paper(moving);$('next').getContext('2d').drawImage(paper(moving+1),0,0);
 side=moving%2?1:-1;tx=ty=0;fall=.001;noise(.36,.21,reverse?880:1600);
 const startTime=performance.now();
 function step(t){
  const u=clamp((t-startTime)/duration),v=reverse?1-u:u;
  lift=clamp(v*4);x=side*95*sin(v*Math.PI);y=145*lift;
  fall=.001+v*(.83+Math.max(0,innerHeight/box.height-2)*.24);
  draw();
  if(u<1)requestAnimationFrame(step);
  else{day=dest;travel()}
 }
 requestAnimationFrame(step)
}
studio.src='original-silver.webp';
