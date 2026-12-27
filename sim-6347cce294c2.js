'use strict';
const City = (() => {
  const types = {
    road:['도로',80,'시청에서 이어지는 도로를 놓으세요. 드래그로 여러 칸을 잇고 바다에는 480원짜리 다리를 놓습니다.'],
    home:['주거 지구',450,'주민 65명이 살 수 있어요. 일자리와 공원, 학교를 갖추면 아파트로 성장합니다.'],
    shop:['상업 지구',720,'상점에서 일자리 65개가 생겨요. 인구가 늘면 업무 빌딩으로 성장합니다.'],
    mill:['산업 지구',950,'일자리 150개를 만들어요. 세 칸 이내의 주택은 소음으로 만족도가 낮아져요.'],
    park:['공원',320,'네 칸 안의 주택에 녹지를 제공하고 아파트 성장을 도와요.'],
    wind:['풍력 발전소',1600,'연결된 도로를 따라 도시 전체에 전력 100을 공급합니다.'],
    school:['학교',2200,'일곱 칸 이내에 교육을 제공해 주택의 성장을 도와요.'],
    clinic:['병원',2600,'일곱 칸 이내에 의료 서비스를 제공해 만족도를 높여요.'],
    hall:['시청',0,'도시 도로망의 중심입니다. 기본 전력 65와 운영 지원금을 제공합니다.'],
    clear:['철거',0,'한 칸씩 철거하고 건설비의 25%를 회수합니다. 도로가 끊기면 주변 시설이 멈춰요.'],
    light:['해솔 등대',0,'해솔만을 지나는 배들의 길잡이입니다. 보존 구역입니다.'],
    wild:['빈 땅',0,'도로에서 두 칸 안에 건물을 지을 수 있어요. 숲은 건설 시 자동으로 정리됩니다.'],
    sea:['바다',0,'도로를 선택해 다리를 놓을 수 있어요.']
  };
  const key=(x,y)=>x+','+y;
  const xy=k=>k.split(',').map(Number);
  const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
  const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const hash=(x,y,s=0)=>{let a=Math.imul(x+2587,3241619)^Math.imul(y-6427,122831)^Math.imul(s,244729);a=Math.imul(a^a>>>15,0x2c1b3c6d);a=Math.imul(a^a>>>12,0x297a2d39);return ((a^a>>>15)>>>0)/4294967296};
  const edge=y=>Math.round(4.35+1.4*Math.sin((y-.4)*1.12)+3.2*Math.exp(-Math.pow((y+5)/1.85,2))+.6*Math.sin(y*2.1));
  function land(x,y) {
    if(x<=edge(y) && y<9.5+1.5*Math.sin(x*.65) && x>=-17+1.7*Math.sin(y*.88) && y>=-16+Math.cos(x*.7)*1.8)return true;
    if(((x-14)/5.4)**2+((y+1)/8.6)**2<1+.12*Math.sin(x+y*2))return true;
    return ((x+3)/7.4)**2+((y-15)/3.2)**2<1;
  }
  const bounds=(x,y)=>x>=-19&&y>=-18&&x<=19&&y<=18;
  const cost=(t,x,y)=>t==='road'&&!land(x,y)?480:types[t][1];
  // Legacy clients can still load a building. Only 3.0 interprets the optional upper floors.
  const tier=b=>b.l===3 && (b.rise===4||b.rise===5)?b.rise:b.l;
  const homes=[0,65,145,245,370,525],workplaces=[0,65,135,220,345,490];
  const capacityOf=b=>b.t==='home'?homes[tier(b)]:b.t==='shop'?workplaces[tier(b)]:b.t==='mill'?150:0;
  const ranks=[['마을',0],['소도시',1000],['중도시',2500],['대도시',4200],['광역도시',7500]];
  const rank=pop=>ranks.reduce((n,[,limit],i)=>pop>=limit?i:n,0);
  const services={school:7,clinic:7,park:4};
  function served(m,t,x,y){
    return m.near({x,y},t==='school'?m.schools:t==='clinic'?m.clinics:m.parks,services[t])
  }
  const accessRoad=(roads,x,y)=>dirs.some(([a,b])=>roads.has(key(x+a,y+b))||roads.has(key(x+2*a,y+2*b))||roads.has(key(x+a-b,y+b+a)));
  const spending=['절약','표준','집중'];
  const policyOf=s=>[0,1,2].includes(s.budget30)?s.budget30:1;
  const debtOf=s=>Number.isInteger(s.debt30)&&s.debt30>0&&s.debt30<=36?s.debt30:0;
  function financeAction(s,kind){
    if(kind==='borrow'&&!debtOf(s)){s.funds+=12000;s.debt30=36;return true}
    if(kind==='settle'&&debtOf(s)&&s.funds>=debtOf(s)*370){
      s.funds-=debtOf(s)*370;s.debt30=0;return true
    }
    return false
  }
  // A rescue covers the overdraw as well as cash received. Repayment never triggers a new rescue.
  const integer31=(x,n=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=n;
  function validRelief(s){
    const r=s.relief31;if(r===undefined)return true;
    return !!r&&typeof r==='object'&&!Array.isArray(r)&&integer31(r.balance)&&integer31(r.due)&&r.due<=r.balance
      &&(!r.balance||r.due>0)&&integer31(r.stress,12)&&integer31(r.trust,12)
      &&['normal','vote','restricted'].includes(r.state)&&Array.isArray(r.events)&&r.events.length<=3
      &&r.events.every((t,i)=>integer31(t,s.month)&&(!i||t>r.events[i-1]))&&(r.state!=='vote'||r.events.length===3)
  }
  const restricted=s=>s.relief31?.state==='restricted'||s.relief31?.state==='vote';
  const frozen=s=>s.relief31?.state==='vote';
  const restriction='재신임 기간에는 월수지가 흑자로 결산돼야 새로 지을 수 있어요.';
  function renew(s){
    if(!frozen(s))return false;
    Object.assign(s.relief31,{state:'restricted',events:[],trust:12});return true
  }
  function settle31(s,m){
    let r=s.relief31;
    if(r){
      if(r.stress)r.stress--;if(r.trust)r.trust--;
      r.events=r.events.filter(t=>s.month-t<36);
      r.balance-=m.emergencyPay;r.due=Math.min(r.balance,r.due);
      if(r.state==='restricted'&&m.net>0)r.state='normal'
    }
    if(s.funds>=0)return '';
    r=s.relief31??={balance:0,due:0,stress:0,trust:0,state:'normal',events:[]};
    const hold=r.state==='restricted',credit=(hold?0:5000)-s.funds;
    s.funds+=credit;r.balance+=credit;r.due+=Math.ceil(credit/36);
    if(hold)return '적자를 긴급 대출 잔액에 더했어요. 예산을 조정해 주세요.';
    r.events.push(s.month);r.stress=12;s.tax=Math.max(s.tax,11);
    if(r.events.length>=3)r.state='vote';
    return '긴급 대출 '+credit.toLocaleString('ko-KR')+'원 · 12개월간 만족도가 낮아져요.'
  }
  function runway(s,m){
    if(frozen(s)||s.mayor34?.result||s.funds>6*(m.fees+1500)+m.sites.length*600)return 0;
    const d=JSON.parse(JSON.stringify(s));let a=evaluate(d);
    for(let i=1;i<=3;i++){
      const n=d.month,old=d.relief31?.balance||0;
      if(frozen(d)||d.mayor34?.result)break;
      while(n===d.month)a=advance(d,a,Math.min(1,12-d.elapsed)).m;
      if((d.relief31?.balance||0)>old)return i
    }
    return 0
  }
  function validExt(s){
    return Mayor.valid(s)&&validStory(s.story33)&&(s.share31===undefined||Number.isFinite(s.share31)&&s.share31>=0&&s.share31<1)&&(s.service31===undefined||integer31(s.service31,60))&&validRelief(s)&&(s.debt30===undefined||s.debt30===0||debtOf(s)>0)
      &&(s.budget30===undefined||policyOf(s)===s.budget30)
      &&['initialShops','initialWind'].every(k=>s[k]===undefined||(Number.isSafeInteger(s[k])&&s[k]>=0&&s[k]<=1500))
      &&Object.values(s.tiles).every(b=>b&&(b.rise===undefined||(['home','shop'].includes(b.t)&&b.l===3&&[4,5].includes(b.rise)))&&(b.m33===undefined||b.t==='park'&&Object.hasOwn(marks,b.m33))&&(b.keep33===undefined||b.t==='home'&&b.keep33===true)&&(b.built30===undefined||Number.isSafeInteger(b.built30)&&b.built30>=0&&b.built30<=s.month))
  }
  // Landmarks are stored as parks with one extra mark, which older clients show as a plain park.
  const marks={
    wheel:{name:'해솔 대관람차',price:18000,pop:2500,fee:210,draw:190,power:14,mood:1,work:30,note:'바다를 내려다보는 관람차예요. 밤마다 불빛 색이 바뀌어요.'},
    concert:{name:'바다 음악당',price:36000,pop:4200,fee:380,draw:340,power:22,mood:2,work:40,note:'돛 모양 지붕 아래에서 매달 공연이 열려요.'},
    stadium:{name:'해솔 경기장',price:60000,pop:6000,fee:540,draw:500,power:28,mood:2,work:45,note:'바닷바람이 드는 축구장이에요. 밤에는 조명탑이 켜지고 관중석이 밝아져요.'},
    tower:{name:'해솔 전망타워',price:90000,pop:7500,fee:640,draw:600,power:34,mood:2,work:50,note:'해솔만에서 가장 높은 전망대예요. 도시 어디에서나 보여요.'},
    forum:{name:'해솔 시민회관',price:14000,pop:0,fee:140,draw:125,power:10,mood:4,work:24,note:'선거 승리를 기념하는 민트빛 돔과 시민 광장이에요. 첫 당선 후 지을 수 있어요.'},
    dome:{name:'빛의 온실',price:200000,pop:8500,fee:960,draw:900,power:46,mood:3,work:60,note:'사계절 꽃이 피는 유리 돔이에요. 겨울에도 초록빛을 볼 수 있어요.'}
  };
  const landmarks=s=>Object.values(s.tiles).filter(b=>b.m33&&marks[b.m33]);
  function markError(s,m,id,x,y){
    const a=marks[id];if(!a)return '랜드마크를 선택하세요';
    if(restricted(s))return restriction;
    if(id==='forum'&&!s.mayor34?.wins)return '선거에서 한 번 승리하면 열려요';
    if(landmarks(s).some(b=>b.m33===id))return '이미 지은 랜드마크예요';
    if(s.pop<a.pop)return '인구 '+a.pop.toLocaleString('ko-KR')+'명부터 지을 수 있어요';
    if(s.funds<a.price)return '예산이 '+(a.price-s.funds).toLocaleString('ko-KR')+'원 부족해요';
    if(x===undefined)return '';
    if(!bounds(x,y)||!land(x,y))return '육지의 빈 땅을 선택하세요';
    if(s.tiles[key(x,y)])return '빈 땅을 선택하세요';
    return accessRoad(m.roads,x,y)?'':'시청과 이어진 도로에서 두 칸 안을 선택하세요'
  }
  function raise(s,m,id,x,y){
    const error=markError(s,m,id,x,y);if(error)return {error};
    s.tiles[key(x,y)]={x,y,t:'park',l:1,v:1,f:false,m33:id,build:0};
    s.funds-=marks[id].price;return {price:marks[id].price}
  }
  function raze(s,x,y){
    const b=s.tiles[key(x,y)];if(!b?.m33)return 0;
    const refund=Math.floor(marks[b.m33].price*.25);
    delete s.tiles[key(x,y)];s.funds+=refund;return refund
  }
  const nameOf=b=>b.m33&&marks[b.m33]?marks[b.m33].name:types[b.t][0];
  const needs={home:2,shop:4,mill:9,park:1,school:6,clinic:8};
  const upkeep={home:0,shop:0,mill:6,park:9,school:70,clinic:95,wind:42,road:2};
  // The line follows the order of construction. Tunnels can cross water.
  // A second line is optional data. Clients before 3.3 ignore it and may remove a road beneath it,
  // so stations are read up to the first one that still stands on a land road.
  function line2(s){
    const l=s.civic.line2;if(!Array.isArray(l))return [];
    const end=l.findIndex(k=>s.tiles[k]?.t!=='road'||!land(...xy(k)));
    return end<0?l:l.slice(0,end)
  }
  const linesOf=s=>[s.civic.line,line2(s)];
  const stationsOf=s=>[...new Set([...s.civic.line,...line2(s)])];
  const transfers=s=>{const l=line2(s);return s.civic.line.filter(k=>l.includes(k))};
  const line2Rules={stations:4,pop:4200};
  const line2Ready=s=>line2(s).length>0||s.civic.line.length>=line2Rules.stations&&s.pop>=line2Rules.pop;
  let lineTool=1;
  const civicStart=()=>({line:[],handled:-1,cases:{}});
  const disasters=[
    {start:6,name:'태풍',action:'배수 펌프 배치',risk:'해안 도로가 침수되고 풍력 발전이 줄어요.',kind:'storm'},
    {start:18,name:'폭염',action:'무더위 쉼터 운영',risk:'냉방에 전력이 더 들고 주민 만족도가 내려가요.',kind:'heat'},
    {start:34,name:'폭설',action:'제설차 배치',risk:'눈이 쌓여 도로가 정체되고 제설 비용이 늘어요.',kind:'snow'}
  ];
  function oldEvent(s){
    const offset=s.month%36,cycle=s.month-offset;
    const q=disasters.find(a=>offset>=a.start-2&&offset<a.start+2);
    if(!q)return null;
    return {id:cycle+q.start,type:disasters.indexOf(q),legacy:true}
  }
  const weatherMonths=[[5,6,7],[5,6],[11,0]];
  function weather(s){
    const w=s.civic.weather31;
    const event=w?w.next:oldEvent(s);
    if(!event||s.month<event.id-2||s.month>=event.id+2)return null;
    const {id,type}=event,q=disasters[type],active=s.month>=id,ready=s.civic.handled===id;
    return {...q,id,active,ready,left:active?id+2-s.month:id-s.month,price:active?1150:560,scale:active?(ready?.19:1):0}
  }
  function schedule31(s){
    const w=s.civic.weather31;
    if(w.next&&s.month<=w.next.id+1){
      // Once announced the event survives population changes.
      if(w.next.id-2!==s.month||s.pop>=500||w.next.legacy)return;
      w.next=null;
    }
    const end=w.next?.id??0;
    w.next=null;
    if(s.month<12||s.pop<500)return;
    const pick=n=>hash(w.seed,s.month,n);
    const type=Math.floor(pick(1)*3),season=weatherMonths[type];
    const slot=season[Math.floor(pick(2)*season.length)];
    let id=s.month+2+Math.floor(pick(3)*(end?10:5))+(end?5:0);
    id+=(slot-id%12+12)%12;
    w.next={type,id}
  }
  function validWeather31(s,w){
    if(w===undefined)return true;
    if(!w||!Number.isInteger(w.seed)||w.seed<0||w.seed>4294967295)return false;
    const e=w.next;if(e===null)return true;
    if(!e||!Number.isSafeInteger(e.id)||e.id<0||e.id<s.month-1||e.id>s.month+30||!Number.isInteger(e.type)||!disasters[e.type])return false;
    if(e.legacy===true)return e.id%36===disasters[e.type].start&&Math.abs(e.id-s.month)<=2;
    return e.id>=14&&weatherMonths[e.type].includes(e.id%12)
  }
  function respond(s){
    const q=weather(s);
    if(!q||q.ready||s.funds<q.price)return false;
    s.civic.handled=q.id;s.funds-=q.price;return true
  }
  const railDistance=(a,b)=>{const [x,y]=xy(a),[u,v]=xy(b);return Math.hypot(x-u,y-v)};
  const stationCost=(last,k,n=1)=>(n===2?3400:2100)+(last?Math.ceil(railDistance(last,k))*(n===2?240:150):0);
  function quote(s,m,k,n=lineTool){
    if(restricted(s))return {error:restriction};
    const line=linesOf(s)[n-1],other=linesOf(s)[2-n],last=line.at(-1);
    if(n===2&&!line2Ready(s))return {error:'2호선은 1호선 4개 역과 인구 4,200명부터 지을 수 있어요'};
    if(!m.roads.has(k)||!land(...xy(k)))return {error:'시청과 연결된 육지 도로를 선택하세요'};
    if(line.includes(k))return {error:'이미 역이 있는 곳이에요'};
    if(line.length>=12)return {error:n+'호선은 최대 12개 역까지 연결됩니다'};
    // The same tile as the other line becomes a transfer station.
    if(line.some(p=>railDistance(p,k)<2)||!other.includes(k)&&other.some(p=>railDistance(p,k)<2))return {error:'다른 역에서 두 칸 이상 떨어뜨려 주세요'};
    if(last&&railDistance(last,k)>12)return {error:'끝 역에서 12칸 이내로 연결하세요'};
    const price=stationCost(last,k,n);
    return price>s.funds?{error:'예산이 부족해요'}:{price}
  }
  const withLine=(s,n,line)=>({...s,civic:{...s.civic,...(n===2?{line2:line}:{line})}});
  function lay(s,keys,n=1){
    const m=evaluate(s);let draft=withLine(s,n,[...linesOf(s)[n-1]]);
    if(!keys.length)return false;
    for(let k of keys){
      const q=quote(draft,m,k,n);if(q.error)return false;
      draft=withLine(draft,n,[...linesOf(draft)[n-1],k]);draft.funds-=q.price;
    }
    if(n===2)s.civic.line2=draft.civic.line2;else s.civic.line=draft.civic.line;
    s.funds=draft.funds;return true
  }
  function retract(s,n=1){
    const line=[...linesOf(s)[n-1]];if(!line.length)return 0;
    const end=line.pop(),refund=Math.floor(stationCost(line.at(-1),end,n)*.25);
    if(n===2)s.civic.line2=line;else s.civic.line=line;
    s.funds+=refund;return refund
  }
  const walk=(p,k)=>{const [x,y]=xy(k);return Math.abs(x-p.x)+Math.abs(y-p.y)};
  // Spread commuting demand over reachable employers and the connected street grid.
  function activeNear(s,traffic,b){
    return linesOf(s).some((line,i)=>(i?traffic.active2:traffic.active1)&&line.some(k=>walk(b,k)<=4))
  }
  function commute(s,roads,houses,employers,supply,storm){
    const lines=linesOf(s).map(line=>({stations:line.map(k=>s.tiles[k]),
      active:line.length>=2&&line.every(k=>roads.has(k))&&supply>=1}));
    const active=lines.some(l=>l.active),joined=lines[0].active&&lines[1].active&&transfers(s).length>0;
    const origins=new Map(),links=new Map(),flow=new Map(),trips=[];
    for(const k of roads){
      let [x,y]=xy(k);links.set(k,dirs.map(([u,v])=>key(x+u,y+v)).filter(n=>roads.has(n)));
      flow.set(k,0)
    }
    function access(p){
      for(const d of [1,2])for(const [u,v] of dirs){
        let k=key(p.x+u*d,p.y+v*d);if(roads.has(k))return k
      }
      for(const [u,v] of dirs){let k=key(p.x+u-v,p.y+v+u);if(roads.has(k))return k}
    }
    // The closest station of each line within four tiles.
    const station=p=>lines.map(({stations,active})=>{
      let best=-1,range=5;
      if(active)for(let i=0;i<stations.length;i++){
        const d=dist(p,stations[i]);if(d<range){range=d;best=i}
      }
      return best<0?null:{i:best,d:range}
    });
    // Changing trains costs some riders.
    function share(a,b){
      let best=0;
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        if(!a[i]||!b[j]||(i===j?a[i].i===b[j].i:!joined))continue;
        best=Math.max(best,clamp(.94-.063*(a[i].d+b[j].d),.36,.88)*(i===j?1:.74))
      }
      return best
    }
    const destinations=employers.map(p=>({p,k:access(p),stop:station(p),weight:capacityOf(p)}));
    const capacity=houses.reduce((n,h)=>n+capacityOf(h),0);
    const total=destinations.reduce((n,d)=>n+d.weight,0);
    let riders=0,travel=0;
    for(const p of houses){
      if(!total)break;
      const a=access(p),start=station(p);
      if(!origins.has(a)){
        const tree=new Map([[a,null]]),queue=[a];
        for(const k of queue)for(const n of links.get(k)||[])if(!tree.has(n)){tree.set(n,k);queue.push(n)}
        origins.set(a,tree);
      }
      const tree=origins.get(a);
      const n=Math.min(s.pop*.68,total,capacity*.68)*capacityOf(p)/capacity;
      for(const d of destinations){
        const amount=n*d.weight/total;
        const rail=active?amount*share(start,d.stop):0;
        travel+=amount;riders+=rail;
        if(amount>.01)trips.push({p,to:d.p,amount});
        for(let k=d.k;k!=null;k=tree.get(k))flow.set(k,flow.get(k)+amount-rail);
      }
    }
    const loads=new Map(),flooded=new Set();
    let peak=0,hot=null,weighted=0,vehicleKm=0;
    for(const [k,demand] of flow){
      const [x,y]=xy(k);
      let capacity=links.get(k).length>=3?335:258;
      if(storm?.active&&storm.kind==='snow')capacity*=1-.42*storm.scale;
      if(storm?.active&&storm.kind==='storm'&&dirs.some(([u,v])=>!land(x+2*u,y+2*v))){
        capacity*=1-.56*storm.scale;if(!storm.ready)flooded.add(k)
      }
      const level=Math.round(clamp(100*demand/capacity,0,100));
      loads.set(k,level);if(level>peak){peak=level;hot=k}
      weighted+=demand*level;vehicleKm+=demand
    }
    const congestion=Math.round(weighted/Math.max(1,vehicleKm)*(travel-riders)/Math.max(1,travel));
    const minutes=Math.round(12+congestion*.36+peak*.055);
    return {peak,hot,loads,flooded,congestion,minutes,trips,active,riders:Math.round(riders),demand:Math.round(travel),fares:Math.floor(riders*.22),cost:s.civic.line.length*48+line2(s).length*62,active1:lines[0].active,active2:lines[1].active,joined}
  }
  // Rank walkable pairs against the current origin/destination table.
  function suggest(s,m){
    if(s.civic.line.length||!m.traffic.trips.length)return null;
    const candidates=[...m.roads].filter(k=>land(...xy(k)));
    const score=new Map();
    for(const k of candidates){
      const cover=m.houses.concat(m.shops,m.factories).reduce((n,p)=>n+Math.max(0,5-walk(p,k))*tier(p),0);
      score.set(k,cover)
    }
    const shortlist=candidates.sort((a,b)=>score.get(b)-score.get(a)).slice(0,32);
    let best=null;
    const trips=m.traffic.trips.slice().sort((a,b)=>b.amount-a.amount).slice(0,350);
    const costs=shortlist.map(k=>trips.map(t=>[walk(t.p,k),walk(t.to,k)]));
    for(let i=0;i<shortlist.length;i++)for(let j=i+1;j<shortlist.length;j++){
      const a=shortlist[i],b=shortlist[j],d=railDistance(a,b);
      if(d<2||d>12)continue;
      let value=0;
      for(let t=0;t<trips.length;t++){
        const [u,v]=costs[i][t],[w,r]=costs[j][t];
        if((u<=w)===(v<=r)||Math.min(u,w)>4||Math.min(v,r)>4)continue;
        value+=trips[t].amount*(.94-.063*(Math.min(u,w)+Math.min(v,r)))
      }
      if(value>0&&(!best||value>best.value))best={keys:[a,b],value,price:2100+stationCost(a,b)}
    }
    return best
  }
  // Pair a transfer at an existing station with the best uncovered neighbourhood in reach.
  function suggest2(s,m){
    if(!line2Ready(s)||line2(s).length)return null;
    const units=m.houses.concat(m.shops,m.factories).filter(p=>!s.civic.line.some(k=>walk(p,k)<=4));
    let best=null;
    for(const k of m.roads){
      if(!land(...xy(k))||s.civic.line.some(p=>railDistance(p,k)<2))continue;
      const gain=units.reduce((n,p)=>n+Math.max(0,5-walk(p,k))*capacityOf(p),0);
      if(!gain)continue;
      for(const t of s.civic.line){
        const d=railDistance(t,k);if(d<2||d>12||!m.roads.has(t))continue;
        const value=gain/(1+d*.05);
        if(!best||value>best.value)best={keys:[t,k],value,price:stationCost(null,t,2)+stationCost(t,k,2)}
      }
    }
    return best
  }
  const petitions={
    commute:['출근길이 너무 길어요','해솔상회 민지','출근할 때마다 버스가 꽉 차요. 일터와 집 근처에 지하철역을 놓아 주세요.','교통 혼잡도 35% 이하 또는 지하철 이용객 150명','traffic',1200],
    platform:['첫 열차는 언제 오나요?','역 앞 빵집 준호','입구가 생겨서 기대했는데 아직 열차가 안 와요.','역 2곳 이상 연결 후 전력과 도로 확보','traffic',640],
    clinic:['아이와 갈 병원이 멀어요','학부모 선영','열이 나는 아이와 걷기에는 병원이 너무 멀어요.','병원에서 7칸 이내인 주거지 70% 이상','clinic',960],
    park:['산책할 곳이 필요해요','주민 모임 은호','퇴근하고 걸을 수 있는 작은 공원이 있었으면 좋겠어요.','공원에서 4칸 이내인 주거지 75% 이상','park',700],
    power:['불이 자꾸 꺼져요','사진관 윤슬','인화 중에 전기가 끊겼어요. 전력부터 확인해 주세요.','전력 생산량이 사용량 이상','wind',900],
    road:['길이 끊겼어요','배달 기사 민석','시청으로 가는 길을 찾을 수 없어요. 공사장도 멈췄습니다.','도로 단절 구역 0칸','road',580],
    jobs:['가까운 일자리를 찾습니다','청년회 하늘','도시 안에서 일할 수 있게 가게를 더 열어 주세요.','일자리 수가 인구의 72% 이상','shop',850]
  };
  function issues(s,m){
    return {commute:m.traffic.congestion>35&&m.traffic.riders<150,platform:s.civic.line.length>0&&!m.traffic.active1,
      clinic:m.houses.length>0&&m.health<.70&&(s.month>=2||s.civic.cases.clinic?.open),
      park:m.houses.length>0&&m.green<.75,power:m.used>m.power,road:m.offline>0,jobs:m.jobs<s.pop*.72}
  }
  function review(s,m){
    const flags=issues(s,m),cases=s.civic.cases,news=[];
    for(const [id,open] of Object.entries(flags)){
      const old=cases[id];
      if(open&&!old?.open){
        cases[id]={open:true,since:s.month,solved:old?.solved??-1,paid:!!old?.paid};
        news.push('새 민원 · '+petitions[id][0])
      }else if(!open&&old?.open){
        old.open=false;old.solved=s.month;news.push('민원 해결 · '+petitions[id][0])
      }
    }
    return news
  }
  function receive(s,m,id){
    const item=s.civic.cases[id];
    if(!Object.hasOwn(petitions,id)||!item||item.paid||item.open||item.solved<0||issues(s,m)[id])return 0;
    item.paid=true;const value=petitions[id][5];s.funds+=value;return value
  }
  function validCivic(s){
    const c=s.civic;
    if(!c||!validWeather31(s,c.weather31)||!Array.isArray(c.line)||c.line.length>12||!Number.isSafeInteger(c.handled)||c.handled< -1||c.handled>s.month+2)return false;
    if(!c.line.every((k,i)=>typeof k==='string'&&s.tiles[k]?.t==='road'&&land(...xy(k))&&c.line.slice(0,i).every(n=>railDistance(n,k)>=2)&&(!i||railDistance(c.line[i-1],k)<=12)))return false;
    if(c.line2!==undefined&&!(Array.isArray(c.line2)&&c.line2.length<=12&&c.line2.every((k,i)=>typeof k==='string'&&/^-?\d{1,2},-?\d{1,2}$/.test(k)&&c.line2.indexOf(k)===i)))return false;
    return c.cases&&typeof c.cases==='object'&&!Array.isArray(c.cases)&&Object.entries(c.cases).every(([id,r])=>Object.hasOwn(petitions,id)&&r&&typeof r.open==='boolean'&&typeof r.paid==='boolean'&&Number.isSafeInteger(r.since)&&r.since>=0&&r.since<=s.month&&Number.isSafeInteger(r.solved)&&r.solved>=-1&&r.solved<=s.month)
  }
  function fresh(blank=false,name='마루시') {
    let s={version:3,civic:civicStart(),elapsed:0,reserveMonths:0,tiles:{},funds:48500,pop:blank?0:1260,month:0,tax:9,goal:0,bonus:0,policy:'',name,blank};
    function set(x,y,t,l=1,v=0,f=false){if(t!=='road'&&!land(x,y))throw Error('water '+key(x,y));s.tiles[key(x,y)]={x,y,t,l,v:v||Math.floor(hash(x,y,16)*8)+1,f}}
    set(0,0,'hall',1,1,true);set(7,-5,'light',1,1,true);
    for(let i=-2;i<=(blank?2:11);i++)set(i,-1,'road',1,1,!blank&&i>=3&&i<=9);
    if(blank)return s;
    for(let x of [-6,-2,2])for(let y=-5;y<=6;y++)set(x,y,'road');
    for(let y of [-5,-1,3,6])for(let x=-6;x<=(y===3?4:2);x++)set(x,y,'road');
    const districts={
      '-6':'..W....W...', '-4':'.I.I..D.C..', '-3':'.I.P..BTB.S', '-2':'.CHH..C.D.P',
      '0':'.HCA..P@F.H', '1':'.HPH..FPC.H','2':'.HHS..HHC.H',
      '4':'..HH..HHP..','5':'..HP..SHH..'
    };
    const legend={I:['mill'],P:['park'],D:['shop',2],C:['shop'],B:['home',2],T:['shop',3],H:['home'],A:['home',2],F:['park',1,9],S:['shop',1,3],W:['wind']};
    for(let [y,row] of Object.entries(districts))Array.from(row).forEach((letter,i)=>{
      let x=i-6;
      if(legend[letter]&&land(x,+y)&&!s.tiles[key(x,+y)])set(x,+y,...legend[letter]);
    });
    set(-1,0,'park',1,7);set(0,1,'park',1,9);
    set(1,0,'home',1,1);set(1,1,'shop',1,4);set(4,-4,'wind');
    return s;
  }
  // BEGIN MAYOR34
// Optional local extension of the version 3 city. Evaluation never mutates a save.
const Mayor = (() => {
 const pillars=['교통','경제','복지','환경','안전'];
 const policies=[
  ['출근 급행버스','혼잡도 −12%p',115,{traffic:12}],
  ['환승 할인','혼잡도 −6%p · 만족도 +3',100,{traffic:6,mood:3}],
  ['화물차 야간 분산','혼잡도 −9%p · 월수입 +90원 · 만족도 −2',45,{traffic:9,income:90,mood:-2}],
  ['청년 인턴십','일자리 +160개 · 만족도 +1',130,{jobs:160,mood:1}],
  ['야시장 허가','월수입 +195원 · 혼잡도 +7%p',45,{income:195,traffic:-7}],
  ['지역 화폐','상업 수요 +14 · 일자리 +85개',75,{demand:14,jobs:85}],
  ['찾아가는 진료','병원이 있으면 의료 이용권 +25%p',100,{health:.25}],
  ['통학 셔틀','학교가 있으면 통학권 +25%p · 혼잡도 −4%p',105,{education:.25,traffic:4}],
  ['청년 주거 지원','주거 정원 +180명 · 만족도 +3',145,{housing:180,mood:3}],
  ['옥상 정원','녹지 이용권 +18%p · 만족도 +2',95,{green:.18,mood:2}],
  ['건물 단열 지원','전력 사용량 15% 절감',85,{saving:.15}],
  ['공장 방음 의무화','산업 소음 영향 절반 · 환경 평가 +8',70,{quiet:.5,eco:8}],
  ['야간 안심 순찰','안전 평가 +18 · 만족도 +2',95,{safe:18,mood:2}],
  ['재난 대비 훈련','기상 재해 강도 40% 완화 · 안전 평가 +8',100,{mitigate:.4,safe:8}],
  ['비상 발전 계약','전력 생산 +120 · 환경 평가 −6',130,{power:120,eco:-6}]
 ];
 // All twelve goals are evaluated against a snapshot of the city at the start of this term.
 const pledges=[
  ['새 이웃 맞이','인구 600명 늘리기',(s,m,t)=>[s.pop,t.pop+600,'명']],
  ['일하는 해솔만','일자리 400개 늘리기',(s,m,t)=>[m.jobs,t.jobs+400,'개']],
  ['한결 짧은 출근길','혼잡도 45% 이하',(s,m)=>[m.traffic.congestion,45,'%',true,s.pop>=400]],
  ['첫차가 도착합니다','지하철 이용객 150명 이상',(s,m)=>[m.traffic.riders,150,'명']],
  ['웃음이 있는 동네','만족도 90% 이상',(s,m)=>[m.mood,90,'%',false,s.pop>=400]],
  ['걸어서 병원까지','의료 이용권 85% 이상',(s,m)=>[Math.floor(m.health*100),85,'%']],
  ['안심 통학','통학권 85% 이상',(s,m)=>[Math.floor(m.education*100),85,'%']],
  ['그늘 아래 산책','녹지 이용권 95% 이상',(s,m)=>[Math.floor(m.green*100),95,'%']],
  ['여름을 위한 전력','예비 전력 120 이상 6개월 연속',(s,m,t)=>[t.reserve,6,'개월']],
  ['알뜰한 시청','월 흑자 6개월 연속',(s,m,t)=>[t.black,6,'개월']],
  ['가벼운 세금','세율 8% 이하로 흑자 6개월 연속',(s,m,t)=>[t.relief,6,'개월']],
  ['부채 없는 도시','채권·긴급 대출 없이 12개월 연속',(s,m,t)=>[t.clean,12,'개월']]
 ];
 // [headline, request, policy area, [decision, one-off balance, public opinion, effect] x 2]
 const events=[
  ['막차가 끊긴 밤','부두에서 일하는 주민들이 퇴근길을 걱정해요.','교통',['심야 셔틀 투입',-820,3,{traffic:9}],['택시 승강장 정비',-170,1,{traffic:3}]],
  ['항구의 주말 장터','상인회가 바닷가 도로를 빌려 달라고 해요.','경제',['보행자 장터 개최',940,1,{traffic:-9}],['골목 상점에 분산',-230,2,{jobs:60}]],
  ['사진관의 빈 의자','윤슬이 홀로 사는 어르신의 영정 사진을 남기려 해요.','복지',['이동 사진관 후원',-710,4,{mood:3}],['시청 자원봉사 모집',0,1,{jobs:-25}]],
  ['갯벌 위의 주차장','관광버스가 늘면서 갯벌이 좁아지고 있어요.','환경',['습지 보호구역 지정',-1050,3,{green:.15}],['임시 주차 허가',1150,-2,{eco:-12,traffic:5}]],
  ['방파제 균열','어민들이 야간 작업 중 균열을 발견했어요.','안전',['긴급 보수',-920,3,{safe:14}],['출입 통제',0,-1,{income:-65}]],
  ['다리 정기 점검','출근 시간 전에 다리를 점검해야 해요.','교통',['야간 인력 투입',-650,2,{safe:8}],['차로 순차 통제',0,0,{traffic:-10}]],
  ['빵집의 새 공장','준호가 지역에 제빵 공방을 열고 싶어 해요.','경제',['청년 고용 보조',-860,2,{jobs:190}],['일반 임대 계약',590,0,{jobs:55}]],
  ['봄 학기 돌봄 공백','맞벌이 가정이 방과 후 돌봄을 요청했어요.','복지',['돌봄 교실 확충',-920,3,{education:.2}],['마을 품앗이',0,1,{mood:1}]],
  ['해변으로 밀려온 쓰레기','산책로를 다시 열려면 청소가 필요해요.','환경',['전문 정화선 투입',-780,3,{eco:14}],['시민 청소의 날',-90,1,{eco:4}]],
  ['정전 경보','변전소 점검으로 예비 전력이 줄어들 예정이에요.','안전',['발전차 임차',-880,2,{power:150}],['상가 조명 제한',0,-1,{saving:.1,income:-55}]],
  ['도심 자전거 대회','동호회가 강변 도로를 달리는 대회를 제안했어요.','교통',['도로 통제 후 개최',820,2,{traffic:-8}],['공원 순환 코스',-300,1,{green:.1}]],
  ['빈 창고의 새 주인','물류업체와 예술가들이 같은 창고를 원해요.','경제',['물류 거점 임대',1400,-1,{jobs:95,traffic:-6}],['작업실 조성',-580,3,{mood:3}]],
  ['소아과 야간 진료','늦은 밤에도 아이들을 진료해 달라는 요청이에요.','복지',['당직 의료진 지원',-900,3,{health:.25}],['기존 병원 예약 연계',0,1,{health:.05}]],
  ['바람 센 언덕','전력회사에서 언덕에 발전기를 놓겠다고 해요.','환경',['친환경 설비 투자',-1200,2,{power:110,eco:7}],['기업에 부지 임대',650,-1,{power:50,eco:-4}]],
  ['등대의 낡은 계단','관광객이 늘면서 안전사고가 걱정돼요.','안전',['계단 교체',-620,2,{safe:10}],['한시적 관람 중지',0,-1,{income:-60}]],
  ['수상 버스 시범 운행','두 섬 사이를 오갈 배가 한 척 남았어요.','교통',['통근 전용 운항',-1050,3,{traffic:14}],['유람선으로 임대',790,0,{traffic:-3}]],
  ['골목의 마지막 서점','오래된 서점이 임대료 인상으로 문을 닫으려 해요.','경제',['동네 도서관으로 전환',-760,3,{education:.12}],['상업 시설 입점',520,-1,{jobs:90}]],
  ['신혼부부의 편지','첫 집을 구하기 어렵다는 편지가 도착했어요.','복지',['공공 임대주택 확보',-1140,3,{housing:210}],['중개 수수료 지원',-200,1,{housing:50}]],
  ['옥상에 핀 꽃','시청 옥상을 시민에게 개방해 달라는 제안이에요.','환경',['정원으로 조성',-700,3,{green:.15}],['태양광 패널 설치',-410,1,{power:65}]],
  ['축제의 밤길','부두에 인파가 몰려 안전 요원이 부족해요.','안전',['안전 인력 추가',-950,3,{safe:16}],['입장 인원 제한',0,-1,{traffic:6}]]
 ];
 // Every issue also has a neutral, no-cost deferral with a small trust penalty.
 const assigned=(s,m)=>s.mayor34?.term;
 function effects(s){
   const a=s.mayor34,r={cost:0,income:0,traffic:0,saving:0,quiet:0,green:0,health:0,education:0,mood:0,mitigate:0,safe:0,eco:0,power:0,housing:0,jobs:0,demand:0};
   if(!a)return r;
   function add(e){for(const k of Object.keys(e))r[k]+=e[k]}
   for(const k of a.policies){const p=policies[k];r.cost+=p[2];add(p[3])}
   if(a.buff&&s.month<a.buff.until)add(events[a.buff.id][3+a.buff.pick][3]);
   return r
 }
 const score=x=>clamp(Math.round(x),0,100);
 function report(s,m){
   const x=m.policy34, debt=(s.relief31?.balance||0)+debtOf(s)*370;
   const values=[
     score(100-m.traffic.congestion*.87-m.offline*3),
     score(50+Math.min(30,m.jobs/Math.max(1,s.pop)*36)+clamp(m.net/26,-40,20)-Math.max(0,s.tax-9)*5-Math.min(24,debt/800)),
     score(42*m.health+38*m.education+.2*m.mood),
     score(18+82*m.green-65*m.noise+x.eco),
     score(87+x.safe-15*m.offline-85*(1-m.supply)-(m.hazard?.active?40*m.hazard.scale:0)-(m.power-m.used<50?12:0))];
   const t=assigned(s,m),p=t?progress(s,m,t):[],done=p.filter(g=>g.met).length;
   const trust=t?.trust||0, avg=values.reduce((a,b)=>a+b,0)/5;
   const rating=score(.72*avg+.14*m.mood+done*4+trust-(s.pop<400?18:0));
   return {values,done,p,rating,trust}
 }
 function progress(s,m,t){
   return t.picks.map(i=>{
    const [name,desc,calc]=pledges[i], [v,target,unit,below=false,ok=true]=calc(s,m,t);
    return {i,name,desc,v,target,unit,below,ok,met:ok&&(below?v<=target:v>=target)}
   })
 }
 function blank(){return {terms:0,wins:0,runs:0,decisions:0,seen:[],policies:[],used:[],missions:[],badges:[],ledger:[],buff:null,term:null,result:null,issue:null,streak:0}}
 function init(s){return s.mayor34??=blank()}
 const list=(a,n,cap=n)=>Array.isArray(a)&&a.length<=cap&&new Set(a).size===a.length&&a.every(i=>integer31(i,n-1));
 function start(s,m,picks){
   if(assigned(s)||restricted(s)||!list(picks,12,3)||picks.length!==3)return false;
   const a=init(s);
   a.runs++;a.result=null;a.issue=null;
   a.term={start:s.month,pop:s.pop,jobs:m.jobs,picks:picks.slice(),reserve:0,black:0,relief:0,clean:0,trust:0,first:a.decisions};
   return true
 }
 function free(s){const a=init(s);a.result=a.issue=a.term=a.buff=null}
 function enact(s,i){
   if(!integer31(i,14))return false;
   const a=init(s),was=a.policies.includes(i);
   if(!was&&a.policies.length>=3)return false;
   if(was)a.policies=a.policies.filter(k=>k!==i);
   else{a.policies.push(i);if(!a.used.includes(i))a.used.push(i)}
   return true
 }
 function decide(s,pick){
   const a=s.mayor34,t=a?.term,q=a?.issue;
   if(!q||!t||![0,1,2].includes(pick))return false;
   const [label,cash,trust]=pick===2?['보류',0,-2]:events[q.id][3+pick];
   if(s.funds+cash<0)return false;
   s.funds+=cash;t.trust=clamp(t.trust+trust,-15,10);
   if(pick!==2){a.buff={id:q.id,pick,until:s.month+4};a.decisions++}
   a.ledger.unshift({at:s.month,id:q.id,pick});a.ledger.length=Math.min(8,a.ledger.length);
   a.issue=null;return true
 }
 const missions=[
  ['시장의 첫 서명','정책 하나 시행',800,(s,m,a)=>a.policies.length>0],
  ['민원 처리반','시민 민원 2종 해결',1200,s=>Object.values(s.civic.cases).filter(c=>c.solved>=0).length>=2],
  ['세 가지 약속','공약 3개를 걸고 임기 시작',1000,(s,m,a)=>!!a.term||a.terms>0],
  ['공평한 출발선','학교와 병원 이용권 모두 70% 이상',1600,(s,m)=>m.health>=.7&&m.education>=.7],
  ['막힘없는 아침','지하철 150명 이상 이용 · 혼잡도 60% 이하',2000,(s,m)=>m.traffic.riders>=150&&m.traffic.congestion<=60],
  ['시민의 목소리','돌발 안건 3건 결정',1600,(s,m,a)=>a.decisions>=3],
  ['초록 섬','동쪽 섬 주택 3곳에 공원과 학교 제공',2500,(s,m)=>sheltered(m)>=3],
  ['건전한 살림','12개월 연속 부채 없이 월 흑자',2500,(s,m,a)=>a.streak>=12],
  ['신뢰의 도시','시민 지지율 80% 이상으로 선거 승리',3500,(s,m,a)=>a.best>=80],
  ['시민의 집','재선 후 해솔 시민회관 개관',5000,(s,m)=>m.sights.some(b=>b.m33==='forum')]
 ];
 const badges=[
  ['민선 시장','첫 취임',(s,m,a)=>a.runs>0],['첫 결재','안건 1건 결정',(s,m,a)=>a.decisions>=1],
  ['현장 시장','안건 5건 결정',(s,m,a)=>a.decisions>=5],['소통의 달인','안건 20건 결정',(s,m,a)=>a.decisions>=20],
  ['유권자의 신뢰','선거 첫 승리',(s,m,a)=>a.wins>=1],['세 번의 신임','선거 3회 승리',(s,m,a)=>a.wins>=3],
  ['약속의 무게','공약 3개 모두 지켜 당선',(s,m,a)=>!!a.perfect],['압도적 지지','지지율 90%로 당선',(s,m,a)=>a.best>=90],
  ['정책 실험실','정책 5종 경험',(s,m,a)=>a.used.length>=5],['열린 시정','정책 15종 경험',(s,m,a)=>a.used.length===15],
  ['흑자 행진','무차입 흑자 12개월',(s,m,a)=>a.streak>=12],['튼튼한 금고','잔액 10만 원',s=>s.funds>=100000],
  ['바람의 힘','발전소 5곳 운영',(s,m)=>m.windCount>=5],['첫 개통','첫 노선 운행',(s,m)=>m.traffic.active1],
  ['환승의 시대','두 노선 환승 연결',(s,m)=>m.traffic.joined],['대중교통 도시','지하철 이용객 1천 명',(s,m)=>m.traffic.riders>=1000],
  ['숲속 마을','주택 10곳 이상 · 녹지 95%',(s,m)=>m.houses.length>=10&&m.green>=.95],
  ['걱정 없는 등굣길','주택 10곳 이상 · 통학권 100%',(s,m)=>m.houses.length>=10&&m.education>=1],
  ['주치의','주택 10곳 이상 · 의료 100%',(s,m)=>m.houses.length>=10&&m.health>=1],
  ['섬마을','동쪽 주택 5곳',(s,m)=>m.houses.filter(east).length>=5],
  ['골목 지킴이','보존 주택 6곳',(s,m)=>keptHomes(m)>=6],['첫 명소','랜드마크 1곳 완공',(s,m)=>m.sights.length>0],
  ['도시의 상징','랜드마크 5곳 운영',(s,m)=>m.sights.length>=5],['시민의 전당','해솔 시민회관 운영',(s,m)=>m.sights.some(b=>b.m33==='forum')],
  ['오래된 사진','해솔만 이야기 11편 완료',s=>s.goal>=11],['등대지기','추가 이야기 3편 완료',s=>s.story33?.step===3],
  ['대도시','인구 4,200명',s=>s.pop>=4200],['광역도시','인구 7,500명',s=>s.pop>=7500],
  ['만 명의 꿈','인구 10,000명',s=>s.pop>=10000],['시민과 함께','시정 임무 10개 보상 수령',(s,m,a)=>a.missions.length===10]
 ];
 function track(s,m){
   const a=s.mayor34;if(!a)return [];
   const earned=[];badges.forEach(([title,,fn],i)=>{if(!a.badges.includes(i)&&fn(s,m,a)){a.badges.push(i);earned.push(title)}});
   return earned
 }
 function claim(s,m,i){
   const a=s.mayor34;if(!a||!integer31(i,9)||a.missions.includes(i)||!missions[i][3](s,m,a))return 0;
   a.missions.push(i);const amount=missions[i][2];s.funds+=amount;track(s,m);return amount
 }
 function month(s,paid){
   const a=s.mayor34;if(!a)return;
   const t=a.term,clean=!debtOf(s)&&!s.relief31?.balance;
   a.streak=clean&&paid.net>0?a.streak+1:0;
   const m=evaluate(s);
   if(t){
     const elapsed=s.month-t.start;
     t.reserve=paid.power-paid.used>=120?t.reserve+1:0;
     t.black=paid.net>0?t.black+1:0;
     t.relief=paid.net>0&&s.tax<=8?t.relief+1:0;
     t.clean=clean?t.clean+1:0;
     if(a.buff&&s.month>=a.buff.until)a.buff=null;
     if(a.issue&&s.month>=a.issue.due)decide(s,2);
     if(elapsed>=48){
       const {rating,done,values,p,trust}=report(s,m);
       const won=rating>=60&&done>=2&&!restricted(s),prize=won?12000+4000*(done===3):0;
       a.terms++;if(won){a.wins++;a.best=Math.max(a.best||0,rating);if(done===3)a.perfect=true}
       a.result={won,rating,done,prize,values,trust,picks:t.picks,met:p.filter(g=>g.met).map(g=>g.i),at:s.month};
       s.funds+=prize;a.term=a.issue=a.buff=null;
     }else if(elapsed%6===3){
       const ids=events.map((_,i)=>i).filter(i=>!a.seen.includes(i));
       const seed=s.civic.weather31?.seed||31;
       const id=ids[Math.floor(hash(s.month,seed,a.runs)*ids.length)];
       a.issue={id,due:s.month+2};a.seen.push(id);if(a.seen.length===20)a.seen=[]
     }
   }else if(a.buff)a.buff=null;
   track(s,m)
 }
 function valid(s){
   const a=s.mayor34;if(a===undefined)return true;
   const num=integer31,unit=(v,n)=>Number.isInteger(v)&&v>=-n&&v<=n;
   if(!a||typeof a!=='object'||Array.isArray(a)||!['terms','wins','runs','decisions','streak'].every(k=>num(a[k]))||a.terms>a.runs||a.wins>a.terms||!num(a.best??0,100)||!['undefined','boolean'].includes(typeof a.perfect))return false;
   if(!list(a.policies,15,3)||!list(a.used,15)||!list(a.missions,10)||!list(a.badges,30)||!list(a.seen,20)||!Array.isArray(a.ledger)||a.ledger.length>8||!a.ledger.every(r=>r&&num(r.id,19)&&num(r.pick,2)&&num(r.at,s.month)))return false;
   const {term:t,issue:q,result:r,buff:b}=a;
   return (t===null||!!t&&num(t.start,s.month)&&s.month-t.start<48&&list(t.picks,12,3)&&t.picks.length===3&&['pop','jobs','reserve','black','relief','clean','first'].every(k=>num(t[k]))&&unit(t.trust,15))&&
   (q===null||!!q&&!!t&&num(q.id,19)&&num(q.due,s.month+2)&&q.due>s.month)&&
   (b===null||!!b&&!!t&&num(b.id,19)&&num(b.pick,1)&&num(b.until,s.month+4))&&
   (r===null||!!r&&!t&&typeof r.won==='boolean'&&num(r.rating,100)&&num(r.done,3)&&num(r.prize,16000)&&num(r.at,s.month)&&unit(r.trust,15)&&list(r.picks,12,3)&&r.picks.length===3&&list(r.met,12,3)&&Array.isArray(r.values)&&r.values.length===5&&r.values.every(i=>num(i,100)))
 }
 return {pillars,pledges,policies,events,missions,badges,init,valid,start,free,enact,report,effects,track,claim,decide,month}
})();
  // END MAYOR34
  function evaluate(s) {
    const policy34=Mayor.effects(s);
    let arr=Object.values(s.tiles), roads=new Set(), queue=[];
    function link(x,y){let k=key(x,y);if(!roads.has(k)&&s.tiles[k]?.t==='road'){roads.add(k);queue.push([x,y])}}
    dirs.forEach(([x,y])=>link(x,y));
    for(let [x,y] of queue)dirs.forEach(([a,b])=>link(x+a,y+b));
    const conn=new Set(roads);
    for(let r of arr)if(r.t!=='road'&&(r.t==='hall'||r.t==='light'||accessRoad(roads,r.x,r.y)))conn.add(key(r.x,r.y));
    const sites=arr.filter(r=>r.build!=null);
    const online=arr.filter(r=>r.build==null&&conn.has(key(r.x,r.y)));
    const by=t=>online.filter(r=>r.t===t);
    const houses=by('home'),parks=by('park'),factories=by('mill'),schools=by('school'),clinics=by('clinic'),shops=by('shop');
    let housing=0,jobs=0,used=0,power=65+by('wind').length*100,fees=0;
    for(let r of arr)if(r.build==null)fees+=(upkeep[r.t]||0)+(r.t==='road'&&!land(r.x,r.y)?4:0);
    for(let r of online){
      used+=(needs[r.t]||0)*tier(r);
      if(r.t==='home')housing+=capacityOf(r);
      if(r.t==='shop')jobs+=capacityOf(r);
      if(r.t==='mill')jobs+=150;
    }
    const sights=online.filter(r=>r.m33&&marks[r.m33]);
    let sightFee=0,sightMood=0,sightDraw=0;
    
    for(const r of sights){
      const a=marks[r.m33];sightFee+=a.fee;sightMood+=a.mood;used+=a.power;
      // Visitors come by train. Without a stop nearby a landmark costs more than it earns.

    }
    const near=(r,tiles,d)=>tiles.some(a=>dist(r,a)<=d);
    const fraction=(tiles,d)=>houses.filter(h=>near(h,tiles,d)).length/Math.max(1,houses.length);
    const green=houses.length?Math.min(1,fraction(parks,4)+policy34.green):0,
      health=houses.length&&clinics.length?Math.min(1,fraction(clinics,7)+policy34.health):0,
      education=houses.length&&schools.length?Math.min(1,fraction(schools,7)+policy34.education):0,
      noise=fraction(factories,3)*(1-policy34.quiet);
    if(shops.length||factories.length)jobs=Math.max(0,jobs+policy34.jobs);
    if(houses.length)housing+=policy34.housing;
    power+=policy34.power;
    const hazard=weather(s);if(hazard)hazard.scale*=1-policy34.mitigate;
    const impact=hazard?.scale||0,stations=s.civic.line.length+line2(s).length;
    used+=stations*4;used=Math.ceil(used*(1-policy34.saving));
    if(hazard?.kind==='storm')power-=Math.round((power-65)*.36*impact);
    if(hazard?.kind==='heat')used+=Math.ceil((used*.39+houses.length)*impact);
    const responseCost=Math.round(impact*(hazard?.kind==='snow'?510:370));
    const supply=Math.min(1,power/Math.max(1,used)),work=Math.min(1,jobs/Math.max(1,s.pop*.72));
    const traffic=commute(s,roads,houses,[...shops,...factories],supply,hazard);
    if(traffic.demand&&policy34.traffic){
      traffic.congestion=clamp(traffic.congestion-policy34.traffic,0,100);
      traffic.minutes=Math.round(12+traffic.congestion*.36+traffic.peak*.055)
    }
    for(const r of sights)sightDraw+=marks[r.m33].draw*(activeNear(s,traffic,r)?1.35:.7);
    const delay=Math.round(Math.max(0,traffic.congestion-27)*.115);
    const stress=Math.round(impact*(hazard?.kind==='heat'?13-5*green-3*health:8));
    // Recurring costs follow occupied districts, public services and network age.
    const plan=policyOf(s),municipal=Math.round(s.pop*.49);
    const wear=arr.reduce((n,b)=>b.build!=null||b.f?n:n+Math.min(1,Math.max(0,s.month-(b.built30||0))/120)*(b.t==='road'?1.2:3.8*tier(b)),0);
    const maintenance=Math.round(wear),repayment=debtOf(s)?370:0;
    const operations=Math.round((fees+municipal)*[.82,1,1.16][plan]);
    fees=operations+maintenance+traffic.cost+responseCost+repayment;
    const cycle=Math.round(9*Math.sin(s.month*Math.PI/18)+5*Math.sin(s.month*Math.PI/7));
    const taxPressure=Math.max(0,s.tax-10);
    const commerce=clamp(1+cycle/100-taxPressure*.052,.52,1.16);
    const windCount=by('wind').length;
    // No retroactive penalties on imported cities. Residents tolerate short service gaps.
    const gaps=[];
    if(s.pop>=700&&houses.length){
      if(education<.7)gaps.push(['school','통학권을 70%까지 넓혀요']);
      if(health<.7)gaps.push(['clinic','병원 이용권을 70%까지 넓혀요']);
      if(green<.65)gaps.push(['park','공원 이용권을 65%까지 넓혀요']);
      if(traffic.congestion>65)gaps.push(['metro','혼잡도를 65% 이하로 낮춰요']);
    }
    const severity=Math.min(1,(Math.max(0,.7-education)+Math.max(0,.7-health)+Math.max(0,.65-green))/1.4+Math.max(0,traffic.congestion-65)*.002);
    const pressure=clamp(((s.service31||0)-24)/36,0,1)*Math.max(.04,severity);
    const serviceLoss=Math.round(pressure*18);
    const serviceCost=Math.round(pressure*Math.min(850,s.pop*.38));
    fees+=serviceCost+sightFee+policy34.cost;
    const stress31=s.relief31?.trust?20:s.relief31?.stress?8:0;
    const mood=clamp(Math.round(76+policy34.mood+sightMood-stress31-serviceLoss+[-7,0,4][plan]-delay-stress+14*green+7*health+6*education-16*noise-38*(1-supply)-20*(1-work)-(s.tax-9)*2.6+(s.bonus>0?4:0)),10,100);
    const appeal=clamp(.42+mood/140-taxPressure*.047,.24,1);
    let target=Math.floor(Math.min(housing,(jobs*(1-taxPressure*.043)+60)/.72)*supply*appeal);
    let income=Math.round((Math.min(s.pop,housing)*.69+Math.min(jobs,s.pop)*.41*commerce)*s.tax/9*supply)+180;
    const lost=Math.round(income*delay*.012);
    const extra34=s.pop>=100?policy34.income:0;income+=traffic.fares-lost+extra34;
    const visitors=Math.round(sightDraw*supply*(.35+mood/154));income+=visitors;
    const margin=income-fees;
    const emergencyPay=Math.min(s.relief31?.due||0,s.relief31?.balance||0,Math.max(0,Math.floor(margin*.5)));
    fees+=emergencyPay;
    let offline=arr.length-conn.size;
    const demand={
      home:clamp(Math.round(55+120*(s.pop/Math.max(1,housing)-.77)+Math.min(16,(jobs-s.pop*.72)/20)-(1-supply)*70-(100-mood)*.45),0,100),
      shop:clamp(Math.round(48+policy34.demand+100*(1-jobs/Math.max(120,s.pop*.83))+cycle+12*(1-shops.length/Math.max(1,houses.length))-taxPressure*7),0,100),
      mill:clamp(Math.round(32+80*(1-jobs/Math.max(120,s.pop*.8))+24*(1-factories.length/Math.max(1,shops.length*.28))+cycle*.7-noise*40-taxPressure*5),0,100)
    };
    if(!houses.length){demand.home=100;demand.shop=jobs?5:60;demand.mill=jobs?0:28}
    return {policy34,extra34,sights,sightFee,visitors,serviceCost,serviceLoss,gaps,emergencyPay,stress31,demand,operations,municipal,windCount,maintenance,repayment,cycle,commerce,traffic,hazard,responseCost,lost,delay,stress,arr,sites,roads,conn,offline,housing,jobs,used,power,mood,fees,income,net:income-fees,target,supply,houses,shops,parks,schools,clinics,factories,near,green,health,education,noise};
  }
  // Seasons follow the calendar. Light previews do not change city time.
  const seasons=['봄','여름','가을','겨울'];
  const season=s=>Math.floor(((s.month+10)%12)/3);
  const activity=h=>h<6||h>=23?'취침':h<9?'출근·등교':h<11?'오전 일과':h<14?'점심시간':h<17?'오후 일과':h<20?'퇴근·하교':'저녁 산책';
  const lightModes=['자동','낮','노을','밤','새벽'];
  function lighting(s,preset=0,override=null){
    const hour=override??(preset?[0,13.5,18.35,22,5.8][preset]:(8+8*(s.month%3)+(s.elapsed||0)*2/3)%24);
    const step=(a,b,x)=>{let t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
    const edge=Math.abs(hour-12);
    const dark=step(5.93,8.3,edge),warm=step(3.05,6.28,edge)*(1-dark);
    const lamps=step(5.15,6.98,edge),day=1-dark-warm;
    return {hour,day,warm,dark,lamps,label:dark>.62?'밤':warm>.39||dark>.12?(hour<12?'새벽':'노을'):'낮'}
  }
  const durations={home:12,shop:16,mill:20,wind:18,school:20,clinic:24,park:8};
  const eras=[
    {year:2027,name:'항구 마을',note:'낮은 기와지붕과 벽돌 창고 사이로 첫 입주가 시작됩니다.'},
    {year:2030,name:'햇빛 도시',note:'상가 옥상에 태양광 설비가 들어서고, 도로에 충전소와 정류장이 생깁니다.'},
    {year:2035,name:'정원 도시',note:'계단식 업무 시설과 공중 정원이 자리를 잡습니다. 주택가에는 옛집도 남습니다.'},
    {year:2040,name:'해상 미래도시',note:'유리 첨탑과 푸른 유도등이 만을 따라 이어지고, 하늘을 오가는 여객선이 보입니다.'}
  ];
  function era(s){let year=2027+Math.floor(s.month/12);return year>=2040?3:year>=2035?2:year>=2030?1:0}
  function stage(b){
    if(b.build==null)return 3;
    let ratio=b.build/durations[b.t];return ratio<.25?0:ratio<.67?1:2
  }
  const phases=['기초 공사','골조 조립','외장 마감','준공'];
  function validBuild(b){return b.build===undefined||(!b.f&&b.l===1&&Object.hasOwn(durations,b.t)&&Number.isFinite(b.build)&&b.build>=0&&b.build<durations[b.t])}
  function district(b,age){
    if(tier(b)>3)return true;
    if(age<2||!['home','shop'].includes(b.t))return false;
    if(b.t==='shop')return b.l>1||b.v%3!==0||age===3;
    return b.l>1||hash(b.x,b.y,422)<(age===3?.52:.22)
  }
  // Crews work in real seconds. The calendar runs at `pace`, so a slower month never slows a building.
  // elapsed stays in 0..12 units: saves remain readable by every 2.8 and 3.x client.
  // Advance only connected sites. Monthly accounts use the pre-boundary state.
  function advance(s,m,seconds,pace=1){
    let changed=false,promoted=[],finished=[],message='',oldEra=era(s),phaseChanged=false;
    s.elapsed??=0;
    while(seconds>1e-8&&!frozen(s)&&!s.mayor34?.result){
      const step=Math.min(seconds,(12-s.elapsed)/pace),before=m;
      let completed=false;
      for(let b of m.sites){
        if(!m.conn.has(key(b.x,b.y)))continue;
        const phase=stage(b);b.build+=b.m33?step*durations.park/marks[b.m33].work:step;
        if(b.build+1e-8>=durations[b.t]){delete b.build;b.built30=s.month;finished.push(b);completed=true}
        if(stage(b)!==phase)phaseChanged=true;
      }
      s.elapsed+=step*pace;seconds-=step;
      if(s.elapsed>=12-1e-8){
        s.elapsed=0;message=tick(s,before,promoted)||message;changed=true;m=evaluate(s);
      }else if(completed){changed=true;m=evaluate(s)}
    }
    if(changed){
      const news=review(s,m);
      if(news.length&&!message)message=news[0];
    }
    return {m,promoted,changed,finished,message,phaseChanged,eraChanged:era(s)!==oldEra}
  }
  const east=b=>b.x>=9;
  function eastReady(s,m){
    for(let x=9;x<=19;x++)for(let y=-18;y<=18;y++)
     if(!s.tiles[key(x,y)]&&land(x,y)&&accessRoad(m.roads,x,y))return true;
    return false
  }
  const sheltered=m=>m.houses.filter(b=>east(b)&&m.near(b,m.parks,4)&&m.near(b,m.schools,7)).length;
  const coastJobs=m=>m.shops.filter(b=>east(b)&&m.near(b,m.houses.filter(east),3)).length;
  const chapters=['귀항','섬으로 가는 길','축제 다음 날','같은 자리에서'];
  const chapter=g=>chapters[g<3?0:g<7?1:g<10?2:3];
  const quests=[
    ['사진관에 남은 열쇠','부두 사진관 주인 윤슬이 낡은 사진 한 장을 건넸습니다. “이 두 집이 보이세요? 배가 다시 다니면 두 가족 모두 돌아온대요.” 도로 옆에 두 가족이 살 집을 지어 주세요.','주거 지구 2곳 추가',2,(s,m)=>Math.max(0,m.houses.length-s.baseHomes),1800],
    ['갓 구운 빵 냄새','돌아온 가족 중 한 집은 빵을 굽고, 다른 집은 책을 팝니다. “내일 아침, 가게 앞에서 다시 한 장 찍어도 될까요?” 두 가게가 영업을 시작하도록 도와주세요.','상업 지구 2곳 추가',2,(s,m)=>Math.max(0,m.shops.length-shopBase(s)),2400],
    ['불 꺼진 암실','사진관에서 인화를 다시 시작하려면 예비 전력 80이 필요해요. 이미 충분하다면 추가 건설 없이 진행하세요.','예비 전력 80 확보',80,(s,m)=>m.power-m.used,2800],
    ['배를 타는 아이들','아이들이 가장 먼저 선착장에 나옵니다. 학교에 가는 아침 배를 놓칠까 봐서랍니다. 마을 안에 학교를 열어 주세요.','학교 1곳 운영',1,(s,m)=>m.schools.length,3200],
    ['안개가 걷히기 전에','배가 뜨지 않는 날에도 진료를 받을 수 있도록 의사가 섬을 떠나 이곳에 오기로 했습니다. 병원을 열어 첫 환자를 맞으세요.','병원 1곳 운영',1,(s,m)=>m.clinics.length,3300],
    ['두 섬의 약속','윤슬이 다리 너머 빈 언덕에 삼각대를 폅니다. “이쪽에서도 도시의 불빛이 보일까요?” 다리 너머 동쪽 섬에 시청과 도로로 연결된 주택 세 곳을 마련해 주세요.','동쪽 섬 주택 3곳',3,(s,m)=>m.houses.filter(east).length,5600],
    ['부두의 단체사진','주민 3,000명이 모이면 옛 부두에서 축제를 엽니다. 일자리와 전력도 살피고, 공원을 늘려 만족도를 85% 이상으로 유지하세요.','인구 3,000 · 만족도 85%',3000,(s,m)=>m.mood>=85?s.pop:Math.min(2999,s.pop),10000],
    ['운동화에 묻은 풀씨','축제 다음 날, 동쪽 아이들이 맨 처음 찍은 사진에는 아스팔트만 가득했습니다. 섬의 주택 세 곳이 공원과 학교를 함께 이용할 수 있게 해 주세요.','동쪽 섬 숲길 3곳',3,(s,m)=>sheltered(m),4800],
    ['저녁 배를 놓쳐도','동쪽 섬 주민들이 일터도 섬에 있었으면 좋겠다고 합니다. 섬의 주택에서 세 칸 안에 상점 세 곳을 운영하세요.','동쪽 섬 상점 3곳',3,(s,m)=>coastJobs(m),5400],
    ['꺼지지 않는 암실','사진관의 오래된 필름을 디지털로 옮깁니다. 정전으로 필름을 잃지 않도록 매달 전력을 80 이상 남기고 여섯 달을 연속으로 버티세요.','예비 전력 80 · 6개월',6,s=>s.reserveMonths||0,6800],
    ['같은 자리에서','“첫 사진 속 꼬마가 이제 제 카메라를 빌려 달래요.” 2040년 이후 인구 4,200명과 만족도 88%를 달성해 두 세대의 전시를 열어 주세요.','2040년 해솔만 전시',3,(s,m)=>+(era(s)===3)+(s.pop>=4200)+(m.mood>=88),15000]
  ];
  // Do not rewrite old saves just by reading them. The old baseline was sometimes
  // recorded during a storm. Recover that turbine count from the possible outputs.
  const defaults=(()=>{const m=evaluate(fresh());return {shop:m.shops.length,wind:m.windCount}})();
  const shopBase=s=>s.initialShops??(s.goal===1?s.baseShops:(s.blank?0:defaults.shop));
  function windBase(s){
    if(s.initialWind!==undefined)return s.initialWind;
    if(s.goal===2&&s.basePower>=65){
      const power=s.basePower-65;
      if(power%100===0)return power/100;
      const count=Math.round(power/64);
      if(count*64===power)return count;
      return Math.round(power/93.16)
    }
    return s.blank?0:defaults.wind
  }
  function start(...args){
    let s=fresh(...args);
    const seed=args[2]??globalThis.crypto?.getRandomValues(new Uint32Array(1))[0]??(Date.now()>>>0);
    s.civic.weather31={seed,next:null};
    let m=evaluate(s);
    s.baseHomes=m.houses.length;s.initialShops=m.shops.length;s.initialWind=m.windCount;
    review(s,m);return s
  }
  // An isolated, fully playable 2040 skyline. No real city or pairing data.
  function metropolis(){
    const s=start(false,'해솔시');
    const add=(x,y,t,l=1)=>{
      if(s.tiles[key(x,y)]||(!land(x,y)&&t!=='road'))return;
      s.tiles[key(x,y)]={x,y,t,l:Math.min(3,l),v:1+Math.floor(hash(x,y,59)*8),f:false,...(l>3?{rise:l}:{})}
    };
    for(let i=-11;i<=-7;i++){add(i,-1,'road');add(i,3,'road');add(i,-5,'road')}
    for(let j=-6;j<=5;j++)add(-10,j,'road');
    for(let [x,y,t] of [[-1,2,'school'],[-1,1,'clinic'],[-8,-3,'school'],[-8,1,'clinic'],[-9,2,'park'],[-9,-4,'park'],[-8,-6,'wind'],[-10,-7,'wind'],[-11,4,'wind'],[-11,5,'wind'],[3,1,'park']])add(x,y,t);
    const sampleRoads=new Set(Object.keys(s.tiles).filter(k=>s.tiles[k].t==='road'));
    for(let x=-11;x<=-7;x++)for(let y=-5;y<=4;y++){
      if(!accessRoad(sampleRoads,x,y))continue;
      const h=hash(x,y,99);if(h<.27)continue;
      add(x,y,h<.59?'shop':'home',h>.94?4:1+Math.floor(hash(x,y,1)*3))
    }
    for(const b of Object.values(s.tiles)){
      if(b.t!=='home'&&b.t!=='shop'||b.x===1&&b.y>=0)continue;
      const h=hash(b.x,b.y,33);b.l=Math.max(b.l,h<.17?1:h<.6?2:3);
      if(b.l===3&&h>.78)b.rise=h>.92?5:4;
    }
    s.civic.line=['2,3','-2,3','-6,3','-10,3','-10,-1','-6,-1','-2,-1','-2,-5','2,-5'];
    Object.assign(s,{month:158,pop:4780,funds:76420,tax:9,goal:5,baseShops:s.initialShops,basePower:s.initialWind*100+65});
    s.civic.cases={};review(s,evaluate(s));return s
  }
  function progress(s,m) {
    let q=quests[s.goal]; if(!q)return null;
    let n=clamp(q[4](s,m),0,q[3]);return {title:q[0],detail:q[1],label:q[2],max:q[3],n,reward:q[5],done:n>=q[3]};
  }
  // Three later stories. They live beside the original eleven, so older clients still accept the save.
  const sagaChapter='등대지기의 편지';
  const saga=[
    ['등대가 꺼진 밤','등대지기 도현이 사진관 문을 두드립니다. “다음 태풍에는 등대가 못 버틸지도 몰라요. 배들이 불빛 하나는 보고 들어와야 하는데.” 태풍이 지나가는 두 달 동안 예비 전력 120 이상과 학교·병원 이용권 70%를 지켜 주세요.','태풍 두 달 버티기',2,s=>s.story33?.n||0,18000],
    ['막차가 지나기 전에','동쪽 섬으로 이사한 도현의 딸은 매일 막차를 놓칩니다. “환승만 되면 저녁은 같이 먹을 수 있을 텐데.” 2호선을 놓고, 1호선과 만나는 환승역과 동쪽 섬 역을 이어 주세요.','2호선 · 환승역 · 섬 역',3,(s,m)=>+!!m.traffic.active2+ +(transfers(s).length>0&&!!m.traffic.joined)+ +line2(s).some(k=>xy(k)[0]>=9),24000],
    ['사라지는 골목','윤슬이 오래된 골목 사진을 내밉니다. “전부 높아지면, 돌아온 사람들이 길을 못 찾을 거예요.” 1단계 주택 여섯 채를 보존 지정하고, 일자리를 인구의 80% 이상으로 열두 달 동안 유지해 주세요.','골목 보존 12개월',12,s=>s.story33?.n||0,30000]
  ];
  const keptHomes=m=>m.houses.filter(b=>b.keep33&&tier(b)===1).length;
  function validStory(a){
    return a===undefined||!!a&&typeof a==='object'&&!Array.isArray(a)&&Number.isInteger(a.step)&&a.step>=0&&a.step<=saga.length&&Number.isInteger(a.n)&&a.n>=0&&a.n<=12
  }
  function sagaProgress(s,m){
    if(s.goal<quests.length)return null;
    const step=s.story33?.step||0,q=saga[step];if(!q)return null;
    const n=clamp(q[4](s,m),0,q[3]);
    return {saga:true,step,title:q[0],detail:q[1],label:q[2],max:q[3],n,reward:q[5],done:n>=q[3]}
  }
  function sagaClaim(s,m){
    const q=sagaProgress(s,m);if(!q?.done)return false;
    s.funds+=q.reward;s.story33={step:q.step+1,n:0};return q.reward
  }
  // The lighthouse story needs a typhoon. Bring one next summer unless a forecast is already out.
  function sagaTick(s,m){
    if(s.goal<quests.length)return;
    const a=s.story33??={step:0,n:0};
    if(a.step===0&&a.n<2){
      const h=m.hazard;
      if(h?.active&&h.kind==='storm')a.n=m.power-m.used>=120&&m.health>=.7&&m.education>=.7?a.n+1:0;
      else if(!h&&a.n)a.n=0;
      const w=s.civic.weather31;
      if(w&&a.n===0&&!(w.next&&(w.next.type===0||s.month>=w.next.id-2))){
        let id=s.month+3;while(!weatherMonths[0].includes(id%12))id++;
        w.next={type:0,id}
      }
    }else if(a.step===2&&a.n<12)a.n=keptHomes(m)>=6&&m.jobs>=s.pop*.8?a.n+1:0
  }
  function claim(s,m) {
    let p=progress(s,m);if(!p?.done)return false;
    s.initialShops=shopBase(s);s.initialWind=windBase(s);
    s.funds+=p.reward;s.goal++;s.baseShops=s.initialShops;s.basePower=65+s.initialWind*100;
    if(s.goal===7||s.goal===quests.length)s.bonus=24;
    if(s.goal===9)s.reserveMonths=0;
    return p.reward;
  }
  function check(s,t,x,y) {
    if(restricted(s)&&t!=='clear')return restriction;
    let a=s.tiles[key(x,y)];
    if(!bounds(x,y))return '도시 경계 밖이에요';
    if(t==='metro')return quote(s,evaluate(s),key(x,y)).error||'';
    if(t==='mark')return !land(x,y)?'육지의 빈 땅을 선택하세요':s.tiles[key(x,y)]?'빈 땅을 선택하세요':'';
    if(t==='clear'&&stationsOf(s).includes(key(x,y)))return '지하철역이 있는 도로예요. 먼저 끝 역을 철거하세요';
    if(t==='clear'&&a?.m33)return '랜드마크는 이동 도구로 눌러 따로 철거하세요';
    if(t==='clear')return !a?'철거할 건물이 없어요':a.f?'보존 시설은 철거할 수 없어요':'';
    if(a)return a.t==='road'?'도로가 있는 곳이에요':'이미 건물이 있어요';
    if(!land(x,y)&&t!=='road')return '바다에는 다리만 지을 수 있어요';
    if(s.funds<cost(t,x,y))return '예산이 부족해요';
    return '';
  }
  function put(s,t,x,y){
    if(t==='metro')return {msg:'교통 메뉴에서 역을 지어 주세요'};
    const msg=check(s,t,x,y);if(msg)return {msg};
    const k=key(x,y),old=s.tiles[k];
    const price=t==='clear'?-Math.floor(cost(old.t,x,y)*.25):cost(t,x,y);
    if(t==='clear')delete s.tiles[k];
    else s.tiles[k]={x,y,t,...(t==='road'&&s.month?{built30:s.month}:{}),l:1,v:Math.floor(hash(x,y,123)*8)+1,f:false,...(durations[t]?{build:0}:{})};
    s.funds-=price;return {k,old,price};
  }
  function tick(s,m,promoted=[]){
    if(frozen(s))return '';
    if(m.gaps.length||s.service31)s.service31=clamp((s.service31||0)+(m.gaps.length?1:-6),0,60);
    if(!s.civic.weather31){
      let seed=s.month>>>0;
      for(const c of s.name+Object.keys(s.tiles).sort().join('|'))seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
      s.civic.weather31={seed,next:oldEvent(s)}
    }
    const oldRank=rank(s.pop);s.month++;s.funds+=m.net;if(debtOf(s))s.debt30--;
    if(s.goal===9)s.reserveMonths=m.power-m.used>=80?Math.min(6,(s.reserveMonths||0)+1):0;
    let gap=m.target-s.pop;
    s.pop+=Math.sign(gap)*Math.min(Math.abs(gap),Math.ceil(10+Math.abs(gap)*.14),s.pop>0?95:30);
    schedule31(s);sagaTick(s,m);
    if(s.bonus>0)s.bonus--;
    const done=[];
    if(s.month%3===0&&m.supply>=1&&m.mood>=75&&!restricted(s)){
      // Eligibility uses the stock present before the month boundary. Never promote the same parcel twice.
      const pool=[m.houses,m.shops].map(group=>group.filter(p=>!blockers(s,m,p).length));
      const count=pool[0].length+pool[1].length;
      const cap=Math.min(s.month<=24?1:3,Math.ceil(count*.1));
      let share=s.share31??.5,live=m;
      for(let i=0;i<cap;i++){
        for(let j=0;j<2;j++)pool[j]=pool[j].filter(p=>!blockers(s,live,p).length);
        const a=pool[0].length,b=pool[1].length;
        if(!a&&!b)break;
        share+=b/(a+b);
        const group=share>=1&&b||!a?1:0;
        share-=group;
        const options=pool[group];
        const [p]=options.splice(Math.floor(hash(s.month,7+i)*options.length),1);
        const next=tier(p)+1;
        if(next>3)p.rise=next;else p.l=next;
        done.push(p);live=evaluate(s)
      }
      if(done.length)s.share31=clamp(share,0,.9999999)
    }
    promoted.push(...done);
    const aid=settle31(s,m);Mayor.month(s,m);if(aid)return aid;
    if(rank(s.pop)>oldRank)return ranks[rank(s.pop)][0]+' 승격 · 인구 '+s.pop.toLocaleString('ko-KR')+'명';
    return done.length?done.length+'곳 성장 · 최고 '+Math.max(...done.map(tier))+'단계':'';
  }
  function blockers(s,m,b){
    const l=tier(b),home=b.t==='home',out=[];
    if(b.keep33)return ['보존 지정 해제'];
    if(l>=5)return ['최고 단계'];
    if(!m.conn.has(key(b.x,b.y)))out.push('도로 연결');
    if(m.supply<1)out.push('전력 확보');
    if(m.mood<75)out.push('만족도 75%');
    if(home){
      if(s.pop<m.housing*.87)out.push('도시 입주율 87%');
      if(m.jobs<=s.pop*.68)out.push('일자리 '+(Math.floor(s.pop*.68)+1)+'개');
      if(!served(m,'park',b.x,b.y))out.push('4칸 내 공원');
      if(!served(m,'school',b.x,b.y))out.push('7칸 내 학교');
      if(l>=2&&!served(m,'clinic',b.x,b.y))out.push('7칸 내 병원');
    }else{
      if(m.jobs>=s.pop*.83)out.push('일자리 수가 인구의 83% 미만');
      if(m.demand.shop<24)out.push('상업 수요 24 이상');
    }
    const limit=home?[0,0,0,2500,4200][l]:[0,350,1750,2500,4200][l];
    if(s.pop<limit)out.push('인구 '+limit.toLocaleString('ko-KR')+'명');
    if(l>=3&&m.traffic.congestion>65)out.push('혼잡도 65% 이하');
    if(l===4){
      if(m.mood<88)out.push('만족도 88%');
      if(!m.traffic.active||!linesOf(s).some((l,i)=>(i?m.traffic.active2:m.traffic.active1)&&l.some(k=>walk(b,k)<=4)))out.push('4칸 내 운행 중인 역');
    }
    return out
  }
  function advice(s,m){
    const issue=(tool,title,detail)=>{
      const lots31=s.blank&&s.goal>=3&&['home','shop'].includes(tool)?(tool==='home'?6:3):1;
      return {tool,title,detail:detail+(lots31>1?' 구역으로 '+lots31+'곳을 지어 보세요. 자리가 부족하면 도로를 더 이어요.':''),lots31}
    };
    if(restricted(s))return issue('budget','월수지를 흑자로 바꿔요','운영 예산과 세율을 조정하고 이용하지 않는 시설을 철거해 보세요.');
    if(m.offline)return issue('road','끊긴 도로부터 연결하세요',m.offline+'칸이 멈춰 있어요. 시청까지 도로가 이어져야 합니다.');
    if(m.supply<1)return issue('wind','전력이 '+(m.used-m.power)+' 부족해요','발전소를 늘리거나 날씨가 맑아질 때까지 확장을 늦추세요.');
    if(!m.houses.length)return issue('home','첫 주택을 지으세요','도로에서 두 칸 안에 지으면 65명이 살 수 있어요.');
    if(m.gaps.length&&s.service31>=24)return issue(m.gaps[0][0],'생활 서비스가 부족해요',m.gaps[0][1]+'. 부족한 항목을 모두 해결하면 최대 6개월 안에 추가 비용이 사라져요.');
    if(s.tax>10)return issue('budget','높은 세율이 주민 유입을 줄여요','세율을 10% 이하로 낮추면 주민 유입과 상권이 회복됩니다.');
    const quest=progress(s,m);
    if(quest&&!quest.done&&s.goal<5){
      const t=['home','shop','wind','school','clinic'][s.goal];
      if(!m.sites.some(b=>b.t===t))return issue(t,quest.label,'시장 임무를 진행해요. '+types[t][2]);
    }
    if(quest&&!quest.done&&s.goal===5&&m.houses.filter(east).length+m.sites.filter(b=>east(b)&&b.t==='home').length<3)
      return eastReady(s,m)?issue('home','다리 너머에 집을 지어요','동쪽 섬의 연결된 도로 옆에 집을 지으세요. 이미 다리가 있다면 그대로 써도 돼요.'):issue('road','동쪽 섬까지 길을 내세요','시청에서 동쪽으로 도로를 이어요. 물 위에는 다리가 놓여요.');
    if(quest&&!quest.done&&s.goal===7)return issue(m.houses.some(b=>east(b)&&!served(m,'school',b.x,b.y))?'school':'park','동쪽 섬의 숲길','섬의 주택 세 곳에서 공원과 학교를 모두 이용할 수 있게 해 주세요.');
    if(quest&&!quest.done&&s.goal===8)return issue('shop','동쪽 섬의 일자리','섬의 주택 세 칸 안에 상점 세 곳을 지으세요.');
    if(m.jobs<s.pop*.72||m.target<Math.floor(m.housing*.87)&&m.jobs<s.pop*.83)
      return issue(m.demand.mill>m.demand.shop?'mill':'shop','일자리를 늘리세요','상업은 65개, 산업은 150개가 생겨요. 공장은 주택에서 네 칸 이상 떨어뜨리세요.');
    if(m.education<.7)return issue('school','학교가 멀어 성장이 느려요','주택의 '+Math.round((1-m.education)*100)+'%가 통학권 밖이에요. 학교가 7칸 안에 있어야 아파트로 자라요.');
    if(m.green<.75)return issue('park','공원을 가까이 지으세요','주택에서 4칸 안에 있으면 만족도와 주택 성장에 도움이 됩니다.');
    if(m.health<.7)return issue('clinic','병원 이용권을 넓히세요','주택이 3단계로 자라려면 7칸 안에 병원이 필요해요.');
    if(m.traffic.congestion>65)return issue('metro','출퇴근 정체를 줄이세요','혼잡도 65%를 넘으면 4단계 이상으로 성장할 수 없어요.');
    if(m.mood<75)return issue('budget','만족도 75%를 회복하세요','세율과 운영 예산을 조절하거나 공장 소음이 닿는 주택을 줄여 보세요.');
    if(s.pop>=4200&&!m.traffic.active)return issue('metro','역세권을 만드세요','5단계로 성장하려면 운행 중인 역이 4칸 안에 있어야 해요.');
    if(s.blank&&m.houses.length<23&&s.pop>=m.housing*.79)return issue('home','새 동네를 준비해요','도로 끝을 비워 두면 확장하기 쉬워요.');
    if(m.housing<=s.pop&& !m.houses.some(b=>!blockers(s,m,b).length))return issue('home','입주할 집이 부족해요','주거 지구를 더 짓거나 기존 주택을 눌러 다음 성장 조건을 확인하세요.');
    const ready=m.houses.concat(m.shops).filter(b=>!blockers(s,m,b).length).length;
    return issue('hand',ready?'성장 후보 '+ready+'곳':'예상 정착 인구 '+m.target.toLocaleString('ko-KR')+'명',ready?'다음 분기 심사까지 '+(3-s.month%3)+'개월 남았어요. 후보의 약 10%가 함께 성장해요.':'관심 있는 주택이나 상점을 눌러 다음 단계에 필요한 조건을 확인하세요.')
  }
  // Quotes are pure and commit atomically. Exclude protected or unavailable tiles.
  function planLots(s,m,t,points){
    if(restricted(s)&&t!=='clear')return {cells:[],total:0,error:restriction};
    let total=0,skipped=0,missing=0;const cells=[],seen=new Set();
    if(!['road','home','shop','mill','park','clinic','school','wind','clear'].includes(t))return {cells,total,error:'도구를 선택하세요'};
    for(const [x,y] of points){
      const k=key(x,y);if(seen.has(k))continue;seen.add(k);
      const msg=check(s,t,x,y);
      if(msg&&msg!=='예산이 부족해요'){skipped++;continue}
      if(t!=='road'&&t!=='clear'&&!accessRoad(m.roads,x,y)){missing++;continue}
      total+=t==='clear'?-Math.floor(cost(s.tiles[k].t,x,y)/4):cost(t,x,y);
      cells.push([x,y]);
    }
    const error=!cells.length?(missing?'도로가 닿지 않아요. 시청과 이어진 도로에서 두 칸 안을 선택하세요.':'선택 가능한 칸이 없어요'):total>s.funds?'예산이 '+(total-s.funds).toLocaleString('ko-KR')+'원 부족해요':'';
    return {cells,total,skipped,missing,error}
  }
  function forecast(s,m,t,cells){
    const draft={...s,tiles:{...s.tiles}};
    for(const [x,y] of cells){const op=put(draft,t,x,y);if(op.msg)return null;if(t!=='clear'){delete draft.tiles[op.k].build;draft.tiles[op.k].built30=s.month}}
    const next=evaluate(draft);
    return {runway:runway(draft,next),housing:next.housing-m.housing,jobs:next.jobs-m.jobs,power:(next.power-next.used)-(m.power-m.used),net:next.net-m.net,mood:next.mood-m.mood,offline:next.offline-m.offline,education:Math.round(100*(next.education-m.education)),health:Math.round(100*(next.health-m.health)),green:Math.round(100*(next.green-m.green))}
  }
  const api={Mayor,eastReady,activeNear,line2,linesOf,stationsOf,transfers,line2Ready,line2Rules,withLine,suggest2,marks,landmarks,markError,raise,raze,nameOf,saga,sagaChapter,sagaProgress,sagaClaim,keptHomes,get lineTool(){return lineTool},set lineTool(n){lineTool=n===2?2:1},
    renew,restricted,frozen,runway,metropolis,tier,capacityOf,rank,ranks,blockers,advice,policyOf,spending,debtOf,financeAction,validExt,services,served,accessRoad,planLots,forecast,civicStart,validCivic,quote,lay,retract,respond,review,receive,petitions,weather,suggest,stationCost,key,xy,hash,clamp,land,bounds,cost,types,dirs,evaluate,start,check,put,tick,progress,claim,quests,dist,advance,durations,validBuild,stage,phases,era,eras,district,chapter,lightModes,lighting,seasons,season,activity};
  return api;
})();
