'use strict';
const makeFlat=(()=>{
 const {key,hash,dirs,clamp,land}=City;
 const canvas=document.querySelector('#world'),ctx=canvas.getContext('2d',{alpha:false});
 const R=Math.round,F=Math.floor;
 let preset=0,base,scale=1,zoom=1,cx=18,cy=-5,ox=0,oy=0,w,h,layer=false,entities=[],cars=[],hitList=[];
 const terrain=Art.terrain(),sea='#32aed5';
 function updateOrigin(){ox=R(w/2-cx);oy=R(h*.49-cy)}
 function resize(){
   let W=innerWidth,H=innerHeight;
   base=clamp(Math.min(W/795,H/460),W<660?1.24:1.30,2.6);
   if(H<490)base=1;
   scale=base*zoom;w=canvas.width=Math.ceil(W/scale);h=canvas.height=Math.ceil(H/scale);updateOrigin();
 }
 function fromPoint(x,y){return [x*w/innerWidth-ox,y*h/innerHeight-oy]}
 function tileAt(x,y,inspect=false){
   let [X,Y]=fromPoint(x,y);
   if(inspect){
     for(let i=hitList.length-1;i>=0;i--){
       let [a,u,v,img]=hitList[i],j=F(X-u)+48,k=F(Y-v)+112;
       if(a.b?.build!=null){if(Math.abs(X-u)<19&&Y-v>-38&&Y-v<10)return [a.x,a.y];continue}
       if(j>=0&&j<96&&k>=0&&k<144&&img.getContext('2d',{willReadFrequently:true}).getImageData(j,k,1,1).data[3]>130)return [a.x,a.y];
     }
   }
   return [R(X/64+Y/32),R(Y/32-X/64)]
 }
 function pan(x,y){cx=clamp(cx-x/scale,-880,880);cy=clamp(cy-y/scale,-480,480);updateOrigin()}
 function magnify(f,x=innerWidth/2,y=innerHeight*.49){
   let p=fromPoint(x,y);zoom=clamp(zoom*f,.52,2.7);resize();let q=fromPoint(x,y);
   pan((q[0]-p[0])*scale,(q[1]-p[1])*scale)
 }
 function center(x=0,y=0,custom=false){cx=(x-y)*32+(custom?0:18);cy=(x+y)*16-(custom?12:5);if(!custom)zoom=1;resize()}
 function rebuild(s,m){
   entities=[];
   for(let n=-52;n<=52;n++)for(let x=-26;x<=26;x++){
     let y=n-x;if(y<-26||y>26)continue;
     let k=key(x,y),b=s.tiles[k],t=b?.t||(land(x,y)?'wild':'sea'),sea=!land(x,y);
     let mask=0;
     if(t==='road')dirs.forEach(([a,d],i)=>{if(s.tiles[key(x+a,y+d)]?.t==='road')mask+=1<<i});
     const img=t==='sea'?null:b&&City.district(b,City.era(s))?Art.future(b,City.era(s)):Art.get(t,x,y,b?City.tier(b):1,b?.v||1,mask,sea);
     entities.push({x,y,U:(x-y)*32,V:n*16,k,t,mask,sea,img,b,ok:m.conn.has(k),f:hash(x,y,43)});
   }
   cars=entities.filter(a=>a.t==='road'&&a.ok&&a.mask&&a.f<.22).map((a,i)=>({x:a.x,y:a.y,d:[0,1,2,3].find(d=>a.mask&(1<<d)),p:a.f*4,v:i,pace:.35+hash(i,17)*.5}));
 }
 function traffic(s,m,dt){
   let pos={};
   for(let a of cars){
     a.p+=dt*a.pace*(1-.0069*(m.traffic.loads.get(key(a.x,a.y))||0));
     let [i,j]=dirs[a.d];
     if(a.p>=1){
       a.x+=i;a.y+=j;a.p-=1;
       let turns=[a.d,(a.d+1)%4,(a.d+3)%4].filter(d=>s.tiles[key(a.x+dirs[d][0],a.y+dirs[d][1])]?.t==='road');
       a.d=turns.length?turns[Math.random()<.75?0:F(Math.random()*turns.length)]:(a.d+2)%4;
       [i,j]=dirs[a.d];
     }
     let x=a.x+i*a.p-j*.113,y=a.y+j*a.p+i*.113;
     (pos[key(R(x),R(y))]??=[]).push([R((x-y)*32),R((x+y)*16),i===0,a.v]);
   }return pos
 }
 const draw=(img,x,y)=>ctx.drawImage(img,x-48,y-112);
 function diamond(X,Y,bg,border){
   ctx.beginPath();ctx.moveTo(X-32,Y);ctx.lineTo(X,Y-16);ctx.lineTo(X+32,Y);ctx.lineTo(X,Y+16);ctx.closePath();
   if(bg){ctx.fillStyle=bg;ctx.fill()}if(border){ctx.strokeStyle=border;ctx.stroke()}
 }
 function spinning(X,Y,t){
   ctx.strokeStyle='#fafdfb';ctx.lineWidth=1.7;
   for(let i=0;i<3;i++){
     let a=t*.95+i*Math.PI*2/3;
     ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+R(Math.cos(a)*16),Y+R(Math.sin(a)*16));ctx.stroke();
     ctx.fillStyle='#e97445';ctx.fillRect(X+R(Math.cos(a)*16)-1,Y+R(Math.sin(a)*16)-1,2,2)
   }
   ctx.lineWidth=1;ctx.fillStyle='#e0e3e3';ctx.fillRect(X-2,Y-2,4,4)
 }
 function site2D(b,X,Y,ok){
   const stage=City.stage(b),pct=b.build/City.durations[b.t];
   diamond(X,Y,'#a38158','#ffe8ba');
   const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(X+x,Y+y,w,h)};
   for(let j=-3;j<=3;j++)rect(5*j,9-Math.abs(j)*2,4,3,j%2?'#efe5cc':'#e77330');
   if(stage){
     for(let i of [-1,1])rect(i*14,-20,2,22,'#646c71');
     for(let j=0;j<2;j++)rect(-14,-20+j*9,30,2,'#dbd8ca');
     if(stage===2){
       rect(-13,-18,27,17,b.t==='park'?'#5ba460':'#96aeb4');
       for(let j=-1;j<=1;j++)rect(j*8-1,-16,5,9,'#365472');
     }
   }else for(let j=-2;j<=2;j++)rect(j*4,-4,2,8,'#705845');
   const u=R(7*Math.sin(b.build));
   rect(-19,-37,3,36,'#f0ad30');rect(-25,-37,43,3,'#ffbd30');
   rect(u,-35,1,9,'#3e4848');rect(u-3,-26,7,4,'#e59a21');
   rect(-17,10,34,4,'#2b383d');rect(-16,11,R(32*pct),2,ok?'#f8c643':'#ea5e34');
 }
 function paint(s,m,time,dt,tool,selection,hover,route){
   ctx.fillStyle=sea;ctx.fillRect(0,0,w,h);
   ctx.drawImage(terrain,ox-1408,oy-768);
   let vehicles=traffic(s,m,dt),visible=[],alerts=[];hitList=[];
   for(let a of entities){
     let {x,y,U,V,t,img,sea,mask,f}=a,X=ox+U,Y=oy+V;
     if(X< -54||Y< -42||X>w+54||Y>h+122)continue;
     if(t==='sea'){
       let q=time*.91+f*151;
       ctx.fillStyle='#dbffffaa';ctx.fillRect(X+R(10*Math.cos(f*101))-3,Y+R(f*21)-10,R(3*Math.sin(q)+3),1);
       if(Math.cos(q)>.89){ctx.fillRect(X,Y-1,5,1);ctx.fillRect(X+2,Y-3,1,5)}
       if((x===7&&y===1)||(x===5&&y===5)||(x===10&&y===-6)||f<.009){
         draw(Art.sprite('boat'+(y%2===1),()=>Art.sail(y%2===1)),X+R(5*Math.sin(q*.33)),Y+R(Math.sin(q*2)));
       }
     }else if(t==='road')draw(img,X,Y);
     visible.push(a)
   }
   for(let a of visible){
     let {x,y,U,V,t,img,sea,mask,f,ok}=a,X=ox+U,Y=oy+V;
     if(t==='road'){
       if(mask===15||mask===7)draw(Art.sprite('lamp',()=>Art.lamp(0,12)),X,Y);
       if(!sea&&f>.56&&[5,10].includes(mask)){
         let dir=mask===5?1:-1,d=R(((time*.21+f*21)%1-.5)*25),u=X+d-dir*10,v=Y+R(dir*d/2)+5;
         ctx.fillStyle='#30405b';ctx.fillRect(u,v-4,2,4);ctx.fillStyle=f>.8?'#ef6344':'#fff0a5';ctx.fillRect(u-1,v-5,3,3);
         ctx.fillStyle='#c07d51';ctx.fillRect(u,v-7,2,2)
       }
       for(let [u,v,flip,i] of vehicles[a.k]||[])draw(Art.sprite('car'+flip+i%6,()=>Art.car(i,flip)),u+ox,v+oy);
       if(y===-1&&(x===4||x===7)&&!s.blank)draw(Art.sprite('arch',()=>Art.bridgeArch(4)),X,Y);
     }else if(t!=='sea'){
       if(a.b?.build!=null){site2D(a.b,X,Y,ok);hitList.push([a,U,V,img]);if(!ok)alerts.push([X,Y,42]);continue}
       if(t==='wild'&&tool!=='hand'&&tool!=='clear')ctx.globalAlpha=.42;
       draw(img,X,Y);ctx.globalAlpha=1;
       if(t!=='wild')hitList.push([a,U,V,img]);
       if(City.era(s)===1&&t==='shop'&&a.b.l===1){ctx.fillStyle='#273f59';ctx.fillRect(X-9,Y-25,18,5)}
       if(t==='wind')spinning(X,Y-39,ok?time+f*6:1);
       if(t==='mill'&&ok)for(let i=0;i<4;i++){
         let q=(time*.32+i*.25+f)%1;
         ctx.fillStyle='rgba(255,255,243,'+(.7*(1-q))+')';
         let sz=R(2+q*6);ctx.fillRect(X+3+R(q*12),Y-35-R(q*22),sz,sz-1);
       }
       if(t==='park'&&a.b.v===9)for(let i of [-1,1]){
         let q=(time*1.25+f)%1;ctx.fillStyle='#fff';ctx.fillRect(X+R(i*q*7),Y-9+R(q*q*10),1,2)
       }
     }
     if((a.b&&!ok)||(m.used>m.power&&a.b&&['home','shop','mill'].includes(t)))alerts.push([X,Y,t==='road'?9:27]);
   }
   if(!s.blank)Art.cables(ctx,s,ox+160,oy+48);
   for(let i=0;i<6;i++){
     let X=ox+R(((time*8+hash(i,3)*1500)%1500)-650),Y=oy+R(Math.sin(.75*time+i)*7)+F(hash(i,6)*540)-270;
     let dy=R(2*Math.sin(time*4+i));
     ctx.strokeStyle='#ffffee';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(X-5,Y+dy);ctx.lineTo(X-2,Y);ctx.lineTo(X,Y+2);ctx.lineTo(X+2,Y);ctx.lineTo(X+5,Y+dy);ctx.stroke();ctx.lineWidth=1;
   }
   const q=City.lighting(s,preset);
   ctx.fillStyle=['#ffccdb0e','#49b25810','#ff91231f','#deefff35'][City.season(s)];ctx.fillRect(0,0,w,h);
   if(q.warm>0){ctx.fillStyle='rgba(245,125,45,'+q.warm*.22+')';ctx.fillRect(0,0,w,h)}
   if(q.dark>0){ctx.fillStyle='rgba(8,22,59,'+q.dark*.64+')';ctx.fillRect(0,0,w,h)}
   if(q.lamps>.02){
     ctx.fillStyle='rgba(255,218,137,'+q.lamps*.97+')';
     for(const a of visible){
       if(!a.b||a.b.build!=null||!a.ok)continue;
       if(a.t==='road'&&a.f>.72)ctx.fillRect(ox+a.U-1,oy+a.V-2,2,2);
       if(a.t==='home'||a.t==='shop')for(let j=0;j<3;j++){
         if(hash(a.x,a.y,j+112)<.62)ctx.fillRect(ox+a.U-12+4*j,oy+a.V-12+2*j,2,3);
       }
     }
   }
   for(let [X,Y,d] of alerts){
     let yy=Y-d;ctx.fillStyle='#9b3934';ctx.fillRect(X-4,yy-5,9,11);
     ctx.fillStyle='#fff0c9';ctx.fillRect(X,yy-4,1,5);ctx.fillRect(X,yy+3,1,1)
   }
   if(m.hazard?.active){
     const storm=m.hazard.kind;
     ctx.fillStyle=storm==='heat'?'#ff892b40':storm==='storm'?'#102c4466':'#d9f2ff50';ctx.fillRect(0,0,w,h);
     if(storm!=='heat'){
       ctx.fillStyle='#eef9ffd4';
       for(let i=0;i<195;i++)ctx.fillRect((hash(i,55)*w+time*26)%w,(hash(i,17)*h+time*(storm==='storm'?184:32))%h,1,storm==='storm'?8:2)
     }
   }
   if(tool==='metro'){
     for(let a of visible)if(m.roads.has(a.k)){
       const d=m.traffic.loads.get(a.k);
       diamond(ox+a.U,oy+a.V,d>=75?'#f34427ba':d>=40?'#ffb31bbe':'#16c59699','#ffffff77')
     }
   }else if(layer||tool!=='hand'){
     for(let a of visible){
       if(!City.bounds(a.x,a.y))continue;
       if(typeof layer==='string'){
         const ok=City.served(m,layer,a.x,a.y);
         if(a.b?.t==='home'&&a.b.build==null)diamond(ox+a.U,oy+a.V,ok&&a.ok?'#39d38bb0':'#ef573dbb','#fff');
         else if(ok&&!a.sea)diamond(ox+a.U,oy+a.V,'#5cdfe538','#ffffff45');
       }else if(layer){
         if(a.b)diamond(ox+a.U,oy+a.V,a.ok?'#39d38b6e':'#ef573dbb','#ffffff7a');
       }else if(!a.b&&(!a.sea||tool==='road')&&tool!=='clear'){
         let near=tool!=='road'&&City.accessRoad(m.roads,a.x,a.y);
         diamond(ox+a.U,oy+a.V,near?'#ffffaf29':null,'#fcffdc77')
       }
     }
   }
   for(const [n,stops33] of City.linesOf(s).entries()){
   const line=stops33.map(k=>{const [x,y]=City.xy(k);return [ox+(x-y)*32,oy+(x+y)*16]});
   if(tool==='metro'&&line.length){
     const live=n?m.traffic.active2:m.traffic.active1;ctx.strokeStyle=live?(n?'#ffa02e':'#06dcff'):'#8aa4b9';ctx.lineWidth=4;
     ctx.beginPath();line.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.lineWidth=1;
     if(live){
       const e=line.length-1;let u=time*.32%(2*e);if(u>e)u=2*e-u;
       const i=Math.min(e-1,Math.floor(u)),[x,y]=line[i],[tx,ty]=line[i+1];
       ctx.fillStyle='#fff';ctx.fillRect(x+(tx-x)*(u-i)-5,y+(ty-y)*(u-i)-3,10,6)
     }
   }
   for(const [x,y] of line){
     ctx.fillStyle='#173a53';ctx.fillRect(x-7,y-10,14,14);
     ctx.fillStyle='#92f5fd';ctx.fillRect(x-5,y-8,10,7);ctx.fillRect(x-4,y+1,2,2);ctx.fillRect(x+2,y+1,2,2)
   }
   }
   for(const b of City.landmarks(s)){
     const X=ox+(b.x-b.y)*32,Y=oy+(b.x+b.y)*16;ctx.fillStyle='#173a53';ctx.fillRect(X-9,Y-31,18,25);ctx.fillStyle='#ffd07a';ctx.beginPath();ctx.moveTo(X,Y-46);ctx.lineTo(X+8,Y-30);ctx.lineTo(X-8,Y-30);ctx.fill();ctx.fillRect(X-5,Y-26,4,5);ctx.fillRect(X+1,Y-26,4,5)
   }
   let cells=route?.length?route:selection?[selection]:hover?[hover]:[];
   for(let [x,y] of cells){
     let X=(x-y)*32+ox,Y=(x+y)*16+oy;
     let valid=tool==='hand'||(tool==='metro'?!City.quote(s,m,key(x,y)).error:!City.check(s,tool,x,y)&&(tool==='road'||tool==='clear'||City.accessRoad(m.roads,x,y))),red=!valid||tool==='clear';
     ctx.lineWidth=1.4;diamond(X,Y,red?'#ff493f70':tool==='hand'?'#fff6c02e':'#41e39975',red?'#ff7657':'#fffdf2');ctx.lineWidth=1;
     if(tool!=='metro'&&tool!=='mark'&&tool!=='hand'&&valid&&tool!=='clear'){
       ctx.globalAlpha=.72;draw(Art.get(tool,x,y,1,1,5,!land(x,y)),X,Y);ctx.globalAlpha=1;
     }
   }
 }
 return {pin31:(x,y)=>[innerWidth*(ox+(x-y)*32)/w,innerHeight*(oy+(x+y)*16)/h],resize,center,rebuild,tileAt,pan,magnify,paint,canvas,mode(n){preset=n},get overlay(){return layer},set overlay(v){layer=v},get zoom(){return zoom}};
});
