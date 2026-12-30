const novemberDemo=new URLSearchParams(location.search).get('preview')==='november';
const november=(()=>{
 const ring=new Image(),poster=new Image(),glyphs=[],base=canvas(),jumps=[];
 const xy=[[872,372],[946,404],[1018,454],[1086,526],[1138,588],[1180,668],[1214,748],[1238,838],[1256,928],[1262,1038],[1246,1172],[1210,1300],[1156,1424],[1074,1538],[980,1628],[862,1682],[728,1696],[604,1664],[494,1596],[402,1496],[334,1370],[288,1240],[260,1096],[262,948],[288,804],[336,670],[408,542],[504,446],[626,376],[768,352]];
 const cx=759,cy=1024,rx=502,ry=672,arc=[0],N=2048,widths=[],offsets=[];
 
 const angle=(x,y)=>Math.atan2((x-cx)/rx,(cy-y)/ry);
 const tangent=a=>Math.atan2(ry*sin(a),rx*cos(a));
 for(let k=1;k<=N;k++){let a=tau*(k-.5)/N;arc.push(arc[k-1]+(tau/N)*Math.hypot(rx*cos(a),ry*sin(a)))}
 function point(u){
  const length=(u-Math.floor(u))*arc[N];let low=0,high=N;
  while(high-low>1){let mid=(low+high)>>1;if(arc[mid]<=length)low=mid;else high=mid}
  const a=tau*(low+(length-arc[low])/(arc[high]-arc[low]))/N;
  return [cx+rx*sin(a),cy-ry*cos(a),tangent(a)]
 }
 // Assign whole connected ink strokes to dates, preserving the original lettering.
 function separate(){
  const source=canvas(1518,2048),p=source.getContext('2d',{willReadFrequently:true});
  p.drawImage(poster,0,0,1518,2048);
  const data=p.getImageData(0,0,1518,2048).data,seen=new Uint8Array(data.length/4);
  const letters=xy.map(()=>p.createImageData(186,186));
  for(let y=280;y<1790;y++)for(let x=180;x<1340;x++){
   let start=y*1518+x;
   if(seen[start]||data[start*4+1]>209||Math.abs(Math.hypot((x-cx)/rx,(y-cy)/ry)-1)>.14)continue;
   let queue=[start],sx=0,sy=0;seen[start]=1;
   for(let j=0;j<queue.length;j++){
    const q=queue[j];sx+=q%1518;sy+=Math.floor(q/1518);
    for(let d of [-1518,1518,-1,1])if(!seen[q+d]&&data[(q+d)*4+1]<210){seen[q+d]=1;queue.push(q+d)}
   }
   if(queue.length<8||queue.length>4500)continue;
   sx/=queue.length;sy/=queue.length;
   let id=0,best=1e6;
   xy.forEach(([a,b],i)=>{let r=Math.hypot(a-sx,b-sy);if(r<best){best=r;id=i}});
   if(best>65)continue;
   for(let q of queue){
    let u=q%1518-xy[id][0]+93,v=Math.floor(q/1518)-xy[id][1]+93;
    if(u<0||u>=186||v<0||v>=186)continue;
    letters[id].data.set([79,81,69,255*clamp((237-data[4*q+1])/155)],4*(v*186+u))
   }
  }
  for(const letter of letters){let g=canvas(186,186);g.getContext('2d').putImageData(letter,0,0);glyphs.push(g)}
  const b=base.getContext('2d');b.fillStyle='#ededec';b.fillRect(0,0,W,H);
  b.drawImage(source,660,1850,180,120,660*W/1518,1850*H/2048,180*W/1518,120*H/2048);
  letters.forEach(({data},i)=>{
   const a=tangent(angle(...xy[i]));let lo=100,hi=-100;
   for(let q=0;q<186*186;q++)if(data[4*q+3]>90){
    const u=(q%186-93)*cos(a)+(Math.floor(q/186)-93)*sin(a);
    lo=Math.min(lo,u);hi=Math.max(hi,u)
   }
   widths.push(hi-lo+1);offsets.push((hi+lo)/2)
  });
  sync(progress[10]);
  const paper=b.getImageData(0,0,W,H);
  for(let i=0;i<paper.data.length;i+=4){let n=(Math.random()-.5)*7;for(let j=0;j<3;j++)paper.data[i+j]+=n}
  b.putImageData(paper,0,0)
 }
 let ready=false,change=null,clock=0,request=0,finish=Infinity,known=-1;
 const positions=[],placements=[];
 // Measure both arc length and ink widths in artwork pixels.
 function targets(first){
  const n=30-first,w=widths.slice(first);
  const gap=(arc[N]-w.reduce((a,b)=>a+b,0))/n;
  let u=0;
  return w.map((v,j)=>{
   if(j)u+=((v+w[j-1])/2+gap)/arc[N];
   return u
  })
 }
 function sync(first){
  known=first;change=null;jumps.length=0;finish=first===30?-Infinity:Infinity;
  targets(first).forEach((u,j)=>{positions[first+j]=u;placements[first+j]=point(u)})
 }
 function layout(t){
  if(!change)return;
  const f=clamp((t-change.time)/1100),e=f*f*f*(10-15*f+6*f*f);
  for(const [i,from,to] of change.moves){
   const u=from+e*(to-from);placements[i]=point(u);positions[i]=u
  }
  if(f>=1)change=null
 }
 function glyph(p,i,x,y,a,z=1){
  p.save();p.translate(x,y);p.rotate(a);p.scale(z,z);p.translate(-offsets[i],0);
  p.rotate(-tangent(angle(...xy[i])));p.drawImage(glyphs[i],-93,-93);p.restore()
 }
 // The outer ear tip on goat.png, relative to the ring's pivot.
 const ear=Math.atan2(1225-910,834-325);
 let turn={time:performance.now(),from:-ear,to:-ear,duration:1,speed:0};
 function hand(t){
  const u=clamp((t-turn.time)/turn.duration);
  return turn.from+(turn.to-turn.from)*u*u*(3-2*u)
   +turn.duration*turn.speed*u*(1-u)*(1-u)
 }
 function aim(t,target){
  const from=hand(t),speed=Math.max(0,from-hand(t-1));
  const [X,Y]=point(target);
  const delta=Math.atan2(X-cx,cy-Y)-ear-from;
  const sweep=tau+Math.atan2(sin(delta),cos(delta));
  const duration=4070*Math.sqrt(sweep/tau);
  turn={time:t,from,to:from+sweep,duration,speed:Math.min(speed,2.7*sweep/duration)}
 }
 // Inharmonic metal partials with a slow attack and softly beating decay.
 const voices=new Set();
 function mute(){for(const voice of voices)voice.gain.setTargetAtTime(0,ac.currentTime,.045)}
 function chime(){
  if(!enabled||!ac)return;
  const now=ac.currentTime,bus=ac.createGain();bus.connect(ac.destination);
  const source=ac.createGain();source.connect(bus);
  // Progressively darker reflections, all upstream of the mute control.
  for(const [seconds,level,cutoff] of [[.36,.38,2100],[.73,.23,1450],[1.13,.14,980],[1.58,.08,740],[2.09,.045,540]]){
   const delay=ac.createDelay(3),filter=ac.createBiquadFilter(),gain=ac.createGain();
   delay.delayTime.value=seconds;filter.type='lowpass';filter.frequency.value=cutoff;
   gain.gain.value=level;
   source.connect(delay);delay.connect(filter);filter.connect(gain);gain.connect(bus)
  }
  for(const old of voices)old.gain.setTargetAtTime(0,now,.45);
  voices.add(bus);
  for(const [hz,level,end] of [[221,.073,4.6],[222.1,.035,4.35],[536,.024,3.8],[539,.014,3.45],[963,.009,2.4],[1513,.004,1.35]]){
   const tone=ac.createOscillator(),env=ac.createGain();
   tone.frequency.value=hz;
   env.gain.setValueAtTime(0,now);env.gain.linearRampToValueAtTime(level,now+.025+18/hz);
   env.gain.exponentialRampToValueAtTime(.00001,now+end);
   tone.connect(env);env.connect(source);tone.start(now);tone.stop(now+end);
   if(hz===221)tone.onended=()=>setTimeout(()=>{voices.delete(bus);source.disconnect();bus.disconnect()},2200)
  }
 }
 function paint(c,t){
  const p=c.getContext('2d');
  p.drawImage(base,0,0);p.save();p.scale(W/1518,H/2048);
  if(known!==progress[10])sync(progress[10]);
  layout(t);
  for(let i=known;i<30;i++)glyph(p,i,...placements[i]);
  const bite=clamp((t-finish)/3200),step=Math.floor(bite*26)/26;
  p.translate(cx,cy+6*sin(t*.00115)*(1-bite));
  p.rotate(bite?endAngle*(1-step):hand(t));
  p.scale(.59,.59);
  p.translate(-910-150*step,-834+242*step);
  if(!bite)p.drawImage(ring,440,280,930,1110,440,280,930,1110);
  else feast(p,step);
  p.restore()
 }
 let endAngle=0;
 // Follow the braided strand from neck to mouth. Feed progressively shorter
 // lengths through the original silhouette in discrete stop-motion exposures.
 const braid=[[802,577],[724,614],[654,674],[586,744],[540,820],[520,908],[531,990],[570,1070],[627,1149],[704,1221],[784,1273],[870,1307],[956,1325],[1040,1303],[1124,1254],[1180,1186],[1217,1106],[1245,1021],[1254,940],[1240,876],[1226,812]];
 function feast(p,k){
  const chew=k===1?0:sin(k*26*2.35);
  p.translate(1110,646);p.rotate(.032*chew);p.translate(-1110,-646);
  const n=braid.length-1;
  for(let i=0;i<n&&k<.99;i++){
   const [x,y]=braid[i],[X,Y]=braid[i+1],a=Math.atan2(Y-y,X-x);
   const length=Math.hypot(X-x,Y-y),u=i/n;
   const dest=([x,y],u)=>[x*(1-k)+(799+427*u)*k,y*(1-k)+(577+235*u+130*sin(Math.PI*u))*k];
   const [l,h]=dest(braid[i],u),[r,b]=dest(braid[i+1],u+1/n);
   p.save();p.translate(l,h);p.rotate(Math.atan2(b-h,r-l));
   p.scale(Math.hypot(r-l,b-h)/length,1-k*.42);
   p.beginPath();p.rect(-10,-52,length+20,104);p.clip();
   p.rotate(-a);p.translate(-x,-y);
   p.drawImage(ring,440,525,850,870,440,525,850,870);p.restore()
  }
  p.save();p.clip(new Path2D('M770 501 L765 290 H1360 V835 L1257 848 L1212 817 L1170 887 L1050 895 L1060 782 L984 700 L814 665 Q775 610 770 501Z'));
  p.drawImage(ring,740,290,620,620,740,290,620,620);p.restore()
 }
 function flyingDates(p,t){
  p.save();p.scale(W/1518,H/2048);p.beginPath();p.rect(0,0,1518,2048);p.clip();
  for(let j=jumps.length-1;j>=0;j--){
   const q=jumps[j],f=(t-q.time)/1700;
   if(f>=1){jumps.splice(j,1);continue}
   const [x,y,a]=q.start,u=clamp(f),k=u*u*(3-2*u),r=Math.atan2(y-cy,x-cx);
   const length=190*(1-Math.pow(1-u,2)),drift=r+.52*k;
   p.save();p.globalAlpha=(1-k)**1.35;
   glyph(p,q.i,x+length*cos(drift),y+length*sin(drift),a+.38*k,1-.16*k);p.restore()
  }
  p.restore()
 }
 function jump(){
  if(!ready||progress[10]>=30)return;
  const t=performance.now();layout(t);
  const i=progress[10]++,n=30-i,start=placements[i].slice();
  jumps.push({time:t,i,start});
  known=i+1;
  const moves=targets(known).map((u,j)=>[known+j,positions[known+j],u]);
  change={time:t,moves};aim(t,moves[0]?.[2]??0);
  if(n===1){
   finish=t+turn.duration;
   const a=hand(finish);endAngle=Math.atan2(sin(a),cos(a))
  }
  info();audioReady();chime()
 }
 function tick(t){
  request=0;
  if(day!==10||!front||!ready)return;
  if(!fall&&!drag&&!lift&&t-clock>15){clock=t;paint(front,t);draw()}
  request=requestAnimationFrame(tick)
 }
 function activate(){
  if(request)cancelAnimationFrame(request);
  request=0;jumps.length=0;
  if(day===10&&ready)request=requestAnimationFrame(tick)
 }
 async function load(){
  poster.src='november-final.png';ring.src='goat.png';await Promise.all([poster.decode(),ring.decode()]);
  separate();ready=true;prints[10]=base;
  if(day===9&&front&&!travelling)$('next').getContext('2d').drawImage(paper(10),0,0);
  if(day===10&&front&&!travelling){front=paper(10);draw();activate()}
 }
 function sheet(c){if(ready)paint(c,performance.now());else{const p=c.getContext('2d');p.fillStyle='#ededec';p.fillRect(0,0,W,H)}return c}
 return {sync,chime,mute,sheet,activate,load,jump,flyingDates}
})();
