// UI: sky views, moon, calendar and quiz.
import { R, altaz, compass, daysSinceJ2000, siderealTime, moonPos, planets, MAG, moonLit, moonPhase, zonedParts, localToUTC } from './astro.js';
import { STARS as S, LINES as L, CITIES, EVENTS as EV, QUIZ as QS } from './data.js';
import { renderPlanner } from './planner.js';
import { initJournal } from './journal.js';
import { initNews } from './news.js';
import { initDaily } from './daily.js';

const $=id=>document.getElementById(id);
const when=()=>localToUTC($('date').value,+$('time').value,CITIES[$('city').value][3]);
CITIES.forEach((c,i)=>$('city').add(new Option(c[0],i)));

function setNow(){
  const p=zonedParts(new Date(),CITIES[$('city').value][3]);
  $('date').value=`${p.year}-${p.month}-${p.day}`;$('time').value=Math.floor((+p.hour*60+ +p.minute)/10)*10;draw();
}

let pts=[],picked=null,sky={},view={},yaw=180,pitch=30,fov=90,hits=[];
// fixed faint stars for depth; decoration, not real catalogue stars
const FAINT=Array.from({length:1800},(_,i)=>[(i*137.508)%360/15,Math.asin((i+.5)/900-1)/R]);
function draw3d(){
  const c=$('dome');if(c.hidden||!c.clientWidth)return;
  const w=c.clientWidth,h=c.clientHeight,dpr=devicePixelRatio||1,g=c.getContext('2d');
  c.width=w*dpr;c.height=h*dpr;g.scale(dpr,dpr);
  const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const Y=yaw*R,P=pitch*R,F=Math.max(w,h)/2/Math.tan(fov*R/2);
  const f=[Math.cos(P)*Math.sin(Y),Math.cos(P)*Math.cos(Y),Math.sin(P)],rt=[Math.cos(Y),-Math.sin(Y),0],up=[-Math.sin(P)*Math.sin(Y),-Math.sin(P)*Math.cos(Y),Math.cos(P)];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const proj=(az,alt)=>{const A=az*R,H=alt*R,v=[Math.cos(H)*Math.sin(A),Math.cos(H)*Math.cos(A),Math.sin(H)],z=dot(v,f);return z>.2?[w/2+F*dot(v,rt)/z,h/2-F*dot(v,up)/z]:null};
  const horizon=h/2+F*Math.tan(P);
  const grad=g.createLinearGradient(0,horizon-h,0,horizon);grad.addColorStop(0,css('--sky'));grad.addColorStop(1,css('--line'));
  g.fillStyle=grad;g.fillRect(0,0,w,h);
  g.fillStyle=css('--dim');
  FAINT.forEach((star,i)=>{const a=altaz(star,view.lat,view.lst),q=a.alt>0&&proj(a.az,a.alt);if(q){g.globalAlpha=.2+(i%5)*.12;g.fillRect(q[0],q[1],1.4,1.4)}});
  g.globalAlpha=1;
  if($('lines').checked){
    g.strokeStyle=css('--dim');g.globalAlpha=.5;
    L.forEach(s=>{const k=s.split(' ').map(n=>sky[n.replace('_',' ')]);for(let i=1;i<k.length;i++){const a=k[i-1],b=k[i];if(a&&b&&a.alt>0&&b.alt>0){const m=proj(a.az,a.alt),n=proj(b.az,b.alt);if(m&&n){g.beginPath();g.moveTo(...m);g.lineTo(...n);g.stroke()}}}});
    g.globalAlpha=1;
  }
  hits=[];g.font='13px sans-serif';g.textAlign='left';g.textBaseline='middle';
  Object.values(sky).forEach(p=>{
    if(p.alt<=0)return;const q=proj(p.az,p.alt);if(!q)return;const [x,y]=q;hits.push({n:p.n,x,y});
    const size=p.moon?11:p.planet?5:Math.max(1.5,5-p.m*1.3),col=css(p.moon?'--ink':p.planet?'--planet':p.m<1.2?'--star':'--ink');
    g.fillStyle=col;g.shadowColor=col;g.shadowBlur=size*3;g.beginPath();g.arc(x,y,size,0,7);g.fill();g.shadowBlur=0;
    if(p.planet||p.moon||p.m<1.2||p.n==='Polaris'||p.n===picked){g.fillStyle=css('--ink');g.fillText(p.n,x+size+5,y)}
    if(p.n===picked){g.strokeStyle=css('--star');g.beginPath();g.arc(x,y,size+8,0,7);g.stroke()}
  });
  if(horizon<h){g.fillStyle=css('--panel');g.fillRect(0,horizon,w,h-horizon)}
  g.fillStyle=css('--ink');g.textAlign='center';g.font='bold 15px sans-serif';
  ['N','NE','E','SE','S','SW','W','NW'].forEach((n,i)=>{const q=proj(i*45,0);if(q)g.fillText(n,q[0],q[1]+16)});
}
function look(dx,dy){yaw=(yaw+dx+360)%360;pitch=Math.max(0,Math.min(85,pitch+dy));draw3d()}
function zoom(d){fov=Math.max(40,Math.min(110,fov+d));draw3d()}
let drag=null;
$('dome').addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,moved:0};e.target.setPointerCapture(e.pointerId)});
$('dome').addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.moved+=Math.abs(dx)+Math.abs(dy);look(-dx*fov/600,dy*fov/600)});
$('dome').addEventListener('pointerup',e=>{
  if(drag&&drag.moved<6){const b=e.target.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    const best=hits.map(p=>[Math.hypot(p.x-x,p.y-y),p]).sort((a,b)=>a[0]-b[0])[0];
    if(best&&best[0]<24){picked=best[1].n;draw()}}
  drag=null});
