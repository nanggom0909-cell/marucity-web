'use strict';
(()=>{
const $=id=>document.getElementById(id),{key,types,land}=City;
const fmt=n=>n.toLocaleString('ko-KR'),amount=n=>(n>0?'+':'')+fmt(n);
const input=$('world'),modal=$('modal'),demo=typeof location!=='undefined'&&new URLSearchParams(location.search).get('demo')==='1';
const query27=new URLSearchParams(typeof location!=='undefined'?location.search:'');
const bay27=query27.get('bay')==='gull'?9:query27.get('bay')==='boat'?8:0;
const showcase=!!bay27||query27.get('flight')==='1';
// Only the production entry point may resume a linked city. Local builds have their own saves.
const preview30=false;
const rehearsal34=query27.get('election')==='1'&&!showcase&&!demo&&!location.hash?.startsWith('#pair=');
const sample30=preview30&&query27.get('metropolis')==='1'&&!demo&&!showcase;
const official29=!rehearsal34&&!preview30&&typeof location!=='undefined'&&location.origin==='https://nanggom0909-cell.github.io'&&(!location.pathname||/^\/marucity-web\/(index\.html)?$/.test(location.pathname));
let trial34=false,storage=rehearsal34?'maru-34-election-rehearsal':sample30?'maru-34-preview-sample':showcase?'maru-flight-30':demo?'maru-city-demo-30':official29?'maru-city-web-v2.8':'maru-34-preview';
if(!preview30){$('sample30').hidden=true;$('edition').textContent='WEB　3.4';$('safe30').hidden=true}
$('sample30').onclick=()=>{location.search=sample30?'':'?metropolis=1'};
if(sample30){
 $('sample30').textContent='내 미리보기';
 $('safe30').textContent='체험용 도시입니다. 내 미리보기와 별도로 저장합니다.';
 $('tag23').textContent='해솔만의 2040년을 둘러보세요.\n역세권과 고층 주거지를 품은 대도시입니다.';
 $('enterTitle').textContent='체험 시작'
}
let devices=null,linkedSave=null,observed=null,damaged=false;
function persist(value){
 const raw=JSON.stringify(value);
 if(!demo&&!showcase&&(damaged||localStorage.getItem(storage)!==observed))throw Object.assign(Error('stale'),{code:'stale'});
 localStorage.setItem(storage,raw);observed=raw;stored=true;
}
const levels=['자동','절전','표준','고화질'];let quality=0;
let preset=0,photoLight=0;
const icons={
 rain:'M7 15H5a4 4 0 1 1 .3-8 6 6 0 0 1 11.5.8A4 4 0 1 1 19 15h-2M9 14l-2 6m6-6-2 6m6-3-1 3',
 camera:'M2 8a2 2 0 0 1 2-2h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z M16.3 13a4.3 4.3 0 1 1-8.6 0 4.3 4.3 0 0 1 8.6 0',
 moon:'M20 15A9 9 0 0 1 9 3 9.5 9.5 0 1 0 20 15z',
 gear:'M9.4 4.2l.5-2h4.2l.6 2 2 .9 2-.9 2.9 3-1 2 .9 2 2 .5v3.2l-2 .6-.9 2 .9 2-2.9 2.8-2-.9-2 .8-.5 2h-4.2l-.5-2-2-.9-2 .9-2.9-2.9 1-2-.9-2-2-.5v-3.3l2-.5.9-2-1-2 2.9-3 2 .9z M15.6 12.5a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0',
 target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M12 2v5M12 17v5M2 12h5m10 0h5M12 12h.01',
 layers:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
 undo:'M4 11l5-5M4 11l5 5M4 11h11a5.5 5.5 0 0 1 0 11h-3',
 plus:'M12 4v16M4 12h16',minus:'M4 12h16',close:'M5 5l14 14M19 5L5 19',
 orbit:'M4 10a8 8 0 1 1 0 5M3 5v6h6 M8 12l4-3 4 3-4 3z',
 city:'M1 19L9 5l4 6 3-5 7 13h-5l-2-4-3 5-4-7-4 6z',
 sun:'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5m11-11L19 5',
 coin:'M17 6c0 2-3 3.5-7 3.5S3 8 3 6s3-3.5 7-3.5S17 4 17 6M3 6v9c0 2 3 3 6 3M3 10c0 2 3 3 6 3m8-7v3M22 16a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0',
 people:'M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 20v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4q6 3 0 7m2 3q5 1 4 6',
 happy:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M8 9v1m8-1v1M8 15q4 5 8 0',
 power:'M14 2 4 14h7l-1 8 10-13h-7z',
 bear:'M5 22V3M5 4c6-4 9 5 16 1l-1 10c-6 4-9-5-15-1',
 hand:'M5 10V7a1.7 1.7 0 0 1 3.4 0v5-8a1.7 1.7 0 0 1 3.4 0v7-7a1.7 1.7 0 1 1 3.4 0v7-4.5a1.7 1.7 0 1 1 3.4 0V14c0 11-10 10-14 4l-3-5a1.8 1.8 0 0 1 3-2l2 2',
 road:'M8 3 2 21M16 3l6 18M12 3v3m0 4v3m0 5v3',
 home:'M2 11l10-8 10 8M5 9v12h5v-7h4v7h5V9',
 shop:'M2 10l2-7h16l2 7q-2 4-5 1-3 3-5 0-3 3-5 0-3 3-5-1M4 13v8h16v-8m-10 8v-6h5v6M8 4l-1 7m5-7v7m4-7 1 7',
 mill:'M2 21V10l6 4v-4l6 4 1-11h4l2 18z M6 17v1m4-1v1m4-1v1',
 park:'M9 2l6 9h-3l5 7H1l5-7H3zM9 18v4m6-16 3-3 5 9h-2l2 5h-4m-1 3v2',
 service:'M2 8l10-6 10 6zM3 21h18M4 18h16M6 10v8m6-8v8m6-8v8',
 clear:'M3 20l8-8M5 6l3-3 13 12-4 4zM19 20l2-2m-6-8 3-3',
 wind:'M12 12 9 22h6z M12 12V2l3 5zM12 12l10 1-4-4zM12 12l-10 1 4-4z',
 school:'M2 9l10-6 10 6-10 6zM6 12v6l6 3 6-3v-6m4-3v8',
 clinic:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>';
const names={hand:'이동',road:'도로',home:'주거',shop:'상업',mill:'산업',park:'공원',service:'시설',clear:'철거'};
const services=['wind','school','clinic'];
let flat=false,s,View,enabled=true,stored=true;
function valid(a){
 if(!a||![1,2,3].includes(a.version)||!a.tiles||a.tiles['0,0']?.t!=='hall'||typeof a.name!=='string'||a.name.length>12||typeof a.blank!=='boolean')return false;
 if(!['funds','pop','month','goal','tax','bonus','baseHomes'].every(n=>Number.isSafeInteger(a[n])&&a[n]>=0)||a.goal>City.quests.length||a.tax<5||a.tax>16)return false;
 if(a.version===1&&a.goal>7)return false;
 if(a.version===3&&!City.validCivic(a)||!City.validExt(a))return false;
 if(a.version>=2&&(!Number.isFinite(a.elapsed)||a.elapsed<0||a.elapsed>=12||!Number.isInteger(a.reserveMonths)||a.reserveMonths<0||a.reserveMonths>6))return false;
 if(a.tiles['0,0'].f!==true||a.tiles['7,-5']?.t!=='light'||a.tiles['7,-5'].f!==true)return false;
 if(a.goal>0&&(!Number.isSafeInteger(a.baseShops)||!Number.isSafeInteger(a.basePower)))return false;
 return Object.entries(a.tiles).every(([k,b])=>b&&City.validBuild(b)&&(b.t==='road'||land(b.x,b.y))&&(a.version>=2||b.build===undefined)&&Number.isInteger(b.x)&&Number.isInteger(b.y)&&City.bounds(b.x,b.y)&&key(b.x,b.y)===k&&[1,2,3].includes(b.l)&&Number.isInteger(b.v)&&b.v>=1&&b.v<=9&&['home','shop','park','mill','road','hall','light',...services].includes(b.t)&&typeof b.f==='boolean');
}
function migrate(a){if(a.version===1)Object.assign(a,{elapsed:0,reserveMonths:0});if(a.version<3)Object.assign(a,{version:3,civic:City.civicStart()});return a}
try{
  observed=localStorage.getItem(storage);
  const older=!official29||demo||showcase?[]:['maru-city-web-v2.7','maru-city-web-v2.6','maru-city-web-v2.5','maru-city-web-v2.4','maru-city-web-v2.3','maru-city-web-v2.2','maru-city-web-v2.1','maru-city-web-v2'];
  for(const k of [storage,...older]){
    try{
      const d=JSON.parse(localStorage.getItem(k));
      if(official29&&k===storage&&d?.format==='maru-link-1'&&!demo&&!showcase){
        if(!window.MaruCloud?.isLink(d)||!valid(d.city))throw Error();
        linkedSave=d;s=migrate(window.MaruCloud.copy(d.city));break;
      }
      if(valid(d)){s=migrate(d);break}
      if(d&&k===storage)damaged=true;
    }catch{if(k===storage)damaged=true}
  }
  const option=name=>localStorage.getItem(storage+name)??(!official29||demo||showcase?null:localStorage.getItem('maru-city-web-v2.7'+name)??localStorage.getItem('maru-city-web-v2.6'+name)??localStorage.getItem('maru-city-web-v2.5'+name)??localStorage.getItem('maru-city-web-v2.4'+name)??localStorage.getItem('maru-city-web-v2.3'+name)??localStorage.getItem('maru-city-web-v2.2'+name)??localStorage.getItem('maru-city-web-v2.1'+name)??localStorage.getItem('maru-city-web-v2'+name));
  flat=option('-flat')==='1';enabled=option('-sound')!=='0';
  const value=Number(option('-lighting'));
  const qualityOption=Number(option('-quality'));if(levels[qualityOption])quality=qualityOption;
  if(Number.isInteger(value)&&City.lightModes[value])preset=value;
}catch{}
let hasSave=!!s;
if(!s){
  s=sample30?City.metropolis():City.start(false,demo?'체험 도시':'마루시');
  if(demo){
    City.put(s,'home',3,2);City.put(s,'shop',3,1);s.tiles['3,1'].build=6;
  }
}
// Isolated flight example, never a replacement for the player's city.
if(showcase){
 s=City.start(false,'해솔만 비행');s.month=40;s.elapsed=.85;s.pop=2950;
 for(const b of Object.values(s.tiles)){
   if(b.t==='home'&&City.hash(b.x,b.y,88)>.43)b.l=2;
   if(b.t==='shop'&&b.v!==4&&City.hash(b.x,b.y,74)>.54)b.l=2;
 }
 // Surround the original neighbourhood with a second waterfront quarter in the no-save tour only.
 for(let x=-10;x<=4;x++)for(let y=-9;y<=6;y++){
   const k=City.key(x,y);
   if(s.tiles[k]||!City.land(x,y)||x>-7&&y>-6)continue;
   const r=City.hash(x,y,906),road=([-10,-6,-2,2].includes(x)||[-9,-5,-1,3,6].includes(y));
   if(!road&&r<.12)continue;
   const t=road?'road':r<.24?'park':r<.52?'shop':'home';
   const l=t==='shop'&&r>.392&&y<0||t==='home'&&r>.79?2:1;
   s.tiles[k]={x,y,t,l,v:Math.floor(City.hash(x,y,916)*8)+1,f:false}
 }
 s.civic.line=['-2,-3','-2,2'];
}
let fail=false;
if(!window.flat31&&!flat&&window.makeHarbor){
 try{View=makeHarbor(quality)}catch(e){console.warn('3D 초기화 실패',e);fail=true}
}
if(!View){
 if(fail){let alt=input.cloneNode(false);input.replaceWith(alt)}
 View=makeFlat();
}
const canvas=View.canvas;
View.mode?.(preset);
let photoMode=false,photoPending=false,previewAge=-1;
const eraName=()=>City.eras[City.era(s)].name;
const workLabel=b=>!m.conn.has(key(b.x,b.y))?'도로 단절 · 공사 중지':City.phases[City.stage(b)]+' · '+Math.floor(100*b.build/City.durations[b.t])+'%';
$('mission').insertAdjacentHTML('afterend','<button id="sites" class="box" hidden></button>');
$('sites').onclick=sites;
function reportSites(){
 const b=m.sites.at(-1);$('sites').hidden=!b;
 if(b){
   const label=(m.sites.length>1?'공사 '+m.sites.length+'곳':nameLot(b))+'　'+workLabel(b);
   if($('sites').textContent!==label)$('sites').textContent=label;
 }
}
function sites(){
 const actions={};let body=desc('현장을 선택하면 해당 부지로 이동합니다. 공사 시간은 보통 속도 기준입니다.');
 for(const [j,b] of m.sites.entries()){
   body+=btn('site'+j,nameLot(b)+' · '+workLabel(b));
   actions['site'+j]=()=>{close();choose('hand');View.center(b.x,b.y,true);inspect(b.x,b.y)}
 }
 menu('공사 현장 '+m.sites.length+'곳',body,actions)
}
if(View.is3D){
 document.body.insertAdjacentHTML('beforeend',
   '<div id="timeline" class="box" hidden><span id="eraInfo"></span><div id="years">'+
   ['현재',...City.eras.map(e=>e.year)].map((y,i)=>'<button data-age="'+(i-1)+'">'+y+'</button>').join('')+'</div>'+
   '<div id="tourTabs"><button id="scenery">풍경</button><button data-view="5">산책</button><button data-view="6">드라이브</button><button data-view="7">드론</button><button id="sea27">바다</button></div></div>'+
   '<button id="photo" class="box" aria-label="풍경 모드">'+icon('camera')+'<span>풍경 모드</span></button>'+
   '<div id="direction" hidden><div id="walkKeys" class="box">'+
   [['W','↑','앞으로'],['A','←','왼쪽'],['S','↓','뒤로'],['D','→','오른쪽']].map(([c,s,a])=>'<button data-move="Key'+c+'" aria-label="'+a+'">'+s+'</button>').join('')+
   '</div><div id="liftKeys" class="box"><button data-move="KeyE">상승</button><button data-move="KeyQ">하강</button></div></div>'+
   '<button id="show25" class="box" hidden aria-label="촬영 메뉴 보기">'+icon('camera')+'<span>촬영 메뉴</span></button>'+
   '<div id="lens" class="box" hidden>'+
   '<div id="camera25"><button id="route25" aria-pressed="false">자동 비행</button><button id="look25" aria-label="렌즈 효과 변경">자연광</button><button id="hide25">메뉴 숨기기</button></div>'+
   '<div id="views"><button data-view="0">전경</button><button data-view="1">강변</button><button data-view="2">시청</button><button data-view="3">부두</button><button data-view="4">상가 거리</button></div>'+
   '<div id="tourLine"><span id="rideInfo"></span><button id="track27">갈매기 보기</button><button id="switchCar">차량 변경</button><button id="centerTour">시점 초기화</button></div>'+
   '<div id="optics"><button id="season" aria-label="계절 변경">봄</button>'+
   '<button id="rain" title="비 켜기·끄기" aria-label="비 켜기·끄기" aria-pressed="false">'+icon('rain')+'</button>'+
   '<button id="sunset" title="시간대 변경">자동</button>'+
   '<button id="lapse" title="하루를 24초로 보기" aria-pressed="false">하루 재생</button>'+
   '<button id="focal" aria-label="배율 변경">1×</button>'+
   '<button id="shutter" aria-label="사진 저장" title="사진 저장">'+icon('camera')+'</button>'+
   '<button id="finishPhoto" aria-label="풍경 모드 닫기">'+icon('close')+'</button></div></div>');
}

document.body.classList.toggle('cinema',!!View.is3D);
let m=City.evaluate(s),tool='hand',hover=null,selected=null,rate=1,prior=1,ac,timer,history=[],route=[],truck=false,gameTime=0,prev=performance.now(),lastDraw=0;
const coarse=matchMedia('(pointer:coarse)').matches;
function beep(f=490,d=.085,n=.035){
 if(!enabled)return;
 try{
   ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
   let osc=ac.createOscillator(),g=ac.createGain();
   osc.type='sine';osc.frequency.value=f;g.gain.setValueAtTime(n,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);
   osc.connect(g).connect(ac.destination);osc.start();osc.stop(ac.currentTime+d)
 }catch{}
}
// ---- Sound. Everything is synthesised here, so no audio file is downloaded. ----
// Ambience follows the camera, weather, season and hour; the music is an original slow piece in D.
function soundscape(ctx,out){
 const rate=ctx.sampleRate,noise=ctx.createBuffer(1,rate*6,rate),d=noise.getChannelData(0);
 let seed=77;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let i=0;i<d.length;i++)d[i]=rnd()*2-1;
 // Cross-fade the loop point so it never ticks.
 for(let i=0,n=rate>>1;i<n;i++){const u=i/n;d[i]=d[i]*Math.sqrt(u)+d[d.length-n+i]*Math.sqrt(1-u)}
 const gain=(v,to)=>{const g=ctx.createGain();g.gain.value=v;g.connect(to);return g};
 const air=gain(0,out),song=gain(0,out);
 function bed(type,freq,q,offset=0){
   const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=gain(0,air);
   src.buffer=noise;src.loop=true;src.loopEnd=5.5;f.type=type;f.frequency.value=freq;f.Q.value=q;
   src.connect(f).connect(g);src.start(0,offset);return {f,g}
 }
 const sway=(param,hz,depth)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=hz;g.gain.value=depth;o.connect(g).connect(param);o.start();return g.gain};
 const swell=bed('lowpass',420,.3),foam=bed('bandpass',2300,.45,1.7),street=bed('lowpass',170,.6,3.1),tyres=bed('bandpass',820,.5,.6);
 const drops=bed('bandpass',4300,.35,2.4),gust=bed('bandpass',430,1.1,4);
 const swellLfo=sway(swell.g.gain,.11,0),foamLfo=sway(foam.g.gain,.11,0),tyreLfo=sway(tyres.g.gain,.21,0);sway(gust.f.frequency,.17,170);
 const echo=ctx.createDelay(1),back=gain(.33,echo),soft=ctx.createBiquadFilter();
 soft.type='lowpass';soft.frequency.value=2100;echo.delayTime.value=.71;echo.connect(soft);soft.connect(back);soft.connect(gain(.45,song));
 const set=(p,v,t=1.6)=>p.setTargetAtTime(v,ctx.currentTime,t);
 let state={dark:0,night:0},cry=0,chirp=0,bar=0,next=0,note=7;
 function tone(type,freq,at,peak,attack,length,to,wet){
   const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;
   g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(peak,at+attack);g.gain.setTargetAtTime(0,at+attack,length/3);
   o.connect(g).connect(to);if(wet)g.connect(echo);o.start(at);o.stop(at+attack+length*1.6);return o
 }
 function gull(at,level){
   // Two to four falling cries with a rough edge.
   const count=2+Math.floor(rnd()*3),base=1050+rnd()*320;
   for(let i=0;i<count;i++){
     const t=at+i*(.36+rnd()*.07),o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();
     o.type='sawtooth';f.type='bandpass';f.frequency.value=2300;f.Q.value=1.5;
     o.frequency.setValueAtTime(base*.86,t);o.frequency.linearRampToValueAtTime(base*1.3,t+.07);o.frequency.exponentialRampToValueAtTime(base*.76,t+.31);
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level*(1-i*.17),t+.045);g.gain.setTargetAtTime(0,t+.18,.045);
     o.connect(f).connect(g).connect(air);o.start(t);o.stop(t+.5)
   }
 }
 function cricket(at){for(let i=0;i<3;i++)tone('sine',4150+rnd()*60,at+i*.06,.007,.012,.045,air)}
 const chords=[[38,57,61,64,66],[35,54,57,62,66],[43,55,59,62,66],[45,55,59,62,64]],scale=[62,64,66,69,71,74,76,78,81,83];
 const hz=n=>440*2**((n-69)/12);
 function phrase(at){
   const c=chords[bar%4],calm=state.night?.55:1;
   for(const [i,n] of c.entries())tone(i?'triangle':'sine',hz(n),at+i*.05,i?.020:.05,1.3,4.4,song,false);
   // Rest every fourth bar, and leave more room at night.
   if(bar%4!==3||!state.night)for(let i=0;i<8;i++){
     if(rnd()>(i%2?.22:.52)*calm)continue;
     note=Math.max(0,Math.min(scale.length-1,note+[-2,-1,-1,1,1,2][Math.floor(rnd()*6)]));
     const t=at+i*.5+rnd()*.015,f=hz(scale[note]);
     tone('sine',f,t,.052,.008,1.9,song,true);tone('sine',f*2.003,t,.011,.005,.7,song,true)
   }
   bar++
 }
 return {
   mix(a){
     state={...state,...a};
     const sea=a.sea,busy=a.busy,wet=a.rain?1:0,blow=a.wind;
     set(air.gain,a.air?1:0,.5);set(song.gain,a.song?1:0,.9);
     set(swell.g.gain,.10*sea);set(swellLfo,.062*sea);set(foam.g.gain,.014*sea);set(foamLfo,.011*sea);
     set(street.g.gain,.24*busy);set(tyres.g.gain,.015*busy);set(tyreLfo,.009*busy);
     set(drops.g.gain,.05*wet);set(gust.g.gain,.11*blow)
   },
   // Plan events a little ahead; safe to call every frame.
   plan(now,ahead=.6){
     if(state.air){
       if(cry<now)cry=now+1.5+rnd()*5;
       if(cry<now+ahead){if(!state.night&&!state.rain)gull(cry,.016+.02*state.sea*rnd());cry+=9+rnd()*17}
       if(chirp<now)chirp=now+.4;
       if(chirp<now+ahead){if(state.night&&state.summer&&!state.rain)cricket(chirp);chirp+=.55+rnd()*.35}
     }
     if(state.song){if(next<now)next=now+.25;while(next<now+ahead){phrase(next);next+=4}}
   }
 }
}
let ambient=enabled,music=enabled,scape=null,master=null,mixAt=0;
try{const v=localStorage.getItem(storage+'-ambient'),w=localStorage.getItem(storage+'-music');if(v)ambient=v==='1';if(w)music=w==='1'}catch{}
function wake(){
 // Browsers only allow sound after a tap or key press.
 if(opening||document.hidden||!enabled&&!ambient&&!music)return;
 try{
   ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();
   if(!scape&&(ambient||music)){
     master=ac.createDynamicsCompressor();master.threshold.value=-20;master.ratio.value=3;master.connect(ac.destination);
     scape=soundscape(ac,master);mixAt=0
   }
 }catch{}
}
function listen(t){
 if(!scape||ac.state!=='running')return;
 try{
   if(t>mixAt){
     mixAt=t+700;
     const light=City.lighting(s,photoMode?photoLight:preset,photoMode?clock24:null),season=photoMode?season24:City.season(s),storm=m.hazard?.active&&m.hazard.kind==='storm';
     const street=photoMode&&(angle24===4||angle24===5||angle24===6),bay=photoMode&&(angle24===1||angle24===3||angle24>=8);
     scape.mix({air:ambient,song:music,night:light.dark>.55,summer:season===1,rain:!!View.showering||storm,
       sea:street?.35:bay?1.5:1,busy:Math.min(1,s.pop/6000)*(street?1.5:bay?.35:.8)*(light.dark>.55?.6:1)*(rate||photoMode?1:.5),wind:storm?1:season===3?.32:angle24===7&&photoMode?.45:.1})
   }
   scape.plan(ac.currentTime)
 }catch{}
}
for(const e of ['pointerup','keydown'])window.addEventListener(e,wake);
document.addEventListener('visibilitychange',()=>{if(!ac)return;try{if(document.hidden)ac.suspend();else ac.resume()}catch{}});
function tell(t,d=2300){
 // A window covers the toast, so say it inside the window as well.
 if(modal.open){$('live33').textContent=t;$('live33').hidden=false}
 clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,d)}
