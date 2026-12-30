const $=id=>document.getElementById(id), ctx=$('sheet').getContext('2d',{willReadFrequently:true}), hit=$('hit'), photo=new Image(), W=770,H=1046;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(v,b)),{sin,cos,exp,abs}=Math;
function resize(){
 box=hit.getBoundingClientRect();ratio=Math.min(devicePixelRatio,3);
 const canvas=ctx.canvas, rect=canvas.getBoundingClientRect();
 canvas.width=Math.round(rect.width*ratio);canvas.height=Math.round(rect.height*ratio);
 const sx=canvas.width/rect.width,sy=canvas.height/rect.height;
 ctx.setTransform(box.width/W*sx,0,0,box.height/H*sy,(box.x-rect.x)*sx,(box.y-rect.y)*sy);
 wall();if(front)draw()
}
function noise(duration,volume,freq){
 if(day===8||!enabled||!ac)return;
 let b=ac.createBuffer(1,Math.floor(ac.sampleRate*duration),ac.sampleRate),a=b.getChannelData(0),k=1;
 for(let i=0;i<a.length;i++){if(!(i%290))k=Math.random();a[i]=(Math.random()-.5)*k*volume*sin(Math.PI*i/a.length)}
 let s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=b;f.type='bandpass';f.frequency.value=freq;s.connect(f);f.connect(ac.destination);s.start()
}
$('sound').onclick=()=>{ac??=new AudioContext();ac.resume();enabled=!enabled;if(!enabled){scratch.pause();november.mute();september.mute();december.mute()}$('sound').setAttribute('aria-pressed',enabled);if(day===10)november.chime();else noise(.14,.22,1800)};
function start(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
let day=0,front,box,ratio,grab=null,fall=0,side=1,x=0,y=0,tx=0,ty=0,lift=0,last=0,raf=0,ac,enabled=true,sticker=null,drag=false,hover=false;
const progress=Array(12).fill(0),months='January February March April May June July August September October November December'.split(' ');
const days=m=>new Date(2027,m+1,0).getDate(),canvas=(w=W,h=H)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
// Each crop is a complete date, including its original surface shading and perspective.
const januaryCuts=[
 [622,1188,51,96],[649,1349,77,110],[665,1520,61,98],[909,1637,61,97],
 [336,1300,58,99],[762,1215,62,96],[951,1217,74,101],[958,1451,57,95],[462,1196,63,93],
 [524,559,124,109],[177,844,103,114],[392,704,128,117],[631,690,122,102],[630,451,111,101],
 [333,421,124,123],[196,657,121,122],[270,1020,110,101],[437,931,117,119],[499,340,120,91],
 [915,935,127,110],[1223,1024,112,86],[1238,661,121,93],[1257,848,120,101],[628,836,140,112],
 [810,416,131,117],[1128,1359,104,96],[1078,404,115,136],[853,777,126,113],[792,591,129,93],
 [936,307,134,83],[660,1711,119,92]
]
const jan=januaryCuts.map(([x,y,w,h])=>[(x+w/2)*W/1536,(y+h/2)*H/2048,0])
const decals=new Image(),janPieces=[]
decals.src='jan-stickers.webp'
const art=canvas(),prints=[],inks=[],plates=[];
const makePath=(n,fn)=>{
 const path=[],lengths=[0];
 for(let k=0;k<=600;k++){
 let a=fn(k/600),b=path[k-1];path.push(a);
 if(k)lengths.push(lengths[k-1]+Math.hypot(a[0]-b[0],a[1]-b[1]))
 }
 return Array.from({length:n},(_,i)=>path[lengths.findIndex(l=>l>=i/(n-1)*lengths[600])])
}
const tau=Math.PI*2;
const designs=[jan,
 makePath(28,t=>[391+313*sin(t*tau*27/28),525-442*cos(t*tau*27/28),0]),
 makePath(days(2),t=>{const angle=t*tau*(days(2)-1)/days(2);return [385+326*sin(angle),515-374*cos(angle),angle*180/Math.PI]}),
 null,
 [...makePath(11,t=>[63+637*t,118+64*sin(t*4.8),22*cos(t*4.8)]),...makePath(9,t=>[695+20*sin(5*t),182+554*t,0]),...makePath(11,t=>[702-636*t,860+90*sin(5*t),-31*cos(t*5)])],
 Array.from({length:30},(_,i)=>[64+(i%6)*128,67+Math.floor(i/6)*211+(i%6)*11,0]),
 Array.from({length:31},(_,i)=>[64+(i%8)*(i>23?107:92),55+Math.floor(i/8)*256,0]),
 makePath(31,t=>[65+640*t+46*sin(t*6*Math.PI),520-440*cos(t*3*Math.PI),0]),
 [...makePath(15,t=>[78+23*sin(6*t),54+922*t,0]),...makePath(15,t=>[692+23*sin(6*t),976-922*t,0])],
 makePath(31,t=>[388+315*sin(6.7*t-1.2)*(1-.36*t),528-465*cos(6.7*t-1.2)*(1-.25*t),0]),
 [...makePath(15,t=>[80+175*t,52+931*t,-10]),...makePath(15,t=>[690-175*t,52+931*t,10])],
 makePath(31,t=>[386+315*sin(2*tau*t-.85),60+925*t,0])
];
const aprilPositions=[[250,310],[426,316],[632,298],[854,332],[1058,326],[1248,312],[352,546],[608,536],[864,524],[1076,510],[1248,522],[346,786],[810,688],[1088,754],[1348,792],[436,992],[602,1032],[914,978],[1124,958],[1318,1026],[366,1216],[562,1258],[1076,1234],[450,1464],[864,1540],[1194,1452],[262,1610],[518,1658],[902,1680],[1184,1762]];
designs[3]=aprilPositions.map(([x,y])=>[x*W/1536,y*H/2048,0]);
const scratch=new Audio('soft-pen.wav');scratch.preload='auto';
const aprilDemo=location.hash==='#april'||['april','finale'].includes(new URLSearchParams(location.search).get('preview'));
const marks=[
 "M-53 40 Q-12 8 58 -45",
 "M-54 21 C-29 -48 60 -61 37 -9 C17 39 -62 52 -37 2 C-22 -28 42 -35 58 -19 Q22 14 -34 39",
 "M-39 -46 Q6 -2 41 50|M-47 41 Q-8 9 44 -39",
 "M-50.4 -6.6L-50.8 -11.3L-50.9 -15.9L-50.5 -20.3L-49.7 -24.6L-48.4 -28.9L-46.7 -33.0L-44.5 -37.0L-41.8 -41.0L-38.9 -44.7L-35.7 -48.3L-32.3 -51.6L-28.9 -54.5L-25.5 -57.0L-22.2 -59.1L-19.0 -60.6L-15.9 -61.6L-13.0 -62.1L-10.1 -62.2L-7.4 -61.9L-4.6 -61.4L-1.9 -60.7L1.0 -60.0L3.9 -59.3L6.9 -58.5L10.0 -57.8L13.1 -57.0L16.3 -56.2L19.4 -55.1L22.5 -53.8L25.4 -52.2L28.1 -50.2L30.7 -47.7L33.1 -44.9L35.3 -41.8L37.3 -38.3L39.2 -34.6L41.0 -30.7L42.6 -26.8L44.2 -22.7L45.6 -18.7L46.8 -14.7L47.8 -10.6L48.4 -6.4L48.8 -2.2L48.7 2.2L48.2 6.6L47.2 11.2L45.8 15.9L43.9 20.6L41.6 25.2L39.0 29.7L36.1 34.0L33.1 38.0L30.0 41.6L26.9 44.9L23.9 47.8L20.9 50.5L18.1 52.9L15.3 55.0L12.6 57.0L9.9 58.9L7.2 60.7L4.5 62.3L1.6 63.7L-1.4 64.9L-4.5 65.7L-7.6 66.1L-10.9 66.1L-14.2 65.5L-17.5 64.3L-20.8 62.7L-24.0 60.6L-27.0 58.2L-30.0 55.5L-32.7 52.6L-35.4 49.7L-37.8 46.8L-40.1 44.0L-42.3 41.2L-44.3 38.6L-46.2 35.9L-47.9 33.2L-49.4 30.4L-50.7 27.3L-51.7 24.0L-52.5 20.4L-52.9 16.6L-52.9 12.5L-52.6 8.2L-51.9 3.8L-50.8 -0.6L-49.4 -5.1L-47.6 -9.4L-45.6 -13.7L-43.4 -17.8L-41.0 -21.9L-38.5 -26.0L-36.0 -30.0L-33.4 -34.0L-30.8 -38.0L-28.3 -41.9L-25.7 -45.8L-23.1 -49.6L-20.5 -53.0L-17.8 -56.1L-15.1 -58.7L-12.2 -60.7L-9.2 -62.2L-6.0 -62.9L-2.8 -63.1",
 "M-47 24 Q-10 -4 57 -24 L-49 14 Q12 -23 47 -35",
 "M-53 20 C-74 -23 -12 -48 -13 -14 C-15 25 -44 58 -28 24 S25 -56 21 -10 S-6 55 17 20 Q47 -29 56 -20",
 "M-48 38 L-10 2 Q24 -25 59 -44",
 "M-30 52 Q-56 43 -9 -29 T-9 10 T14 -13 T33 -5 L32 32",
 "M-19.1 50.9L-21.5 48.6L-23.9 46.1L-26.2 43.7L-28.5 41.3L-30.6 38.9L-32.7 36.7L-34.7 34.5L-36.6 32.3L-38.2 30.0L-39.8 27.5L-41.1 24.9L-42.2 21.9L-43.2 18.5L-44.0 14.8L-44.6 10.8L-45.1 6.5L-45.4 2.0L-45.6 -2.6L-45.6 -7.3L-45.4 -11.9L-44.9 -16.3L-44.1 -20.6L-43.0 -24.8L-41.4 -28.7L-39.4 -32.5L-37.0 -36.1L-34.2 -39.5L-31.0 -42.8L-27.6 -45.8L-24.0 -48.6L-20.2 -51.2L-16.5 -53.4L-12.9 -55.2L-9.4 -56.7L-6.1 -57.6L-3.1 -58.1L-0.2 -58.2L2.4 -57.9L5.0 -57.3L7.4 -56.5L9.9 -55.5L12.4 -54.4L15.0 -53.3L17.6 -52.2L20.4 -51.1L23.2 -49.9L25.9 -48.7L28.6 -47.3L31.2 -45.6L33.6 -43.7L35.7 -41.5L37.7 -38.9L39.4 -36.0L40.8 -32.8L42.1 -29.3L43.1 -25.6L44.1 -21.9L44.9 -18.0L45.5 -14.1L46.1 -10.2L46.4 -6.3L46.6 -2.4L46.4 1.5L45.9 5.4L45.1 9.3L43.7 13.3L42.0 17.4L39.7 21.4L37.1 25.3L34.1 29.2L30.8 32.9L27.4 36.3L23.8 39.4L20.2 42.3L16.7 44.8L13.2 47.0L9.9 48.9L6.8 50.6L3.7 52.2L0.8 53.6L-2.2 54.9L-5.1 56.0L-8.0 57.1L-11.0 57.9L-14.1 58.6L-17.2 58.9L-20.3 58.8L-23.5 58.2L-26.5 57.2L-29.5 55.7L-32.4 53.7L-35.1 51.3L-37.6 48.6L-40.0 45.7L-42.1 42.6L-44.2 39.6L-46.1 36.6L-47.8 33.7L-49.5 30.9L-51.0 28.1L-52.4 25.5L-53.6 22.8L-54.6 20.0L-55.4 17.0L-55.9 13.9L-56.1 10.6L-55.9 7.1L-55.4 3.4L-54.4 -0.4L-53.1 -4.2L-51.5 -8.0L-49.5 -11.7L-47.2 -15.3L-44.7 -18.8L-42.0 -22.2L-39.2 -25.4L-36.2 -28.6L-33.3 -31.8L-30.2 -34.9L-27.2 -38.1L-24.2 -41.2L-21.2 -44.3L-18.2 -47.2L-15.2 -49.8L-12.3 -52.2L-9.3 -54.1L-6.3 -55.4L-3.3 -56.2L-0.3 -56.3L2.8 -55.9L5.8 -54.9L8.9 -53.5L12.1 -51.8L15.2 -49.8L18.3 -47.7L21.3 -45.7L24.3 -43.6L27.2 -41.7L29.9 -39.8L32.4 -37.9L34.7 -36.0L36.9 -33.9L38.7 -31.7L40.4 -29.3L41.8 -26.5L43.0 -23.5L44.0 -20.3L44.8 -16.9L45.4 -13.3L45.8 -9.7L46.0 -6.1L46.0 -2.6L45.7 0.9L45.3 4.3L44.5 7.6L43.5 10.9L42.2 14.3L40.7 17.6L38.9 21.1L37.0 24.7",
 "M-88 28 C-30 -30 22 -43 -19 0 S-61 40 -32 18 C54 -49 97 -43 63 -13 Q36 10 -24 39",
 "M-71 -38 Q-5 -7 75 37|M68 -45 Q17 -17 -65 44",
 "M-73 1 C-64 -69 52 -60 73 -15 C93 33 -39 63 -70 26 C-88 3 17 -46 53 -16 C83 9 -3 28 -47 33",
 "M-89 -20 Q-4 11 89 21",
 "M89.3 3.4L87.9 6.9L85.8 10.5L82.9 14.0L79.5 17.6L75.6 21.2L71.3 24.8L66.8 28.4L62.1 31.9L57.4 35.3L52.5 38.4L47.5 41.3L42.5 43.7L37.3 45.8L32.0 47.5L26.6 48.7L21.1 49.7L15.4 50.3L9.7 50.7L4.0 50.9L-1.7 51.1L-7.2 51.2L-12.6 51.4L-17.8 51.5L-22.8 51.6L-27.5 51.6L-32.1 51.4L-36.5 51.0L-40.8 50.2L-45.2 49.1L-49.5 47.7L-53.9 45.8L-58.4 43.7L-62.9 41.1L-67.3 38.4L-71.6 35.4L-75.7 32.2L-79.5 28.9L-82.7 25.5L-85.4 21.9L-87.3 18.2L-88.4 14.2L-88.8 10.1L-88.3 5.7L-87.0 1.1L-85.0 -3.7L-82.4 -8.5L-79.3 -13.4L-75.7 -18.3L-71.9 -22.9L-67.8 -27.2L-63.6 -31.1L-59.3 -34.6L-54.9 -37.5L-50.5 -40.1L-46.0 -42.2L-41.5 -44.0L-36.9 -45.5L-32.1 -47.0L-27.3 -48.4L-22.3 -49.8L-17.1 -51.3L-11.8 -52.8L-6.5 -54.4L-1.0 -55.9L4.4 -57.2L9.9 -58.3L15.4 -59.1L20.8 -59.6L26.1 -59.6L31.4 -59.1L36.5 -58.3L41.6 -57.1L46.5 -55.7L51.4 -54.0L56.1 -52.1L60.6 -50.2L64.9 -48.1L69.0 -45.9L72.7 -43.5L76.0 -40.9L78.8 -38.0L81.1 -34.7L82.7 -31.1L83.6 -27.1L83.8 -22.8L83.3 -18.1L82.1 -13.2L80.3 -8.2L77.9 -3.1L75.2 1.9L72.1 6.7L68.7 11.2L65.3 15.5L61.8 19.5L58.3 23.2L54.8 26.8L51.4 30.1L47.9 33.4L44.3 36.6L40.6 39.7L36.6 42.7L32.4 45.7L27.7 48.5L22.7 51.0L17.3 53.3L11.5 55.2L5.5 56.8L-0.9 57.9L-7.3 58.7L-13.8 59.0L-20.2 59.1L-26.5 59.0L-32.5 58.7L-38.4 58.4L-43.9 57.9L-49.1 57.5L-54.1 57.1L-58.8 56.5L-63.3 55.9L-67.6 55.0L-71.6 53.9L-75.3 52.4L-78.8 50.6L-81.8 48.3L-84.5 45.6L-86.6 42.6L-88.2 39.2L-89.2 35.5",
 "M-63 54 Q-11 0 52 -57|M-72 -25 Q-4 -9 69 37",
 "M-85 16 C-35 -65 -13 -44 -50 12 C-86 62 -13 -4 6 -21 C47 -55 35 -23 5 17 S44 13 84 -31",
 "M-69 27 Q-13 -2 76 -27",
 "M-55 -41 Q-17 -4 56 33|M-45 54 Q-8 5 54 -52",
 "M-45.3 40.2L-49.5 38.3L-53.6 36.0L-57.6 33.3L-61.6 30.2L-65.6 26.7L-69.5 22.9L-73.3 18.8L-76.9 14.6L-80.2 10.2L-83.2 5.8L-85.6 1.4L-87.3 -3.0L-88.4 -7.4L-88.6 -11.8L-88.0 -16.2L-86.6 -20.6L-84.3 -25.1L-81.4 -29.6L-77.9 -34.0L-73.9 -38.3L-69.5 -42.3L-64.9 -46.0L-60.2 -49.4L-55.4 -52.2L-50.7 -54.5L-46.0 -56.3L-41.4 -57.6L-36.7 -58.5L-32.1 -59.0L-27.4 -59.3L-22.6 -59.4L-17.7 -59.5L-12.7 -59.5L-7.5 -59.6L-2.1 -59.8L3.3 -59.9L8.8 -59.9L14.3 -59.7L19.8 -59.3L25.1 -58.5L30.3 -57.3L35.4 -55.7L40.3 -53.7L45.0 -51.2L49.5 -48.5L54.0 -45.4L58.2 -42.2L62.3 -38.9L66.2 -35.5L69.9 -32.0L73.3 -28.4L76.3 -24.8L78.9 -21.0L80.9 -17.1L82.3 -12.9L83.0 -8.5L82.9 -3.8L82.1 1.0L80.6 6.0L78.4 11.0L75.6 15.9L72.4 20.8L68.7 25.3L64.8 29.6L60.8 33.6L56.8 37.2L52.7 40.6L48.8 43.6L44.9 46.4L41.1 49.1L37.2 51.6L33.3 54.0L29.2 56.3L24.9 58.4L20.4 60.3L15.5 62.0L10.3 63.3L4.8 64.1L-1.0 64.5L-6.9 64.3L-13.0 63.7L-19.1 62.5L-25.1 61.1L-31.0 59.3L-36.6 57.3L-42.1 55.3L-47.3 53.2L-52.2 51.2L-56.8 49.2L-61.2 47.3L-65.3 45.3L-69.1 43.2L-72.7 40.9L-76.0 38.4L-79.0 35.6L-81.6 32.5L-83.7 29.0L-85.3 25.2L-86.3 21.1L-86.8 16.8L-86.6 12.3L-85.9 7.8L-84.6 3.3L-82.8 -1.3L-80.7 -5.7L-78.2 -10.2L-75.6 -14.6L-72.8 -19.0L-70.0 -23.4L-67.2 -27.9L-64.4 -32.3L-61.5 -36.6L-58.6 -40.8L-55.5 -44.7L-52.2 -48.3L-48.6 -51.5L-44.6 -54.1L-40.1 -56.2L-35.2 -57.8L-29.8 -58.8L-23.9 -59.3L-17.8 -59.4L-11.4 -59.1L-4.8 -58.7L1.8 -58.2L8.3 -57.6L14.7 -57.0L20.8 -56.5L26.6 -55.9L32.2 -55.3L37.4 -54.5L42.3 -53.5L47.0 -52.2L51.4 -50.6L55.7 -48.7L59.7 -46.3L63.6 -43.7L67.3 -40.8L70.8 -37.6L74.0 -34.3L76.8 -31.0L79.2 -27.6L81.2 -24.1L82.8 -20.6L83.8 -17.1L84.4 -13.4L84.6 -9.6L84.4 -5.6L83.8 -1.5L83.0 2.9L82.0 7.3L80.8 11.9L79.5 16.4L78.0 20.8L76.3 25.0L74.4 28.9L72.1 32.5L69.5 35.7L66.5 38.5L62.9 41.0L58.9 43.2L54.3 45.1L49.2 46.9L43.6 48.6L37.7 50.1L31.6 51.6L25.3 52.9L18.9 54.0L12.7 54.9L6.6 55.4L0.7 55.4L-4.9 55.0L-10.2 54.1L-15.3 52.6L-20.2 50.7L-25.0 48.4L-29.6 45.9L-34.1 43.1L-38.6 40.3L-43.1 37.4L-47.6 34.7L-52.0 32.0L-56.2 29.4L-60.2 26.8L-64.0 24.2L-67.4 21.5L-70.5 18.7L-73.0 15.7L-75.1 12.4",
 "M-93 14 Q-41 -25 -5 -13 C14 -6 -37 33 -55 21 C-77 5 56 -51 67 -19 Q73 4 -14 29 Q38 18 91 -14",
 "M-83 -46 Q-40 -8 75 37|M-78 32 Q2 9 85 -42",
 "M-84 -23 L73 -26 Q5 -8 -76 6 Q-21 11 78 -6 L-72 34 Q-21 30 88 16",
 "M-80 17 C-41 -36 66 -55 76 -16 C88 28 -76 66 -72 22 Q-50 -29 71 -31 L-56 34",
 "M-92 0 Q-16 -32 88 -39 L-76 25 Q-29 12 71 -5 L-40 41",
 "M38.7 -49.8L43.6 -48.9L48.1 -47.9L52.3 -46.7L56.4 -45.3L60.3 -43.9L64.3 -42.3L68.3 -40.5L72.4 -38.6L76.6 -36.5L80.8 -34.2L85.1 -31.7L89.2 -29.0L92.9 -26.1L96.2 -23.1L98.8 -20.0L100.7 -16.8L101.6 -13.5L101.5 -10.1L100.4 -6.6L98.4 -3.0L95.5 0.7L91.8 4.5L87.5 8.4L82.7 12.3L77.6 16.4L72.2 20.4L66.6 24.3L61.0 28.1L55.2 31.6L49.4 34.9L43.5 37.8L37.4 40.3L31.2 42.4L24.9 44.3L18.4 45.8L11.9 47.0L5.3 48.1L-1.3 49.1L-7.8 50.0L-14.1 50.9L-20.2 51.8L-26.0 52.5L-31.6 53.2L-37.0 53.8L-42.1 54.1L-47.1 54.1L-52.0 53.9L-56.9 53.3L-61.8 52.3L-66.7 51.0L-71.8 49.4L-76.8 47.5L-81.7 45.4L-86.5 43.1L-90.9 40.5L-94.8 37.8L-98.1 34.9L-100.6 31.7L-102.3 28.3L-103.0 24.6L-102.7 20.5L-101.5 16.2L-99.4 11.5L-96.4 6.6L-92.8 1.5L-88.6 -3.6L-84.0 -8.6L-79.1 -13.5L-74.0 -18.0L-68.7 -22.2L-63.4 -26.0L-58.0 -29.3L-52.6 -32.3L-47.1 -34.8L-41.5 -37.2L-35.9 -39.3L-30.1 -41.4L-24.1 -43.6L-18.0 -45.7L-11.8 -48.0L-5.3 -50.3L1.2 -52.6L7.7 -54.8L14.3 -56.9L20.9 -58.7L27.4 -60.2L33.8 -61.3L40.1 -62.0L46.3 -62.3L52.4 -62.2L58.3 -61.8L64.1 -61.1L69.8 -60.3L75.3 -59.3L80.5 -58.1L85.5 -56.8L90.1 -55.3L94.3 -53.6L97.9 -51.6L100.9 -49.3L103.2 -46.5L104.7 -43.3L105.4 -39.6L105.2 -35.5L104.2 -31.0L102.4 -26.3L99.9 -21.4L96.8 -16.4L93.2 -11.5L89.3 -6.7L85.2 -2.2L81.0 2.1L76.7 6.2L72.5 10.0L68.3 13.7L64.1 17.2L59.9 20.7L55.5 24.1L50.9 27.5L46.0 30.9L40.7 34.2L34.9 37.4",
 "M-97 19 Q-11 -7 92 -19|M-75 28 L91 -3",
 "M-66 -41 Q-12 2 76 41|M73 -38 Q-18 17 -70 30",
 "M-91 2 C-83 -56 1 -31 -38 12 S-103 40 -65 10 C-17 -32 45 -68 30 -14 S-41 51 9 10 S102 -56 81 -5 Q64 27 38 37",
 "M-85 -13 Q-15 -28 87 -39 L-83 20 L89 -10 Q47 12 -60 39 L84 19",
 "M-71 21 C-40 -58 85 -56 68 -5 C51 43 -89 66 -69 5 C-55 -41 73 -66 79 -13 C80 43 -78 48 -44 11 Q-28 -9 63 -28"
];
const endPaths=[
 'M678 1935 Q735 1924 796 1920 Q754 1932 687 1953 Q729 1943 804 1937 Q750 1951 691 1966 L792 1950',
 'M461.1 812.4L458.3 811.9L455.7 811.3L453.1 810.6L450.7 809.8L448.3 808.7L445.9 807.4L443.6 805.9L441.2 804.0L438.8 801.9L436.4 799.6L434.1 797.0L431.8 794.3L429.6 791.5L427.6 788.7L425.9 785.8L424.5 782.8L423.6 779.9L423.0 776.9L422.9 773.9L423.2 770.8L423.9 767.6L425.1 764.5L426.6 761.3L428.3 758.1L430.3 755.1L432.5 752.2L434.8 749.7L437.1 747.4L439.5 745.4L441.9 743.9L444.3 742.6L446.8 741.7L449.2 741.1L451.7 740.6L454.2 740.2L456.9 739.9L459.6 739.6L462.3 739.3L465.2 738.9L468.1 738.6L471.1 738.3L474.0 738.1L477.0 738.0L479.9 738.2L482.8 738.6L485.7 739.4L488.5 740.5L491.2 741.8L493.9 743.4L496.5 745.2L499.1 747.1L501.6 749.1L503.9 751.3L506.2 753.4L508.3 755.6L510.3 757.9L512.0 760.3L513.5 762.9L514.6 765.6L515.4 768.5L515.8 771.6L515.8 774.9L515.5 778.3L514.7 781.8L513.7 785.3L512.3 788.8L510.7 792.1L509.0 795.3L507.1 798.3L505.2 801.0L503.2 803.5L501.3 805.9L499.4 808.0L497.5 810.0L495.6 812.0L493.6 813.8L491.6 815.6L489.5 817.3L487.2 818.9L484.7 820.4L482.1 821.6L479.2 822.5L476.1 823.2L472.9 823.5L469.6 823.4L466.2 823.1L462.9 822.5L459.5 821.6L456.2 820.6L453.1 819.5L450.1 818.4L447.2 817.3L444.5 816.2L442.0 815.1L439.5 814.0L437.3 812.8L435.1 811.5L433.1 810.0L431.2 808.4L429.5 806.5L428.0 804.3L426.8 801.9L425.8 799.2L425.2 796.4L424.8 793.4L424.8 790.3L425.0 787.2L425.6 784.1L426.3 781.0L427.3 777.8L428.3 774.7L429.5 771.6L430.7 768.5L431.9 765.4L433.1 762.2L434.3 759.2L435.5 756.2L436.8 753.3L438.3 750.6L440.0 748.2L441.9 746.1L444.0 744.4L446.5 743.0L449.2 742.0L452.3 741.3L455.5 740.8L459.0 740.6L462.6 740.6L466.2 740.6L469.8 740.7L473.3 740.7L476.7 740.8L479.9 740.9L483.0 741.0L485.9 741.3L488.7 741.6L491.3 742.2L493.9 743.0L496.4 744.1L498.8 745.4L501.1 746.9L503.3 748.6L505.5 750.5L507.5 752.6L509.3 754.7L511.0 756.9L512.4 759.1L513.6 761.4L514.5 763.7L515.2 766.1L515.6 768.6L515.9 771.3L515.9 774.0L515.9 777.0L515.7 780.0L515.4 783.1L515.1 786.2L514.6 789.3L514.1 792.3L513.4 795.1L512.5 797.6L511.4 800.0L510.1 802.1L508.5 804.0L506.5 805.7L504.3 807.3L501.8 808.7L499.0 810.1L496.0 811.4L492.8 812.7L489.6 813.9L486.2 815.0L482.9 816.0L479.7 816.7L476.5 817.1L473.4 817.1L470.4 816.8L467.6 816.2L464.8 815.2L462.1 813.9L459.4 812.4L456.7 810.8L454.1 809.1L451.5 807.4L448.9 805.7L446.3 804.0L443.8 802.4L441.4 800.9L439.2 799.3L437.1 797.6L435.2 795.9L433.5 794.0L432.1 791.9L430.9 789.7L430.0 787.3L429.3 784.7L428.8 782.1L428.5 779.4L428.4 776.7L428.4 774.0L428.7 771.4L429.1 768.8L429.6 766.3L430.4 763.8L431.4 761.3L432.6 758.8L434.0 756.2L435.7 753.7L437.7 751.1L439.9 748.6L442.4 746.2L445.1 744.0L448.0 742.0L451.0 740.4L454.0 739.2L457.1 738.4L460.2 738.1L463.3 738.1L466.2 738.6L469.1 739.3',
 'M590.2 744.6L593.6 744.5L597.0 744.6L600.4 744.8L603.7 745.3L606.9 746.2L610.0 747.3L612.8 748.8L615.5 750.5L618.0 752.5L620.2 754.6L622.1 756.9L623.8 759.2L625.3 761.6L626.7 764.1L627.9 766.5L629.0 769.0L630.0 771.6L631.0 774.4L632.1 777.3L633.1 780.3L634.1 783.6L635.0 787.0L635.9 790.6L636.6 794.2L637.1 797.8L637.3 801.3L637.3 804.6L636.9 807.7L636.1 810.6L634.8 813.2L633.2 815.5L631.2 817.6L628.8 819.5L626.2 821.3L623.3 822.9L620.2 824.5L617.0 825.9L613.8 827.3L610.5 828.5L607.3 829.5L604.1 830.3L600.9 830.8L597.9 830.9L594.8 830.7L591.8 830.2L588.9 829.4L586.0 828.3L583.1 827.0L580.3 825.6L577.5 824.2L574.8 822.8L572.1 821.4L569.6 820.0L567.2 818.7L564.9 817.4L562.8 816.0L560.8 814.4L558.9 812.7L557.2 810.7L555.5 808.4L553.9 805.8L552.4 803.0L551.0 799.9L549.6 796.6L548.4 793.1L547.3 789.6L546.5 786.1L545.9 782.6L545.7 779.2L545.8 775.9L546.4 772.6L547.5 769.4L549.0 766.3L550.9 763.3L553.3 760.3L556.0 757.5L559.0 754.7L562.2 752.2L565.5 749.9L568.8 747.8L572.1 746.1L575.3 744.7L578.4 743.7L581.4 743.0L584.3 742.7L587.2 742.6L590.0 742.7L592.9 742.9L595.8 743.3L598.8 743.6L601.9 743.9L605.0 744.2L608.2 744.5L611.5 744.9L614.7 745.4L617.8 746.1L620.9 747.0L623.8 748.1L626.6 749.5L629.2 751.3L631.6 753.2L634.0 755.4L636.2 757.8L638.2 760.4L640.2 763.0L642.0 765.6L643.7 768.3L645.2 771.0L646.5 773.8L647.6 776.5L648.3 779.4L648.7 782.3L648.6 785.3L648.1 788.4L647.2 791.5L645.8 794.7L644.0 797.9L641.9 800.9L639.4 803.9L636.8 806.7L634.1 809.2L631.2 811.5L628.4 813.6L625.7 815.4L623.0 817.1L620.3 818.6L617.7 820.0L615.2 821.3L612.6 822.6L609.9 823.7L607.2 824.8L604.3 825.7L601.2 826.4L598.1 826.8L594.8 826.9L591.4 826.6L588.0 826.0L584.5 825.0L581.1 823.7L577.7 822.1L574.5 820.3L571.4 818.4L568.4 816.4L565.5 814.5L562.8 812.6L560.3 810.8L557.8 809.0L555.5 807.3L553.4 805.6L551.4 803.7L549.6 801.8L548.0 799.7L546.7 797.5L545.7 795.0L544.9 792.4L544.6 789.6L544.5 786.7L544.9 783.8L545.5 780.9L546.5 778.1L547.7 775.3L549.2 772.6L550.9 770.0L552.7 767.4L554.5 764.8L556.4 762.3L558.3 759.7L560.2 757.1L562.1 754.6L564.0 752.2L566.0 749.9L568.0 747.9L570.2 746.2L572.5 744.9L575.0 743.9L577.6 743.5L580.5 743.5L583.5 743.9L586.7 744.6L589.9 745.6L593.3 746.8L596.7 748.1L600.0 749.4L603.3 750.7L606.5 752.0L609.5 753.2L612.4 754.4L615.0 755.6L617.5 756.9L619.9 758.4L622.0 760.1L624.0 761.9L625.9 764.0L627.6 766.3L629.2 768.8L630.6 771.4L631.9 774.1L633.0 776.8L633.9 779.5L634.5 782.2L634.9 784.8L635.1 787.4L634.9 789.9L634.5 792.6L633.9 795.2L633.1 798.0L632.1 800.8L631.0 803.7L629.8 806.7L628.5 809.6L627.1 812.4L625.7 815.1L624.1 817.6L622.5 819.8L620.8 821.6L618.8 823.2L616.7 824.4L614.3 825.4L611.7 826.1L608.8 826.6L605.7 827.0L602.4 827.2L599.0 827.3L595.5 827.3L591.9 827.2L588.5 826.9L585.2 826.4L582.0 825.6L579.1 824.5L576.4 823.1L573.9 821.4L571.6 819.3L569.4 817.0L567.4 814.4L565.5 811.8L563.6 809.0L561.7 806.3L559.8 803.6L558.0 800.9L556.2 798.4L554.5 795.8',
 'M484 919 C468 895 450 924 426 920 Q406 917 411 903 C393 924 435 954 484 919 Q451 943 419 923 Q446 933 473 916 L440 931 Q466 914 481 921',
 'M483 919 C505 896 516 936 548 919 Q563 910 558 899 C578 916 545 951 503 930 L483 919 Q513 919 531 933 L497 914 Q536 938 554 918 Q520 934 502 916'
];
function stroke(d){
 const el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',d);
 return {path:new Path2D(d),len:el.getTotalLength(),d}
}
const strokes=marks.map(d=>d.split('|').map(stroke)),ending=endPaths.map(stroke);
const schedule=[[.65,.43],[1.37,.52],[1.97,.59],[2.86,.45],[3.32,.44]];
const inkPad=canvas(380,190),pen=inkPad.getContext('2d',{willReadFrequently:true});
function trace(p,lines,x,y,t,width=6){
 if(t<=0)return;
 pen.clearRect(0,0,380,190);pen.save();pen.translate(190-x,95-y);
 pen.lineCap='round';pen.lineJoin='round';pen.strokeStyle='#393b3b';pen.lineWidth=width;
 lines.forEach(({path,len},j)=>{
 const f=clamp(t*lines.length-j);if(!f)return;
 pen.setLineDash(f===1?[]:[len*f,len+5]);pen.stroke(path)
 });
 pen.restore();
 p.save();p.globalAlpha=.87;p.drawImage(inkPad,-190,-95);
 p.globalAlpha=.09;p.drawImage(inkPad,-189,-94);p.drawImage(inkPad,-191,-96);p.restore()
}
function cross(p,i,t=1){
 const [x,y]=aprilPositions[i];p.save();p.scale(W/1536,H/2048);p.translate(x,y);
 if(i===11)p.scale(.87,.91);
 trace(p,strokes[i],0,0,t,5.7+.65*sin(i*8));p.restore()
}
function finishApril(p,t=4){
 [[742,1944],[470,780],[613,781],[448,920],[523,920]].forEach(([x,y],j)=>{
 const [start,duration]=schedule[j];if(t<=start)return;
 p.save();p.scale(W/1536,H/2048);if(j===0){p.translate(760,1906);p.scale(1.48,1.22)}else p.translate(x,y);
 trace(p,[ending[j]],x,y,clamp((t-start)/duration),j===0?5.4:j<3?4.1:5.8);p.restore()
 })
}
function penSound(rate=1){
 if(!enabled)return;
 scratch.pause();scratch.currentTime=0;scratch.playbackRate=rate;scratch.play().catch(()=>{})
}
function markTime(i){return strokes[i].length>1?.32:clamp(strokes[i][0].len/1120,.185,.55)}
function buildPrint(m,img){
 if(m===3){prints[m]=img;return}
 const c=canvas(),p=c.getContext('2d',{willReadFrequently:true});
 const [zoom,fx,fy,sat,veil]=[null,[1,.5,.5,0,.08],[1,.52,.54,.36,.03],[1,.52,.54,.36,.03],[1.06,.47,.5,.52,.09],[1.065,.5,.5,.12,.07],[1,.5,.5,0,.05],[1,.5,.5,.24,.14],[1,.5,.5,0,.09],[1,.5,.5,0,.08],[1,.5,.5,0,.06],[1,.5,.48,.21,.03]][m];
 p.fillStyle='#e7e5df';p.fillRect(0,0,W,H);
 const w=img.naturalWidth,h=img.naturalHeight,k=Math.max(W/w,H/h)*zoom;
 p.filter='saturate('+sat+')';
 if(m===2){
 const scale=.84*H/h,left=(W-w*scale)*.64,top=(H-h*scale)*.51;
 p.drawImage(img,left,top,w*scale,h*scale);
 p.drawImage(img,0,0,w,40,left,0,w*scale,top+1);
 p.drawImage(img,0,h-40,w,40,left,top+h*scale-1,w*scale,H-top-h*scale+1)
 }else if(m===6){
 // Set the four motion studies as individual horizontal plates.
 for(let j=0;j<4;j++)p.drawImage(img,w*.23,h*(.235+j*.124),w*.54,h*.116,30,91+j*256,710,165)
 }else p.drawImage(img,(W-k*w)*fx,(H-k*h)*fy,w*k,h*k);
 p.filter='none';if(m===7){p.fillStyle="#101311";p.globalAlpha=.31;p.fillRect(0,0,W,H);p.fillStyle="#ece7dc";}p.globalAlpha=veil;p.fillRect(0,0,W,H);p.globalAlpha=1;
 const data=p.getImageData(0,0,W,H),b=data.data;
 let seed=m*31;
 for(let i=0;i<b.length;i+=4){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 let a=(seed/4294967296-.5)*15;
 for(let j=i;j<i+3;j++)b[j]+=a
 }
 p.putImageData(data,0,0);prints[m]=c;
 inks[m]=designs[m].map(([x,y])=>{
 let lum=0;
 for(let j=-20;j<=20;j+=4)for(let k=-22;k<=22;k+=4)lum+=b[(Math.round(x+k)+W*Math.round(y+j))*4+1];
 return m===7||lum/132<144?'#fffdf5':'#161512'
 });
}
function pos(m,i){return designs[m][i]}
function ink(m,i){return m?inks[m]?.[i]||'#171717':'#faf9f2'}

function prepare(){
 const p=art.getContext('2d'),grad=p.createLinearGradient(0,0,W,0)
 grad.addColorStop(0,'#666');grad.addColorStop(.72,'#000')
 p.fillStyle=grad;p.fillRect(0,0,W,H);p.drawImage(photo,0,0,W,H)
 const base=p.getImageData(0,0,W,H).data
 for(let [i,[x,y,w,h]] of januaryCuts.entries()){
  const tile=canvas(w+10,h+10),c=tile.getContext('2d')
  if(i===3){
   // The lower duplicate 7 takes the 4 from 14.
   c.drawImage(decals,684,446,62,101,1,0,w+8,h+10)
  }else if(i===30){
   c.translate(tile.width/2,tile.height/2);c.rotate(-.075)
   c.drawImage(decals,661,1516,69,106,-60,-48,64,97)
   c.drawImage(decals,618,1184,59,104,10,-48,54,96)
  }else c.drawImage(decals,x-5,y-5,w+10,h+10,0,0,w+10,h+10)
  if(i===3||i===30){
   const pixels=c.getImageData(0,0,tile.width,tile.height),d=pixels.data
   for(let k=0;k<d.length/4;k++){
    const X=Math.floor((x-5+k%tile.width)*W/1536),Y=Math.floor((y-5+Math.floor(k/tile.width))*H/2048)
    const gain=.44+.56*Math.min(1,base[(X+Y*W)*4+1]/195)
    d[k*4]=250*gain;d[k*4+1]=67*gain;d[k*4+2]=34*gain
   }
   c.putImageData(pixels,0,0)
  }
  janPieces.push(tile)
 }
}
function number(p,m,i){
 if(!m){
  const tile=janPieces[i],w=tile.width*W/1536,h=tile.height*H/2048
  p.drawImage(tile,-w/2,-h/2,w,h);return
 }
 p.textAlign='center';p.font=([1,5,8,9].includes(m)?'60':m===3?'46':m?'51':'67')+'px "Times New Roman",serif';p.fillStyle=ink(m,i);p.fillText(i+1,0,[1,5,8,9].includes(m)?20:m?17:22,m?58:64)
}
function paper(m){
 let c=canvas(),p=c.getContext('2d',{willReadFrequently:true});
 if(m===11)return december.sheet(c);
 if(m===8)return september.sheet(c);
 if(m===10)return november.sheet(c);
 if(!m)p.drawImage(art,0,0);
 else if(m>=12){p.drawImage(backing,0,0);return c}
 else if(prints[m])p.drawImage(prints[m],0,0,W,H);else{p.fillStyle="#eceae4";p.fillRect(0,0,W,H)}
 if(m===3){for(let i=0;i<progress[3];i++)cross(p,i);if(progress[3]===30)finishApril(p);return c}
 for(let i=progress[m];i<days(m);i++){
 let [X,Y,angle]=pos(m,i);p.save();p.translate(X,Y);p.rotate(angle*Math.PI/180);
 number(p,m,i);p.restore()
 }
 return c
}
function info(){
 let i=progress[day],done=i===days(day);
 let msg=done?(day===11?'Year complete':'Pull down to tear off '+months[day]):'Click '+(i+1)+(day===3?' to cross out':day?' to remove':' to peel')+(day<11?'  ·  Drag down to tear':'');
 if(day===8&&!done)msg='Click '+(i+1)+' to drop it into the vase';
 if(day===10&&!done)msg='Click the ring to release '+(i+1);
 hit.setAttribute('aria-label',months[day]+' — '+msg);
 $('back').disabled=day===0;$('end').disabled=day===12;hit.style.pointerEvents=day===12?'none':'';if(day===12)hit.setAttribute('aria-label','Back cover')
}
let queued=false,turnTimeout=0,turnStart=0;
function page(m){
 clearTimeout(turnTimeout);cancelAnimationFrame(raf);raf=0;queued=false;scratch.pause();
 day=clamp(m,0,12);
 // Keep the open sheet on reload. Date marks live only in this document.
 try{history.replaceState({...history.state,openMonth:day},'')}catch{}
 front=paper(day);$('next').getContext('2d').drawImage(paper(day+1),0,0);
 grab=sticker=null;hover=drag=false;fall=x=y=tx=ty=lift=0;info();draw();november.activate()
}
async function loadPlate(m){
 if(m===11)return december.load();
 if(m===8)return september.load();
 if(m===10)return november.load();
 const url=m===3?'april-final.png':'objects/'+(m===2?3:m)+'.webp';
 for(let attempt=0;attempt<2;attempt++){
  try{
   const image=new Image();
   await new Promise((resolve,reject)=>{
    image.onload=resolve;image.onerror=reject;image.src=url+(attempt?'?retry=1':'')
   });
   try{buildPrint(m,image)}catch{prints[m]=image}
   if(front&&!travelling&&day+1===m)$('next').getContext('2d').drawImage(paper(m),0,0);
   if(front&&day===m&&!fall&&!travelling){front=paper(day);draw()}
   return
  }catch(err){console.warn('Artwork load failed',months[m],err)}
 }
}
window.addEventListener("load",async()=>{await Promise.all([photo.decode(),decals.decode()]);prepare();resize();
 day=new URLSearchParams(location.search).get('preview')==='backdrop'?12:new URLSearchParams(location.search).get('preview')==='december'?11:new URLSearchParams(location.search).get('preview')==='september'?8:novemberDemo?10:aprilDemo?3:0;
 const prior=history.state?.openMonth;
 if(new URLSearchParams(location.search).get('preview')!=='january'&&Number.isInteger(prior)&&prior>=0&&prior<=12)day=prior;
 const order=[...new Set([day,day+1,day-1,...Array.from({length:11},(_,i)=>i+1)])].filter(m=>m>0&&m<12);
 for(const m of order)plates[m]=loadPlate(m);
 const initial=day;
 if(initial)await Promise.race([plates[initial],new Promise(resolve=>setTimeout(resolve,1500))]);
 if(!front){const requested=queued;page(initial);if(requested)rip()}
});photo.src='jan.webp';window.onresize=resize;
function audioReady(){try{if(enabled&&window.AudioContext){ac??=new AudioContext();ac.resume().catch(()=>{})}}catch{ac=null}}
function near(e){
 let i=progress[day];if(i>=days(day))return false;
 let X=(e.clientX-box.x)*W/box.width,Y=(e.clientY-box.y)*H/box.height;
 if(!day){
  const score=j=>{const [u,v]=jan[j],tile=janPieces[j]
   return Math.hypot(Math.max(0,abs(X-u)-tile.width*W/3072),Math.max(0,abs(Y-v)-tile.height*H/4096))}
  let d=score(i)
  return d<=Math.max(8,12*W/box.width)&&!jan.some((_,j)=>j>i&&score(j)<d)
 }
 if(day===11)return december.near(X,Y,i);
 if(day===8)return september.near(X,Y);
 if(day===10)return Math.hypot((X-385)/185,(Y-523)/185)<1;
 let distance=j=>Math.hypot(X-pos(day,j)[0],Y-pos(day,j)[1]),d=distance(i);
 if(d>Math.max(45,18*W/box.width))return false;
 for(let j=0;j<days(day);j++)if(j!==i&&distance(j)<d)return false;
 return true
}
function peel(){
 if(travelling||day===12||sticker||fall||progress[day]>=days(day))return;
 if(day===11)return december.click();
 if(day===8)return september.click();
 if(day===10)return november.jump();
 if(day===3){
 const i=progress[3]++;sticker={i,t:0,ink:true};
 penSound(.39/markTime(i))
 info();start();return
 }
 audioReady();let i=progress[day]++,c=canvas(94,94),p=c.getContext('2d',{willReadFrequently:true});p.translate(47,47);number(p,day,i);
 sticker={i,c,t:0};last=performance.now();front=paper(day);hover=false;
 noise(.23,.52,2300);setTimeout(()=>noise(.087,.38,4200),155);info();start()
}
function completeTurn(){
 if(!fall)return;
 const more=queued;
 page(day+1);
 if(more&&day<12)rip()
}
function rip(){
 if(day>=12||travelling)return;
 if(!front||sticker||fall){queued=true;return}
 audioReady();
 if(!grab){side=1;ty=190}
 grab=null;drag=false;fall=.001;turnStart=performance.now();
 turnTimeout=setTimeout(completeTurn,1250);
 start();noise(.25,.68,2900)
}
hit.onpointerdown=e=>{
 if(travelling||day===12||grab||fall||e.button!==0||!front)return;
 audioReady();hit.setPointerCapture(e.pointerId);grab=e;drag=false;side=e.clientX<box.x+box.width/2?-1:1;
};
hit.onpointermove=e=>{
 if(travelling||day===12)return;
 if(!grab){hover=near(e);hit.style.cursor=hover?'pointer':'grab';return}
 if(e.pointerId!==grab.pointerId)return;
 let dx=e.clientX-grab.clientX,dy=e.clientY-grab.clientY;
 if(!drag&&Math.hypot(dx,dy)<6)return;
 if(!drag){if(sticker){scratch.pause();front=paper(day);sticker=null;queued=false}drag=true;start();noise(.17,.18,1100)}
 tx=clamp(dx*W/box.width,-440,440);ty=clamp(dy*H/box.height,-660,275);
 if(ty>Math.min(215,(innerHeight-grab.clientY)*H/box.height*.79))rip()
};
hit.onpointerleave=()=>{hover=false;if(front&&!raf)draw()};
hit.onlostpointercapture=hit.onpointercancel=hit.onpointerup=e=>{
 if(e.pointerId!==grab?.pointerId)return;
 if(!drag&&e.type==='pointerup'&&near(e)&&near(grab))peel();
 grab=null;drag=false;tx=ty=0;start()
};
hit.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)peel()}};
window.onkeydown=e=>{if(e.repeat)return;if(e.key==='ArrowRight')rip();if(e.key==='ArrowLeft')past()};
function frame(t){
 raf=0;let dt=clamp((t-last)/1000,.001,sticker?.ink ? 4 : .12);last=t;
 if(sticker){
 sticker.t+=dt;
 if(sticker.drop){
  const done=sticker.t>=(sticker.i===29?.76:1.75);
  september.advance(sticker);if(done){front=paper(8);sticker=null}
 }else if(sticker.ink){
 const lastDay=sticker.i===29;
 if(lastDay)for(const [at,len] of schedule)if(sticker.t-dt<at&&sticker.t>=at&&sticker.t<at+len)penSound(.39/len);
 if(sticker.t>=(lastDay?3.8:markTime(sticker.i))){front=paper(3);sticker=null}
 }else if(sticker.t>1.14)sticker=null;draw();if(sticker)raf=requestAnimationFrame(frame);else if(queued){queued=false;rip()}return
 }
 let k=1-exp(-dt*11);
 x+=(tx-x)*k;y+=(ty-y)*k;lift+=((drag||fall?1:0)-lift)*k;
 if(fall){
 fall=Math.max(.001,(t-turnStart)/1000);
 if(fall>=.95)return completeTurn()
 }
 if(!fall&&!drag&&abs(x)+abs(y)+lift<.015){x=y=lift=0;draw();return}
 draw();raf=requestAnimationFrame(frame)
}
function flying(p){
 if(sticker.wind)return december.fly(p,sticker);
 let {i,c,t}=sticker,[X,Y,A]=pos(day,i),a=clamp(t/.26),f=Math.max(0,t-.26),s=i%2?-1:1;
 p.save();p.translate(X,Y);p.rotate(A*Math.PI/180);
 if(!day&&a<1){
 // The adhered area shrinks as the free edge rolls over the peel line.
 let edge=94*a;
 p.drawImage(c,0,edge,94,94-edge,-47,edge-47,94,94-edge);
 p.shadowColor='#36271742';p.shadowOffsetY=3*ratio;p.shadowBlur=6*ratio;
 for(let j=0;j<edge;j+=2){
 let d=edge-j,h=2.1*sin(a*Math.PI),angle=h*d/edge;
 let yy=edge-(h<.01?d:edge*sin(angle)/h);
 p.drawImage(c,0,j,94,2,-47+18*d/94,yy-47,94,2.4*Math.max(.3,abs(cos(angle))))
 }
 }else{
 let g=f*f,dx=12+s*105*f,dy=3450*g-75*f,rot=s*f*3.1,z=1,sy=1,alpha=1;
 switch(day){
 case 1: z=1+sin(a*Math.PI)*.45;alpha=1-a;break;
 case 2: dy=-680*t;dx=55*sin(t*8);rot=t*2;alpha=1-t;break;
 case 3: dy=3600*t*t;dx=0;rot=0;sy=1+t;break;
 case 4: rot=t*9;z=1-t;dx=dy=0;break;
 case 5: z=1+t*2;alpha=1-t*2;dx=dy=0;break;
 case 6: dx=(385-X)*a;dy=(564-Y)*a;z=1-a;break;
 case 7: dx=1500*t*t;dy=-150*sin(4*t);rot=t*2;break;
 case 8: sy=cos(t*6);dx=dy=0;z=1-t;break;
 case 9: dx=95*sin(t*8);dy=1700*t*t;rot=sin(t*8);break;
 case 10: dx=-180*t;dy=-80*t;alpha=1-t*1.6;break;
 case 11: dy=dx=0;rot=t*3;z=1-t*1.5;break;
 }
 p.rotate(-A*Math.PI/180);p.translate(dx,dy);p.rotate(A*Math.PI/180+rot);
 p.globalAlpha=clamp(alpha);p.scale(Math.max(0,z),Math.max(0,z)*sy);
 p.shadowColor='#36271742';p.shadowOffsetY=4*ratio;p.shadowBlur=7*ratio;
 p.drawImage(c,-47,-47)
 }
 p.restore()
}
const lit=canvas(),lp=lit.getContext('2d',{willReadFrequently:true});
function draw(){
 const p=ctx;p.save();p.resetTransform();p.clearRect(0,0,p.canvas.width,p.canvas.height);p.restore();
 if(!lift&&!fall&&!x&&!y){
 if(day===8){september.paint(p,sticker);return}
 p.drawImage(front,-.85,-.85,W+1.7,H+1.7);
 if(day===10)november.flyingDates(p,performance.now());
 if(sticker?.ink){cross(p,sticker.i,sticker.t/markTime(sticker.i));if(sticker.i===29)finishApril(p,sticker.t)}else if(sticker&&!sticker.drop)flying(p);
 return
 }
 p.drawImage($('next'),-.85,-.85,W+1.7,H+1.7);
 const release=clamp(fall/.22),f=Math.max(0,fall-.22),pull=clamp((y-28)/220)*.12,
 tilt=lift*.145+Math.max(0,-y)*.00124+abs(x)*.00059,
 twist=side*tilt*.15+x*.00018,angle=side*(pull+.065*release+.115*f),
 drop=5400*f*f+280*f,cols=6,rows=12,mesh=[];
 // Rapid dashboard turns use a stiff sheet, avoiding hundreds of mesh clips per frame.
 if(travelling&&quickTurn){
  const pivot=side>0?0:W;
  p.save();p.translate(pivot+side*64*f,drop);p.rotate(angle);
  p.transform(1,0,x*.00016,1-.018*lift,0,0);
  p.fillStyle='#958c80';p.fillRect(-pivot,2.4*lift,W,H);
  p.drawImage(front,-pivot,0,W,H);p.restore();return
 }
 // Cylindrical bending with a short, stiff hinge at the perforation.
 for(let j=0;j<=rows;j++){
 let row=[];mesh.push(row);
 for(let i=0;i<=cols;i++){
 let a=i/cols,b=j/rows,U=a*W,V=b*H;
 let bend=tilt+twist*(a-.5)*2,arc=bend*b;
 let yy=abs(bend)<.0001?V:H*sin(arc)/bend;
 let depth=abs(bend)<.0001?0:H*(1-cos(arc))/bend;
 let scale=1+depth/7300;
 let X=(U-385)*scale+385+x*.24*b*(.65+.35*b)+f*(x*.33+side*60);
 let Y=yy*scale+side*(U-385)*.014*b*lift;
 let pivot=side>0?0:W;
 row.push([pivot+(X-pivot)*cos(angle)-Y*sin(angle),Y*cos(angle)+(X-pivot)*sin(angle)+drop,U,V])
 }}

 // The sheet casts a contact shadow only on the block below.
 const outline=new Path2D();
 for(const pt of [...mesh[0],...mesh.slice(1).map(row=>row[cols]),...mesh[rows].slice().reverse(),...mesh.slice().reverse().map(row=>row[0])])outline.lineTo(pt[0],pt[1]);
 outline.closePath();
 p.save();p.beginPath();p.rect(-.85,-.85,W+1.7,H+1.7);p.clip();
 p.shadowColor='rgba(36,29,21,'+.29*lift*exp(-4*f)+')';
 p.shadowOffsetY=box.width/W*ratio*(9+tilt*45);p.shadowBlur=box.width/W*ratio*(14+tilt*55);
 p.fillStyle='#50483d';p.fill(outline);p.restore();
 // Cut edge of the card, lit from above.
 p.save();p.translate(-side*tilt*1.6,3.8*lift);p.fillStyle='#9f978a';p.fill(outline);
 p.translate(0,-1.2*lift);p.fillStyle='#d2cbbf';p.fill(outline);p.restore();
 lp.drawImage(front,0,0);let grad=lp.createLinearGradient(0,0,twist*320,H);
 grad.addColorStop(0,'rgba(24,18,14,'+Math.min(.15,.16*tilt)+')');grad.addColorStop(.42,'rgba(255,255,255,0)');grad.addColorStop(1,'rgba(255,255,255,'+.23*tilt+')');
 lp.fillStyle=grad;lp.fillRect(0,0,W,H);
 function triangle(a,b,c,sg){
 let m=(b[0]-a[0])*sg*cols/W,n=(b[1]-a[1])*sg*cols/W,o=(c[0]-a[0])*sg*rows/H,q=(c[1]-a[1])*sg*rows/H;
 p.save();p.beginPath();
 for(let pt of [a,b,c])p.lineTo(pt[0]+(pt[0]-(a[0]+b[0]+c[0])/3)*.04,pt[1]+(pt[1]-(a[1]+b[1]+c[1])/3)*.04);
 p.closePath();p.clip();p.transform(m,n,o,q,a[0]-m*a[2]-o*a[3],a[1]-n*a[2]-q*a[3]);
 let l=Math.min(a[2],b[2])-4,t=Math.min(a[3],c[3])-4,w=W/cols+8,h=H/rows+8;
 p.drawImage(lit,l,t,w,h,l,t,w,h);
 p.restore()
 }
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
 let a=mesh[j][i],b=mesh[j][i+1],c=mesh[j+1][i],d=mesh[j+1][i+1];
 triangle(a,b,c,1);triangle(d,c,b,-1)
 }
}
const studio=new Image();
function wall(){
 if(!box||!studio.naturalWidth)return;
 const c=$('wall'),p=c.getContext('2d',{alpha:false}),w=innerWidth,h=innerHeight;
 c.width=Math.round(w*ratio);c.height=Math.round(h*ratio);
 const sx=c.width/w,sy=c.height/h,k=box.width/514;
 // Keep the shadows at the scale of the object. Only the distant wall extends.
 // Work in integer device pixels so the joins share an exact edge.
 const rx=studio.naturalWidth/2048,ry=studio.naturalHeight/1143;
 const X=[0,608,1442,2048],Y=[0,110,190,241,941,1080,1143];
 const L=box.x-160*k,R=box.right+160*k,T=box.y-139*k,B=box.bottom+139*k;
 const xx=[Math.min(0,L),L,R,Math.max(w,R)].map(x=>Math.round(x*sx));
 const yy=[Math.min(0,T),T,box.y-63*k,box.y,box.bottom,B,Math.max(h,B)].map(y=>Math.round(y*sy));
 p.imageSmoothingEnabled=true;p.imageSmoothingQuality='high';
 // Match the photographed metal edges to the sheet including its antialias bleed.
 const bleed=box.width*.85/W,scale=(box.width+2*bleed)/512;
 const cap=[xx[0],Math.round((box.x-bleed-161*scale)*sx),Math.round((box.right+bleed+161*scale)*sx),xx[3]];
 for(let j=0;j<6;j++)for(let i=0;i<3;i++){
  const edges=j<3?cap:xx;
  const dw=edges[i+1]-edges[i],dh=yy[j+1]-yy[j];
  if(dw>0&&dh>0)p.drawImage(studio,X[i]*rx,Y[j]*ry,(X[i+1]-X[i])*rx,(Y[j+1]-Y[j])*ry,edges[i],yy[j],dw,dh)
 }
}
studio.onload=()=>{
 // Preserve the photographed fibres on the unprinted sheet.
 const p=backing.getContext('2d');
 const rx=studio.naturalWidth/2048,ry=studio.naturalHeight/1143;
 p.imageSmoothingQuality='high';
 p.drawImage(studio,773*rx,247*ry,505*rx,691*ry,0,0,W,H);
 const sheet=p.getImageData(0,0,W,H),d=sheet.data;
 for(let i=0;i<d.length;i+=4){
  const tone=.299*d[i]+.587*d[i+1]+.114*d[i+2]-11.5;
  d[i]=d[i+1]=d[i+2]=tone
 }
 p.putImageData(sheet,0,0);
 wall()
};
function effect(url,level,render,layer){
 const data=Promise.all([url,layer].filter(Boolean).map(path=>
  fetch(path).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
 ));
 let decoded,token=0;
 const active=new Set();
 return {
  async play(value){
   audioReady();if(!enabled||!ac)return;
   const id=token,bytes=await data;if(!bytes)return;
   decoded??=Promise.all(bytes.map(b=>b&&ac.decodeAudioData(b).catch(()=>null)));
   const [sound,extra]=await decoded;if(!sound||!enabled||token!==id)return;
   const s=ac.createBufferSource(),gain=ac.createGain();
   s.buffer=render?render(sound,value,extra):sound;s.playbackRate.value=render?1:.965+Math.random()*.07;
   gain.gain.value=level;s.connect(gain);gain.connect(ac.destination);
   active.add(s);s.onended=()=>{active.delete(s);gain.disconnect()};s.start()
  },
  mute(){token++;for(const s of active)s.stop()}
 }
}
