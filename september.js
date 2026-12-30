const september=(()=>{
 const vase=new Image(),base=canvas(),ink=canvas(240,240);
 const cx=832,cy=452,s=H/2048,origin=W/2-831*s;
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const lip=[885,893,900,907,913,919,923,925,927,928,928,928,928,926,925,923,920,916,913,909,906,902,899,895,891];
 let ready=false,lastNumber=0;
 async function load(){
  vase.src='vase.webp';
  await vase.decode();
  const p=base.getContext('2d');p.imageSmoothingQuality='high';
  p.drawImage(vase,origin,0,1662*s,H);
  ready=true;prints[8]=base;
  if(!travelling&&front&&day===7)$('next').getContext('2d').drawImage(paper(8),0,0);
  if(!travelling&&front&&day===8&&!fall){front=paper(8);draw()}
 }
 // Monoline numerals, matching the weight and angled flag of the supplied 1.
 const digits=[
 'M0 -44 C-35 -44 -35 44 0 44 C35 44 35 -44 0 -44Z',
 'M-17 -31 L5 -41 V44',
 'M-24 -22 C-24 -49 22 -53 23 -24 C24 -5 0 12 -23 38 L-23 43 H25',
 'M-23 -29 C-16 -51 22 -48 22 -24 Q22 -4 0 -3 H-4 M0 -3 C36 -3 32 44 0 44 Q-20 44 -25 26',
 'M15 44 V-43 H10 L-28 15 H28',
 'M21 -43 H-18 L-22 -4 C-3 -18 25 -10 25 16 C25 49 -15 53 -24 30',
 'M22 -31 C11 -53 -26 -51 -26 6 C-26 56 24 54 24 17 C24 -15 -19 -15 -25 12',
 'M-25 -43 H25 V-39 Q-1 0 -10 44',
 'M0 -2 C-28 -2 -32 44 0 44 C32 44 28 -2 0 -2 C-30 -2 -30 -44 0 -44 C30 -44 30 -2 0 -2Z',
 'M-22 31 C-11 53 26 51 26 -6 C26 -56 -24 -54 -24 -17 C-24 15 19 15 25 -12'
 ].map(d=>new Path2D(d));
 function numeral(n){
  if(lastNumber===n)return ink;
  const g=ink.getContext('2d');g.clearRect(0,0,240,240);g.save();g.translate(120,120);
  g.fillStyle='#1b191a';
  if(n===1)g.fill(new Path2D('M-29 -38 L11 -52 H13 V53 H-6 V-28 L-29 -19Z'));
  else{
   g.strokeStyle='#1b191a';g.lineWidth=17.5;g.lineJoin='round';g.lineCap='square';
   const chars=String(n);
   chars.split('').forEach((ch,j)=>{
    g.save();g.translate((j-(chars.length-1)/2)*79,0);
    if(ch==='1')g.fill(new Path2D('M-29 -38 L11 -52 H13 V53 H-6 V-28 L-29 -19Z'));
    else g.stroke(digits[+ch]);
    g.restore()
   })
  }
  g.restore();lastNumber=n;return ink
 }
 function disc(p,n,y=cy){
  p.save();p.translate(cx,y);p.beginPath();p.arc(0,0,118,0,Math.PI*2);
  p.fillStyle='#8c8c8c';p.fill();
  p.drawImage(numeral(n),-120,-120);p.restore()
 }
 // Each contour runs from the anchored top through the neck to the belly.
 // After separation the tip retracts into the same outline.
 function profile(t){
  const pull=smooth(t/.32),free=Math.max(0,t-.32),release=smooth(free/.085);
  const y=cy+109*(t<.32?(t/.32)**2:1)+680*free+1740*free*free;
  const bounce=sin(free*39)*exp(-free*9)*release;
  const r=118-24*pull+10*bounce,b=118-20*pull-9*bounce;
  const neck=pull*(1-release),top=y-b+neck*(334-y+b);
  return {y,r,b,top,neck}
 }
 function pour(p,n,t){
  const {y,r,b,top,neck}=profile(t);
  const blend=(a,z)=>a+(z-a)*neck;
  // Split a circular quadrant into two cubic arcs, then draw the neck inward.
  const a=blend(.265*r,30),h=blend(.52*r,4),j=blend(.707*r,4);
  const v=blend(y-.707*b,top+41),q=blend(y-.895*b,top+14);
  const l=blend(.895*r,4),w=blend(y-.52*b,top+88),z=blend(y-.265*b,y-67);
  p.save();p.beginPath();p.moveTo(620,0);p.lineTo(620,850);
  lip.forEach((v,i)=>p.lineTo(710+10*i,v));p.lineTo(1040,850);p.lineTo(1040,0);p.closePath();p.clip();
  p.translate(cx,0);p.beginPath();p.moveTo(0,top);
  p.bezierCurveTo(a,top,h,q,j,v);p.bezierCurveTo(l,w,r,z,r,y);
  p.bezierCurveTo(r,y+.552*b,.552*r,y+b,0,y+b);
  p.bezierCurveTo(-.552*r,y+b,-r,y+.552*b,-r,y);
  p.bezierCurveTo(-r,z,-l,w,-j,v);p.bezierCurveTo(-h,q,-a,top,0,top);
  p.closePath();p.fillStyle='#8c8c8c';p.fill();p.clip();
  const sink=smooth(t/.31);
  if(sink<1){
   p.globalAlpha=1-smooth((t-.05)/.25);
   p.translate(0,y+sink*24);p.scale(1-.8*sink,1+.28*sink);
   p.drawImage(numeral(n),-120,-120)
  }
  p.restore()
 }
 // Keep the ceramic recording as the dry layer. As the air space shrinks,
 // its resonance rises and dies away faster. The water impact comes forward.
 function impact(dry,level,surface){
  const rate=dry.sampleRate,wet=Math.sqrt(level),air=1-level;
  const duration=Math.min(dry.duration,2.4-1.82*level);
  const out=ac.createBuffer(dry.numberOfChannels,Math.floor(rate*duration),rate);
  const frequency=218/Math.sqrt(1-.88*level);
  const tau=.055+.19*air, speed=.91+.24*level;
  const bubble=(t,f,rise,life)=>t<=0?0:
   sin(2*Math.PI*speed*(f*t+rise*(t-.032*(1-exp(-t/.032)))))*(1-exp(-t/.003))*exp(-t/life);
  const body=new Float32Array(out.length);
  for(let i=0;i<Math.min(out.length,rate*1.6);i++){
   const t=i/rate;
   let v=.094*(1-.69*level)*sin(2*Math.PI*frequency*t)*exp(-t/tau)*(1-exp(-t/.008));
   if(t<.42)v+=(surface ? .32 : 1)*wet*(.21*bubble(t-.007,286,404,.043)+.095*bubble(t-.048,598,346,.024)
      +.042*bubble(t-.084,857,327,.015));
   body[i]=v
  }
  for(let ch=0;ch<dry.numberOfChannels;ch++){
   const src=dry.getChannelData(ch),dst=out.getChannelData(ch);
   const delay=Math.round(rate*(.009+.022*air+.001*ch));
   // As the surface approaches the lip the splash arrives earlier,
   // loses less treble and leaves more of the returning ripple audible.
   const water=surface?.getChannelData(ch%surface.numberOfChannels);
   const onset=.012+.038*air;
   const pace=.87+.21*level;
   const cutoff=1-exp(-2*Math.PI*(1700+5900*wet)/rate);
   let filtered=0;
   for(let i=0;i<dst.length;i++){
    const t=i/rate;
    let v=body[i]+(i>=delay?body[i-delay]*.16*air:0);
    let splash=0;
    if(water&&t>=onset){
     const pos=(t-onset)*pace*rate,j=Math.floor(pos);
     if(j+1<water.length){
      const sample=water[j]+(water[j+1]-water[j])*(pos-j);
      filtered+=cutoff*(sample-filtered);
      const rebound=smooth((t-onset-.07)/.07);
      splash=filtered*(.31+.93*wet)*(.78+.18*level+rebound*(.05+.47*level))
     }
    }
    const ceramic=src[i]*(.94-.76*level)*exp(-t*level*6);
    dst[i]=((v+ceramic)*(.8+.84*level)+splash)*clamp((dst.length-i)/(rate*.05))
   }
  }
  return out
 }
 const {play:plop,mute}=effect('ceramic.mp3',.63,impact,'surface.mp3');

 function advance(anim){
  const {y,b}=profile(anim.t);
  if(!anim.sounded&&y+b>=930+112*(1-anim.i/29)){anim.sounded=true;plop(anim.i/29)}
 }
 function paint(p,anim){
  if(!ready){p.fillStyle='#0d0d0d';p.fillRect(0,0,W,H);return}
  p.save();p.beginPath();p.rect(-.85,-.85,W+1.7,H+1.7);p.clip();
  p.drawImage(base,-.85,-.85,W+1.7,H+1.7);p.translate(origin,0);p.scale(s,s);
  const n=progress[8]+1;
  if(!anim){if(n<=30)disc(p,n)}
  else if(anim.t<.76)pour(p,n-1,anim.t);
  else if(n<=30){
   const u=clamp((anim.t-.76)/.62),settle=Math.max(0,anim.t-1.38);
   disc(p,n,-149+(cy+149)*u*u+19*sin(settle*21)*exp(-settle*12))
  }
  p.restore()
 }
 function sheet(c,anim){paint(c.getContext('2d'),anim);return c}
 function click(){
  if(!ready)return;
  audioReady();sticker={drop:true,t:0,i:progress[8]++};info();start()
 }
 function near(X,Y){return ready&&Math.hypot(X-origin-cx*s,Y-cy*s)<=Math.max(119*s,21*W/box.width)}
 return {paint,advance,mute,sheet,click,near,load}
})();