$('dome').addEventListener('pointercancel',()=>drag=null);
$('dome').addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?5:-5)},{passive:false});
$('dome').addEventListener('keydown',e=>{const k={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];if(k){e.preventDefault();look(...k)}else if(e.key==='+'||e.key==='=')zoom(-5);else if(e.key==='-')zoom(5)});
for(const [id,three] of [['v3',true],['v2',false]])$(id).onclick=()=>{$('dome').hidden=!three;$('chart').hidden=three;$('hint').hidden=!three;$('v3').setAttribute('aria-pressed',three);$('v2').setAttribute('aria-pressed',!three);draw()};
$('tonightbtn').onclick=()=>{const p=zonedParts(new Date(),CITIES[$('city').value][3]);$('date').value=`${p.year}-${p.month}-${p.day}`;$('time').value=21*60;draw()};
function draw(){
  if(!$('date').value)return;
  const c=$('chart'),w=c.clientWidth||600,dpr=devicePixelRatio||1,g=c.getContext('2d');
  c.width=c.height=w*dpr;g.scale(dpr,dpr);
  const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const t=$('time').value;$('clock').textContent=String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const [,lat,lon]=CITIES[$('city').value];
  const days=daysSinceJ2000(when()),lst=siderealTime(days,lon);
  const r=w/2-20,cx=w/2,cy=w/2;
  g.fillStyle=css('--panel');g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
  g.strokeStyle=css('--line');g.lineWidth=1;
  [r,r*2/3,r/3].forEach(q=>{g.beginPath();g.arc(cx,cy,q,0,7);g.stroke()});
  g.fillStyle=css('--dim');g.font='bold 14px sans-serif';g.textAlign='center';g.textBaseline='middle';
  // looking up: east is on the left
  [['N',0,-1],['E',-1,0],['S',0,1],['W',1,0]].forEach(([n,x,y])=>g.fillText(n,cx+x*(r+11),cy+y*(r+11)));
  const pos={};
  for(const n in S){const a=altaz(S[n],lat,lst),q=r*(90-a.alt)/90,z=a.az*R;pos[n]={n,...a,x:cx-q*Math.sin(z),y:cy-q*Math.cos(z),m:S[n][2]}}
  if($('lines').checked){
    g.strokeStyle=css('--dim');g.globalAlpha=.45;
    L.forEach(s=>{const k=s.split(' ').map(n=>pos[n.replace('_',' ')]);for(let i=1;i<k.length;i++){const a=k[i-1],b=k[i];if(a&&b&&a.alt>0&&b.alt>0){g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}});
    g.globalAlpha=1;
  }
  const wanderers=planets(days);
  for(const n in wanderers){const a=altaz(wanderers[n],lat,lst),q=r*(90-a.alt)/90,z=a.az*R;pos[n]={n,...a,x:cx-q*Math.sin(z),y:cy-q*Math.cos(z),m:MAG[n],planet:true}}
  {const a=altaz(moonPos(days),lat,lst),q=r*(90-a.alt)/90,z=a.az*R;pos.Moon={n:'Moon',...a,x:cx-q*Math.sin(z),y:cy-q*Math.cos(z),m:-12,moon:true}}
  sky=pos;view={lat,lst};
  pts=Object.values(pos).filter(p=>p.alt>0);
  $('up').innerHTML=Object.keys(wanderers).map(n=>`<li><strong>${n}</strong> ${pos[n].alt>0?`${Math.round(pos[n].alt)}° up, ${compass(pos[n].az)}`:'below the horizon'}</li>`).join('');
  g.textAlign='left';g.font='12px sans-serif';
  pts.forEach(p=>{
    g.fillStyle=css(p.moon?'--ink':p.planet?'--planet':p.m<1.2?'--star':'--ink');g.beginPath();g.arc(p.x,p.y,p.moon?8:p.planet?5:Math.max(1.3,4.5-p.m*1.25),0,7);g.fill();
    if(p.planet||p.m<1.2||p.n==='Polaris'||p.n===picked){g.fillStyle=css('--ink');g.fillText(p.n,p.x+7,p.y-6)}
    if(p.n===picked){g.strokeStyle=css('--star');g.beginPath();g.arc(p.x,p.y,11,0,7);g.stroke()}
  });
  const s=pts.find(p=>p.n===picked);
  $('info').textContent=s?`${s.n}: ${Math.round(s.alt)}° above the horizon, toward ${compass(s.az)}. ${s.moon?'The Moon.':s.planet?'A planet: it shines steadily while stars twinkle.':`Magnitude ${s.m} (lower is brighter).`}`
    :picked?`${picked} is below the horizon right now.`:'Tap any star or planet to see where it is.';
  drawMoon();draw3d();renderPlanner($('date').value,CITIES[$('city').value]);
}
$('chart').addEventListener('click',e=>{
  const b=e.target.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
  const best=pts.map(p=>[Math.hypot(p.x-x,p.y-y),p]).sort((a,b)=>a[0]-b[0])[0];
  if(best&&best[0]<24){picked=best[1].n;draw()}
});

function drawMoon(){
  const d=when(),f=moonPhase(d),g=$('moon').getContext('2d'),r=190;
  const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  g.clearRect(0,0,400,400);g.save();g.translate(200,200);
  g.fillStyle=css('--line');g.beginPath();g.arc(0,0,r,0,7);g.fill();
  if(f>.5)g.scale(-1,1);
  const k=Math.cos(2*Math.PI*f);
  g.fillStyle=css('--ink');g.beginPath();g.arc(0,0,r,-Math.PI/2,Math.PI/2);
  g.ellipse(0,0,Math.abs(k)*r,r,0,Math.PI/2,-Math.PI/2,k>0);g.fill();g.restore();
  const names=['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'];
  $('phase').textContent=names[Math.round(f*8)%8];
  const p=Math.round(moonLit(d)*100);
  $('moontext').textContent=`${p}% lit on your chosen date, drawn as seen from the Northern Hemisphere. ${p<30?'A good night for faint objects.':p>70?'Bright sky. Look at the Moon itself and the brightest stars.':'Craters stand out along the shadow line.'}`;
}

let cat='All';
function events(){
  const today=new Date().toISOString().slice(0,10);
  $('events').innerHTML=EV.filter(e=>cat==='All'||e[1]===cat).map(([md,k,n,t])=>{
    const d=new Date(`2027-${md}T20:00Z`),p=Math.round(moonLit(d)*100);
    return `<li class="${'2027-'+md<today?'past':''}"><time datetime="2027-${md}">${d.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})}</time><div><strong>${n}</strong><small>${t}${k==='Meteors'?` Moon ${p}% lit.`:''}</small></div></li>`}).join('');
  [...$('filters').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat));
}
['All','Meteors','Planets','Eclipses'].forEach(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{cat=n;events()};$('filters').append(b)});