function save(){
 if(opening||showcase||trial34)return;
 try{if(devices?.linked)devices.save();else persist(s);stored=true}
 catch(e){if(e.code==='stale'&&devices)devices.stale();else if(stored)tell('자동 저장을 사용할 수 없어요. 설정에서 파일로 저장하세요.',4600);stored=false}
}
let dateIcon='';
function syncIcon(){
 if(!View.is3D||photoMode)return;
 const phase=City.lighting(s,preset);
 const name=phase.dark>.55?'moon':'sun';
 if(name===dateIcon)return;
 const node=document.querySelector?.('[data-pic="sun"]');
 if(node){node.innerHTML=icon(name);dateIcon=name}
}
function display(){
 let q=task33();
 paint34();paintGrowth();
 $('cityName').textContent=s.name;reportSites();civicDisplay();
 $('date').textContent=(2027+Math.floor(s.month/12))+'.'+String(1+s.month%12).padStart(2,'0')+' '+City.seasons[City.season(s)];
 $('funds').textContent=fmt(s.funds);$('gain').textContent=amount(m.net)+' /월';$('gain').classList.toggle('red',m.net<0);
 $('population').textContent=fmt(s.pop);$('mood').textContent=m.mood+'%';$('energy').textContent=m.used+' / '+m.power;
 $('energy').classList.toggle('red',m.power<m.used);
 $('objective').textContent=!q?'해솔만 이야기 완결':q.done?'임무 보상 받기':q.label;
 $('count').textContent=!q?'✓':q.done?'+'+fmt(q.reward):q.n+' / '+q.max;
 $('bar').style.width=(q?100*q.n/q.max:100)+'%';$('mission').classList.toggle('done',!!q?.done);
 $('undo').hidden=history.length===0;accounts31();
 document.querySelectorAll('[data-rate]').forEach(b=>{b.classList.toggle('on',+b.dataset.rate===rate);b.setAttribute('aria-pressed',+b.dataset.rate===rate)});
}
let risk31=0;
function accounts31(){
 risk31=City.runway(s,m);
 const b=$('reserve31'),r=s.relief31;
 b.hidden=!!(photoMode||opening||City.frozen(s)||(!risk31&&!City.restricted(s)&&!r?.stress));
 b.textContent=City.restricted(s)?'재신임 · 흑자 전까지 건설 제한  ›':risk31?risk31+'개월 내 적자 누적 · 예산 조정  ›':'긴급 대출 '+fmt(r?.balance||0)+'원 · 예산 보기  ›';
 b.onclick=finance;
}
function reliefInfo(){
 const r=s.relief31;
 return (risk31?desc('현재 계획대로라면 '+risk31+'개월 안에 잔액이 바닥나요. 세율과 운영 예산을 조정해 보세요.'):'')+
 (r?.balance||r?.stress||r?.trust?row('긴급 대출 잔액',fmt(r.balance)+'원')+row('이번 달 상환',fmt(m.emergencyPay)+'원')+
 desc('매달 원금의 1/36을 기준으로 채권 상환 후 흑자의 절반까지만 갚아요. 덜 갚은 금액은 이월돼요.')+
 (m.stress31?row('만족도 −'+m.stress31+'%p',Math.max(r.trust,r.stress)+'개월 남음'):'')+
 (City.restricted(s)?desc('한 달을 흑자로 마치면 건설을 재개해요. 철거와 세율·예산 조정은 지금 할 수 있어요.'):''):'')
}
function vote31(){
 history=[];choose('hand');
 menu('시장 해임',desc('36개월 안에 세 번 파산했어요. 기존 도시는 선택 전까지 그대로 보관해요.')+
 row('긴급 대출 잔액',fmt(s.relief31.balance)+'원')+
 desc('재신임을 받으면 12개월간 만족도가 20%p 내려가요. 흑자로 한 달을 마칠 때까지 철거와 재정 조정만 가능해요.')+
 btn('return31','재신임 받고 예산 조정','primary')+btn('restart31','새 도시 시작'),{
 return31:()=>{if(City.renew(s)){close();update();finance()}},
 restart31:()=>menu('새 도시 시작',desc('현재 도시를 이전 도시로 보관하고 새로 시작할까요?')+
 pair(btn('stay31','돌아가기'),btn('yes31','해안 마을 시작','primary')),{stay31:vote31,yes31:()=>{
 try{localStorage.setItem(storage+'-before',JSON.stringify(s))}catch{return tell('저장 공간을 확인해 주세요.')}
 replace(City.start())}})})
}
function update(){m=City.evaluate(s);City.review(s,m);M34.track(s,m);View.rebuild(s,m);display();save()}
function speed(n){if(n)prior=n;rate=n;display()}
function menu(title,html,handlers={}){
 modal.classList.remove('officeMode34','wide34');
 $('heading').textContent=title;$('body').innerHTML=html;$('live33').hidden=true;
 for(let [id,fn] of Object.entries(handlers))if(fn)$(id).onclick=fn;
 if(!modal.open)modal.showModal();modal.scrollTop=0;hover=null;
}
const close=()=>modal.close();
const btn=(id,label,kind='')=>'<button class="btn '+kind+'" id="'+id+'">'+label+'</button>';
const row=(n,v,c='')=>'<div class="row"><span>'+n+'</span><b class="'+c+'">'+v+'</b></div>';
const desc=t=>'<p>'+t+'</p>';
const pair=(a,b)=>'<div class="pair">'+a+b+'</div>';
$('close').onclick=close;
modal.addEventListener('click',e=>{if(!$('close').disabled&&e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}});
const monthName=i=>(2027+Math.floor(i/12))+'년 '+(1+i%12)+'월';
let lesson31=null;
const intro31=[['home','주거','주택'],['shop','상업','상점'],['wind','시설','발전소']];
function guide31(step=0,remaining=180){
 const panel=$('mentor31'),pin=$('guidePin31');
 lesson31=null;pin.hidden=true;
 document.querySelectorAll('[data-t]').forEach(b=>b.classList.remove('next31'));
 for(const id of ['t-wind','commit'])$(id)?.classList.remove('next31');
 if(!intro31[step]||remaining<=0){
   panel.hidden=true;document.body.classList.remove('guiding31');civicDisplay();return
 }
 const [target,toolName,label]=intro31[step];
 let xy;
 outer:for(let r=1;r<=38;r++)for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
   if(Math.abs(x)+Math.abs(y)!==r||!City.land(x,y)||s.tiles[key(x,y)]||!City.accessRoad(m.roads,x,y))continue;
   if(!City.planLots(s,m,target,[[x,y]]).error){xy=[x,y];break outer}
 }
 if(!xy){guide31(3);tell('도로 옆에 빈칸과 건설비를 확보한 뒤 안내서에서 다시 시작해요.');return}
 lesson31={target,step,remaining,xy,label,toolName};
 choose('hand');View.center(...xy,true);panel.hidden=false;
 document.body.classList.add('guiding31');civicDisplay();paintLesson31(0)
}
function paintLesson31(dt){
 if(!lesson31)return;
 const g=lesson31,{target,step,xy,label,toolName}=g;
 const pin=$('guidePin31'),off=modal.open||photoMode||opening;
 if(off){pin.hidden=true;return}
 if((g.remaining-=dt)<=0){guide31(3);return}
 const placing=tool===target,confirm=placing&&!!(selected||route.length),wind=target==='wind'&&truck;
 const mode=confirm?3:placing?2:wind?1:0;
 if(g.mode!==mode){
   g.mode=mode;
   document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('next31',mode===0&&b.dataset.t===(target==='wind'?'service':target)));
   $('t-wind').classList.toggle('next31',wind);
   $('lesson31').textContent=(step+1)+' / 3　'+(confirm?'건설을 눌러 '+label+' 공사를 시작해요.':placing?'표시된 빈칸을 눌러요.':wind?'발전소를 선택해요.':toolName+' 도구를 눌러 '+label+(step===2?'를':'을')+' 지어 봐요.');
 }
 if(confirm)$('commit')?.classList.add('next31');
 pin.hidden=!placing||confirm;
 if(!pin.hidden&&View.pin31){
   const [x,y]=View.pin31(...xy);
   pin.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)'
 }
}
$('skip31').onclick=()=>guide31(3);
function civicDisplay(){
 const tr=m.traffic,cs=Object.values(s.civic.cases),count=cs.filter(c=>c.open).length,rewards=cs.filter(c=>!c.open&&!c.paid).length;
 $('transit').classList.toggle('busy',tr.congestion>55);
 $('transit').classList.toggle('on',tool==='metro');
 $('density').textContent=(innerWidth<551?'교통 ':'교통 혼잡도 ')+tr.congestion+'%';
 $('pending').textContent=lesson31?'민원':rewards?'보상 '+rewards:'민원 '+count;
 $('citizen').classList.toggle('active',!lesson31&&count+rewards>0);
 const a=m.hazard;
 $('warning23').hidden=!a;
 if(a){
   $('warning23').textContent=a.name+(a.active?' 발생':' 예보')+' · '+(a.ready?'대응 중':a.left+'개월'+(a.active?' 남음':' 후'));
   $('warning23').classList.toggle('safe',a.ready)
 }
}
// ---- 3.3: later goals, second line and stories ----
const task33=()=>City.progress(s,m)||City.sagaProgress(s,m);
const nameLot=b=>City.nameOf(b);
let mark33=null;
const stopName=(k,n)=>{
 const l=City.linesOf(s),i=l[0].indexOf(k),j=l[1].indexOf(k);
 return i>=0&&j>=0?'해솔 '+(i+1)+'역 · 환승':i>=0?'해솔 '+(i+1)+'역':j>=0?'이음 '+(j+1)+'역':(n===2?'이음 ':'해솔 ')+'새 역'
};
function landmarks33(){
 const have=City.landmarks(s),actions={back33:growth};
 let html=row('완성한 랜드마크',have.filter(b=>b.build==null).length+' / '+Object.keys(City.marks).length)+(m.sights.length?row('월 방문 수입 / 운영비',fmt(m.visitors)+'원 / '+fmt(m.sightFee)+'원'):'')+
 desc('4칸 안에 운행 중인 역이 있으면 방문객이 약 두 배로 늘어요. 역이 멀면 운영비가 더 들 수 있어요.');
 for(const [id,a] of Object.entries(City.marks)){
   const b=have.find(b=>b.m33===id),error=City.markError(s,m,id);
   html+='<section class="notice23 mark33 '+(b&&b.build==null?'built33':'')+'"><h3>'+a.name+'</h3><p class="note">'+a.note+'</p>'+
   row('건설비 / 월 운영비',fmt(a.price)+'원 / '+fmt(a.fee)+'원')+row('전력 / 만족도',a.power+' / +'+a.mood+'%p')+
   (b?btn('see33'+id,b.build!=null?'공사 현장 보기':'위치 보기'):error?'<p class="need33">'+error+'</p>':btn('pick33'+id,'지을 곳 고르기','primary'))+'</section>';
   if(b)actions['see33'+id]=()=>{close();choose('hand');View.center(b.x,b.y,true);inspect(b.x,b.y)};
   else if(!error)actions['pick33'+id]=()=>{close();mark33=id;choose('mark')}
 }
 menu('해솔만 랜드마크',html+btn('back33','도시 성장 분석'),actions)
}
function placeMark(x,y){
 const id=mark33,a=City.marks[id],error=City.markError(s,m,id,x,y);
 if(error)return tell(error);
 const near=City.activeNear(s,m.traffic,{x,y});
 menu(a.name,row('건설비',fmt(a.price)+'원')+row('남는 예산',fmt(s.funds-a.price)+'원')+row('필요 전력',a.power+' · 여유 '+(m.power-m.used),m.power-m.used>=a.power?'':'red')+
 row('4칸 안 운행 중인 역',near?'있음':'없음',near?'green':'red')+row('공사 기간',a.work+'초')+
 desc('랜드마크는 되돌리기를 쓸 수 없어요. 철거하면 건설비의 25%를 돌려받아요.')+pair(btn('back','다른 곳 고르기'),btn('build33','건설','primary')),{back:close,build33:()=>{
   const r=City.raise(s,m,id,x,y);close();if(r.error)return tell(r.error);
   history=[];choose('hand');update();beep(720,.2);tell(a.name+' 착공 · '+(rate?a.work+'초 소요':'재생하면 공사가 시작돼요'),3200)
 }})
}
function sagaMission(q){
 const h=m.hazard,w=s.civic.weather31?.next,storm=h?.kind==='storm'?(h.active?'지나는 중':h.left+'개월 뒤'):w?.type===0?monthName(w.id):'예보 대기';
 const mark=(ok,t)=>row(t[0],t[1],ok?'green':'red'),spare=m.power-m.used,kept=City.keptHomes(m),l2=City.line2(s);
 const lists=[
   ()=>row('다음 태풍',storm)+mark(spare>=120,['예비 전력',spare+' / 120'])+mark(m.education>=.7,['학교 이용권',Math.round(100*m.education)+'% / 70%'])+mark(m.health>=.7,['병원 이용권',Math.round(100*m.health)+'% / 70%']),
   ()=>(City.line2Ready(s)?'':desc('2호선은 1호선 '+City.line2Rules.stations+'개 역과 인구 '+fmt(City.line2Rules.pop)+'명부터 지을 수 있어요.'))+mark(m.traffic.active2,['2호선 운행',m.traffic.active2?'운행 중':'준비 전'])+mark(m.traffic.joined,['환승역',m.traffic.joined?'연결됨':'없음'])+mark(l2.some(k=>City.xy(k)[0]>=9),['동쪽 섬 2호선 역',l2.some(k=>City.xy(k)[0]>=9)?'있음':'없음']),
   ()=>mark(kept>=6,['보존한 1단계 주택',kept+' / 6'])+mark(m.jobs>=s.pop*.8,['일자리',fmt(m.jobs)+' / '+fmt(Math.ceil(s.pop*.8))])+desc('1단계 주택을 누르면 보존 지정할 수 있어요. 보존한 집은 더 높아지지 않아요.')
 ];
 const home=q.step===2&&m.houses.find(b=>City.tier(b)===1&&!b.keep33);
 const go=q.step===0?[spare<120?'풍력 발전소 짓기':m.education<.7?'학교 짓기':m.health<.7?'병원 짓기':h?'특보 확인':'지도로 돌아가기',()=>spare<120?goBuild('wind'):m.education<.7?goBuild('school'):m.health<.7?goBuild('clinic'):h?emergency():close()]:
 q.step===1?['교통과 지하철 보기',()=>railway(City.line2Ready(s)?2:1)]:
 kept<6?home?['보존할 주택 보기',()=>{close();choose('hand');View.center(home.x,home.y,true);inspect(home.x,home.y)}]:['주거 지구 짓기',()=>goBuild('home')]:m.jobs<s.pop*.8?['상업 지구 짓기',()=>goBuild('shop')]:['지도로 돌아가기',close];
 menu(q.title,row(City.sagaChapter,(q.step+1)+' / '+City.saga.length,'green')+desc(q.detail)+lists[q.step]()+row(q.label,q.n+' / '+q.max)+
 '<div class="progress"><span id="questbar" style="display:block;height:100%;background:#36bb91;width:'+100*q.n/q.max+'%"></span></div>'+row('보상',fmt(q.reward)+'원','green')+
 (q.done?btn('claim','보상 받기','primary'):btn('go',go[0],'primary'))+btn('album','해솔만 사진관 · '+eraName()),{album:notebook,...(q.done?{claim:()=>{
   const prize=City.sagaClaim(s,m);history=[];update();beep(880,.3);mission();tell(fmt(prize)+'원 지급')
 }}:{go:go[1]})})
}
function goBuild(t,lots=1){
 close();choose(t);if(lots>1&&canPaint()){area30=true;promptTool();tell('구역으로 '+lots+'곳을 지어 보세요.')}
 if(t==='metro')tell('도로를 눌러 역을 지으세요. 초록은 원활, 빨강은 정체 구간입니다.',3600)
}
function railway(which){
 const tr=m.traffic,lines=City.linesOf(s),ready=City.line2Ready(s);
 const n=City.lineTool=ready&&(which===1||which===2?which:City.lineTool)===2?2:1;
 const line=lines[n-1],plan=!line.length?n===2?City.suggest2(s,m):City.suggest(s,m):null,live=n===2?tr.active2:tr.active1;
 let html=row('도로 혼잡도',tr.congestion+'% · 통근 약 '+tr.minutes+'분',tr.congestion>55?'red':'green')+
 row('가장 붐비는 구간',tr.peak+'%')+row('정체로 감소한 월수입',fmt(m.lost)+'원')+
 '<div class="legend23"><span style="--dot:#38d897">원활</span><span style="--dot:#ffb339">서행</span><span style="--dot:#ff5c48">정체</span></div>'+
 pair(btn('hotspot','혼잡 구간 보기'),btn('map23','지도에서 역 짓기','primary'))+
 (ready?'<div class="lighting lines33">'+btn('line1','1호선',n===1?'primary':'')+btn('line2','2호선',n===2?'primary two33':'')+'</div>':'')+
 '<h3>해솔 '+n+'호선</h3>';
 if(line.length)html+='<div class="track23 '+(n===2?'two33':'')+'">'+line.map(k=>'<span><i></i>'+stopName(k)+'</span>').join('<b></b>')+'</div>';
 html+=row('운행 상태',live?'운행 중':line.length<2?(line.length?'두 번째 역 필요':'계획 중'):m.supply<1?'전력 부족':'도로 단절',live?'green':'')+
 (n===2?row('1호선 환승',tr.joined?'연결됨':'환승역 없음',tr.joined?'green':'red'):'')+
 row(ready?'두 노선 이용객':'지하철 이용객',fmt(tr.riders)+' / 통근 '+fmt(tr.demand)+'명')+row('월 운임 수입 / 유지비',fmt(tr.fares)+'원 / '+fmt(tr.cost)+'원')+
 '<p class="note">'+(n===2?'1호선 역이 있는 도로를 누르면 환승역이 됩니다. 1호선이 닿지 않는 동네로 이어 보세요. 갈아타면 이용객이 조금 줄어요.':'시청과 연결된 육지 도로 두 곳에 역을 지으면 열차가 다닙니다. 역에서 각각 4칸 안에 있는 집과 일터를 서로 다른 역으로 연결하세요.')+'</p>';
 const actions={map23:()=>goBuild('metro'),line1:()=>railway(1),line2:()=>railway(2),hotspot:()=>{
   if(!tr.hot){close();tell('아직 정체된 구간이 없어요');return}
   goBuild('metro');View.center(...City.xy(tr.hot),true)
 }};
 if(!ready){delete actions.line1;delete actions.line2}
 if(plan){
   html=btn('plan23','추천 노선 검토 · '+fmt(plan.price)+'원','primary')+html;
   actions.plan23=()=>confirmLine(plan.keys,n)
 }
 if(line.length){
   html+=pair(btn('focus23','끝 역으로 이동'),btn('remove23','끝 역 철거'));
   actions.focus23=()=>{goBuild('metro');View.center(...City.xy(line.at(-1)),true)};
   actions.remove23=()=>{
     let refund=Math.floor(City.stationCost(line.at(-2),line.at(-1),n)*.25);
     menu(n+'호선 '+stopName(line.at(-1))+' 철거',desc('도로는 유지됩니다. 철거 시 '+fmt(refund)+'원을 돌려받습니다.'+(line.length===2?' 남은 역이 하나라 '+n+'호선 운행이 중지됩니다.':''))+pair(btn('back','취소'),btn('yes','철거','warning')),{back:()=>railway(n),yes:()=>{City.retract(s,n);history=[];update();railway(n)}})
   }
 }
 html+='<p class="note">'+(n===2?'역당 3,400원과 연결 거리 한 칸당 240원이 듭니다. 역당 월 유지비는 62원입니다.':'역당 2,100원과 연결 거리 한 칸당 150원이 듭니다. 역당 월 유지비는 48원입니다.')+' 역 사이는 최소 2칸, 연장은 최대 12칸이고 역당 전력 4가 필요합니다. 한 노선에 최대 12개 역을 지을 수 있습니다.</p>'+
 (ready?'':'<p class="note">2호선은 1호선 '+City.line2Rules.stations+'개 역과 인구 '+fmt(City.line2Rules.pop)+'명부터 열려요. 지금은 '+lines[0].length+'개 역, '+fmt(s.pop)+'명이에요.</p>');
 menu('교통과 지하철',html,actions)
}
function confirmLine(keys,n=City.lineTool){
 const line=City.linesOf(s)[n-1],name=n===2?'이음 ':'해솔 ',other=City.linesOf(s)[2-n];
 let prev=line.at(-1),cost=0;
 for(let k of keys){cost+=City.stationCost(prev,k,n);prev=k}
 const draft=City.withLine(s,n,[...line,...keys]),after=City.evaluate(draft),live=n===2?after.traffic.active2:after.traffic.active1;
 const possible=s.funds>=cost;
 let html=desc(n===2?(keys.some(k=>other.includes(k))?'1호선과 갈아타는 환승역을 만들어요.':'2호선을 새 동네로 이어요.'):keys.length>1?'주거지와 일자리를 잇는 추천 구간입니다.':'선택한 도로 옆에 지하철 출입구를 만듭니다.')+
 keys.map((k,i)=>row(name+(line.length+i+1)+'역'+(other.includes(k)?' · 환승':''),'지도 ('+k+')')).join('')+
 row('혼잡도',m.traffic.congestion+'% → '+after.traffic.congestion+'%')+
 row('예상 통근 시간',m.traffic.minutes+'분 → '+after.traffic.minutes+'분')+
 row('지하철 이용객',m.traffic.riders+'명 → '+after.traffic.riders+'명')+
 row('건설비',fmt(cost)+'원')+row('남는 예산',fmt(s.funds-cost)+'원',possible?'':'red')+
 (after.supply<1?desc('전력이 부족해 열차 운행이 중지됩니다. 발전소를 먼저 지어 보세요.'):line.length+keys.length===1?desc('두 번째 역을 연결하면 운행을 시작합니다.'):!live?desc('도로가 끊긴 역이 있어 운행할 수 없어요.'):!after.traffic.riders?desc('현재 이용할 통근자가 없습니다. 집과 일터 근처를 골라 보세요.'):n===2&&!after.traffic.joined?desc('1호선과 만나는 환승역이 없으면 갈아탈 수 없어요.'):'');
 html+=pair(btn('back','취소'),possible?btn('open23',keys.length>1?'두 역 개통':'역 건설','primary'):'');
 menu(keys.length>1?'추천 노선':'역 건설 계획',html,{back:keys.length>1?()=>railway(n):close,...(possible?{open23:()=>{
   if(!City.lay(s,keys,n)){close();return tell('예산이나 역 위치를 다시 확인해 주세요')}
   City.lineTool=n;history=[];close();choose('metro');update();View.center(...City.xy(keys.at(-1)),true);
   tell((n===2?m.traffic.active2:m.traffic.active1)?'해솔 '+n+'호선 운행 중 · 이용객 '+m.traffic.riders+'명':'역 건설 완료 · 교통 메뉴에서 운행 조건을 확인하세요');beep(720,.18)
 }}:{})})
}
function emergency(){
 const a=m.hazard;if(!a)return;
 let html=row('해솔만 기상대',a.active?'발생 중 · '+a.left+'개월 남음':a.left+'개월 뒤 발생',a.ready?'green':'red')+
 desc(a.risk+' 영향은 두 달간 이어지며 이후 자동 복구됩니다.')+
 row('이달 긴급 유지비',fmt(m.responseCost)+'원')+row('재해로 인한 만족도 하락',m.stress+'%p')+
 (a.active&&a.kind==='storm'?row('침수 구간',m.traffic.flooded.size+'칸'):'')+
 row('예비 전력',m.power-m.used)+row('대응 예산',fmt(s.funds)+'원');
 const actions={ok:close};
 if(!a.ready){
   html+=desc('예보 때 560원, 발생 후에는 1,150원이 듭니다. 대응하면 남은 기간의 직접 피해가 약 81% 줄어듭니다.');
   if(s.funds>=a.price){
     html+=btn('prepare23',a.action+' · '+fmt(a.price)+'원','primary');
     actions.prepare23=()=>{if(City.respond(s)){history=[];update();beep();emergency()}}
   }else html+=desc('대응 예산이 부족합니다. 세율과 월수지를 확인하세요.')
 }else html+=row(a.action,'조치 완료','green');
 menu(a.name+(a.active?' 대응':' 예보'),html+btn('ok','도시로 돌아가기'),actions)
}
function letters(){
 const list=Object.entries(s.civic.cases).sort((a,b)=>Number(a[1].paid&&!a[1].open)-Number(b[1].paid&&!b[1].open)||Number(a[1].open)-Number(b[1].open)||b[1].since-a[1].since);
 let html=row('접수 중',list.filter(([,r])=>r.open).length+'건')+row('해결 완료',list.filter(([,r])=>!r.open).length+'건','green');
 const handlers={};
 if(m.hazard){html+=btn('forecast23',m.hazard.name+' 대응 현황');handlers.forecast23=emergency}
 if(!list.length)html+=desc('접수된 민원이 없습니다. 통근과 생활 여건이 달라지면 새 편지가 도착합니다.');
 const numbers={commute:m.traffic.congestion+'% · '+m.traffic.riders+'명',platform:s.civic.line.length+'개 역',clinic:Math.round(100*m.health)+'%',park:Math.round(100*m.green)+'%',power:m.power+' / '+m.used,road:m.offline+'칸',jobs:m.jobs+' / '+Math.ceil(s.pop*.72)};
 for(const [id,r] of list){
   const [subject,name,message,goal,next,value]=City.petitions[id],control='case_'+id;
   html+='<section class="notice23">'+row(name,monthName(r.since))+'<h3>'+subject+'</h3>';
   if(r.open){
     html+='<p class="letter23">“'+message+'”</p><p class="note">'+goal+'</p>'+row('현재',numbers[id])+btn(control,next==='traffic'?'교통과 지하철 보기':types[next][0]+' 짓기','primary');
     handlers[control]=next==='traffic'?()=>railway():()=>goBuild(next)
   }else{
     html+=row(monthName(r.solved)+' 해결',r.paid?'지급 완료':'보상 대기','green');
     if(!r.paid){html+=btn(control,fmt(value)+'원 받기','primary');handlers[control]=()=>{if(City.receive(s,m,id)){history=[];update();beep();letters()}}}
   }
   html+='</section>'
 }
 menu('시민 민원',html+'<p class="note">조건을 충족하면 자동으로 해결됩니다. 같은 유형의 민원은 다시 들어올 수 있고, 보상은 유형별로 한 번 지급됩니다.</p>',handlers)
}
$('citizen').onclick=letters;$('transit').onclick=()=>railway();$('warning23').onclick=emergency;

