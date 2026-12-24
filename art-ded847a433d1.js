'use strict';
const Art=(()=>{
 const {key,hash,land,dirs}=City;
 let c,cache=new Map();
 const R=Math.round, F=Math.floor;
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
 function px(x,y,col){rect(x,y,1,1,col)}
 function line(x,y,u,v,col,w=1){
   const steps=Math.ceil(Math.max(Math.abs(u-x),Math.abs(y-v)))||1;
   c.fillStyle=col;
   for(let i=0;i<=steps;i++)c.fillRect(R(x+(u-x)*i/steps),R(y+(v-y)*i/steps),w,w);
 }
 function poly(points,col){
   let ys=points.map(p=>p[1]);
   c.fillStyle=col;
   for(let y=Math.ceil(Math.min(...ys));y<=Math.max(...ys);y++){
     let xs=[];
     for(let i=0;i<points.length;i++){
       let [a,b]=points[i],[u,v]=points[(i+1)%points.length];
       if(b===v){if(y===v)xs.push(a,u)}
       else if((b<=y&&v>=y)||(b>=y&&v<=y))xs.push(a+(u-a)*(y-b)/(v-b));
     }
     if(xs.length){let x=R(Math.min(...xs));c.fillRect(x,y,R(Math.max(...xs))-x+1,1)}
   }
 }
 function oval(x,y,w,h,col){
   for(let i=-h;i<=h;i++){
     let a=R(w*Math.sqrt(1-(i/(h+.22))**2));rect(x-a,y+i,a*2+1,1,col);
   }
 }
 function tile(x,y,r,col){poly([[x-r,y],[x,y-r/2],[x+r,y],[x,y+r/2]],col)}
 function box(x,y,w,d,h,L,D,T){
   const a=x+(d-w)/2,b=y+(w+d)/4;
   poly([[a-w,b-w/2],[a,b],[a,b-h],[a-w,b-w/2-h]],L);
   poly([[a,b],[a+d,b-d/2],[a+d,b-d/2-h],[a,b-h]],D);
   poly([[a-w,b-w/2-h],[a-w+d,b-(w+d)/2-h],[a+d,b-d/2-h],[a,b-h]],T);
 }
 function shade(x,y,r){oval(x+3,y+1,r,Math.max(1,R(r*.47)),'#184d4938')}
 function seeded(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
 const trees=[
 ['#285c49','#328051','#53a448','#8acc48','#bee869'],
 ['#236150','#268055','#3ba657','#64bf4a','#a0dd5a'],
 ['#346544','#538337','#8eb536','#b9d943','#e0ee69'],
 ['#205952','#216b52','#2c8b58','#3eaa55','#74ca62'],
 ['#a65560','#d57779','#f29a97','#ffb9aa','#ffe0b9']];
 function tree(x,y,size,s,pine=false,id=-1){
   let rand=seeded(s*827+347),p=trees[id<0?F(rand()*4):id];
   let r=size,h=R(r*1.7);
   shade(x+2,y,r+1);
   rect(x-1,y-h,3,h+1,'#694638');rect(x-1,y-h,1,h,'#bf8652');
   let v=y-h;
   if(pine){
     for(let i=0;i<3;i++){let w=r-i*2,Y=y-4-i*R(r*.7);
       poly([[x-w,Y],[x,Y-w*2-3],[x+w,Y],[x,Y+R(.4*w)]],p[0]);
       poly([[x-w,Y-2],[x,Y-w*2-3],[x+w-2,Y-2],[x-2,Y+1]],p[2]);
       poly([[x-w+1,Y-2],[x,Y-w*2-2],[x-2,Y-3]],p[3]);
       if(i===2)line(x-w+2,Y-5,x,Y-w*2-3,p[4]);
     }return;
   }
   oval(x,v+2,r,r,p[0]);
   oval(x,v,r,r,p[1]);
   for(let j=0;j<10;j++){
     let a=j*.628,xx=R(x+Math.sin(a)*r*.72),yy=R(v+Math.cos(a)*r*.74),q=R(r*(.3+rand()*.18));
     oval(xx,yy,q,q,p[yy>v+2?1:xx>x+2?2:3]);
   }
   oval(x-1,v-2,r-1,r-2,p[2]);
   for(let j=0;j<19;j++){
     let xx=F(rand()*1.6*r-r),yy=F(rand()*r*1.45-r);
     if(xx*xx+yy*yy>r*r)continue;
     let l=xx+yy<-r*.18?3:2;
     oval(x+xx,v+yy,R(rand()*r*.32),R(rand()*r*.18),p[l]);
     rect(x+xx-1,v+yy-1,2,1,p[l+1]);
   }
 }
 function bush(x,y,s){tree(x,y,3,s)}
 function stone(x,y,s){
   shade(x,y,s);oval(x,y-1,s,R(s*.56),'#577579');oval(x-1,y-2,s-1,R(s*.6),'#8fa3a0');rect(x-s+1,y-4,s,2,'#d4d3b1')
 }
 function lamp(x,y){
   line(x,y,x+4,y,'#51645b77');rect(x,y-10,1,11,'#46556a');rect(x-1,y-11,3,3,'#354960');rect(x-1,y-10,2,2,'#ffea9d');px(x,y-12,'#344561');
 }
 function fence(x,y,n,d=1){
   for(let j=0;j<2;j++)line(x,y-j*2,x+n,y+n*d/2-j*2,'#dca87d');
   for(let i=0;i<=n;i+=3)rect(x+i,y+d*i/2-3,1,4,'#fff5d3');
 }
 function wood(x,y,w,d){
   box(x,y,w,d,2,'#a36842','#805540','#e4ac68');
   for(let i=1;i<w;i+=3)line(x-(w+d)/2+i,y+(d-w)/4+i/2-2,x-(w+d)/2+i+d,y+(d-w)/4+i/2-2-d/2,'#bc8457')
 }
 function lawn(s,x,y,sz){
   let r=seeded(s+45);
   for(let i=0;i<sz;i++){
     let a=F(r()*27)-13,b=F(r()*27)-13;
     rect(x+a+b,y+(a-b)/2,r()*2+1,1,['#91c855','#bde764','#87c458','#d4e974'][i%4]);
     if(i%11===1){px(x+a+b,y+(a-b)/2-1,'#fffcaf');px(x+a+b+1,y+(a-b)/2-2,i%2?'#fff':'#ff9665')}
   }
 }
 function forest(x,y){
   let h=hash(x,y),r=seeded(F(h*52349)),dense=(Math.sin(x*.97-y*.3)+Math.cos(y*1.23+x*.56)+.6* Math.cos(y*2-x*2))/2;
   let n=F((h+dense*.74+.27)*3.3);
   if(x>=-6&&x<=4&&y>=-6&&y<=6)n=Math.min(2,n);
   if(n<=0&&r()>.62)stone(0,-2,3);
   let a=[];for(let i=0;i<n;i++)a.push([R(r()*24-12),R(r()*24-12)]);
   a.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
   a.forEach(([u,v])=>{let w=R(4+r()*5);tree(u-v,(u+v)/2,w,F(r()*628),w>=6&&r()<.37)});
 }
 const cream=['#ffedbf','#d5a581','#fff3d0'],blue=['#d6edf1','#7ca2b7','#edf9fe'];
 const roofColors=[
 ['#9d4436','#ed7240','#ffae54','#c74b33'],['#144a70','#3682b7','#79c9e5','#255d93'],
 ['#8d3737','#dc5046','#ff9c60','#b93838'],['#195065','#348b93','#8ae1cf','#20677b'],
 ['#89502d','#eb9737','#ffdc66','#d07932'],['#70403a','#c5624b','#ffac77','#aa4638']];
 function roof(x,y,w,d,h,p){
   let X=x-(w+d)/2,Y=y+(d-w)/4;
   poly([[X,Y],[X+w/2,Y+w/4-h],[X+w/2+d,Y+w/4-h-d/2],[X+d,Y-d/2]],p[0]);
   poly([[X,Y],[X+w,Y+w/2],[X+w/2,Y+w/4-h]],'#ffe8ba');
   poly([[X+w,Y+w/2+2],[X+w+d,Y+w/2-d/2+2],[X+w/2+d,Y+w/4-h-d/2],[X+w/2,Y+w/4-h]],p[0]);
   poly([[X+w,Y+w/2],[X+w+d,Y+w/2-d/2],[X+w/2+d,Y+w/4-h-d/2],[X+w/2,Y+w/4-h]],p[1]);
   for(let i=2;i<d;i+=4)line(X+w/2+i,Y+w/4-h-i/2,X+w+i,Y+w/2-i/2,p[3]);
   line(X,Y+1,X+w/2,Y+w/4-h+1,p[0],2);line(X+w/2,Y+w/4-h+1,X+w,Y+w/2+1,p[0]);
   line(X,Y,X+w/2,Y+w/4-h,p[1],2);
   line(X+w/2,Y+w/4-h,X+w,Y+w/2,p[2]);
   line(X+w/2,Y+w/4-h,X+w/2+d,Y+w/4-h-d/2,p[2],2);
 }
 function win(x,y,w,h,d,col='#34516a',hi='#89ceeb'){
   for(let j=0;j<w;j++){
     let v=F(y+d*j/2);
     rect(x+j,v,1,h,col);if(j>0&&j<w-1)rect(x+j,v+1,1,h-2,hi);
     if(j===1)px(x+j,v+1,'#e2faff');px(x+j,v+h,'#fcf2d1')
   }
 }
 function house(v){
   let p=roofColors[v%6],h=v%3===0?17:11;
   tile(0,0,29,'#80c35c');tile(0,0,27,v%2?'#badd75':'#b0d86c');
   line(-3,4,-14,10,'#e9d3aa',4);
   tree(14,-4,6,v+55);bush(-18,-2,v);
   tile(4,1,21,'#3d684e55');box(0,0,17,15,2,'#b4896e','#94765f','#ddd');
   box(0,-2,17,15,h,...(v%2?cream:blue));
   for(let i=0;i<2;i++){
     win(2+i*6,-4+i*-3,4,5,-1);
     win(-15+i*10,-11+i*5,4,5,1);
     if(h>12){win(-15+i*9,-17+i*4.5,4,4,1);win(1+i*7,-10-i*3.5,4,4,-1)}
   }
   rect(-10,-5,4,7,'#835036');rect(-9,-4,2,3,'#ffc06d');
   roof(0,-h-2,20,18,9,p);
   win(-11,-h-5,4,4,1);
   box(5,-h-7,3,3,7,'#ecd3aa','#956b58','#ffecb8');
   box(5,-h-14,4,4,1,'#ac6352','#864638','#ffce96');
   fence(-23,3,8);fence(-7,11,7);fence(0,14,21,-1);
   bush(10,7,v+50);tree(-18,4,5,v+11);bush(19,2,v+21);
   for(let i=0;i<4;i++)rect(-5+i*2,8+i%2,2,2,i%2?'#ff7e54':'#fff684');
 }
 function plaza(){tile(0,0,31,'#92b293');tile(0,0,30,'#e0d8be');tile(0,-1,26,'#eee4cc')}
 function shop(v){
   plaza();let p=roofColors[(v+3)%6],h=v%2?16:12;
   box(0,0,22,18,h,'#f9d998','#c98d66','#ffeac1');
   for(let i=0;i<3;i++){win(-19+i*7,-9+i*3.5,6,8,1,'#3f5061','#74c2dc');win(4+i*5,-1-i*2.5,4,7,-1)}
   box(0,-h,23,19,2,p[1],p[3],p[2]);box(0,-h-2,19,15,1,'#925c46','#95614d','#b89d80');
   box(4,-h-3,6,5,3,'#eee3ce','#a8a395','#fff6cd');
   for(let i=0;i<22;i++){
     let X=-20+i,Y=-11+i/2,k=F(i/3)%2;
     line(X,Y,X-4,Y+4,k?'#fff8dc':p[1]);rect(X-4,Y+4,1,3,k?'#e6dfc1':p[3]);
   }
   box(-6,-h-2,12,2,6,p[3],p[0],p[2]);line(-10,-h-6,-3,-h-2,'#fff4cb',2);
   bush(18,2,v);lamp(4,11);box(-9,10,4,4,5,'#986044','#5a4e48','#e3ae6f');px(-12,5,'#fff');
 }
 function tower(v,l,glass){
   plaza();
   let n=l>=3?l+7:(glass?5+(v%3):4+(v%2)),h=n*7,w=l>=3?18:20;
   const a=glass?'#93e5ee':'#fff1d6',b=glass?'#34769d':'#b5a295',frame=glass?'#417da3':'#c18366';
   tile(4,0,25,'#66767760');
   box(0,0,w,w,5,'#bec6c3','#738da2','#ebefee');
   box(0,-5,w,w,h,a,b,'#dbe9e7');
   for(let i=0;i<n;i++){
     let Y=3-i*7;
     for(let d of [-1,1]){
       let high=d<0?glass?'#54b7df':'#76afc7':glass?'#2f77aa':'#5585a2';
       for(let j=1;j<w-1;j++){
         let X=d*j,V=Y-F(j/2);
         if(j%5===0)continue;
         rect(X,V-5,1,5,d<0?'#365b75':'#244766');rect(X,V-4,1,3,(i+j*3+v)%23===0?'#ffe792':high);
         if(glass&&d<0&&((j+i*3)%15)<5)rect(X,V-4,1,3,'#b1f1f0');
       }
       line(0,Y+1,w*d,Y+1-w/2,d<0?'#fff8d9':frame);
       if(!glass&&i%2===1)line(0,Y,w*d,Y-w/2,d<0?'#e98f65':'#a96053',2);
     }
   }
   box(0,-5-h,w+2,w+2,2,'#e4eee9','#8ca3ad','#fcf9ec');
   box(0,-7-h,w-3,w-3,1,'#95a7a6','#849299','#9baeb2');
   box(2,-8-h,7,8,4,'#fff2d6','#84a2ae','#e8efe6');
   for(let i=0;i<3;i++)line(i*2-2,-13-h+i,i*2+1,-14-h+i,'#627d91');
   if(glass){rect(4,-h-23,1,10,'#475d74');rect(4,-h-24,2,2,'#fb5347')}
   win(-8,-1,6,7,1);bush(18,3,v);tree(-17,4,5,v);
 }
 function park(v){
   tile(0,0,30,'#6fb15b');tile(0,0,27,'#9fd45d');
   for(let i of [-1,1])line(-16,8*i,15,-7*i,'#f5d696',3);
   tree(-10,-6,6,v+86);tree(8,-6,7,v+1,false,v%3===0?4:2);
   if(v===9){
     oval(0,2,12,6,'#8e988d');oval(0,0,12,6,'#ffebce');oval(0,0,10,5,'#44b6d2');oval(0,1,8,4,'#72def1');rect(-2,-7,5,9,'#e8dbbc');oval(0,-6,5,2,'#bedbce');oval(0,-7,5,2,'#ebfffb');rect(-1,-12,3,6,'#8cf0ff');px(-1,-13,'#fffeef')
   }else{
     for(let i=0;i<2;i++){rect(-6+i*6,5,1,4,'#79533c');line(-6,5+i*2,1,8+i*2,'#ac653c',2);line(-6,4+i*2,1,7+i*2,'#ffba63')}
     tree(-1,-2,6,9+v);
   }
   bush(-16,4,v+2);tree(17,4,5,v+4);lamp(-10,8);
   for(let i=0;i<6;i++)rect(i+2,10-F(i/2),1,2,i%2?'#ffa64a':'#fff3a0');
 }
 function civic(t){
   let hall=t==='hall',clinic=t==='clinic',p=roofColors[hall?1:clinic?2:4];
   plaza();box(0,0,25,21,2,'#d8bda8','#988b88','#f7e6b7');
   box(0,-2,23,18,19,...cream);
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){
     win(-19+i*6,-19+i*3+8*j,4,6,1);
     win(4+i*4,-11-i*2+8*j,3,5,-1);
   }
   if(clinic){
     box(0,-21,24,19,3,'#d74e43','#953a3e','#fff8df');
     box(0,-24,10,10,8,...blue);rect(-4,-34,8,8,'#fff');rect(-3,-31,6,2,'#eb5749');rect(-1,-33,2,6,'#eb5749')
   }else{
     roof(0,-21,20,24,10,p);
     box(-3,-23,10,10,hall?18:11,...cream);
     box(-3,hall?-41:-34,12,12,2,p[1],p[0],p[2]);
     let Y=hall?-43:-36;
     poly([[-15,Y],[-3,Y+6],[9,Y],[-3,Y-14]],p[3]);poly([[-15,Y],[-3,Y+6],[-3,Y-14]],p[1]);
     line(-15,Y,-3,Y-14,p[2]);line(-3,Y-14,-3,Y-23,'#65484a');rect(-2,Y-23,8,5,'#ec4b49');rect(4,Y-22,3,4,'#c23343');
     oval(-8,Y+9,4,4,'#663f30');oval(-8,Y+9,3,3,'#fffbea');rect(-8,Y+7,1,3,'#384859');rect(-8,Y+9,3,1,'#384859');
   }
   box(-9,4,12,6,10,'#ffedb7','#c99c70','#fff3c9');win(-15,-4,6,9,1);
   for(let j=0;j<3;j++)box(-12-j,6+j,10,2,3-j,'#dbbd9c','#ac927e','#fff2d1');
   tree(17,3,5,31);bush(8,8,21);lamp(0,13)
 }
 function mill(v){
   plaza();
   for(let j of [0,1]){
     let X=j*8+2,Y=-6-j*3;
     rect(X,Y-32,6,32,'#873e3b');rect(X,Y-32,4,32,'#d86949');
     for(let i=0;i<3;i++)rect(X,Y-30+i*9,5,4,'#fff2ce');
     rect(X-1,Y-34,8,3,'#644142');rect(X,Y-34,6,1,'#ffae76');
   }
   box(0,1,23,16,13,'#e79c54','#ab5a45','#c8ced0');
   for(let i=0;i<3;i++){
     let x=-20+i*8,y=-14+i*4;
     poly([[x,y],[x+8,y+4],[x+8,y-3]],'#ffe3af');
     poly([[x,y],[x+16,y-8],[x+24,y-11],[x+8,y-3]],'#929fac');
     line(x+8,y-3,x+24,y-11,'#e8e6cd');
     win(x+1,y+3,6,5,1);
   }
   for(let i=0;i<3;i++)box(12+i*4,4-i*2,4,6,5,'#dfb073','#93604e','#ffda96');
 }
 function wind(){
   shade(0,0,7);box(0,0,6,6,3,'#dbe3dc','#a5b3b0','#ffffed');
   poly([[-3,-2],[-1,-39],[1,-39],[3,-2]],'#fffbdb');line(1,-38,2,-2,'#86a8bb',2);
   rect(-2,-41,6,4,'#517c9a');
 }
 function lighthouse(){
   stone(7,3,6);stone(-9,2,4);
   for(let i=0;i<38;i++){
     let w=R(8-i/11);
     rect(-w,-i,2*w+1,1,i%16<8?'#fbf7df':'#f75a47');rect(w-3,-i,4,1,i%16<8?'#c1bfae':'#bc3938');
   }
   rect(-2,-9,4,9,'#553f40');rect(-2,-25,3,5,'#385774');
   oval(0,-37,9,3,'#364e65');rect(-4,-45,9,7,'#2c4760');rect(-2,-45,4,6,'#ffe65f');
   poly([[-7,-45],[0,-53],[7,-45]],'#e84836');line(-6,-46,0,-53,'#ff8856');
 }

 function road(mask,bridge){
   let count=mask.toString(2).split('1').length-1;
   if(bridge){
     poly([[-25,2],[-6,12],[-6,19],[-25,9]],'#547483');rect(-10,10,6,11,'#738d94');
     tile(0,0,25,'#91a9ae');
   }
   function strip(i,d,r,len,color,offset=0,yoff=0){
     const [u,v]=dirs[i],a=u-v,b=u+v;
     function p(j,k){return [a*j-b*k,(b*j+a*k)/2+yoff]}
     poly([p(d,offset-r),p(len,offset-r),p(len,offset+r),p(d,offset+r)],color)
   }
   for(let [n,col] of [[12,'#8eaa92'],[11,'#e2dfc6'],[9,'#a0a39f'],[8,'#596672'],[7,'#67737b']]){
     tile(0,0,n*2,col);
     for(let i=0;i<4;i++)if(mask&1<<i)strip(i,0,n,16,col)
   }
   for(let i=0;i<4;i++){
     if(!(mask&1<<i))continue;
     let [a,b]=dirs[i],X=a-b,Y=(a+b)/2;
     for(let j=count>2?14:1;j<=15;j+=8)line(X*j,Y*j,X*(j+4),Y*(j+4),'#ffdf8a');
     for(let side of [-1,1])strip(i,count>2?9:7,.2,16,'#ccd1cc',7*side);
     if(count>=3)for(let j=-6;j<7;j+=3)strip(i,10,.65,13,'#fffae8',j);
   }
   if(bridge)for(let d of [-1,1]){
     for(let i=-16;i<=16;i+=4)rect(i-10*d,(i+10*d)/2-3,1,4,'#f6e8bd');
     line(-16-10*d,(-16+10*d)/2-3,16-10*d,(16+10*d)/2-3,'#e6774a',2)
   }
 }
 function bridgeArch(x) {
   if(x!==4&&x!==7)return;
   for(let off of [10,-10]){
     let u=-off,v=off/2;
     rect(u-2,v-37,5,38,'#973f3c');rect(u-2,v-37,3,36,'#f9613e');
     rect(u-2,v-37,5,2,'#ffac59');rect(u-1,v-39,2,2,'#ffdf83');
   }
   for(let h of [25,34]){line(-10,5-h,10,-5-h,'#ad4636',3);line(-10,4-h,10,-6-h,'#ff8250',2)}
 }
 function createCanvas(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
 function sprite(tag,fn){
   if(!cache.has(tag)){
     const a=createCanvas(96,144);let back=c;
     c=a.getContext('2d');c.translate(48,112);fn();c=back;cache.set(tag,a);
   }
   return cache.get(tag)
 }
 function future(b,age){
   return sprite('e'+age+'-'+b.t+City.tier(b)+'-'+b.v,()=>{
     const n=Math.max(age===3&&b.t==='shop'?3:2,City.tier(b));
     tower(b.v,n,true);
     let h=7*(n>=3?n+7:5+b.v%3),w=n>=3?18:20;
     for(let y=9;y<h;y+=21){
       for(let d of [-1,1]){
         line(0,2-y,w*d,2-y-w/2,age===3?'#82fff3':'#9cdc85',2);
         if(age===2)for(let j=2;j<w;j+=4)oval(j*d,1-y-j/2,2,2,'#419455');
       }
     }
     if(age===3){
       box(0,-9-h,9,9,6,'#81eee0','#148593','#effefe');
       rect(0,-h-27,1,13,'#336573');rect(-1,-h-28,3,2,'#fb7a5d')
     }
   })
 }
 function get(t,x,y,l,v,mask,bridge) {
   if(t==='wild')return sprite('forest'+(F(hash(x,y,7)*110))+'-'+F((Math.sin(x*.97-y*.3)+Math.cos(y*1.23+x*.56))*2),()=>forest(x,y));
   if(t==='road')return sprite('r'+mask+'-'+bridge,()=>road(mask,bridge));
   return sprite(t+l+'-'+v,()=>{
     if(t==='home'&&l===1)house(v);
     if(t==='shop'&&l===1)shop(v);
     if(l>1)tower(v,l,t==='shop');
     if(['hall','clinic','school'].includes(t))civic(t);
     if(t==='park')park(v);
     if(t==='mill')mill(v);
     if(t==='wind')wind();
     if(t==='light')lighthouse();
   });
 }
 function terrain(){
   const a=createCanvas(2816,1536);c=a.getContext('2d');c.translate(1408,768);
   c.fillStyle='#32aed5';c.fillRect(-1408,-768,2816,1536);
   let seeds=seeded(220477),cells=[];
   for(let y=-19;y<=19;y++)for(let x=-20;x<=20;x++)if(land(x,y))cells.push([(x-y)*32,(x+y)*16,x,y]);
   for(let [r,clr] of [[64,'#3fbdd9'],[52,'#54cdd8'],[40,'#70dbd5'],[33,'#9bebd8'],[30,'#d2f7dc'],[28,'#e9cc8e'],[26,'#ffebad'],[23,'#ffefbb'],[21,'#87be57'],[20,'#aada68']]){
     c.fillStyle=clr;c.beginPath();
     for(let [X,Y,x,y] of cells){
       let w=r+hash(x,y,8)*4;c.moveTo(X+w*1.414,Y);
       c.ellipse(X,Y-(r<22?3:0),w*1.414,w*.707,0,0,Math.PI*2);
     }c.fill();
   }
   for(let [X,Y,x,y] of cells){
     c.save();c.translate(X,Y);
     if(hash(x,y,10)<.65)oval(0,0,16+F(seeds()*11),7+F(seeds()*6),hash(x,y,6)<.55?'#a6d663':'#afdd6b');
     lawn(F(hash(x,y,34)*7824),0,0,31);
     c.restore()
   }
   for(let i=0;i<7900;i++){
     let X=F(seeds()*2700-1350),Y=F(seeds()*1400-700);
     let x=R(X/64+Y/32),y=R(Y/32-X/64);if(land(x,y))continue;
     if(seeds()<.4)rect(X,Y,F(seeds()*15)+2,1,'#1488c12a');
     else{rect(X,Y,F(seeds()*9)+1,1,'#f3ffff45');rect(X-2,Y+1,2,1,'#68ddef60')}
   }
   return a;
 }
 function sail(v) {
   oval(0,2,15,4,'#147caa6b');rect(-12,4,20,1,'#acf3f6');
   poly([[-12,-3],[13,0],[7,5],[-6,3]],'#283f67');
   poly([[-12,-4],[13,-1],[8,2],[-9,0]],v?'#ff9650':'#faf9ec');
   rect(-1,-26,1,24,'#625557');poly([[-2,-24],[-2,-6],[-12,-6]],'#ffffee');
   poly([[1,-21],[10,-4],[1,-5]],'#daf1fe');rect(0,-26,5,3,'#ff5f47');
 }
 function car(v,flip){
   if(flip)c.scale(-1,1);
   let p=['#ff6d4c','#ffe060','#fff8de','#49daeb','#fffbf3','#ee764a'][v%6];
   oval(0,1,7,3,'#304251a0');box(0,0,9,5,3,p,'#384c5e',p);
   box(-1,-3,5,4,2,'#324658','#30506a',p);
   px(-5,0,'#242b44');rect(-1,1,2,2,'#2a3045');rect(4,-1,2,1,'#fff2ac');
 }
 function cables(ctx,s,ox,oy){
   for(let o of [10,-10])for(let i=-32;i<128;i++){
     let u=i<0?Math.abs(i)/32:i>96?(i-96)/32:1-((i-48)/48)**2;
     let X=ox+i-o,Y=oy+R((i+o)/2),z=R(34-u*23);
     ctx.fillStyle='#c34e38';if(i%8===0)ctx.fillRect(X,Y-z,1,z-3);
     ctx.fillStyle='#fe663f';ctx.fillRect(X,Y-z,2,2);ctx.fillStyle='#ffae5e';ctx.fillRect(X,Y-z,2,1);
   }
 }
 function generateIcon(name){
   let a=createCanvas(40,40),back=c;c=a.getContext('2d');c.translate(20,27);
   const ink='#233751',milk='#fff7d9',gold='#febb35',blue='#4a9eda';
   if(name==='city'){
     oval(0,-7,19,19,'#75d8f1');oval(6,-16,6,6,'#fff1a6');rect(-15,-15,11,3,'#fafff0');rect(-12,-17,5,2,'#fff');
     oval(0,1,17,8,'#478ebc');oval(0,-1,17,8,'#73bc4e');
     box(5,-4,10,9,15,'#8ee3fb','#428dc0','#fff');for(let i=0;i<3;i++)line(-3,-16+i*4,4,-13+i*4,'#28628d',2);
     box(-5,1,11,9,8,...cream);roof(-5,-7,12,10,6,roofColors[0]);tree(10,1,4,4);rect(-7,-2,3,6,ink);
   }else if(name==='bear'){
     for(let z of [-1,1]){oval(z*12,-15,6,6,ink);oval(z*12,-15,4,4,'#b77141');oval(z*12,-15,2,2,'#ecaa62')}
     oval(0,-5,17,14,ink);oval(0,-5,15,12,'#c98044');oval(0,-6,14,10,'#eca65c');
     for(let z of [-1,1]){rect(z*8-1,-9,3,4,ink);rect(z*10-2,-4,5,2,'#fa8863')}
     oval(0,0,7,5,'#ffe2a5');rect(-2,-3,5,3,'#47312e');rect(0,0,1,2,ink);rect(-2,2,2,1,ink);rect(1,2,2,1,ink);
     oval(0,-20,12,6,ink);oval(0,-20,10,5,'#fcf2d0');rect(-11,-18,23,4,ink);rect(-2,-22,5,5,gold);
   }else if(name==='home'){
     box(0,-1,14,12,11,...cream);rect(6,-18,4,10,'#c75e42');roof(0,-12,17,14,9,roofColors[2]);win(-11,-10,4,5,1);win(4,-6,5,6,-1);rect(-5,-4,4,9,'#805533');bush(11,2,55);
   }else if(name==='mill'){
     for(let j of [0,1]){rect(1+7*j,-22+j*3,5,20,'#da6242');rect(1+7*j,-21+j*3,5,4,'#ffe6b0')}
     box(0,-1,18,12,10,'#ffb33f','#d16c25','#ffdd60');
     for(let j=0;j<3;j++){let X=-15+6*j,Y=-12+3*j;poly([[X,Y],[X+6,Y+3],[X+6,Y-3]],'#ffcf50');win(X+1,Y+3,4,5,1)}
   }else if(name==='shop'){
     box(5,-2,11,11,21,'#70cbf5','#3585c7','#cbf4ff');box(-6,-1,10,8,14,'#b6edfa','#419ad3','#e8f6ed');
     for(let j=0;j<4;j++)line(0,-20+j*4,4,-18+j*4,'#2c6598',2);
     for(let j=0;j<3;j++)line(-13,-14+j*4,-7,-11+j*4,'#2b6ca4',2);
     bush(9,3,8)
   }else if(name==='park'){tile(0,1,14,'#76c757');tree(6,1,7,10,true,1);tree(-5,3,8,5,false,0)}
   else if(name==='road'){
     poly([[-5,-20],[5,-20],[16,5],[-16,5]],'#596679');
     for(let i=0;i<3;i++)rect(-1,-18+i*8,3,i+4,'#ffe99f');
     for(let i of [-1,1]){line(i*5,-20,i*15,5,'#dddac2',2);line(i*4,-20,i*12,5,'#94a5ae')}
   }else if(name==='service'||name==='hall'||name==='school'||name==='clinic'){
     box(0,0,16,14,13,'#efdfbf','#be9883','#fff6ca');roof(0,-13,16,16,8,roofColors[name==='clinic'?2:1]);rect(-4,-14,9,17,milk);rect(-2,-4,5,8,'#834e35');rect(0,-25,1,8,ink);rect(1,-25,7,4,'#fc5950');
     if(name==='clinic'){rect(-3,-11,7,3,'#eb4736');rect(-1,-13,3,7,'#eb4736')}else oval(0,-10,3,3,'#4185b8')
   }else if(name==='clear'){
     rect(-13,-4,24,10,'#454f5b');rect(-11,-2,20,6,'#8993a0');for(let i=0;i<3;i++)oval(-8+7*i,1,2,2,ink);
     rect(-14,-10,24,8,'#f59326');rect(-11,-19,14,13,'#ffc02c');rect(-9,-17,9,7,'#454c5c');rect(-8,-16,7,4,'#8dceec');rect(-13,-21,17,3,'#ffbb33');
     rect(6,-15,2,7,ink);poly([[10,-7],[13,-7],[16,6],[9,6]],'#ffce39');rect(-12,-6,19,2,'#ffe266')
   }else if(name==='hand'){
     poly([[-11,-7],[-10,-16],[9,-16],[11,-7],[6,5],[-5,5],[-14,-5],[-14,-10]],'#ffe3b3');
     for(let i=0;i<4;i++){let X=-10+6*i,Y=[-19,-24,-22,-17][i];rect(X,Y,5,15,'#ffd29c');rect(X,Y,4,3,'#fff2d5');rect(X+4,Y,1,10,'#965e42')}
     line(-15,-10,-7,-5,'#ffe7bc',4);line(-14,-10,-8,-6,'#b17552');
     rect(-6,3,14,5,'#52ade6')
   }else if(name==='coin'){
     oval(0,-7,15,15,'#bd6922');oval(0,-9,15,14,'#ffce3a');oval(0,-9,11,11,'#eb8923');oval(1,-8,10,10,'#ffb327');
     rect(-2,-16,5,16,'#ffe785');rect(-6,-12,13,7,'#ffe785');rect(-11,-18,5,3,'#fffbd2');rect(-8,-21,5,3,'#fffbd2');
   }else if(name==='people'){
     for(let d of [1,-1]){let X=d===1?7:-6,Y=d===1?-3:1;
       oval(X,-4+Y,10,8,d===1?'#3579ac':'#215685');rect(X-9,-5+Y,19,10,d===1?'#55b6ee':'#459ae6');
       oval(X,-14+Y,7,8,ink);oval(X,-15+Y,6,7,d===1?'#469ce3':'#65ceff');rect(X-4,-20+Y,5,3,'#b3f2ff')}
   }else if(name==='happy'){
     oval(0,-7,15,15,'#299c68');oval(0,-9,15,14,'#6fde86');rect(-8,-13,3,5,ink);rect(5,-13,3,5,ink);
     rect(-7,-5,3,3,ink);rect(4,-5,3,3,ink);rect(-4,-2,8,2,ink);rect(-12,-7,4,2,'#ffae7b');rect(8,-7,4,2,'#ffae7b');
   }else if(name==='power'||name==='wind'){
     poly([[1,-24],[11,-24],[4,-12],[13,-12],[-6,9],[-2,-5],[-12,-5]],'#f49825');
     poly([[0,-24],[10,-24],[1,-13],[10,-13],[-5,6],[-1,-7],[-11,-7]],'#ffdc3c');line(-8,-9,1,-23,'#fff0a7',2)
   }else if(name==='sun'){
     for(let i=0;i<8;i++){let t=i*Math.PI/4;line(12*Math.cos(t),-8+12*Math.sin(t),16*Math.cos(t),-8+16*Math.sin(t),'#f4aa24',2)}
     oval(0,-7,9,9,'#ffd040');
   }
   let b=createCanvas(40,40),g=b.getContext('2d');
   for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)g.drawImage(a,x,y);
   g.globalCompositeOperation='source-in';g.fillStyle=ink;g.fillRect(0,0,40,40);
   g.globalCompositeOperation='source-over';g.drawImage(a,0,0);c=back;return b;
 }
 return {get,future,terrain,sprite,createCanvas,generateIcon,car,sail,cables,bridgeArch,lamp,wood};
})();
