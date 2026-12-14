(() => {
 const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
 const key=document.body.dataset.debate,storeKey='interesting-physics:debate:1:'+key;
 const choices=all('#choose h3').map(el=>el.textContent).concat('暂不判断');
 const trials=all('.trial'),options=all('.options button'),votes=all('.votes'),next=all('.next');
 const input=q('textarea'),status=q('#status');
 const initial=()=>({stage:0,prior:-1,after:-1,selected:-1,first:-1,reason:'',values:trials.map(el=>el.querySelector('input').defaultValue)});
 let state=initial();
 try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)))}catch{}
 const save=()=>{
   try{localStorage.setItem(storeKey,JSON.stringify(state));status.textContent='选择和理由已保存到此浏览器'}
   catch{status.textContent='当前浏览器无法保存，记录只在本页有效'}
 };
 const teal='#156254',rust='#ac5029',faint='#cfdbd1';
 const txt=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
 const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="#fff"/>`;
 const path=(pts,c,dash=false)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="2.8" ${dash?'stroke-dasharray="6 4"':''}/>`;
 const rad=a=>a*Math.PI/180;
 function compare(title,labels,values,max,ref){
   let s=txt(170,24,title);
   values.forEach((v,i)=>{
     const y=50+i*65;
     s+=txt(43,y+15,labels[i])+bar(85,y,180,20,faint)+bar(85,y,180*v/max,20,i?teal:rust)+txt(300,y+15,+v.toFixed(2));
   });
   if(ref)s+=bar(85+180*ref/max,40,2,105,'#25322f')+txt(170,167,'空气基准　'+ref.toFixed(1)+' ns');
   return s;
 }
 function plot(title,limit,xmax,functions,x,ticks,ref,min=0){
   const point=(t,f)=>[34+282*(t-min)/(xmax-min),149-109*f(t)/limit];
   let s=txt(170,20,title);
   for(const v of [0,limit/2,limit])s+=bar(34,149-109*v/limit,282,1,faint)+txt(17,153-109*v/limit,v);
   ticks.forEach(v=>s+=txt(34+282*(v-min)/(xmax-min),172,v));
   if(ref)s+=path([[34,149-109*ref/limit],[316,149-109*ref/limit]],rust,true);
   for(const [i,f] of functions.entries()){
     const color=i?rust:teal;
     s+=path(Array.from({length:121},(_,j)=>point(min+j*(xmax-min)/120,f)),color,i>0)+dot(...point(x,f),color);
   }
   return s;
 }
 const models={
  orbit:[
   extra=>[compare('进动（角秒 / 世纪）',['待解释','假设贡献'],[43,extra],80),extra+'″',`剩余差数 ${43-extra} 角秒 / 世纪。把参数调到 43 就能精确吻合。`],
   i=>{
     const names=['水星','金星','地球','火星'];
     const rates=[[.3871,.20563],[.72333,.00677],[1,.01671],[1.52368,.0934]].map(([a,e])=>
       6*Math.PI*1476.625/(a*149597870700*(1-e*e))*206264.806*100/a**1.5);
     let svg=txt(170,21,'额外进动 · 角秒 / 世纪');
     rates.forEach((n,j)=>svg+=txt(32,52+j*36,names[j])+bar(66,39+j*36,n*5,16,i===j?teal:faint)+txt(313,52+j*36,n.toFixed(2)));
     return [svg,names[i],`${names[i]}的理论修正约为每世纪 ${rates[i].toFixed(2)} 角秒。`];
   }
  ],
  rays:[
   angle=>{
     const b=Math.asin(.75*Math.sin(rad(angle)));
     const ray=[[172,92],[172+76*Math.sin(b),92+76*Math.cos(b)]];
     const svg=bar(0,92,340,92,'#dbece7')+bar(171,4,2,175,'#899d94')+txt(43,24,'空气')+txt(36,165,'水')+txt(198,22,'法线')
       +path([[172-75*Math.sin(rad(angle)),92-75*Math.cos(rad(angle))],[172,92]],teal)
       +path(ray,teal)+path(ray,rust,true)+txt(272,117,(b*180/Math.PI).toFixed(1)+'°');
     return [svg,angle+'°','两种模型的折射角都是 '+(b*180/Math.PI).toFixed(1)+'°，两条光路重合。'];
   },
   d=>[compare('水中用时（纳秒）',['微粒模型','波前模型'],[d/.4,d/.225],135,d/.3),d+' 米','微粒模型让光提前到达，波前模型让光迟到。傅科测到的是后者。']
  ],
  atoms:[
   x=>[plot('相对压力 · 横轴为剩余体积百分比',4,100,[v=>100/v],x,[25,50,75,100],null,25),x+'%','恒温下的压力为起初的 '+(100/x).toFixed(2)+' 倍。只凭压力还区分不了两种立场。'],
   t=>[plot('位移（微米） · 横轴为秒',16,16,[Math.sqrt,v=>v],t,[0,4,8,12,16]),t+' 秒',`扩散（实线）为 ${Math.sqrt(t).toFixed(2)} 微米，水流（虚线）为 ${t} 微米。`]
  ],
  epr:[
   n=>[compare('同色的粒子对数',['预写答案','量子模型'],[n,n],200),n+' 对','两个模型都预言 '+n+' 对同色。每一轮具体是什么颜色仍然未知。'],
   a=>{
     const S=t=>Math.abs(3*Math.cos(rad(2*t))-Math.cos(rad(6*t)));
     return [plot('|S| · 横轴为角度（度）',3,45,[S],a,[0,15,30,45],2),a+'°',`量子预言 |S| = ${S(a).toFixed(3)}，${S(a)>2.000001?'超过':'未超过'}局域界限 2。`];
   }
  ]
 };
 function draw(i){
   const el=trials[i],slider=el.querySelector('input');
   slider.value=state.values[i];
   const [svg,val,msg]=models[key][i](+slider.value);
   el.querySelector('svg').innerHTML=svg;
   el.querySelector('output').value=val;
   el.querySelector('.reading').textContent=msg;
 }
 function render(){
   ['test','judge','final'].forEach((id,i)=>q('#'+id).hidden=state.stage<=i);
   for(const [i,box] of votes.entries()){
     [...box.children].forEach((b,j)=>{
       b.setAttribute('aria-pressed',j===(i?state.after:state.prior));
       b.disabled=state.stage>(i?2:0);
     });
   }
   input.value=state.reason;input.readOnly=state.stage>0;
   next.forEach((b,i)=>{b.hidden=state.stage!==i;b.disabled=[state.prior,state.selected,state.after][i]<0});
   options.forEach((b,i)=>{
     b.setAttribute('aria-pressed',i===state.selected);
     trials[i].hidden=i!==state.selected;
     draw(i);
   });
   q('.record').textContent=state.stage>=2?'初判　'+choices[state.prior]+(state.reason?'\n理由　'+state.reason:'')+
     '\n先做　'+options[state.first].textContent+(state.stage===3?'\n复判　'+choices[state.after]+(state.after===state.prior?'（保留判断）':'（改变判断）'):''):'';
 }
 votes.forEach((box,i)=>choices.forEach((v,j)=>{
   const b=document.createElement('button');b.textContent=v;
   b.onclick=()=>{state[i?'after':'prior']=j;render();save()};box.append(b);
 }));
 input.oninput=()=>{state.reason=input.value;save()};
 next.forEach((b,i)=>b.onclick=()=>{
   state.stage=i+1;render();save();
   const target=q(['#test','#judge','#final'][i]);
   target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView();
 });
 options.forEach((b,i)=>{
   b.onclick=()=>{state.selected=i;if(state.first<0)state.first=i;render();save()};
   trials[i].querySelector('input').oninput=e=>{state.values[i]=e.target.value;draw(i);save()};
 });
 q('#reset').onclick=()=>{
   if(state.reason&&!confirm('重新推演将清除这场的选择与理由，继续吗？'))return;
   state=initial();render();save();q('#choose').scrollIntoView();
 };
 render();
})();