function notebook(){
 let html=desc('사진관 주인 윤슬과 함께 같은 자리에서 달라지는 해솔만을 기록합니다. 깃발에서 임무를 확인하고 보상을 받아 이야기를 이어 가세요.');
 for(const [i,a] of City.eras.entries()){
   html+='<div class="eraRow '+(i===City.era(s)?'activeAge':'')+'"><b>'+a.year+'　'+a.name+(i===City.era(s)?' · 현재':'')+'</b><p class="note">'+a.note+'</p></div>';
 }
 if(View.is3D)html+=btn('compare','같은 구도로 시대 비교하기','primary');
 if(s.goal)html+='<h3>완료한 이야기</h3>'+City.quests.slice(0,s.goal).map((q,i)=>'<details><summary>'+String(i+1).padStart(2,'0')+'　'+q[0]+'</summary>'+desc(q[1])+'</details>').join('');
 const told=City.saga.slice(0,s.story33?.step||0);
 if(told.length)html+='<h3>'+City.sagaChapter+'</h3>'+told.map((q,i)=>'<details><summary>'+(City.quests.length+i+1)+'　'+q[0]+'</summary>'+desc(q[1])+'</details>').join('');
 menu('해솔만 사진관',html+btn('back','시장 임무로 돌아가기'),{back:mission,...(View.is3D?{compare:()=>{close();lens(0)}}:{})})
}
function mission(){
 let q=City.progress(s,m);
 const saga=!q&&City.sagaProgress(s,m);
 if(saga)return sagaMission(saga);
 if(!q)return menu('같은 자리에서',desc('윤슬이 사진 두 장을 나란히 걸었습니다. 첫 가족이 이삿짐을 내리던 부두, 그리고 그 집 아이가 찍은 오늘의 도시. 두 사진 속 등대는 꼭 같은 자리에 있습니다. 도현이 켠 불빛도, 막차를 탄 딸도, 남겨 둔 골목도 이제 사진 속에 있습니다.')+row('완료한 임무',City.quests.length+City.saga.length+'개')+row('현재 인구',fmt(s.pop)+'명')+btn('album','해솔만 사진관')+btn('ok','계속 운영','primary'),{album:notebook,ok:close});
 const island=s.goal===5&&City.eastReady(s,m);
 const schoolEast=s.goal===7&&m.houses.some(b=>b.x>=9&&!City.served(m,'school',b.x,b.y));
 const extra=[
   '', '',row('예비 전력',Math.max(0,m.power-m.used)+' / 80'),'','',desc(island?'다리가 연결돼 있어요. 동쪽 주거 부지에 바로 지을 수 있어요.':'동쪽 섬의 빈 땅까지 도로를 연결해 주세요.'),row('현재 만족도',m.mood+'%'),
   desc('주택에서 공원은 4칸, 학교는 7칸까지 닿습니다. 도로가 연결돼 있어야 해요.'),
   desc('주택과 상점 모두 동쪽 섬에 있어야 합니다. 가로와 세로 거리를 더해 3칸 이내로 배치하세요.'),
   row('이달 예비 전력',m.power-m.used+' / 80',m.power-m.used>=80?'green':'red'),
   row('연도',2027+Math.floor(s.month/12)+' / 2040')+row('인구',fmt(s.pop)+' / 4,200')+row('만족도',m.mood+'% / 88%')
 ][s.goal]||'';
 const label=['주거 지구 짓기','상업 지구 짓기','풍력 발전소 짓기','학교 짓기','병원 짓기',island?'동쪽 섬에 주택 짓기':'동쪽 도로 연결','도시 현황 보기',schoolEast?'섬에 학교 짓기':'섬에 공원 짓기','섬에 상점 짓기','발전소 짓기','도시 현황 보기'][s.goal];
 menu(q.title,row(City.chapter(s.goal),(s.goal+1)+' / '+City.quests.length,'green')+desc(q.detail)+extra+
 row(q.label,q.n+' / '+q.max)+'<div class="progress"><span id="questbar" style="display:block;height:100%;background:#36bb91;width:'+100*q.n/q.max+'%"></span></div>'+
 row('보상',fmt(q.reward)+'원','green')+
 (q.done?btn('claim','보상 받기','primary'):btn('go',label,'primary'))+btn('album','해솔만 사진관 · '+eraName()),
 {album:notebook,...(q.done?{claim:()=>{let prize=City.claim(s,m);history=[];update();beep(880,.3);mission();tell(fmt(prize)+'원 지급')}}:{go:()=>{
   if([6,10].includes(s.goal))return growth();
   close();if([5,7,8].includes(s.goal))View.center(11,-1,true);
   choose(['home','shop','wind','school','clinic',island?'home':'road','hand',schoolEast?'school':'park','shop','wind'][s.goal]);
 }})})
}
const sectors30=[['home','주거','#85e6bb'],['shop','상업','#87c6ff'],['mill','산업','#ffcb83']];
function paintGrowth(){
 const g=$('growth30');
 $('grade30').textContent=City.ranks[City.rank(s.pop)][0];
 const text=sectors30.map(([t,n])=>n+' '+m.demand[t]).join(' · ');
 g.title='도시 성장 분석 · '+text;
 $('meters30').innerHTML=sectors30.map(([t,n,col])=>'<i style="--bar-color:'+col+'"><b style="height:'+Math.max(5,m.demand[t])+'%"></b></i>').join('');
 for(const [t] of sectors30){
   const b=$('need-'+t);
   if(b){b.style.width=m.demand[t]+'%';b.title='수요 '+m.demand[t]}
 }
}
let grownTimer31;
function showGrowth31(lots){
 const link=$('promotion31'),city=s;
 clearTimeout(grownTimer31);
 link.hidden=false;link.textContent=lots.length+'곳이 성장했어요　›';
 grownTimer31=setTimeout(()=>link.hidden=true,8500);
 link.onclick=()=>{
   link.hidden=true;
   if(s!==city)return;
   const go=p=>{close();choose('hand');View.center(p.x,p.y,true);inspect(p.x,p.y)};
   if(lots.length===1)return go(lots[0]);
   const actions={};
   const list=lots.map((p,i)=>{
     actions['visit31'+i]=()=>go(p);
     return btn('visit31'+i,types[p.t][0]+'　'+City.tier(p)+'단계 · '+p.x+', '+p.y+'　›')
   }).join('');
   menu('이번 분기에 성장한 건물',list,actions)
 }
}
function buildingGoals(b){
 const l=City.tier(b),more=City.blockers(s,m,b);
 return row('성장 단계',l+' / 5','green')+(l===5?desc('최고 단계까지 성장했어요.'):
   row('다음 단계',City.capacityOf({...b,l:Math.min(3,l+1),rise:l+1})+(b.t==='home'?'명 거주':'개 일자리'))+
   '<div class="brief30"><strong>'+(more.length?'다음 성장 조건':'심사 대상이에요')+'</strong>'+
   desc(more.length?more.join(' · '):'다음 심사까지 '+(3-s.month%3)+'개월 남았어요. 분기마다 후보의 약 10%가 성장해요.')+'</div>')
}
function serviceMap(t){
 close();choose('hand');View.overlay=t;$('layers').classList.add('on');
 textHint('<b>'+types[t][0]+' '+City.services[t]+'칸</b> · 초록 이용 가능 / 빨강 부족');
 $('growth30').hidden=true;
}
function growth(){
 const i=City.rank(s.pop),rank=City.ranks[i],next=City.ranks[i+1],a=City.advice(s,m);
 const label=[5,7,8].includes(s.goal)&&!City.progress(s,m)?.done?'동쪽 섬 임무 보기':a.tool==='budget'?'예산 조정':a.tool==='metro'?'교통 검토':a.tool==='hand'?'건물 살펴보기':types[a.tool][0]+' 짓기';
 const pct=next?Math.max(1,Math.round(100*(s.pop-rank[1])/(next[1]-rank[1]))):100;
 const handlers={suggest30:()=>[5,7,8].includes(s.goal)&&!City.progress(s,m)?.done?mission():a.tool==='budget'?finance():a.tool==='metro'?railway():goBuild(a.tool,a.lots31),fin30:finance,plan30:ranksPanel};
 let html='<div class="milestone30"><div><small>'+rank[0]+'</small><strong>'+fmt(s.pop)+'명</strong></div><div class="next30">'+(next?next[0]+'까지<br><b>'+fmt(next[1]-s.pop)+'명</b>':'최고 등급 달성')+'</div></div>'+
   '<div class="track30"><b style="width:'+pct+'%"></b></div>'+
   '<div class="brief30"><strong>'+a.title+'</strong>'+desc(a.detail)+btn('suggest30',label,'primary')+'</div>'+
   ((m.gaps.length||m.serviceLoss||m.serviceCost)?'<div class="service31">'+
    row(m.gaps.length?'생활 서비스 부족':'서비스 회복 중',m.serviceCost?'월 '+fmt(m.serviceCost)+'원 추가':'유예 '+Math.max(0,24-(s.service31||0))+'개월')+
    desc((m.gaps.length?m.gaps.map(g=>g[1]).join(' · ')+'.':'남은 회복 기간은 '+Math.ceil(Math.max(0,s.service31-24)/6)+'개월이에요.')+
     (m.serviceLoss?' 지금은 만족도가 '+m.serviceLoss+'%p 낮아요.':'')+' 부족한 항목을 해소하면 부담이 줄어요.')+'</div>':'')+
   desc('분기마다 조건을 갖춘 주택과 상점의 약 10%가 성장해요. '+(s.month<24?'첫 2년은 최대 1곳이에요.':'최대 3곳까지 자라요.'))+'<h3>개발 수요</h3><div class="demand30">';
 for(const [t,n,col] of sectors30){
   const v=m.demand[t];handlers['go30'+t]=()=>goBuild(t);
   html+='<button id="go30'+t+'" style="--bar-color:'+col+'" aria-label="'+n+' 수요 '+v+' · 짓기"><span>'+n+'</span><div class="track30"><b style="width:'+v+'%"></b></div><b>'+v+'</b><small>'+(v>=65?'높음':v>=35?'보통':'낮음')+'</small><span>›</span></button>'
 }
 handlers.marks33=landmarks33;
 html+='</div><p class="note">100에 가까울수록 더 필요해요. 막대를 누르면 건설을 시작합니다.</p>'+
 pair(btn('fin30','예산과 세율'),btn('plan30','도시 등급'))+btn('marks33','랜드마크 '+City.landmarks(s).length+' / '+Object.keys(City.marks).length)+
 '<h3>생활권 지도</h3><div class="service30">';
 for(const [t,v] of [['school',m.education],['clinic',m.health],['park',m.green]]){
   handlers['cover'+t]=()=>serviceMap(t);
   html+=btn('cover'+t,types[t][0]+'<b>'+Math.round(100*v)+'%</b>')
 }
 html+='</div><p class="note">도로가 연결된 주택 중 시설을 이용할 수 있는 비율이에요. 시설을 누르면 지도에서 확인할 수 있어요.</p>'+
 row('주택 입주율',Math.round(100*Math.min(1,s.pop/Math.max(1,m.housing)))+'%')+
 row('예상 정착 인구',fmt(m.target)+'명')+row('다음 건물 심사',(3-s.month%3)+'개월 후');
 menu('도시 성장 분석',html,handlers)
}
function ranksPanel(){
 const i=City.rank(s.pop);
 const html=City.ranks.map(([name,limit],j)=>row((j===i?'●  ':'')+name,(limit?fmt(limit)+'명':'시작')+(j===i?' · 현재':''),i===j?'green':'')).join('');
 menu('도시 등급',html+desc('인구에 따라 등급이 바뀝니다. 중도시부터 4단계, 대도시부터는 역세권에서 5단계 건물이 자랄 수 있어요. 기존 건물은 인구가 줄어도 유지됩니다.')+btn('rankBack','성장 분석으로','primary'),{rankBack:growth})
}
function budget30(){
 let active=City.policyOf(s),debt=City.debtOf(s);
 const handlers={fback:finance,loan:()=>{
    menu(debt?'도시 채권 상환':'도시 채권 발행',desc(debt?'남은 '+debt+'회분 '+fmt(debt*370)+'원을 지금 모두 납부합니다. 이자 할인은 없습니다.':'12,000원을 조달하고 매달 370원씩 36개월 동안 총 13,320원을 갚아요. 상환 중에는 추가 발행할 수 없어요.')+
      pair(btn('noLoan','취소'),btn('yesLoan',debt?'전액 상환':'발행','primary')),{
        noLoan:budget30,yesLoan:()=>{if(!City.financeAction(s,debt?'settle':'borrow'))return tell('보유 자금을 확인하세요');history=[];update();budget30()}
      });
   }};
 const html=City.spending.map((name,i)=>{
   const proj=City.evaluate({...s,budget30:i});
   handlers['budget'+i]=()=>{s.budget30=i;update();budget30()};
   return btn('budget'+i,name+(i===active?' ✓':'')+'　'+amount(proj.net)+'원/월 · 만족도 '+proj.mood+'%',i===active?'primary':'')
 }).join('');
 menu('운영 예산과 채권',reliefInfo()+desc('운영 예산을 누르면 바로 적용돼요. 절약은 운영비 18%와 만족도 7%p를 줄이고, 집중은 운영비 16%와 만족도 4%p를 늘려요.')+html+
 '<h3>월 지출</h3>'+row('도로·시설·행정 운영',fmt(m.operations)+'원')+row('노후 시설 정비',fmt(m.maintenance)+'원')+row('생활 서비스 추가 비용',fmt(m.serviceCost)+'원')+
 row('지하철·재해 대응',fmt(m.traffic.cost+m.responseCost)+'원')+(m.sightFee?row('랜드마크 운영',fmt(m.sightFee)+'원'):'')+row('채권 상환액',fmt(m.repayment)+'원')+row('긴급 대출 상환',fmt(m.emergencyPay)+'원')+row('총지출',fmt(m.fees)+'원')+
 '<h3>도시 채권</h3>'+row('보유 예산',fmt(s.funds)+'원')+row('남은 상환액',debt?fmt(debt*370)+'원 · '+debt+'개월':'없음')+
 (debt&&debt*370>s.funds?desc('전액 상환할 자금이 부족해요.'):btn('loan',debt?'전액 상환 검토':'12,000원 발행 검토'))+btn('fback','도시 현황으로'),{
    ...handlers,...(debt&&debt*370>s.funds?{loan:null}:{})
 })
}
$('growth30').onclick=growth;