const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
let start=CITIES.findIndex(c=>c[3]===tz||(tz==='Asia/Calcutta'&&c[0]==='Delhi'));
$('city').value=start<0?4:start;
try{const s=localStorage.getItem('nw-city');if(CITIES[s])$('city').value=s}catch(e){}
$('city').onchange=()=>{try{localStorage.setItem('nw-city',$('city').value)}catch(e){}draw()};
['date','time','lines'].forEach(i=>$(i).addEventListener('input',draw));
$('now').onclick=setNow;
$('red').onclick=()=>{$('red').setAttribute('aria-pressed',document.documentElement.classList.toggle('red'));draw()};
addEventListener('resize',draw);
// open on this evening's sky
const p=zonedParts(new Date(),CITIES[$('city').value][3]);
$('date').value=`${p.year}-${p.month}-${p.day}`;$('time').value=21*60;
draw();events();

let qi=0,score=0;
function ask(){
  const done=qi>=QS.length;
  $('q').textContent=done?`You got ${score} of ${QS.length}.`:`${qi+1}. ${QS[qi][0]}`;
  $('opts').innerHTML='';$('fb').textContent='';
  $('next').textContent=done?'Play again':'Next question';$('next').hidden=!done;
  if(done)return;
  const right=QS[qi][1];
  QS[qi].slice(1).sort(()=>Math.random()-.5).forEach(o=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{
    if(!$('next').hidden)return;
    if(o===right){score++;b.classList.add('right')}
    $('fb').textContent=o===right?'Correct.':`Not quite. The answer is ${right}.`;$('next').hidden=false;};$('opts').append(b)});
}
$('next').onclick=()=>{if(qi>=QS.length){qi=0;score=0}else qi++;ask()};
ask();
initJournal();
initNews();
initDaily();
