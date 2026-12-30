const december=(()=>{
 const points=[[1456,1943],[1319,1879],[1191,1854],[1073,1795],[911,1773],[927,1620],[1084,1565],[1239,1514],[1434,1516],[1358,1365],[1159,1335],[985,1427],[806,1526],[700,1389],[757,1234],[934,1286],[1076,1223],[1127,998],[1021,870],[890,766],[731,718],[569,733],[367,832],[309,694],[419,579],[576,566],[713,469],[686,310],[562,185],[386,196],[246,282]];
 const base=canvas(),winds=Array.from({length:4},(_,i)=>effect('wind'+(i+1)+'.mp3',1.48));
 let last=-1,bag=[];
 function gust(){
  if(!bag.length){
   bag=winds.map((_,i)=>i);
   for(let i=bag.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]
   }
   if(bag[bag.length-1]===last)bag.reverse()
  }
  last=bag.pop();winds[last].play()
 }
 let marks=[];
 // Derive a shallow bevel from the printed silhouettes, only inside the ink.
 function stamp(src,x,y){
  const c=canvas(124,124),g=c.getContext('2d'),im=src.getImageData(x-62,y-62,124,124),d=im.data;
  const a=Float32Array.from({length:124*124},(_,i)=>clamp((109-d[i*4])/65));
  const seen=new Set();
  for(let i=0;i<a.length;i++){
   if(!a[i]||seen.has(i))continue;
   const region=[i];seen.add(i);
   for(const j of region)for(const k of [j-1,j+1,j-124,j+124]){
    if(a[k]&&!seen.has(k)){region.push(k);seen.add(k)}
   }
   if(region.length<65)for(const k of region)a[k]=0
  }
  for(let i=0;i<a.length;i++){
   const h=i%124*.41+Math.floor(i/124)-78;
   const v=31+22*exp(-(h*h)/110)+60*(1-(a[i-249]||0))-17*(1-(a[i+249]||0));
   d.set([v,v,v+2,255*a[i]],i*4)
  }
  g.putImageData(im,0,0);return c
 }
 async function load(){
  const [clean,proof]=await Promise.all(['snow.webp','dates.webp'].map(async url=>{
   const im=new Image();im.src=url;await im.decode();return im
  }));
  const src=canvas(1536,2048).getContext('2d',{willReadFrequently:true});
  src.drawImage(proof,0,0);marks=points.map(([x,y])=>stamp(src,x,y));
  const p=base.getContext('2d');p.imageSmoothingQuality='high';p.drawImage(clean,0,0,W,H);
  p.fillStyle='#fff';p.textAlign='center';p.font='24px Georgia,serif';p.fillText('December',W*.519,H*.972);
  prints[11]=base;
  if(front&&!travelling&&day===10)$('next').getContext('2d').drawImage(paper(11),0,0);
  if(front&&!travelling&&day===11&&!fall){front=paper(11);draw()}
 }
 function sheet(c){
  const p=c.getContext('2d');
  p.drawImage(base,0,0);p.scale(W/1536,H/2048);p.imageSmoothingQuality='high';
  for(let i=progress[11];i<marks.length;i++){
   const [x,y]=points[i];p.drawImage(marks[i],x-62,y-62)
  }
  return c
 }
 function near(X,Y,i){
  const dist=([x,y])=>Math.hypot(X-x*W/1536,Y-y*H/2048);
  return !!marks[i]&&dist(points[i])<=Math.max(36,21*W/box.width)&&!points.slice(i+1).some(q=>dist(q)<dist(points[i]))
 }
 function click(){
  if(!marks.length)return;
  sticker={wind:true,i:progress[11]++,t:0};front=paper(11);info();gust();start()
 }
 function fly(p,{i,t}){
  const [x,y]=points[i],u=clamp(t/1.12),wave=sin(u*Math.PI);
  // Travel across the wall until even the trailing corner has cleared the viewport.
  const right=i%7===4||x<560,dir=right?1:-1;
  const run=(right?innerWidth-box.x:box.x)*1536/box.width+(right?-x:x)+160;
  const dx=dir*(run*u**1.68+wave*68*sin(10*u+i));
  const dy=-(y+box.y*2048/box.height+160)*u**1.42+wave*68*sin(11*u+i*.4);
  p.save();p.scale(W/1536,H/2048);
  p.translate(x+dx,y+dy);p.rotate(dir*(1.32*u+.35*sin(12*u)*wave));
  p.drawImage(marks[i],-62,-62);p.restore()
 }
 return {load,sheet,near,click,fly,mute:()=>winds.forEach(w=>w.mute())}
})();