function finance(){
 let advise=m.offline?'도로가 끊긴 구역이 '+m.offline+'칸입니다. 시청까지 이어지는 도로를 놓아 주세요.':m.supply<1?'전력이 부족합니다. 도로 옆에 발전소를 지으세요.':m.jobs<s.pop*.72?'일자리가 부족합니다. 상업·산업 지구를 추가하세요.':m.housing<=s.pop?'새 주민이 살 집이 부족합니다. 주거 지구를 추가하세요.':'현재 여건에서 예상 정착 인구는 '+fmt(m.target)+'명입니다.';
 menu('도시 현황',reliefInfo()+pair(btn('growthStats','성장 분석'),btn('plans30','예산과 채권'))+desc(advise)+row('상업 경기 변동',amount(m.cycle)+'%')+row('시정 효과 수입 / 정책 비용',amount(m.extra34)+'원 / '+fmt(m.policy34.cost)+'원')+row('운영 예산',City.spending[City.policyOf(s)])+row('도로 혼잡도',m.traffic.congestion+'%')+row('정체 손실 / 운임 수입',fmt(m.lost)+'원 / '+fmt(m.traffic.fares)+'원')+(m.sights.length?row('랜드마크 방문 수입 / 운영비',fmt(m.visitors)+'원 / '+fmt(m.sightFee)+'원'):'')+row('지하철 / 재해 유지비',fmt(m.traffic.cost)+'원 / '+fmt(m.responseCost)+'원')+row('주민 / 수용 인원',fmt(s.pop)+' / '+fmt(m.housing))+row('일자리 / 필요 인원',fmt(m.jobs)+' / '+fmt(Math.ceil(s.pop*.72)))+row('전력 사용 / 생산',m.used+' / '+m.power)+row('공원 이용 가능 가구',Math.round(m.green*100)+'%')+
 '<div class="rule"></div>'+row('월 수입',fmt(m.income)+'원')+row('월 유지비',fmt(m.fees)+'원')+row('월 수지',amount(m.net)+'원',m.net<0?'red':'green')+
 '<div class="rule"></div><label class="row" for="tax">세율 <strong id="taxLabel">'+s.tax+'%</strong></label><input type="range" id="tax" min="5" max="16" value="'+s.tax+'"><p id="estimate" class="note"></p>'+
 btn('apply','세율 적용','primary'),{growthStats:growth,plans30:budget30,apply:()=>{s.tax=+$('tax').value;update();close();tell('세율을 '+s.tax+'%로 조정했어요')}});
 $('tax').oninput=()=>{let a=City.evaluate({...s,tax:+$('tax').value});$('taxLabel').textContent=$('tax').value+'%';$('estimate').textContent='예상 월 수지 '+amount(a.net)+'원  ·  만족도 '+a.mood+'% · 예상 인구 '+fmt(a.target)+'명'};$('tax').oninput()
}
function routines(){
 const h=City.lighting(s,preset).hour,people=View.residents(h);
 const links={back:town};
 const list=people.map(({name,job,task,place},i)=>{
   links['visit'+i]=()=>{close();choose('hand');View.center(place.x,place.y,true);inspect(place.x,place.y)};
   return row(name+' · '+job,task)+btn('visit'+i,types[place.t][0]+' 위치 보기')
 }).join('');
 menu('시민의 하루',row(monthName(s.month)+' · '+City.seasons[City.season(s)],Math.floor(h)+'시 · '+City.activity(h),'green')+
 desc(people.length?'대표 시민의 일과예요. 상점과 학교, 공원이 늘어나면 하루를 보내는 장소도 달라져요.':'도로와 연결된 주택을 지으면 주민의 하루를 확인할 수 있어요.')+list+btn('back','시청으로 돌아가기'),links)
}
function town(){
 menu('시청',btn('cityGrowth',City.ranks[City.rank(s.pop)][0]+' · 성장 분석','primary')+row('현재 시대',eraName(),'green')+(View.residents?btn('routine','시민의 하루 · '+City.activity(City.lighting(s,preset).hour)):'')+desc('부두 사진관에 첫 두 가족의 사진이 걸립니다. 2040년, 이 자리에서 어떤 풍경을 찍게 될까요?')+btn('album','해솔만 사진관 · 시대별 변화')+
 '<label for="name">도시 이름</label><input id="name" type="text" autocomplete="off" maxlength="7">'+btn('rename','이름 저장','primary')+pair(btn('quest','시장 임무'),btn('budget','도시 현황')),{cityGrowth:growth,...(View.residents?{routine:routines}:{}),album:notebook,rename:()=>{let n=$('name').value.trim();if(!n)return $('name').focus();s.name=n;update();close()},quest:mission,budget:finance});$('name').value=s.name
}
function inspect(x,y){
 const b=s.tiles[key(x,y)],t=b?.t||(land(x,y)?'wild':'sea');
 if(t==='hall')return town();
 if(t==='road'){
   const k=key(x,y),lines=City.linesOf(s),stop=lines.some(l=>l.includes(k)),busy=m.traffic.loads.get(k);
   const open=[1,2].filter(n=>(n===1||City.line2Ready(s))&&!lines[n-1].includes(k)&&!City.quote(s,m,k,n).error);
   const remove=!b.f&&!stop;
   return menu(stop?stopName(k):land(x,y)?'도로':'해솔만 다리',
     row('통행 상태',busy==null?'도로 단절':m.traffic.flooded.has(k)?'침수 · 감속':busy>=75?'정체':busy>=40?'서행':'원활')+
     row('구간 혼잡도',(busy??0)+'%')+open.map(n=>btn('stop'+n,n===1?'여기에 지하철역 건설':stop?'2호선 환승역으로 연결':'2호선 역 건설',n===1||stop?'primary':'')).join('')+btn('traffic23','교통과 지하철')+(remove?btn('remove','철거 검토'):'')+btn('ok','지도 보기'),
     {ok:close,traffic23:()=>railway(),...Object.fromEntries(open.map(n=>['stop'+n,()=>confirmLine([k],n)])),...(remove?{remove:()=>{close();choose('clear');preview([x,y])}}:{})})
 }
 if(!b){
   if(!City.bounds(x,y))return tell('도시 경계 밖이에요');
   menu(types[t][0],desc(types[t][2])+btn('build','여기에 도로 놓기','primary')+(t==='wild'?btn('house','여기에 주거 지구 짓기'):''),{build:()=>{close();choose('road');preview([x,y])},...(t==='wild'?{house:()=>{close();choose('home');preview([x,y])}}:{})});return
 }
 if(b.m33&&City.marks[b.m33]){
   const a=City.marks[b.m33],left=b.build!=null,on=m.conn.has(key(x,y));
   return menu(a.name,desc(a.note)+(left?row('진행 상황',workLabel(b),on?'green':'red')+row('남은 시간',Math.ceil((City.durations.park-b.build)*a.work/City.durations.park)+'초'):row('월 운영비',fmt(a.fee)+'원')+row('만족도','+'+a.mood+'%p','green'))+
     row('도로 연결',on?'연결됨':'끊김',on?'green':'red')+btn('all33','랜드마크 모두 보기')+btn('raze33','철거 검토')+btn('ok','지도로 돌아가기','primary'),{ok:close,all33:landmarks33,raze33:()=>
     menu(a.name+' 철거',desc('철거하면 '+fmt(Math.floor(a.price*.25))+'원을 돌려받아요. 되돌릴 수 없어요.')+pair(btn('back','취소'),btn('yes','철거','warning')),{back:()=>inspect(x,y),yes:()=>{City.raze(s,x,y);history=[];update();close();beep(220,.17);tell('철거했어요')}})})
 }
 if(b.build!=null){
   const connected=m.conn.has(key(x,y));
   return menu(types[t][0]+' 공사',row('진행 상황',workLabel(b),connected?'green':'red')+row('남은 시간',Math.ceil(City.durations[t]-b.build)+'초')+desc(!connected?'시청과 연결된 도로가 두 칸 안에 있어야 공사를 재개합니다.':rate?'창을 닫으면 공사가 계속됩니다. 준공 후 시설이 가동됩니다.':'현재 일시 정지 상태입니다. 창을 닫고 재생을 눌러 주세요.')+btn('remove','공사 취소 검토')+btn('ok','지도 보기','primary'),{ok:close,remove:()=>{close();choose('clear');preview([x,y])}})
 }
 let more=t==='home'?row('주거 정원',City.capacityOf(b)+'명')+row('가까운 공원',m.near(b,m.parks,4)?'있음':'없음')+row('교육 / 의료',(m.near(b,m.schools,7)?'있음':'없음')+' / '+(m.near(b,m.clinics,7)?'있음':'없음')):t==='shop'||t==='mill'?row('일자리',City.capacityOf(b)+'개'):'';
 let connected=m.conn.has(key(x,y));
 menu(t==='road'&&!land(x,y)?'해솔만 다리':types[t][0],desc(types[t][2])+(t!=='light'?row('도로 연결',connected?'연결됨':'끊김',connected?'green':'red'):'')+more+(t==='shop'||t==='home'?buildingGoals(b):'')+(t==='home'&&(b.keep33||City.tier(b)===1)?btn('keep33',b.keep33?'보존 지정 해제':'골목 보존 지정 · 높아지지 않아요'):'')+(b.f?row('용도','보존 시설'):btn('remove','철거 검토'))+btn('ok','지도로 돌아가기','primary'),{ok:close,...($33(b)?{keep33:()=>{if(b.keep33)delete b.keep33;else b.keep33=true;history=[];update();inspect(x,y)}}:{}),...(!b.f?{remove:()=>{close();choose('clear');preview([x,y])}}:{})})
}
const $33=b=>b.t==='home'&&(b.keep33||City.tier(b)===1);
function help(){
 menu('시장 안내서',btn('again31','첫 건설 안내 다시 보기')+desc('시장실에서 공약 3개를 정하면 4년 뒤 선거가 열려요. 지지율 60%와 공약 2개 이행을 목표로 하세요. 자유 건설에서는 선거 없이 예산과 건설을 관리해요.')+'<h3>시장의 선택</h3>'+desc('성장 분석에서 수요와 다음 목표를 확인하세요. 주거·상업은 5단계까지 성장해요. 4단계부터는 교통이 중요하고, 5단계는 운행 중인 역이 가까워야 합니다.')+'<h3>구역을 한 번에 바꾸려면</h3>'+desc('주거·상업·산업·공원·철거를 선택하고 구역을 켜세요. 두 모서리를 차례로 누르거나 드래그한 뒤 비용과 영향을 확인하고 확정합니다. 도로는 드래그로 길게 이어요. 두 손가락으로 지도를 이동할 수 있어요.')+'<h3>지도를 둘러보세요</h3>'+desc('드래그로 이동하고 두 손가락 또는 휠로 확대해요. 이동 도구로 건물을 누르면 상세 정보를 볼 수 있습니다.')+
 (View.is3D?desc('회전 버튼이나 두 손가락 비틀기로 방향을 바꿔요. 마우스 오른쪽 드래그는 시점 높이도 바꿉니다.'):'')+
 '<h3>도로를 먼저 연결하세요</h3>'+desc('도로 도구로 한 칸을 누르거나 길게 그리세요. 시청에서 이어지는 도로에서 두 칸 안에 건물을 지어야 운영됩니다. 겹친 지도 버튼으로 연결 상태를 확인하세요.')+
 '<h3>공사와 준공</h3>'+desc('주거 12초, 상업 16초, 산업 20초가 걸립니다. 도로와 다리는 즉시 놓입니다. 공사 중에는 시설이 가동되지 않으며, 도로가 끊기면 공사도 중단됩니다. 공사 표시를 누르면 현장으로 이동할 수 있어요.')+'<h3>입주와 건물 성장</h3>'+desc('상점과 공장으로 일자리를 만드세요. 전력이 충분하고 만족도가 75% 이상이면 분기마다 후보의 약 10%가 성장해요. 처음 2년은 최대 1곳, 그다음은 최대 3곳이에요. 주택과 상점이 한 곳씩 자랄 때마다 여건을 다시 확인해요. 공원과 학교가 가까운 주택은 입주율이 높아지면 아파트로 자라며, 3단계부터 병원도 필요해요.')+
 '<h3>교통과 민원</h3>'+desc('오른쪽 열차 버튼을 누르면 혼잡한 도로와 지하철을 볼 수 있습니다. 추천 노선을 검토하거나 육지 도로 두 곳에 역을 지으세요. 민원함에서는 시민의 요청과 완료 보상을 확인합니다.')+
 '<h3>2호선과 랜드마크</h3>'+desc('1호선 '+City.line2Rules.stations+'개 역과 인구 '+fmt(City.line2Rules.pop)+'명을 갖추면 2호선을 지을 수 있어요. 1호선 역을 그대로 누르면 환승역이 됩니다. 랜드마크는 시설 메뉴에서 짓고, 역이 가까울수록 방문 수입이 늘어요.')+
 '<h3>기상 특보</h3>'+desc('태풍, 폭염, 폭설이 발생하기 두 달 전부터 예보가 뜹니다. 특보를 눌러 대응하면 피해가 줄어듭니다. 미리 대응하는 편이 저렴해요.')+
 '<h3>예산과 시간</h3>'+desc('자금 표시를 누르면 세율을 조정할 수 있어요. 한 달은 보통 30초, 빠르게 10초, 매우 빠르게 4초예요. 공사 시간은 보통 속도 기준입니다. 메뉴를 열거나 화면을 떠나면 시간이 멈춥니다. 임무 보상은 왼쪽 깃발에서 받으세요.')+
 '<p class="note">키보드  1~8 도구 · 방향키 이동 · Q/E 회전 · Space 일시 정지 · Esc 취소 · Z 되돌리기</p>'+btn('ok','시작하기','primary'),{ok:close,again31:()=>{close();guide31()}})
}
function replace(a,detached=false,fresh31=false){
 if(devices?.linked&&!detached)return devices.separate(a,fresh31);
 try{localStorage.setItem(storage+'-before',JSON.stringify(s))}catch{}
 if(opening)leaveIntro();
 if(lesson31)guide31(3);$('promotion31').hidden=true;s=migrate(a);history=[];View.overlay=false;$('layers').classList.remove('on');View.center();choose('hand');update();close();
 // A new city always starts running at normal speed, whatever the previous one used.
 if(!a.month&&!a.elapsed)speed(1);
 if(fresh31)guide31();else tell('도시를 불러왔어요')
}
function confirmNew(blank){
 menu('새 도시 시작',desc((blank?'시청과 짧은 도로만 있는 땅':'건물과 도로가 있는 해안 마을')+'에서 시작합니다. 현재 도시는 이전 도시로 한 번 보관됩니다. 별도로 남기려면 먼저 파일로 저장하세요.')+pair(btn('back','취소'),btn('create','시작하기','primary')),{back:opening?newGame:settings,create:()=>replace(City.start(blank),false,blank)})
}
function settings(){
 let old=null;try{old=JSON.parse(localStorage.getItem(storage+'-before'))}catch{}
 menu('게임 설정',btn('officeLink34','시장실 · 정책과 공약','primary')+(preview30?desc('3.4 미리보기는 이 브라우저에만 저장해요. 기존 도시와 아이폰에는 반영되지 않습니다.')+btn('toTitle30','시작 화면으로 돌아가기'):trial34?btn('return34','선거 체험 종료'):devices?devices.settings():'')+btn('guide','시장 안내서')+
 btn('graphics',View.is3D?'2D로 전환':'3D로 전환')+
 '<h3>소리</h3><div class="lighting sound33">'+[['sound','효과음',enabled],['ambient33','환경음',ambient],['music33','음악',music]].map(([id,n,on])=>btn(id,n+(on?' 켜짐':' 꺼짐'),on?'primary':'')).join('')+'</div>'+
 (View.is3D?'<h3>3D 그래픽 · 해솔만</h3><div class="lighting quality">'+levels.map((label,i)=>btn('quality'+i,label,quality===i?'primary':'')).join('')+'</div>'+
 '<p class="note">현재 '+levels[View.level||2]+' · 변경하면 도시를 저장하고 다시 시작해요. 자동은 휴대폰에서 절전, 아이패드에서 표준을 골라요.</p>':'')+
 '<h3>시간대</h3><div class="lighting">'+City.lightModes.map((label,i)=>btn('light'+i,label,preset===i?'primary':'')).join('')+'</div>'+
 '<p class="note">자동으로 두면 세 달마다 낮과 밤이 한 번 바뀝니다. 시청에서 시간대별 시민의 하루를 살펴보세요.</p>'+
 '<h3>게임 저장</h3><p class="note">'+(trial34?'선거 체험은 자동 저장되지 않아요. 필요한 경우 파일로 저장하세요.':stored?(devices?.linked?'이 기기에 먼저 저장하고 변경 사항을 동기화합니다.':'이 브라우저에 자동 저장됩니다.'):'브라우저 저장 공간이 부족합니다. 파일로 저장하세요.')+'</p>'+
 pair(btn('export','파일로 저장'),btn('import','불러오기'))+(!View.is3D?btn('mapCard31','지도 사진 저장'):'')+
 '<p class="note">'+(demo?'체험 도시는 내 도시와 별도로 저장됩니다.':'웹 2.0~3.4의 도시 JSON을 불러올 수 있어요.')+'</p>'+
 (valid(old)?btn('restore','이전 도시 복구'):'')+'<h3>새 도시</h3>'+pair(btn('village','해안 마을'),btn('blank','빈 땅'))+
 '<p class="note">마루시티 3.4 · '+(official29?'웹':'미리보기')+' · 시장의 선택 · '+(View.is3D?'3D':'2D')+'</p>',
 {officeLink34:office34,...(preview30?{toTitle30:()=>{save();if(stored)location.reload()}}:{}),...(trial34?{return34:()=>location.replace(location.pathname)}:devices?devices.controls():{}),guide:help,sound:()=>{enabled=!enabled;try{localStorage.setItem(storage+'-sound',enabled?'1':'0')}catch{}beep();settings()},
 ambient33:()=>{ambient=!ambient;try{localStorage.setItem(storage+'-ambient',ambient?'1':'0')}catch{}mixAt=0;wake();settings()},
 music33:()=>{music=!music;try{localStorage.setItem(storage+'-music',music?'1':'0')}catch{}mixAt=0;wake();settings()},
 ...(!View.is3D?{mapCard31:()=>{season24=City.season(s);photoLight=preset;savePhoto31()}}:{}),
 graphics:()=>{try{save();if(!stored)return;localStorage.setItem(storage+'-flat',View.is3D?'1':'0');location.reload()}catch{tell('브라우저 저장 권한을 확인하세요')}},
 ...(View.is3D?Object.fromEntries(levels.map((_,i)=>['quality'+i,()=>{
   if(quality===i)return;
   try{save();if(!stored)return;localStorage.setItem(storage+'-quality',String(i));location.reload()}catch{tell('브라우저 저장 권한을 확인하세요')}
 }])):{}),
 ...Object.fromEntries(City.lightModes.map((label,i)=>['light'+i,()=>{
   preset=i;View.mode?.(preset);try{localStorage.setItem(storage+'-lighting',String(i))}catch{}
   close();tell('시간대 · '+label);
 }])) ,
 export:()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='MaruCity-3.4.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},
 import:()=>$('loadFile').click(),village:()=>confirmNew(false),blank:()=>confirmNew(true),...(valid(old)?{restore:()=>replace(old)}:{})})
}
$('loadFile').onchange=async e=>{
 let file=e.target.files[0];if(!file)return;e.target.value='';
 try{
   if(file.size>1024000)throw Error();let data=JSON.parse(await file.text());if(!valid(data))throw Error();
   menu('도시 불러오기',desc('인구 '+fmt(data.pop)+'명의 도시를 불러옵니다. 현재 도시는 이전 도시로 한 번 보관됩니다.')+pair(btn('cancel','취소'),btn('yes','불러오기','primary')),{cancel:settings,yes:()=>replace(data)})
 }catch{menu('저장 파일 오류',desc('마루시티에서 저장한 JSON 파일을 선택해 주세요.')+btn('back','돌아가기'),{back:opening?close:settings})}
};

function pic(e){
 let n=e.dataset.pic;
 if(View.is3D)e.innerHTML=icon(n);else e.append(Art.generateIcon(n))
}
$('tools').innerHTML=Object.entries(names).map(([k,label],i)=>'<button data-t="'+k+'" title="'+(types[k]?.[0]||label)+' ('+(i+1)+')"><i data-pic="'+k+'"></i>'+label+(['home','shop','mill'].includes(k)?'<span class="need30"><i id="need-'+k+'"></i></span>':'')+'</button>').join('');
$('tray').innerHTML=services.map(k=>'<button id="t-'+k+'"><i data-pic="'+k+'"></i>'+types[k][0]+'<small>'+fmt(types[k][1])+'원</small></button>').join('')+'<button id="t-mark"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 2v16M4 10h16M6.4 4.4l11.2 11.2M17.6 4.4 6.4 15.6M12 10 7 22m5-12 5 12M5 22h14"/></svg>랜드마크<small>18,000원~</small></button>';
if(View.is3D)$('layers').insertAdjacentHTML('afterend','<button id="orbit" class="sq box" aria-label="지도 회전" data-symbol="orbit" title="지도 회전 (Q/E)"></button>');
document.querySelectorAll('[data-symbol]').forEach(e=>e.innerHTML=icon(e.dataset.symbol));
document.querySelectorAll('[data-pic]').forEach(pic);
const hint=$('hint');
let area30=false,anchor30=null,skip30=0;
const canPaint=()=>['home','shop','mill','park','clear'].includes(tool);
function rectangle30(a,b){
 const points=[];
 for(let x=Math.max(-19,Math.min(a[0],b[0]));x<=Math.min(19,Math.max(a[0],b[0]));x++)
  for(let y=Math.max(-18,Math.min(a[1],b[1]));y<=Math.min(18,Math.max(a[1],b[1]));y++)points.push([x,y]);
 return points
}
function textHint(text,confirm=''){
 hint.hidden=!text;
 const toggle=canPaint()&&!confirm;
 $('growth30').hidden=!!text||truck||photoMode;
 hint.innerHTML=text?(toggle?'<button id="area30" aria-pressed="'+area30+'">'+(area30?'구역 ✓':'구역')+'</button>':'')+'<span>'+text+'</span>'+(confirm?'<button id="commit">'+confirm+'</button>':'')+'<button class="cancel" id="exit" aria-label="취소">'+icon('close')+'</button>':'';
 if(toggle&&text)$('area30').onclick=()=>{area30=!area30;selected=anchor30=hover=null;route=[];promptTool()};
 if(text)$('exit').onclick=()=>{if(selected||anchor30||route.length){selected=anchor30=hover=null;route=[];promptTool()}else choose('hand')};
 if(confirm)$('commit').onclick=()=>construct(route.length?route:[selected]);
}
function promptTool(){
 if(tool==='metro'){textHint('<b>'+City.lineTool+'호선</b> · 육지 도로를 선택하세요');return}
 if(tool==='mark'){textHint('<b>'+City.marks[mark33].name+'</b> · 도로 근처 빈 땅을 선택하세요');return}
 if(tool==='hand'||tool==='service'){textHint('');return}
 if(area30)return textHint('<b>'+names[tool]+'</b> · '+(anchor30?'반대쪽 모서리를 누르세요':'드래그 또는 두 모서리 선택'));
 const label=tool==='road'?'도로 80원 · 다리 480원':tool==='clear'?'철거할 곳을 선택하세요':types[tool][0]+' · '+fmt(types[tool][1])+'원';
 textHint('<b>'+label+(City.durations[tool]?' · '+City.durations[tool]+'초':'')+'</b>'+(innerWidth>750?(tool==='road'?'　드래그로 길게 건설':tool==='clear'?'':'　도로 근처 빈 땅 선택'):''))
}
function choose(t){
 area30=false;anchor30=selected=hover=null;route=[];truck=t==='service';$('tray').hidden=!truck;tool=truck?'hand':t;
 document.querySelectorAll('[data-t]').forEach(b=>{
   let yes=b.dataset.t===(truck||services.includes(t)?'service':t);b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes)
 });
 canvas.classList.toggle('build',tool!=='hand');View.overlay=false;$('layers').classList.remove('on');$('transit').classList.toggle('on',t==='metro');promptTool()
}
function preview(tile){
 const msg=City.check(s,tool,...tile);
 if(msg){tell(msg);selected=null;route=[];promptTool();return}
 quote30([tile],true)
}
function quote30(points,single=false){
 const q=City.planLots(s,m,tool,points);
 anchor30=hover=selected=null;route=[];
 if(q.error){promptTool();return tell(q.error,3500)}
 if(single)selected=q.cells[0];else route=q.cells;
 skip30=q.skipped+q.missing;
 showQuote30(q)
}
function showQuote30(q){
 const cells=q.cells, projection=City.forecast(s,m,tool,cells);
 if(!projection||q.error){selected=anchor30=null;route=[];promptTool();return tell(q.error||'예산과 위치를 다시 확인하세요')}
 const effects=projection.runway?[projection.runway+'개월 내 자금 소진 예상']:[];
 for(const [k,name,unit] of [['offline','도로 단절','곳'],['housing','주거','명'],['jobs','일자리','개'],['education','교육','%p'],['health','의료','%p'],['green','공원','%p'],['power','예비 전력',''],['mood','만족도','%p'],['net','월수지','원']]){
   if(projection[k])effects.push(name+' '+amount(projection[k])+unit);
 }
 const clear=tool==='clear',count=cells.length+'칸',summary=types[tool][0]+' '+count+' · '+fmt(Math.abs(q.total))+'원'+(clear?' 회수':'');
 const skip=skip30?' · '+skip30+'칸 제외':'';
 textHint('<b>'+summary+skip+'</b><small>'+(effects.length?effects.slice(0,3).join(' · '):'현재 도시 기준')+'</small>',clear?'철거':'건설')
}
function construct(list){
 if(!list[0])return;
 const q=City.planLots(s,m,tool,list);
 if(q.error||q.cells.length!==list.length){selected=anchor30=null;route=[];promptTool();tell(q.error||'도시가 달라졌어요. 구역을 다시 선택하세요');return}
 const draft={...s,tiles:{...s.tiles}},ops=[];
 for(const [x,y] of list){
   const a=City.put(draft,tool,x,y);
   if(a.msg)return tell(a.msg);
   ops.push(a);
 }
 s.tiles=draft.tiles;s.funds=draft.funds;
 selected=hover=anchor30=null;route=[];promptTool();
 history.push(ops);if(history.length>30)history.shift();
 let sum=q.total;update();
 let msg=tool==='clear'?'철거 완료 · '+fmt(-sum)+'원 회수':types[tool][0]+' '+ops.length+'곳 · −'+fmt(sum)+'원';
 if(City.durations[tool])msg=types[tool][0]+' '+ops.length+'곳 착공 · '+(rate?City.durations[tool]+'초 소요':'재생하면 공사가 시작돼요');
 if(ops.some(a=>!m.conn.has(a.k))&&tool!=='clear')msg='시청까지 도로를 연결하면 운영돼요';
 if(m.used>m.power&&!City.durations[tool])msg='전력이 부족해요. 시설에서 발전소를 지으세요';
 if(!City.durations[tool]&&task33()?.done)msg='임무 완료! 왼쪽 위에서 보상을 받으세요';
 beep(tool==='clear'?220:640,.17);
 if(lesson31&&tool===lesson31.target){
   const last=lesson31.step===2;guide31(lesson31.step+1,lesson31.remaining);
   if(last){choose('hand');tell('첫 동네를 만들었어요. 이제 깃발에서 임무를 확인해요.')}
 }else if(lesson31&&s.tiles[key(...lesson31.xy)])guide31(lesson31.step,lesson31.remaining);
 else tell(msg);
}
function undo(){
 if(City.restricted(s))return tell('재신임 중에는 철거와 예산 조정을 이용해 주세요.');
 let ops=history.pop();if(!ops)return;
 if(s.funds+ops.reduce((n,a)=>n+a.price,0)<0){history.push(ops);tell('복구 비용이 부족해요');return}
 for(let a of ops){if(a.old)s.tiles[a.k]=a.old;else delete s.tiles[a.k];s.funds+=a.price}
 selected=anchor30=null;route=[];promptTool();update();tell('마지막 공사를 되돌렸어요')
}
function path(a,b){
 let [x,y]=a,[u,v]=b,l=[],alongX=Math.abs(u-x)>=Math.abs(v-y);
 for(let i=0;i<80;i++){
   l.push([x,y]);if(x===u&&y===v)break;
   if((alongX&&x!==u)||y===v)x+=Math.sign(u-x);else y+=Math.sign(v-y)
 }return l
}
function compareAge(index){
 previewAge=index;
 const age=City.eras[index<0?City.era(s):index];
 $('eraInfo').textContent=(index<0?'현재 도시':'시대 미리보기')+'　'+age.name;
 document.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.age)===index));
 View.rebuild(s,m,index<0?City.era(s):index);
}
function applyLight(){
 const active=photoMode?photoLight:preset;
 View.mode?.(active);
 $('sunset').textContent=City.lightModes[active];
 $('sunset').setAttribute('aria-label','시간대 변경 · '+City.lightModes[active]);
}
let angle24=-1,season24=0,clock24=null,focal24=0;
const multipliers=[1,1.5,2,.8];
let grade25=1,clean25=false;
function showScene(clean){
 clean25=clean;
 document.body.classList.toggle('clear25',clean);
 $('show25').hidden=!clean;
}
function gradeScene(value){
 grade25=value;View.grade?.(value);
 const label=['기본','자연광','얕은 심도'][value];
 $('look25').textContent=label;
 $('look25').setAttribute('aria-label','렌즈 효과 변경 · '+label)
}
function travelLabel(){
 let label='';
 if(angle24>=8)label=angle24===9?'갈매기 추적':'보트 추적';
 if(angle24===5)label=(coarse||innerWidth<700)?'화살표로 이동 · 드래그로 둘러보기':'WASD 이동 · 드래그로 둘러보기';
 if(angle24===6)label=View.tour?.status||'자동 주행';
 if(angle24===7)label=(View.tour?.status||'드론')+((coarse||innerWidth<700)?' · 드래그로 회전':' · WASD 이동 · Q/E 고도');
 if(angle24===7){
   const flight=!!View.tour?.flying;
   const state=flight?'비행 중지':'자동 비행';
   if($('route25').textContent!==state){$('route25').textContent=state;$('route25').setAttribute('aria-pressed',flight)}
   if(flight)label=View.tour.status+' · 해솔만 상공';
   $('direction').hidden=flight
 }
 if(label&&$('rideInfo').textContent!==label)$('rideInfo').textContent=label;
}
function preview24(){
 View.preview?.(season24,clock24);
 $('season').textContent=City.seasons[season24];
 $('season').setAttribute('aria-label','계절 변경 · '+City.seasons[season24]);
 $('lapse').setAttribute('aria-pressed',clock24!==null);
 $('lapse').textContent=clock24!==null?'재생 중지':'하루 재생';
 $('rain').setAttribute('aria-pressed',!!View.raining);
}
function lens(n){
 if(!View.is3D)return;
 if(n>=5&&View.available&&!View.available(n)){
   $('eraInfo').textContent=n===8?'항로에 다리가 있어 운항을 쉬고 있어요':n===6?'차량이 다닐 도로가 필요해요':'시청에 도로를 연결하세요';
   return
 }
 if(n<0&&showcase){location.replace(location.pathname);return}
 showScene(false);$('route25').hidden=n!==7;
 if(!photoMode){photoLight=preset;season24=City.season(s);clock24=null}
 if(!photoMode||n<0)gradeScene(1);
 photoMode=n>=0;angle24=n;choose('hand');hover=null;
 $('timeline').hidden=!photoMode;compareAge(photoMode?previewAge:-1);
 document.body.classList.toggle('taking',photoMode);
 $('lens').hidden=!photoMode;$('photo').hidden=photoMode;
 $('views').hidden=n>=5;$('tourLine').hidden=n<5;
 $('direction').hidden=!(n===5||n===7);$('liftKeys').hidden=n!==7;
 $('switchCar').hidden=n!==6;$('centerTour').hidden=n===6;
 $('scenery').setAttribute('aria-pressed',n<5);
 $('sea27').setAttribute('aria-pressed',n>=8);
 $('track27').hidden=n<8;
 $('track27').textContent=n===9?'보트 보기':'갈매기 보기';
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.view)===n));
 focal24=0;$('focal').textContent='1×';
 View.photoView(n);applyLight();
 if(photoMode){preview24();travelLabel()}
}
if(View.is3D){
 document.querySelectorAll('[data-age]').forEach(b=>b.onclick=()=>compareAge(+b.dataset.age));
 $('photo').onclick=()=>lens(0);$('finishPhoto').onclick=()=>lens(-1);
 $('look25').onclick=()=>gradeScene((grade25+1)%3);
 $('hide25').onclick=()=>showScene(true);$('show25').onclick=()=>showScene(false);
 $('route25').onclick=()=>{View.tour.flight(!View.tour.flying);travelLabel()};
 $('sea27').onclick=()=>lens(View.available?.(8)===false?9:8);
 $('track27').onclick=()=>lens(angle24===9?8:9);
 $('scenery').onclick=()=>lens(0);$('centerTour').onclick=()=>lens(angle24);
 $('switchCar').onclick=()=>{View.tour.driveNext();travelLabel()};
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>lens(+b.dataset.view));
 $('season').onclick=()=>{season24=(season24+1)%4;preview24()};
 $('lapse').onclick=()=>{clock24=clock24===null?City.lighting(s,photoLight).hour:null;preview24();applyLight()};
 $('sunset').onclick=()=>{clock24=null;photoLight=(photoLight+1)%City.lightModes.length;applyLight();preview24()};
 $('rain').onclick=()=>{View.rain(!View.raining);preview24()};
 $('focal').onclick=()=>{
   const base=multipliers[focal24];focal24=(focal24+1)%multipliers.length;
   View.magnify(multipliers[focal24]/base);$('focal').textContent=multipliers[focal24]+'×'
 };
 document.querySelectorAll('[data-move]').forEach(b=>{
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);View.tour.keyDown(b.dataset.move,true);b.setAttribute('aria-pressed',true)};
   b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>{View.tour.keyDown(b.dataset.move,false);b.setAttribute('aria-pressed',false)}
 });
 window.addEventListener('keyup',e=>View.tour?.keyDown(e.code,false));
 window.addEventListener('blur',()=>View.tour?.release());
 $('shutter').onclick=savePhoto31
}
function savePhoto31(){
 const choosePhoto=kind=>{close();photoPending=kind;beep(880,.07)};
 menu('사진 저장',desc('원본은 지금 화면 그대로, 공유 카드는 도시 정보와 함께 저장해요.')+
   btn('original31','원본 사진')+btn('card31','공유 카드','primary')+
   desc('공유 카드에 도시 이름, 연도, 계절, 인구와 등급이 들어가요.'),{
     original31:()=>choosePhoto('original'),card31:()=>choosePhoto('card')
   })
}
function postcard31(image,title,year,season,people,rank){
 const wide=image.width/image.height>1.25;
 const card=document.createElement('canvas'),w=card.width=wide?1600:1200,h=card.height=wide?1200:1500;
 const ctx=card.getContext('2d'),cut=h-318,scale=Math.max(w/image.width,cut/image.height);
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 ctx.drawImage(image,(w-image.width*scale)/2,(cut-image.height*scale)/2,image.width*scale,image.height*scale);
 const ink='#0c2838',sand='#ffd594';
 ctx.fillStyle=ink;ctx.fillRect(0,cut,w,h-cut);
 const fade=ctx.createLinearGradient(0,cut-250,0,cut);
 fade.addColorStop(0,'rgba(12,40,56,0)');fade.addColorStop(1,'rgba(12,40,56,.86)');
 ctx.fillStyle=fade;ctx.fillRect(0,cut-250,w,250);
 function type(text,x,y,size,color,weight=700,align='left',max=w-128){
   ctx.textAlign=align;ctx.fillStyle=color;
   ctx.font=weight+' '+size+'px -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
   ctx.fillText(text,x,y,max)
 }
 type('M A R U   C I T Y',64,cut-39,30,'#ffffff');
 type(year+'년   ·   '+season,w-64,cut-39,34,'#ffffff',650,'right');
 ctx.fillStyle=sand;ctx.fillRect(64,cut+47,62,6);
 type(title||'마루시',60,cut+158,94,'#fffdf3',800,'left',w-365);
 type(rank,w-66,cut+149,53,sand,700,'right');
 type('인구  '+people.toLocaleString('ko-KR')+'명',64,h-63,42,'#d7e6e6',550);
 ctx.strokeStyle='#73b9bc';ctx.lineWidth=5;
 for(let j=0;j<2;j++){
   const y=h-94+j*22;ctx.beginPath();ctx.moveTo(w-207,y);
   for(let i=0;i<4;i++)ctx.quadraticCurveTo(w-189+i*36,y+18,w-171+i*36,y);
   ctx.stroke()
 }
 return card
}
const pointers=new Map();
let drag,group=false;
function pairState(){
 let [a,b]=[...pointers.values()];return [Math.hypot(b.x-a.x,b.y-a.y),Math.atan2(b.y-a.y,b.x-a.x),(b.x+a.x)/2,(b.y+a.y)/2]
}
canvas.onpointerdown=e=>{
 if(opening||modal.open)return;
 const x=e.clientX,y=e.clientY;
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x,y});
 if(pointers.size>1){group=true;drag=null;hover=selected=anchor30=null;route=[];promptTool();return}
 drag={x,y,px:x,py:y,a:View.tileAt(x,y),orbit:e.button===2,move:false,touch:e.pointerType!=='mouse'}
};
canvas.onpointermove=e=>{
 let x=e.clientX,y=e.clientY;
 if(!pointers.has(e.pointerId)){if(!selected&&!route.length&&e.pointerType==='mouse'&&tool!=='hand')hover=View.tileAt(x,y,tool==='clear');return}
 let prev=pointers.size===2?pairState():null;
 pointers.set(e.pointerId,{x,y});
 if(prev){
   let [dist,ang,cx,cy]=pairState();
   if(prev[0]>8&&dist>8){
     View.pan(cx-prev[2],cy-prev[3]);View.magnify(dist/prev[0],cx,cy);View.rotate?.(prev[1]-ang,0)
   }return
 }
 if(!drag||group)return;
 if(!drag.move&&Math.hypot(drag.x-x,drag.y-y)<6)return;
 drag.move=true;
 if(drag.orbit&&View.rotate)View.rotate((x-drag.px)*.006,(y-drag.py)*.005);
 else if(tool==='road'&&!drag.orbit){route=path(drag.a,View.tileAt(x,y));selected=null}
 else if(area30&&!drag.orbit){route=rectangle30(drag.a,View.tileAt(x,y));selected=anchor30=null}
 else View.pan(x-drag.px,y-drag.py);
 drag.px=x;drag.py=y;hover=null
};
canvas.onpointerup=e=>{
 pointers.delete(e.pointerId);if(group){if(!pointers.size)group=false;return}
 if(!drag)return;
 let a=drag;drag=null;
 if(a.orbit){if(!a.move)choose('hand');return}
 if(a.move){
   if(area30)quote30(rectangle30(a.a,View.tileAt(e.clientX,e.clientY)));
   else if(route.length&&tool==='road')quote30(route);
   return
 }
 if(truck){choose('hand');return}
 let tile=View.tileAt(e.clientX,e.clientY,tool==='hand'||tool==='clear');
 if(photoMode)return;
 if(tool==='metro'){
   const k=key(...tile);if(City.linesOf(s)[City.lineTool-1].includes(k))return railway();
   const q=City.quote(s,m,k);if(q.error)return tell(q.error);return confirmLine([k])
 }
 if(tool==='mark')return placeMark(...tile);
 if(tool==='hand')return inspect(...tile);
 if(area30){
   if(anchor30)return quote30(rectangle30(anchor30,tile));
   anchor30=selected=tile;route=[];promptTool();return
 }
 if(selected&&key(...tile)===key(...selected))return construct([tile]);
 route=[];
 preview(tile)
};
canvas.onpointercancel=()=>{group=false;drag=null;hover=selected=anchor30=null;pointers.clear();route=[];promptTool()};
canvas.onpointerleave=()=>hover=null;
canvas.oncontextmenu=e=>e.preventDefault();
canvas.addEventListener('wheel',e=>{e.preventDefault();View.magnify(Math.exp(-City.clamp(e.deltaY,-90,90)*(e.ctrlKey?.018:.0026)),e.clientX,e.clientY)},{passive:false});
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{beep();let t=b.dataset.t;choose(t===tool||t==='service'&&truck?'hand':t)});
for(let t of services)$('t-'+t).onclick=()=>choose(t);
$('t-mark').onclick=()=>{choose('hand');landmarks33()};
document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>speed(+b.dataset.rate));
$('settings').onclick=settings;$('stats').onclick=finance;$('town').onclick=town;$('mission').onclick=mission;
$('undo').onclick=undo;$('plus').onclick=()=>View.magnify(1.24);$('minus').onclick=()=>View.magnify(1/1.24);
$('center').onclick=()=>{View.center();choose('hand')};
if($('orbit'))$('orbit').onclick=()=>View.rotate(Math.PI/4,0);
$('layers').onclick=()=>{
 let on=!View.overlay;choose('hand');View.overlay=on;$('layers').classList.toggle('on',on);
 tell(on?'도로 연결 · 초록은 연결, 빨강은 단절':'기본 지도')
};
window.addEventListener('keydown',e=>{
 if(opening||modal.open||e.ctrlKey||e.metaKey||e.altKey)return;
 let k=e.code;
 if(photoMode&&k==='KeyH'){showScene(!clean25);return}
 if(photoMode&&k==='Escape'){if(clean25)showScene(false);else lens(-1);return}
 if(photoMode&&k==='Space'){e.preventDefault();$('lapse').onclick();return}
 if(photoMode&&angle24>=5&&(/^Key[WASDQE]$/.test(k)||k.startsWith('Arrow'))){
   e.preventDefault();View.tour.keyDown(k,true);return
 }
 if(photoMode&&(!['KeyE','KeyQ','Minus','Equal','Space'].includes(k)&&!k.startsWith('Arrow')))return;
 if(k==='KeyM'&&!photoMode){$('cityHall34').onclick();return}
 if(k==='Space'){e.preventDefault();speed(rate?0:prior)}
 if(k==='Escape')choose('hand');
 if(k==='KeyZ')undo();
 if(k==='KeyQ'||k==='KeyE')View.rotate?.((k==='KeyQ'?-1:1)*Math.PI/8,0);
 if(/^Digit[1-8]$/.test(k))choose(Object.keys(names)[Number(k.at(-1))-1]);
 if(k==='Minus'||k==='Equal')View.magnify(k==='Minus'?.85:1.18);
 if(k.startsWith('Arrow')){e.preventDefault();View.pan(k==='ArrowLeft'?40:k==='ArrowRight'?-40:0,k==='ArrowUp'?40:k==='ArrowDown'?-40:0)}
});
window.addEventListener('resize',()=>{
 View.resize();if(opening)return;
 civicDisplay();
 if(tool!=='hand'&&!selected&&!route.length)promptTool();
});
window.addEventListener('pagehide',()=>{save();devices?.hidden()});
document.addEventListener('visibilitychange',()=>{prev=performance.now();if(document.hidden){save();devices?.hidden()}else devices?.resume()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();save();
 // An older tablet that runs out of graphics memory restarts in the light mode.
 if(!quality&&coarse&&View.level===2)try{localStorage.setItem(storage+'-quality','1')}catch{}
 tell('그래픽 연결을 복구하고 있어요',3500)});
canvas.addEventListener('webglcontextrestored',()=>location.reload());
const perf31=preview30&&query27.get('perf')==='1';
let count31=0,since31=0,sum31=0,elapsed31=0;
function measure31(t){
 if(!since31){since31=t;return}
 count31++;
 const dt=t-since31;
 if(dt<2500)return;
 if(dt<6000){
   sum31+=count31;elapsed31+=dt;
   const meter=$('fps31');meter.hidden=false;
   meter.textContent=(View.is3D?'3D':'2D')+' · '+Object.keys(s.tiles).length+'칸 · '+(1000*sum31/elapsed31).toFixed(1)+' FPS · '+Math.round(elapsed31/1000)+'초'
 }
 since31=t;count31=0
}
function frame(t){
 requestAnimationFrame(frame);
 if(document.hidden||t-lastDraw<(View.level===1?33:View.level===3?16:coarse?32:24))return;
 if(opening){
   const delta=still||modal.open?0:Math.max(0,Math.min(.15,(t-prev)*.001));
   lastDraw=prev=t;fly+=delta;
   View.title?.(fly);View.paint(introCity,introModel,fly,delta,'hand',null,null,[]);return
 }
 if(City.frozen(s)&&!modal.open)vote31();
 else if(s.mayor34?.result&&!modal.open&&!photoMode)election34();
 devices?.beat(t);
 const realDt=Math.max(0,Math.min(.4,(t-prev)*.001));
 let dt=realDt*(modal.open?0:photoMode?1:rate);
 if(photoMode&&clock24!==null){
   clock24=(clock24+realDt)%24;View.preview(season24,clock24);
   const hour=String(Math.floor(clock24)).padStart(2,'0')+'시';
   if($('sunset').textContent!==hour)$('sunset').textContent=hour
 }
 lastDraw=prev=t;
 // Cars and people never run faster than the 3x picture, even when months fly by.
 const seen=Math.min(dt,realDt*3);gameTime+=seen;listen(t);
 if(dt>0&&!photoMode){
   if(!showcase)M34.init(s);const previous=m.hazard,prevIssue34=s.mayor34?.issue,priorAwards34=s.mayor34?.badges.length||0;
   const event=City.advance(s,m,dt,.4);
   if(event.changed){
     if(s.relief31?.stress===12||City.restricted(s))history=[];
     m=event.m;View.rebuild(s,m);display();save();
     if(!drag&&!anchor30&&(route.length||selected))showQuote30(City.planLots(s,m,tool,route.length?route:[selected]));
     let msg=event.message;
     if(event.promoted.length){showGrowth31(event.promoted);if(msg.includes('곳 성장'))msg=''}
     if(event.finished.length){
       msg=event.finished.length===1?nameLot(event.finished[0])+' 준공':event.finished.length+'곳 준공';
       if(task33()?.done)msg+=' · 깃발에서 보상을 받으세요';
       beep(784,.18);
     }
     if(event.eraChanged)msg=City.eras[City.era(s)].year+'년 · '+eraName()+' 시대가 열렸습니다';
     if(m.hazard?.id!==previous?.id||previous?.active!==m.hazard?.active)msg=m.hazard?m.hazard.name+(m.hazard.active?' 발생 · 대책을 확인하세요':' 예보 · 두 달 뒤에 찾아옵니다'):'특보 해제 · 정상 운영으로 돌아왔습니다';
     if(City.frozen(s))vote31();
     else if(s.mayor34?.result){history=[];election34()}
     else if(s.mayor34?.issue&&!prevIssue34&&!lesson31&&!drag&&!anchor30&&!selected&&!route.length)event34();
     else if((s.mayor34?.badges.length||0)>priorAwards34&&!lesson31)tell('업적 달성 · '+M34.badges[s.mayor34.badges.at(-1)][0],2800);
     else if(msg&&(!lesson31||!msg.includes('민원')))tell(msg,3200);
   }else if(event.phaseChanged)save();
   if(m.sites.length)reportSites()
 }
 syncIcon();
 View.paint(s,m,gameTime,seen,tool,selected,hover,route,realDt);
 if(perf31)measure31(t);
 if(lesson31)paintLesson31(realDt);
 if(photoMode&&angle24>=5)travelLabel();
 if(photoPending){
   const card=photoPending==='card',year=previewAge<0?2027+Math.floor(s.month/12):City.eras[previewAge].year;
   const season=City.seasons[season24],format=card?'Card-':'',label=City.lighting(s,photoLight,clock24).label;
   photoPending=false;
   const image=card?postcard31(canvas,s.name,year,season,s.pop,City.ranks[City.rank(s.pop)][0]):canvas;
   image.toBlob(blob=>{
     if(!blob)return tell('사진을 저장하지 못했어요');
     let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='MaruCity-3.4-'+format+year+'-'+season+'-'+label+'-'+(angle24===8?'Boat-':angle24===9?'Gull-':'')+Date.now()+'.png';
     a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
   },'image/png')
 }
}
let opening=true,fly=0;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let introCity=City.metropolis(),introModel=City.evaluate(introCity);
function leaveIntro(){
 opening=false;$('intro').hidden=true;document.body.classList.toggle('opening',false);
 View.mode?.(preset);View.title?.(null);View.center();prev=performance.now();
 introCity=introModel=null;
}
function begin(){
 leaveIntro();choose('hand');update();wake();
 if(City.frozen(s))vote31();
 if(fail)tell('이 기기에서는 2D 지도로 시작합니다',3000)
}
// ---- Cross-device saves. Never installed in the demo or camera-only cities. ----
// What the player decided, without anything that time alone changes. Two devices with the same
// decisions only differ by the clock, so their cities can be joined without asking.
function choices33(c){
 const tiles=Object.keys(c.tiles).sort().map(k=>{const b=c.tiles[k];return k+b.t+(b.m33||'')+(b.keep33?'k':'')});
 const a34=c.mayor34;const picks34=a34&&(a34.runs||a34.used.length||a34.missions.length)?[a34.term?.picks,a34.term?.start,a34.policies,a34.ledger,a34.missions,a34.runs,a34.wins,a34.used,a34.terms,a34.result?.at]:null;
 const text=JSON.stringify([c.name,c.tax,c.budget30??null,!!c.debt30,c.goal,c.story33?.step||0,c.civic.line,c.civic.line2||[],c.civic.handled,Object.entries(c.civic.cases).filter(([,r])=>r.paid).map(([k])=>k).sort(),tiles,...(picks34?[picks34]:[])]);
 let a=0xdeadbeef,b=0x41c6ce57;
 for(let i=0;i<text.length;i++){const n=text.charCodeAt(i);a=Math.imul(a^n,2654435761);b=Math.imul(b^n,1597334677)}
 return (a>>>0).toString(36)+(b>>>0).toString(36)
}
let touched33=0;
for(const e of ['pointerdown','keydown'])window.addEventListener(e,()=>devices?.input?.());
function installDevices(api){
 const baseKey=storage+'-base33';
 let base=null,postponed=false,seen='',changedAt=0,pushedAt=0,peekedAt=0,beatAt=0,clock=0;
 try{base=JSON.parse(localStorage.getItem(baseKey))}catch{}
 const mark=print=>{base={rev:session.record.rev,print};try{localStorage.setItem(baseKey,JSON.stringify(base))}catch{}};
 // Every upload remembers which decisions both sides agreed on.
 async function commit(check,choose){
   if(!session.record)return;
   const print=choices33(session.record.city);await session.sync(check,choose);
   if(session.conflict)witness(session.conflict);
   if(session.record&&!session.conflict){mark(print);postponed=false}
 }
 // Join two copies when only one side has new decisions. False means the player must choose.
 async function settle(){
   snapshot();const remote=session.conflict;if(!remote)return true;
   const here=choices33(s),there=choices33(remote.city),both=base?.rev===session.record.rev?base.print:null;
   const ahead=remote.city.month-s.month+(remote.city.elapsed-s.elapsed)/12;
   const take=here===there?ahead>=0:both===here?true:both===there?false:null;
   if(take===null||(take?-ahead:ahead)>12)return false;
   if(take){apply(remote,'자동 동기화 전',true);return true}
   backup(remote.city,'자동 동기화 전');await commit(false,true);return !session.conflict
 }
 const client=api.makeClient(city=>city?.version===3&&valid(city));
 const recordKey=storage+'-recovery',archive=()=>{
   try{return (JSON.parse(localStorage.getItem(recordKey))||[]).filter(item=>valid(item.city)).slice(0,3)}catch{return []}
 };
 let session=api.makeSession(client,linkedSave,persist),busy=false,stopped=false,offline=false,waiting=false;
 let inviteTimer=null;
 const linked=()=>!!session.record;
 // Both devices show the same number only when they share one city.
 const pairNumber=()=>{let a=2166136261;for(const c of 'maru'+session.record.secret)a=Math.imul(a^c.charCodeAt(0),16777619);return String((a>>>0)%9000+1000)};
 const panel=()=>modal.open&&!busy&&$('heading').textContent==='도시 동기화';
 // Ask the server now and say plainly what happened.
 function syncNow(){
   const before34=session.record.rev,seen0=seenAt();arrived=false;
   check(()=>{
     const at=new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}),city=s.name+' · '+monthName(s.month);
     // A city from the other device goes straight back to the map, where the change can be seen.
     if(arrived){close();return tell('다른 기기의 도시를 불러왔어요 · '+city,5000)}
     home();
     if(session.record.rev!==before34)return tell(at+' · 이 기기의 도시를 저장했어요 · '+city+'. 이제 다른 기기에서 지금 동기화를 눌러 주세요',6000);
     tell(at+' · 서버에 이 기기와 같은 도시가 있어요 · '+city+'. '+(seen0?'다른 기기의 마지막 저장은 '+labelTime(seen0)+'이에요. 방금 바꿨다면 그 기기에서도 지금 동기화를 눌러 주세요':'이 연결에 다른 기기가 저장한 적은 아직 없어요. 두 기기의 연결 번호를 비교해 주세요. 다르면 도시가 넘어오지 않아요'),8000)
   })
 }
 // When another device last wrote to this very link, as seen from here.
 let arrived=false;
 const otherKey=storage+'-other33',seenAt=()=>{try{const o=JSON.parse(localStorage.getItem(otherKey));return o?.pair===pairNumber()?o.at:0}catch{return 0}};
 const witness=remote=>{try{localStorage.setItem(otherKey,JSON.stringify({pair:pairNumber(),at:remote.at}))}catch{}};
 const labelTime=t=>new Date(t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
 const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const note=t=>'<p class="note">'+t+'</p>';
 // Make two otherwise identical city cards distinguishable in the transfer and recovery views.
 function citySummary34(c){
   const a=c.mayor34;if(!a)return '';
   const phase=a.term?'선거까지 '+(48-c.month+a.term.start)+'개월':a.result?(a.result.won?'재선 성공':'선거 종료'):'자유 건설';
   const policies=a.policies.map(i=>City.Mayor.policies[i][0]).join(', ');
   const promises=a.term?.picks.map(i=>City.Mayor.pledges[i][0]).join(', ');
   const last=a.ledger[0],event=last&&City.Mayor.events[last.id];
   return '<span>'+phase+' · 임무 '+a.missions.length+'/10</span>'+
    (promises?'<span>공약 · '+promises+'</span>':'')+
    (policies?'<span>정책 · '+policies+'</span>':'')+
    (event?'<span>최근 결정 · '+event[0]+' / '+(last.pick===2?'보류':event[3+last.pick][0])+'</span>':'');
 }
 const card=(title,c,t)=>'<div class="device28"><small>'+title+(t?' · '+labelTime(t):'')+'</small><strong>'+escapeText(c.name)+' · '+monthName(c.month)+'</strong><span>인구 '+fmt(c.pop)+'명　예산 '+fmt(c.funds)+'원</span>'+citySummary34(c)+'</div>';
 const status=()=>!linked()?'기기 연결':stopped?'다른 탭 확인':session.conflict?'저장본 비교':offline?'저장 대기':session.busy?'저장 중':session.record.dirty?'동기화 대기':'연결됨';
 const updateTitle=()=>{
   $('linkLabel28').textContent=status();
   $('link28').setAttribute('aria-pressed',String(linked()));
   if(opening&&hasSave){
     $('run34').hidden=true;
     $('new23').textContent='새 도시';$('enterTitle').textContent='이어하기';
     $('tag23').textContent=s.name+'　·　'+monthName(s.month)+'\n인구 '+fmt(s.pop)+'명　·　'+City.eras[City.era(s)].name;
   }
 };
 function ensureCurrent(){
   if(stopped||damaged||localStorage.getItem(storage)!==observed)throw Object.assign(Error(),{code:'stale'});
 }
 function backup(city,reason){
   // Automatic copies share one slot, so they never push out the ones the player chose.
   const rows=archive().filter(x=>JSON.stringify(x.city)!==JSON.stringify(city)&&!(reason==='자동 동기화 전'&&x.reason===reason));
   localStorage.setItem(recordKey,JSON.stringify([{city,at:Date.now(),reason},...rows].slice(0,3)));
 }
 function download(city){
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([JSON.stringify(city)],{type:'application/json'}));
   a.download='MaruCity-'+monthName(city.month).replace(' ','-')+'.json';a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 }
 function showArchive(){
   const h={back:home};
   const rows=archive().map(({reason,city,at},i)=>{
     h['copyCity'+i]=()=>download(city);
     return card(escapeText(reason),city,at)+btn('copyCity'+i,'이 도시를 파일로 저장');
   });
   menu('도시 백업',note('최근 3개를 이 브라우저에 보관합니다. 파일로 저장한 뒤 시작 화면에서 불러올 수 있어요.')+rows.join('')+btn('back','돌아가기'),h);
 }
 function stale(){
   if(stopped&&modal.open&&$('reload28'))return;
   stopped=true;rate=0;updateTitle();
   menu(damaged?'저장본 확인 필요':'다른 탭에서 변경됨',
     desc(damaged?'읽을 수 없는 저장본이 있어 자동 저장을 중단했어요. 원래 저장본은 그대로 두었습니다.':'다른 탭의 저장본을 보호하기 위해 이 화면의 저장을 멈췄어요. 여기서 진행한 내용은 파일로 보관할 수 있어요.')+
     btn('export28','현재 화면을 파일로 저장')+btn('reload28','다시 열기','primary'),{export28:()=>download(s),reload28:()=>location.reload()});
 }
 function problem(e,again,local){
   if(e?.code==='stale'||stopped||damaged)return stale();
   const code=e?.code;
   const descs={code:'영문과 숫자로 된 20자 연결 코드를 확인해 주세요.',invalid:'저장본을 확인할 수 없어 이 기기의 도시를 유지했어요.',size:'이 도시는 동기화 용량을 넘었어요. 파일로 저장해 주세요.',
    404:linked()?'클라우드에 도시가 없어요. 기기 연결을 해제해도 이 도시가 남습니다.':'코드를 찾을 수 없어요. 이미 사용했거나 잘못 입력했다면 새 코드를 받아 주세요.',
    410:'코드가 만료됐어요. 다른 기기에서 새로 발급해 주세요.',409:'다른 기기에서 변경했거나 이미 쓴 코드예요. 다시 확인해 주세요.',
    429:'잠시 요청이 많아요. 1분 후 다시 시도해 주세요.',413:'클라우드 저장 크기를 초과했어요. 파일로 저장해 주세요.'};
   const text=descs[code]||(/Quota|Security/.test(e?.name||'')?'브라우저 저장 공간과 사이트 데이터 허용 설정을 확인해 주세요.':'서버에 연결할 수 없어요. 기기에 남은 도시는 인터넷이 연결되면 다시 확인할 수 있습니다.');
   menu('연결 확인',desc(text)+btn('retry28','다시 시도','primary')+(local?btn('local28','이 기기에서 계속하기'):'')+btn('back28','기기 연결로 돌아가기'),
    {retry28:again,back28:home,...(local?{local28:()=>{close();local()}}:{})});
 }
 async function run(label,task,again,local){
   if(busy)return;
   if(stopped||damaged)return stale();
   busy=true;$('close').disabled=true;
   menu(label,desc('저장본을 확인하고 있어요. 잠시만 기다려 주세요.'));
   try{
     ensureCurrent();
     if(session.busy)await session.sync();
     ensureCurrent();
     await task();offline=false;
   }catch(e){offline=true;problem(e,again||home,local)}
   finally{busy=false;$('close').disabled=false;updateTitle()}
 }
 modal.addEventListener('cancel',e=>{if(busy||stopped)e.preventDefault()});
 modal.addEventListener('close',()=>{if(waiting&&!opening)speed(0);waiting=false;if(inviteTimer)clearInterval(inviteTimer);inviteTimer=null});
 function snapshot(){
   if(!opening&&linked()){
     ensureCurrent();
     session.save(s);
   }
 }
 function apply(remote,reason,quiet=false){
   ensureCurrent();
   if((hasSave||!opening)&&JSON.stringify(remote.city)!==JSON.stringify(s))backup(s,reason);
   session.adopt(remote);s=api.copy(remote.city);history=[];hasSave=true;offline=postponed=false;arrived=true;mark(choices33(s));
   if(!opening){
     if(quiet){selected=anchor30=hover=null;route=[];drag=null;promptTool()}
     else{if(photoMode)lens(-1);View.overlay=false;$('layers').classList.remove('on');View.center();choose('hand')}
     m=City.evaluate(s);View.rebuild(s,m);display();
   }
   updateTitle();
 }
 function disconnected(){
   ensureCurrent();persist(s);session=api.makeSession(client,null,persist);
   offline=false;hasSave=true;updateTitle();
 }
 function conflict(done){
   const remote=session.conflict;
   if(!remote)return home();
   menu('두 도시가 달라요',note('양쪽에서 진행했어요. 이어갈 도시를 고르면 다른 쪽은 이 브라우저의 도시 백업에 남습니다.')+
     card('다른 기기',remote.city,remote.at)+btn('take28','다른 기기 도시로 계속','primary')+
     card('이 기기',s,session.record.edited)+btn('keep28','이 기기 도시로 계속')+btn('later28','나중에 선택'),{
       take28:()=>run('도시 불러오기',async()=>{
         const cur=await client.read(remote.secret);
         if(cur.rev!==remote.rev){await commit(true);return session.conflict?conflict(done):done()}
         apply(cur,'선택 전 이 기기');return done();
       },()=>conflict(done)),
       keep28:()=>run('이 기기 도시 저장',async()=>{
         backup(remote.city,'선택 전 다른 기기');snapshot();await commit(false,true);
         if(session.conflict)return conflict(done);
         return done();
       },()=>conflict(done)),
       later28:()=>{postponed=true;if(!opening)speed(0);close();tell('동기화가 보류됐어요. 기기 연결에서 다시 선택할 수 있어요.',4500)}
     });
 }
 function check(done,local){
   run('도시 동기화',async()=>{
     snapshot();await commit(true);
     ensureCurrent();
     if(session.conflict){
       if(!session.record.dirty)apply(session.conflict,'동기화 전 도시');
       else if(!await settle())return conflict(done);
     }
     offline=false;return done();
   },()=>check(done,local),local);
 }
 function finish(){
   waiting=true;
   menu('기기 전환 준비 완료',card('클라우드 저장 완료',s,session.record.at)+
     desc('다른 기기에서 이어하기를 누르세요. 이미 열려 있다면 설정 → 기기 연결 → 지금 동기화를 누르세요. 이 창을 열어 두면 이 기기의 시간은 멈춰요.')+
     btn('invite28','새 기기 연결하기')+btn('continue28','이 기기에서 계속','primary'),{
       invite28:()=>check(issue),
       continue28:()=>check(()=>{waiting=false;close()},()=>{waiting=false})
     });
 }
 function transfer(){check(finish)}
 function issue(){
   // run() already pauses simulation. Keep a link code out of logs and query strings.
   return client.invite(session.record.secret).then(code=>{
     const expires=Date.now()+600000;
     menu('다른 기기 연결',note('iPad 또는 휴대폰 카메라로 QR을 스캔하거나 다른 기기의 기기 연결에서 아래 코드를 입력하세요.')+
       '<canvas id="qr28" aria-label="한 번만 쓰는 기기 연결 QR"></canvas><code id="code28"></code>'+
       '<p id="time28" class="syncHelp28"></p>'+note('이 코드를 가진 사람은 내 도시를 변경할 수 있어요. 다른 사람에게 공유하지 마세요.')+
       pair(btn('renew28','새 코드 받기'),btn('done28','완료','primary')),{renew28:()=>check(issue),done28:()=>{if(opening)close();else finish()}});
     const cv=$('qr28'),caption=$('time28');
     $('code28').textContent=code.match(/.{4}/g).join('-');
     api.draw(cv,code);
     if(inviteTimer)clearInterval(inviteTimer);
     const tick=()=>{
       if($('qr28')!==cv){clearInterval(inviteTimer);return}
       const left=Math.max(0,Math.ceil((expires-Date.now())/1000));
       caption.textContent=left?'한 번만 사용 가능 · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' 남음':'코드가 만료됐어요.';
       if(!left){clearInterval(inviteTimer);cv.hidden=true;$('code28').textContent=''}
     };
     tick();inviteTimer=setInterval(tick,1000);
   });
 }
 function create(){
   run('이 도시 연결',async()=>{
     const record=await client.create(s);
     ensureCurrent();session.adopt(record);mark(choices33(record.city));hasSave=true;updateTitle();
     await issue();
   },()=>linked()?check(issue):create());
 }
 function accept(remote){
   // The same link again: nothing to change.
   if(session.record?.secret===remote.secret){home();tell('이미 연결된 도시예요');return}
   menu('연결할 도시 확인',card('다른 기기',remote.city,remote.at)+
     ((hasSave||!opening)?card('이 기기',s)+note('지금 이 기기의 도시는 도시 백업에 따로 보관합니다.'):'')+
     (linked()?note('이 기기는 다른 도시와 연결돼 있어요. 연결하면 새 도시로 바뀌고, 지금 도시와의 연결은 끊겨요. 지금 도시를 계속 하려면 먼저 파일로 저장하세요.')+btn('keepFile33','지금 도시를 파일로 저장'):'')+
     note('연결하면 두 기기에서 같은 도시가 자동으로 저장됩니다.')+pair(btn('no28','취소'),btn('yes28','연결하고 시작','primary')),{
       ...(linked()?{keepFile33:()=>download(s)}:{}),no28:home,yes28:()=>run('기기 연결',async()=>{
         // Leave the old city's cloud copy as fresh as possible before letting go of it.
         if(linked()&&!session.conflict)try{snapshot();if(session.record.dirty)await commit(false)}catch(e){if(e.code==='stale')throw e}
         const latest=await client.read(remote.secret);
         apply(latest,'기기 연결 전 도시');witness(latest);close();if(opening)begin();
         tell('연결 완료 · '+s.name+'에서 이어갑니다.');
       },()=>accept(remote))
     });
 }
 function receive(input=''){
   menu('연결 코드 입력',desc('도시가 있는 기기에서 기기 연결을 열고 발급한 20자 코드를 입력하세요.')+
      '<label for="linkInput28">일회용 연결 코드</label><input id="linkInput28" type="text" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="characters" maxlength="32" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX">'+
      note('믿을 수 있는 내 기기에서만 연결하세요.')+pair(btn('back28','돌아가기'),btn('claim28','도시 확인','primary')),{
        back28:home,claim28:()=>{
          const key=$('linkInput28').value;
          run('코드 확인',async()=>accept(await client.claim(key)),()=>receive(key));
        }
      });
   const field=$('linkInput28');field.value=input;
   field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('claim28').click()}};
 }
 function separate(a,fresh31=false){
   menu('따로 플레이할까요?',desc('다른 도시를 시작하면 이 기기의 연결이 해제됩니다. 기존 도시는 클라우드에 마지막으로 저장한 상태로 남아요. 다시 연결하려면 다른 기기가 필요합니다.')+note('다른 기기는 기존 도시에 그대로 남아요. 새 도시를 함께 하려면 새 QR을 만들어 다른 기기에서도 찍어 주세요.')+
     btn('sync28','먼저 동기화하기')+pair(btn('back28','취소'),btn('leave28','연결 해제 후 시작','warning')),{sync28:transfer,back28:close,leave28:()=>{
       run('연결 해제',async()=>{backup(s,'다른 도시 시작 전');disconnected();replace(a,true,fresh31)})
     }});
 }
 function manage(){
   menu('연결 관리',desc('이 기기에서 해제해도 현재 도시는 남아요. 다시 연결하려면 연결된 다른 기기에서 새 코드를 받아야 해요.')+
     btn('detach28','이 기기 연결 해제')+btn('export28','현재 도시를 파일로 저장')+btn('erase28','클라우드 저장본 삭제','warning')+btn('back28','뒤로'),{
       detach28:()=>run('연결 해제',async()=>{disconnected();home()}),
       export28:()=>download(s),back28:home,
       erase28:()=>menu('클라우드에서 삭제할까요?',desc('모든 기기의 동기화가 중지되고 서버의 저장본이 삭제됩니다. 기기에 저장한 도시는 유지됩니다.')+
         pair(btn('cancel28','취소'),btn('confirm28','삭제하고 해제','warning')),{cancel28:manage,confirm28:()=>run('연결 해제',async()=>{
           snapshot();ensureCurrent();await client.remove(session.record);disconnected();home()
         })})
     });
 }
 function home(){
   if(stopped||damaged)return stale();
   const h={...(archive().length?{archive28:showArchive}:{}),...(hasSave||!opening?{export28:()=>download(s)}:{})};
   const extras=(archive().length?btn('archive28','도시 백업 보기'):'')+(hasSave||!opening?btn('export28','현재 도시를 파일로 저장'):'');
   if(!window.isSecureContext||!window.crypto?.subtle||location.origin!=='https://nanggom0909-cell.github.io'){
     menu('기기 연결',desc('공식 게임 주소에서 연결할 수 있어요. 로컬 도시는 파일로 저장한 뒤 공식 주소에서 불러오세요.')+extras+btn('web28','공식 게임 열기','primary'),{...h,web28:()=>window.open('https://nanggom0909-cell.github.io/marucity-web/','_blank','noopener,noreferrer')});return
   }
   if(!linked()){
     menu('기기 연결',card(hasSave||!opening?'이 기기':'처음 시작할 도시',s)+
       desc('도시가 있는 기기에서 QR을 만들고, 다른 기기에서 한 번만 연결하세요.')+
       btn('create28','이 도시로 QR 만들기','primary')+btn('input28','다른 기기의 코드 입력')+
       note('QR을 만들면 도시를 암호화해 클라우드에 저장합니다. 연결은 이 브라우저에 유지돼요. 공용 기기에서는 사용하지 마세요.')+extras,
       {...h,create28:create,input28:()=>receive()});return
   }
   menu('도시 동기화',card('이 기기 · '+status(),s)+note('마지막 동기화 · '+labelTime(session.record.at))+
     note('연결 번호 <b class="pair33">'+pairNumber()+'</b> · 맥북과 iPad에서 번호를 비교하세요. 다르면 이어갈 도시에서 새 기기 연결하기를 누르세요.')+
     btn('now33','지금 동기화','primary')+btn('transfer28',session.conflict?'저장본 비교':'저장 후 기기 전환')+btn('invite28','새 기기 연결하기')+btn('other33','다른 도시의 코드 입력')+
     note('도시를 바꾸면 보통 20초 안에 저장하고, 다른 기기의 변경은 1분 안에 불러와요. 두 기기에서 따로 바꿨을 때만 어느 도시를 쓸지 물어요.')+
     extras+btn('manage28','연결 관리'),{...h,now33:syncNow,transfer28:transfer,invite28:()=>check(issue),other33:()=>receive(),manage28:manage});
 }
 async function background(check=false){
   if(opening||busy||!linked()||stopped||session.busy||postponed||!stored)return;
   try{
     snapshot();if(!session.record.dirty&&!check&&!session.conflict)return;
     pushedAt=peekedAt=clock;
     const before=session.record.rev,city=s;
     if(!session.conflict)await commit(check);offline=false;
     // A quiet join must not interrupt a menu, a drag or the camera.
     if(session.conflict&&!document.hidden&&(!modal.open||panel())&&!drag&&!photoMode&&await settle()){
       if(s!==city){if(panel())home();tell('다른 기기에서 바꾼 도시를 불러왔어요',3200)}
     }else if(session.conflict&&!document.hidden){
       postponed=true;
       if(!modal.open)conflict(()=>{close();tell('선택한 도시로 저장했어요.')});
       else tell('다른 기기의 저장본이 있어요. 설정에서 확인하세요.',4000);
     }
   }catch(e){
     if(e.code==='stale')return stale();
     if(!offline)tell('이 기기에 저장했어요. 동기화는 다시 시도할게요.',3500);
     offline=true;
   }finally{updateTitle()}
 }
 // Called from the frame loop: save soon after a change, look for changes made elsewhere.
 function beat(t){
   clock=t;if(t-beatAt<1000)return;beatAt=t;
   if(!linked()||busy||stopped||postponed||session.busy||modal.open&&!panel()||photoMode||drag||document.hidden)return;
   const now=choices33(s);if(now!==seen){seen=now;changedAt=t}
   const fresh=base?.rev!==session.record.rev||now!==base.print;
   if(session.conflict)background();
   else if(fresh&&t-changedAt>4500&&t-pushedAt>(offline?60000:15000)||t-pushedAt>300000)background();
   // Stop asking the server when nobody has touched this screen for half an hour.
   else if(t-peekedAt>(t-touched33<180000?20000:45000)&&t-touched33<1800000){peekedAt=t;peek()}
 }
 async function peek(){
   try{
     const r=await client.read(session.record.secret);
     if(r.rev!==session.record?.rev&&!session.busy)await background(true)
   }catch{}
 }
 function input(){
   // Coming back to a screen left open: look right away.
   if(clock-touched33>45000)peekedAt=-1e9;
   touched33=clock
 }
 function resume(){
   if(!linked()||busy||opening||document.hidden||stopped)return;
   if(modal.open&&!waiting)return;
   if(modal.open&&!$('continue28'))return;
   check(()=>{if(waiting)finish();else close()},()=>{waiting=false});
 }
 $('link28').hidden=false;$('link28').onclick=home;updateTitle();
 const incoming=location.hash?.startsWith('#pair=')?location.hash.slice(6):'';
 if(incoming)window.history.replaceState(null,'',location.pathname+location.search);
 window.addEventListener('storage',e=>{
   if((e.key===storage||e.key===null)&&localStorage.getItem(storage)!==observed){
     if(opening&&!modal.open&&!busy){location.reload();return}
     stale();
   }
 });
 window.addEventListener('online',()=>{if(!document.hidden&&!modal.open)resume()});
 window.addEventListener('pageshow',e=>{if(e.persisted)resume()});
 if(incoming||query27.has('connect'))queueMicrotask(()=>incoming?receive(incoming.match(/.{1,4}/g)?.join('-')||''):home());
 return {
   get linked(){return linked()},save:snapshot,stale,separate,hidden:()=>background(),resume,beat,input,
   start(fn){check(()=>{close();fn()},fn)},
   settings:()=>linked()?btn('transfer28',session.conflict?'저장본 비교':'저장 후 기기 전환','primary')+btn('manageSync28','기기 연결 · '+status()):btn('manageSync28','기기 연결'),
   controls:()=>linked()?{transfer28:transfer,manageSync28:home}:{manageSync28:home}
 };
}
// BEGIN OFFICE34
// City hall UI. The existing modal freezes building, camera input and calendar together.
const M34=City.Mayor;
const icons34={
 office:'M2 9 12 3l10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
 list:'M9 5h12M9 12h12M9 19h12M2 5l1 1 2-2M2 12l1 1 2-2M2 19l1 1 2-2',
 sliders:'M3 6h3m4 0h11M3 12h10m4 0h4M3 18h4m4 0h10 M6 4h4v4H6zM13 10h4v4h-4zM7 16h4v4H7z',
 badge:'M5 2h14l-3 8H8zm7 0v7 M12 9a6.5 6.5 0 1 1-.01 0M12 13v5m-2.5-2.5h5',
 letter:'M2 5h20v14H2zM3 6l9 7 9-7',
 checked:'M4 12l5 5L20 6',arrow:'m9 5 7 7-7 7',
 star:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.6l6.2-.9Z'
};
const glyph34=n=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+icons34[n]+'"/></svg>';
const accents34=['#87d4ff','#ffd085','#ffaaa5','#8ae6bc','#bdaeff'];
const notice34=t=>'<p class="tip34">'+t+'</p>';
const tag34=t=>'<div class="kicker34">'+t+'</div>';
const item34=(id,title,note,side,kind='')=>'<button class="item34 '+kind+'" id="'+id+'"><span><b>'+title+'</b><small>'+note+'</small></span><strong>'+side+'</strong></button>';
const act34=(id,art,title,value)=>'<button id="'+id+'" class="act34">'+glyph34(art)+'<span>'+title+'<small>'+value+'</small></span>'+glyph34('arrow')+'</button>';
const goBack34=()=>btn('home34','시장실로 돌아가기');
const ready34=()=>s.mayor34?M34.missions.filter((v,i)=>!s.mayor34.missions.includes(i)&&v[3](s,m,s.mayor34)).length:0;
const ribbon34=(t,sub,score,fill)=>'<section class="hero34"><div>'+tag34(t)+'<b>'+sub+'</b></div><div class="ring34" style="--share:'+clamp34(fill)+'%"><strong>'+score+'</strong></div></section>';
const clamp34=x=>Math.max(0,Math.min(100,x));
const bars34=values=>'<div class="bars34">'+values.map((v,i)=>'<div><span>'+M34.pillars[i]+'</span><i><u style="width:'+v+'%;background:'+accents34[i]+'"></u></i><b>'+v+'</b></div>').join('')+'</div>';
function show34(title,html,actions,wide=false,scroll=0){
 menu(title,'<div class="office34">'+html+'</div>',actions);
 modal.classList.add('officeMode34');modal.classList.toggle('wide34',wide);modal.scrollTop=scroll
}
function paint34(){
 const a=s.mayor34,t=a?.term,z=$('cityHall34'),pending=a?.issue||a?.result;
 const n=ready34();
 $('hallLabel34').textContent=a?.result?'개표 결과':a?.issue?'새 안건':t?'지지율 '+M34.report(s,m).rating+'%':'시장실';
 $('hallSub34').textContent=t&&!pending?'선거까지 '+(48-s.month+t.start)+'개월':a?.issue?'결정하기':a?.result?'확인하기':n?'보상 '+n+'건':'정책 · 임무';
 z.classList.toggle('has34',!!pending);$('hallDot34').hidden=!n&&!pending;
 z.setAttribute('aria-label','시장실 · '+$('hallLabel34').textContent+' · '+$('hallSub34').textContent);
}
function commit34(){history=[];update();beep(750,.1)}
function choosePledges34(chosen=[0,5,9],scroll=0){
 const a=s.mayor34;
 const actions={start34:()=>{
   if(!M34.start(s,m,chosen))return tell('공약 3개를 선택하고 재정 제한을 확인하세요.');
   close();if(opening)begin();else commit34();
   speed(1);tell('시장 취임 · 왼쪽 시장실에서 정책을 시행해 보세요.',3600)
 },back34:opening?close:()=>a?.result?election34():office34()};
 let html='<div class="manifest34">'+tag34(monthName(s.month)+' 취임　／　임기 4년')+'<h3>시민에게 어떤 약속을 할까요?</h3>'+notice34('3개를 고르세요. 선거에서 지지율 60% 이상과 공약 2개 이상을 달성하면 재선에 성공해요.')+'</div><div class="choices34">';
 M34.pledges.forEach(([name,note],i)=>{
   const on=chosen.includes(i);
   actions['promise34_'+i]=()=>choosePledges34(on?chosen.filter(k=>k!==i):chosen.length===3?[chosen[0],chosen[1],i]:[...chosen,i],modal.scrollTop);
   html+='<button id="promise34_'+i+'" class="choice34" aria-pressed="'+on+'"><i>'+(on?glyph34('checked'):'')+'</i><span><b>'+name+'</b><small>'+note+([2,4].includes(i)?' · 인구 400명↑':'')+'</small></span></button>'
 });
 html+='</div><div class="footer34">'+notice34('선택한 공약을 다시 누르면 해제돼요. 세 개를 고른 뒤 다른 공약을 누르면 마지막 선택이 바뀌어요.')+
 '<div class="pair">'+btn('back34','뒤로')+'<button class="btn primary" id="start34" '+(chosen.length===3?'':'disabled')+'>취임하기　'+chosen.length+' / 3</button></div></div>';
 show34('시장 도전',html,actions,true)
}
function pledgeRows34(p){
 return '<div class="goals34">'+p.map(g=>'<div class="'+(g.met?'met34':'')+'"><i>'+(g.met?glyph34('checked'):'')+'</i><span>'+g.name+'<small>'+g.desc+(!g.ok?' · 인구 400명 필요':'')+'</small></span><b>'+fmt(g.v)+' / '+fmt(g.target)+g.unit+'</b></div>').join('')+'</div>'
}
function office34(){
 if(City.frozen(s))return vote31();
 const a=M34.init(s);if(a.result)return election34();
 const t=a.term,r=M34.report(s,m),n=ready34(),left=t?48+t.start-s.month:0;
 const actions={...(a.issue?{issue34:event34}:{}),...(!t&&!City.restricted(s)?{pledges34:()=>choosePledges34()}:{}),policy34:()=>policies34(),jobs34:()=>tasks34(),medals34:()=>awards34(),log34:ledger34,how34:rating34,...(t?{free34:confirmFree34}:{}),...(a.wins?{forum34:landmarks33}:{})};
 let html=ribbon34(t?'제'+a.runs+'기　·　'+monthName(t.start+48)+' 선거':'자유 건설　·　선거 없음',t?'선거까지 '+left+'개월':'나의 해솔만',r.rating+'%',r.rating)+
 '<button class="how34" id="how34"><span>시민 지지율 산정 기준</span><span>자세히 보기 ›</span></button>';
 if(a.issue)html+=act34('issue34','letter',M34.events[a.issue.id][0],'결정까지 '+(a.issue.due-s.month)+'개월');
 if(t)html+='<div class="section34"><b>이번 임기의 공약</b><em>'+r.done+' / 3 달성</em></div>'+pledgeRows34(r.p)+notice34('당선 기준은 지지율 60% 이상, 공약 2개 이상, 재정 제한 해제예요.');
 else html+=notice34('시간 제한 없이 건설과 예산을 관리해요. 언제든 이 도시에서 공약을 정하고 선거에 도전할 수 있어요.')+(City.restricted(s)?notice34('흑자로 재정 제한을 해제하면 도전할 수 있어요.'):btn('pledges34','시장 도전 시작하기','primary'));
 html+='<div class="grid34">'+act34('policy34','sliders','도시 정책',a.policies.length+' / 3 시행')+act34('jobs34','list','시정 임무',n?'보상 '+n+'건':a.missions.length+' / 10')+act34('medals34','badge','업적',a.badges.length+' / 30')+act34('log34','letter','시정 기록',a.decisions+'건 결정')+'</div>';
 if(a.wins)html+=btn('forum34','해솔 시민회관 · 랜드마크 보기');
 if(t)html+='<button class="text34" id="free34">임기를 끝내고 자유 건설로 전환</button>';
 show34('시장실',html,actions)
}
function confirmFree34(){
 show34('자유 건설로 전환',desc('도시와 건물, 시행 중인 정책, 업적은 유지해요. 이번 선거의 공약과 안건 효과는 종료돼요. 새 도전은 4년 임기로 시작해요.')+pair(btn('back34','취소'),btn('freeNow34','자유 건설','primary')),{back34:office34,freeNow34:()=>{M34.free(s);commit34();close()}})
}
function rating34(){
 const r=M34.report(s,m);
 show34('시민 지지율',ribbon34('현재 시민 평가','지지율',r.rating+'%',r.rating)+bars34(r.values)+
 notice34('5개 분야 평균의 72%와 만족도의 14%를 합산해요. 달성한 공약당 4%p와 안건 신뢰도 '+amount(r.trust)+'%p를 더해요. 인구 400명 미만이면 18%p를 뺍니다.')+
 desc('교통은 혼잡과 도로 단절, 경제는 일자리·수지·세금·부채를 봐요. 복지는 의료와 통학, 환경은 녹지와 소음, 안전은 정전·재난·도로 연결에 따라 달라져요.')+btn('goPolicies34','도시 정책 살펴보기','primary')+goBack34(),{goPolicies34:()=>policies34(),home34:office34})
}
function policies34(scroll=0){
 const a=s.mayor34,actions={home34:office34};
 let html=tag34('최대 3개 동시 시행')+row('월 정책 비용',fmt(m.policy34.cost)+'원')+row('전체 월수지',amount(m.net)+'원',m.net>=0?'green':'red')+
 notice34('정책을 누르면 시행 전후를 비교할 수 있어요. 이용권 보조는 도시 전체 평가에 적용되며 건물 성장은 실제 시설과 거리를 따라요.');
 M34.pillars.forEach((title,g)=>{
  html+='<div class="section34"><b style="color:'+accents34[g]+'">'+title+'</b></div>';
  for(let i=g*3;i<g*3+3;i++){
    const [label,detail,cost]=M34.policies[i],on=a.policies.includes(i);
    html+=item34('pol34_'+i,label,detail,(on?'시행 중<br>':'')+fmt(cost)+'원/월',on?'active34':'');
    actions['pol34_'+i]=()=>compare34(i,modal.scrollTop)
  }
 });
 show34('도시 정책',html+goBack34(),actions)
}
function compare34(i,scroll){
 const a=s.mayor34,on=a.policies.includes(i),trial=JSON.parse(JSON.stringify(s));
 const ok=M34.enact(trial,i),v=ok?City.evaluate(trial):m;
 let html=tag34(M34.pillars[Math.floor(i/3)]+'　·　'+fmt(M34.policies[i][2])+'원 / 월')+desc(M34.policies[i][1]);
 if(ok){
   html+=row('시행 정책',a.policies.length+' → '+trial.mayor34.policies.length+'개')+row('월수지',amount(m.net)+' → '+amount(v.net)+'원',v.net<0?'red':'green')+row('지지율',M34.report(s,m).rating+' → '+M34.report(trial,v).rating+'%');
   for(const [title,fn] of [['혼잡도',x=>x.traffic.congestion+'%'],['만족도',x=>x.mood+'%'],['예비 전력',x=>x.power-x.used],['일자리',x=>x.jobs],['입주 정원',x=>x.housing],['통학권',x=>Math.round(x.education*100)+'%'],['의료 이용권',x=>Math.round(x.health*100)+'%'],['녹지 이용권',x=>Math.round(x.green*100)+'%']])if(fn(m)!==fn(v))html+=row(title,fn(m)+' → '+fn(v));
   html+=notice34('현재 도시 기준 예상치예요. 월수입 효과는 인구 100명부터, 일자리와 주거 효과는 해당 지구가 있어야 적용돼요.')+btn('sign34',on?'정책 종료':'정책 시행','primary')
 }else html+=desc('이미 3개를 시행하고 있어요. 기존 정책 하나를 종료한 뒤 선택하세요.');
 show34(M34.policies[i][0],html+btn('back34','목록으로'),{back34:()=>policies34(scroll),...(ok?{sign34:()=>{if(M34.enact(s,i))commit34();policies34(scroll)}}:{})})
}
function tasks34(scroll=0){
 const a=s.mayor34,actions={home34:office34};
 let html=tag34('해솔만 시정 과제　·　'+a.missions.length+' / 10 완료')+notice34('기존 이야기와 함께 원하는 순서로 진행하세요. 보상은 임무당 한 번만 지급돼요.');
 const sorted=M34.missions.map(([name,detail,reward,check],i)=>({i,name,detail,reward,status:a.missions.includes(i)?2:check(s,m,a)?0:1})).sort((x,y)=>x.status-y.status);
 for(const {i,name,detail,reward,status} of sorted){
   const label=status===2?'수령 완료':status===0?fmt(reward)+'원 받기':fmt(reward)+'원';
   if(status===0){
     actions['task34_'+i]=()=>{const v=M34.claim(s,m,i);if(v)commit34();tasks34(0)};
     html+=item34('task34_'+i,name,detail,label,'active34')
   }else html+='<div class="item34 '+(status===2?'paid34':'')+'"><span><b>'+name+'</b><small>'+detail+'</small></span><strong>'+label+'</strong></div>'
 }
 show34('시정 임무',html+goBack34(),actions,false,scroll)
}
function awards34(){
 const a=s.mayor34;
 let html=ribbon34('해솔만 명예의 전당','획득한 업적',a.badges.length+'/30',a.badges.length*100/30)+'<div class="trophyGrid34">';
 M34.badges.forEach(([name,note],i)=>{const on=a.badges.includes(i);html+='<div class="award34 '+(on?'won34':'')+'">'+glyph34(on?'badge':'star')+'<span><b>'+(on?'✓ ':'')+name+'</b><small>'+note+'</small></span></div>'});
 show34('도시 업적',html+'</div>'+goBack34(),{home34:office34},true)
}
const effect34=delta=>Object.entries(delta).map(([k,v])=>{
 const [label,mul,unit]=({traffic:['혼잡도',-1,'%p'],safe:['안전',1,'점'],eco:['환경',1,'점'],mood:['만족도',1,'%p'],jobs:['일자리',1,'개'],power:['전력',1,''],green:['녹지',100,'%p'],health:['의료',100,'%p'],education:['통학',100,'%p'],saving:['전력 사용',-100,'%'],income:['월수입',1,'원'],housing:['주거',1,'명']})[k];
 return label+' '+amount(Math.round(v*mul))+unit
}).join(' · ');
function event34(){
 const a=s.mayor34,q=a.issue;if(!q)return office34();
 const e=M34.events[q.id],actions={later34:close,skip34:()=>resolve34(2)};
 let html=tag34(e[2]+'　／　'+monthName(q.due)+'까지')+(trial34&&q.id===1&&a.runs===1?notice34('선거까지 3개월 남았어요. 공약 2개를 지키려면 혼잡도 45% 이하가 중요해요. 지금은 '+m.traffic.congestion+'%예요. 결정 후 도시로 돌아가면 약 12초 뒤 개표해요. 이 체험은 자동 저장되지 않아요.'):'' )+desc(e[1])+row('가용 예산',fmt(s.funds)+'원')+notice34('예산과 신뢰도는 즉시 변해요. 나머지 효과는 4개월 동안 이어져요.');
 for(let i=0;i<2;i++){
   const [label,cash,trust,fx]=e[3+i],ok=s.funds+cash>=0;
   html+=item34('decide34_'+i,label,effect34(fx)+'<br>신뢰도 '+amount(trust)+'%p',ok?amount(cash)+'원':'예산 부족',ok?'':'paid34');
   if(ok)actions['decide34_'+i]=()=>resolve34(i)
 }
 html+=notice34('시장실에서 다시 열 수 있어요. 기한이 지나면 보류하고 신뢰도가 2%p 내려가요.')+pair(btn('skip34','보류 −2%p'),btn('later34','나중에 결정'));
 show34(e[0],html,actions);
 for(let i=0;i<2;i++)if(s.funds+e[3+i][1]<0)$('decide34_'+i).disabled=true
}
function resolve34(i){
 const a=s.mayor34,prev=M34.report(s,m).rating,net=m.net,issue=a.issue;
 if(!M34.decide(s,i))return;
 commit34();
 show34('시장의 결정',tag34(M34.events[issue.id][0])+desc(i===2?'결정을 보류했어요.':M34.events[issue.id][3+i][0]+' 안을 채택했어요.')+row('지지율',prev+' → '+M34.report(s,m).rating+'%')+row('월수지',amount(net)+' → '+amount(m.net)+'원')+btn('done34','도시로 돌아가기','primary')+goBack34(),{done34:close,home34:office34})
}
function ledger34(){
 const a=s.mayor34;
 let html=row('선거 승리',a.wins+' / '+a.terms+'회')+row('최고 당선 지지율',(a.best||0)+'%')+row('무차입 연속 흑자',a.streak+'개월');
 if(a.buff&&a.buff.until>s.month)html+=desc('진행 중 · '+effect34(M34.events[a.buff.id][3+a.buff.pick][3])+' ('+(a.buff.until-s.month)+'개월 남음)');
 html+=tag34('최근 안건 최대 8건');
 for(const r of a.ledger){let e=M34.events[r.id];html+='<div class="item34"><span><b>'+e[0]+'</b><small>'+monthName(r.at)+' · '+(r.pick===2?'보류':e[3+r.pick][0])+'</small></span><strong>'+amount(r.pick===2?-2:e[3+r.pick][2])+'%p</strong></div>'}
 if(!a.ledger.length)html+=notice34('취임 3개월 뒤 첫 안건이 도착하고 이후 6개월마다 새 안건이 와요.');
 show34('시정 기록',html+goBack34(),{home34:office34})
}
function election34(){
 const a=s.mayor34,r=a.result;if(!r)return office34();
 let html=ribbon34('제'+a.runs+'기　·　'+monthName(r.at)+' 개표',r.won?'재선에 성공했어요':'다시 도전할 수 있어요',r.rating+'%',r.rating)+
 row('공약 달성',r.done+' / 3')+r.picks.map(i=>row(M34.pledges[i][0],r.met.includes(i)?'이행':'미이행',r.met.includes(i)?'green':'red')).join('')+bars34(r.values)+
 (r.won?desc('특별 예산 '+fmt(r.prize)+'원을 지급했어요.'+(a.wins===1?' 시설에서 해솔 시민회관을 지을 수 있어요.':'')):desc('지지율 60% 이상, 공약 2개 이상 이행, 재정 제한 해제가 필요해요. 건물과 예산은 그대로 유지돼요.'))+
 (trial34?btn('reset34','시작 화면으로 돌아가기','primary'):btn('again34',r.won?'다음 임기 공약 선택':'공약을 바꿔 재도전','primary'))+btn('continue34',trial34?'체험 도시 계속 둘러보기':'이 도시에서 자유 건설');
 show34('시장 선거 결과',html,{...(trial34?{reset34:()=>location.replace(location.pathname)}:{again34:()=>choosePledges34()}),continue34:()=>{M34.free(s);commit34();close();speed(1)}})
}
$('cityHall34').onclick=()=>{if(City.frozen(s))return vote31();if(s.mayor34?.issue)return event34();office34()};
$('run34').onclick=()=>choosePledges34();

$('trial34').hidden=showcase||demo;
$('trial34').onclick=()=>{
 if(!opening)return;
 if(!rehearsal34){location.assign(location.pathname+'?election=1');return}
 trial34=true;storage='maru-34-election-rehearsal';s=City.metropolis();s.name='선거 체험';s.civic.weather31.seed=340;
 M34.start(s,City.evaluate(s),[3,2,0]);s.mayor34.term.start-=45;
 s.mayor34.issue={id:1,due:s.month+2};s.mayor34.seen=[1];
 begin();speed(7.5);event34()
};
// END OFFICE34
function newGame(){
 if(!hasSave)return beginFresh(true);
 menu('새 도시 선택',desc('기존 도시는 설정에서 한 번 복구할 수 있습니다.')+btn('coast23','해안 마을 · 건물과 도로가 있는 도시','primary')+btn('vacant23','빈 땅 · 시청과 도로부터 시작')+btn('cancel23','뒤로'),{
   coast23:()=>confirmNew(false),vacant23:()=>confirmNew(true),cancel23:close})
}
function beginFresh(blank){s=City.start(blank);begin();if(blank)guide31()}
$('run34').hidden=hasSave||showcase||demo;
if(hasSave){
 $('enterTitle').textContent='이어하기';
 $('tag23').textContent=s.name+'　·　'+monthName(s.month)+'\n인구 '+fmt(s.pop)+'명　·　'+City.eras[City.era(s)].name;
}else{
 $('new23').textContent='＋ 빈 땅에서 시작';
 if(demo)$('enterTitle').textContent='체험 시작';
}
$('enter23').onclick=()=>devices?.linked?devices.start(begin):begin();$('new23').onclick=newGame;$('import23').onclick=()=>$('loadFile').click();
View.resize();View.center();View.mode?.(1);View.title?.(0);View.rebuild(introCity,introModel);
if(View.is3D){
   $('fly25').hidden=false;
   const openStreet=()=>{
     begin();lens(4);photoLight=2;season24=0;applyLight();preview24();
     if(!View.hasFrontage)tell('현재 도시의 거리 풍경이에요. 도로 앞에 상가와 주택이 나란히 들어서면 해솔제과가 나타납니다.',4800)
   };
   // Do not start or change any city merely because an asset has finished loading.
   Promise.resolve(View.materialsReady).then(ok=>{
     if(!ok||showcase||!opening)return;
     $('street29').hidden=false;
     $('street29').onclick=()=>devices?.linked?devices.start(openStreet):openStreet()
   });
   if(showcase)$('finishPhoto').setAttribute('aria-label','게임 시작 화면으로 돌아가기');
   const startFlight=()=>{
     begin();lens(bay27||7);photoLight=bay27?1:showcase?0:1;applyLight();
     if(!still&&!bay27)View.tour.flight(true);
     travelLabel();showScene(true)
   };
   $('fly25').onclick=()=>devices?.linked?devices.start(startFlight):startFlight();
   if(showcase)$('fly25').onclick()
 }else if(showcase)location.replace(location.pathname);
 if(official29&&!showcase&&!demo&&window.MaruCloud)devices=installDevices(window.MaruCloud);
 if(rehearsal34)$('trial34').onclick();
 requestAnimationFrame(frame)
})();
