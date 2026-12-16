(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const canvas=lab.querySelector('canvas'),g=canvas.getContext('2d'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  g.scale(2,2);
  const gold='#ffd18a',mint='#88dbce',dim='#346464',white='#fff8e6',tau=2*Math.PI;
  function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function label(s,x,y,c=white){g.fillStyle=c;g.font='14px system-ui';g.fillText(s,x,y)}
  function line(x,y,u,v,c=dim,w=1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  let seed,tick,clock,mode=0;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const int=n=>Math.floor(rand()*n);
  const pct=n=>(n*100).toFixed(1)+'%';
  const defs={
    temperature:[[['每轮粒子数',1,100,1,1]],[],true],
    flock:[[['邻居半径',5,120,1,44],['转向扰动 ± 度',0,180,1,12]],['按半径','最近 7 只']],
    ising:[[['温度 kT/J',.5,5,.01,2.27]],['同向起步','随机起步'],false,['低温',1.5,'临界附近',2.27,'高温',4]],
    cross:[[['共同开放率 %',20,90,1,50],['每边路口数',10,26,2,16]],['相同开放率','各自临界点'],true],
    spots:[[],['斑点','迷宫','停止补给']],
    memory:[[['翻转比例 %',0,100,1,25]],['十字','方框','斜叉'],true,['少量噪声',12,'负片',100]],
    glider:[[],['滑翔机','闪烁器']]
  };
  const [params,modes,restart,presets]=defs[key];
  const sliders=params.map(([s,min,max,step,v])=>{
    const el=document.createElement('label');
    el.innerHTML=s+'　<b></b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'">';
    panel.append(el);return el.querySelector('input');
  });
  const val=(i=0)=>+sliders[i].value;
  function buttons(names,fn){
    if(!names.length)return [];
    const row=document.createElement('div');panel.append(row);
    return names.map((s,i)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>fn(i);row.append(b);return b});
  }
  const tabs=buttons(modes,i=>{
    mode=i;
    if(key==='flock'||(key==='spots'&&i===2))draw();else reset();
  });
  if(presets)buttons([presets[0],presets[2],...(presets.length===6?[presets[4]]:[])],i=>{
    sliders[0].value=presets[2*i+1];change();
  });
  const [play]=buttons(['播放','单步',key==='cross'?'再抽 100 对':'前进 10 步'],i=>{
    if(!i){if(clock)stop();else{clock=setInterval(()=>advance(1),key==='glider'?330:key==='spots'?65:100);play.textContent='暂停'}}
    else{stop();advance(i===1?1:key==='cross'?100:10)}
  });
  play.className='run51';
  function stop(){clearInterval(clock);clock=null;play.textContent='播放'}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  function temperature(){
    const data=[];
    function step(){
      let e=0;for(let j=0;j<val();j++)e-=300*Math.log(1-rand());
      data.push(e/val());if(data.length>91)data.shift();
    }
    for(let j=0;j<40;j++)step();
    return {step,paint(){
      const Y=t=>169-Math.min(1200,t)*.115;
      g.setLineDash([3,4]);line(18,Y(300),306,Y(300),mint);g.setLineDash([]);
      label('1200 K',15,23);label('热浴 300 K',211,23,mint);
      data.forEach((v,i)=>{if(i)line(18+(i-1)*3.2,Y(data[i-1]),18+i*3.2,Y(v),gold,1.5)});
      label('最近 '+data.length+' 轮',16,190);label('估计 '+data.at(-1).toFixed(1)+' K',163,190,gold);
      return '理论标准差 '+(300/Math.sqrt(val())).toFixed(1)+' K。起图预抽 40 轮，超过 1200 K 的点贴顶显示。';
    }};
  }
  function flock(){
    const birds=seq(96,()=>[320*rand(),200*rand(),tau*rand()]);
    const wrap=(x,w)=>Math.min(Math.abs(x),w-Math.abs(x));
    return {step(){
      const next=birds.map(([x,y,a],i)=>{
        const d=birds.map(([u,v,b],j)=>[wrap(x-u,320)**2+wrap(y-v,200)**2,b,j]);
        const near=mode?d.filter(r=>r[2]!==i).sort((l,r)=>l[0]-r[0]).slice(0,7):d.filter(r=>r[2]!==i&&r[0]<=val()**2);
        let X=Math.cos(a),Y=Math.sin(a);
        for(const [,b] of near){X+=Math.cos(b);Y+=Math.sin(b)}
        return Math.atan2(Y,X)+(rand()-.5)*val(1)*tau/180;
      });
      birds.forEach((p,i)=>{p[2]=next[i];p[0]=(p[0]+320+3*Math.cos(p[2]))%320;p[1]=(p[1]+200+3*Math.sin(p[2]))%200});
    },paint(){
      let X=0,Y=0;
      for(const [x,y,a] of birds){
        X+=Math.cos(a);Y+=Math.sin(a);g.save();g.translate(x,y);g.rotate(a);
        line(-4,-2,3,0,mint,1.5);line(-4,2,3,0,mint,1.5);g.restore();
      }
      const d=Math.hypot(X,Y)/96;
      g.save();g.translate(160,100);g.rotate(Math.atan2(Y,X));line(0,0,d*67,0,gold,3);
      for(const s of [-1,1])line(d*58,s*d*6,d*67,0,gold,3);g.restore();
      return '全群对齐度 '+pct(d)+'。'+(mode?'每只鸟参考自己和最近 7 只。':'每只鸟只看半径内的伙伴和自己。');
    }};
  }
  function ising(){
    const w=56,h=35,n=w*h,s=seq(n,()=>mode&&rand()<.5?-1:1);
    const east=i=>i%w===w-1?i-w+1:i+1,west=i=>i%w?i-1:i+w-1;
    return {step(){
      const T=val();
      for(let j=0;j<n;j++){
        const i=int(n),d=2*s[i]*(s[east(i)]+s[west(i)]+s[(i+w)%n]+s[(i+n-w)%n]);
        if(d<=0||rand()<Math.exp(-d/T))s[i]*=-1;
      }
    },paint(){
      let m=0,agree=0;
      s.forEach((v,i)=>{m+=v;agree+=(v===s[east(i)])+(v===s[(i+w)%n]);box(6+i%w*5.5,4+Math.floor(i/w)*5.5,5.2,5.2,v>0?gold:mint)});
      return '净磁化 M/N = '+(m/n).toFixed(3)+'，近邻一致率 '+pct(agree/(2*n))+'。每步尝试 '+n+' 次翻转。';
    }};
  }
  function cross(){
    const n=val(1),wins=[0,0];let maps;
    function sample(k){
      const p=mode?[.592746,.5][k]:val()/100;
      const cells=seq(n*n,()=>k||rand()<p),edges=seq(n*n,()=>[]),queue=[],wet=new Set();
      function join(i,j){if(cells[i]&&cells[j]&&(!k||rand()<p)){edges[i].push(j);edges[j].push(i)}}
      for(let i=0;i<n*n;i++){
        if(i%n)join(i,i-1);else if(cells[i]){queue.push(i);wet.add(i)}
        if(i>=n)join(i,i-n);
      }
      for(const i of queue)for(const j of edges[i])if(!wet.has(j)){wet.add(j);queue.push(j)}
      const ok=queue.some(i=>i%n===n-1);if(ok)wins[k]++;
      return {edges,wet,cells,p,ok};
    }
    function step(){maps=[sample(0),sample(1)]}
    step();
    return {step,paint(){
      maps.forEach(({edges,wet,cells,p,ok},k)=>{
        const x=i=>12+k*160+135*(i%n)/(n-1),y=i=>31+135*Math.floor(i/n)/(n-1);
        label((k?'路段 ':'路口 ')+pct(p),12+160*k,19);
        edges.forEach((e,i)=>{const c=wet.has(i)?gold:mint;
          if(cells[i])box(x(i)-1.3,y(i)-1.3,2.6,2.6,c);
          for(const j of e)if(i<j)line(x(i),y(i),x(j),y(j),c,1.3);
        });
        label((ok?'通达 ':'阻断 ')+pct(wins[k]/(tick+1)),12+160*k,190,ok?gold:mint);
      });
      return '已抽 '+(tick+1)+' 对地图（含首图）。左城贯通 '+wins[0]+' 次，右城 '+wins[1]+' 次。';
    }};
  }
  function spots(){
    const w=112,h=70,n=w*h,field=()=>new Float32Array(n);
    let u=field().fill(1),v=field(),U=field(),V=field();
    function touch(x,y){
      for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
        const t=((Math.floor(y*h/200)+h+j)%h)*w+(Math.floor(x*w/320)+w+i)%w;
        u[t]=.5;v[t]=.25+.04*rand();
      }
    }
    touch(160,100);
    const buffer=document.createElement('canvas');buffer.width=w;buffer.height=h;
    const ctx=buffer.getContext('2d'),pixels=ctx.createImageData(w,h);
    const F=()=>[.0367,.0545,0][mode],K=()=>[.0649,.062,.065][mode];
    return {touch,step(){
      const f=F(),k=K();
      for(let t=0;t<40;t++){
        for(let i=0;i<n;i++){
          const l=i%w?i-1:i+w-1,r=i%w===w-1?i-w+1:i+1,a=(i+w)%n,b=(i+n-w)%n;
          const q=u[i]*v[i]*v[i];
          U[i]=u[i]+.16*(u[l]+u[r]+u[a]+u[b]-4*u[i])-q+f*(1-u[i]);
          V[i]=v[i]+.08*(v[l]+v[r]+v[a]+v[b]-4*v[i])+q-(f+k)*v[i];
        }
        [u,U]=[U,u];[v,V]=[V,v];
      }
    },paint(){
      let peak=0;
      for(let i=0;i<n;i++){
        const a=Math.min(1,v[i]*2.6);peak=Math.max(peak,v[i]);
        pixels.data.set([16+238*a,53+162*a,55+80*a,255],4*i);
      }
      ctx.putImageData(pixels,0,0);g.drawImage(buffer,0,0,320,200);
      return '累计 '+tick*40+' 个时间步。补给 F = '+F()+'，移除 k = '+K()+'，V 峰值 '+peak.toFixed(3)+'。';
    }};
  }
  function memory(){
    const patterns=seq(3,k=>seq(81,i=>{
      const x=Math.abs(i%9-4),y=Math.abs(Math.floor(i/9)-4);
      return [!x||!y,Math.max(x,y)===3,x===y][k]?1:-1;
    }));
    const target=patterns[mode],s=target.slice(),order=seq(81,i=>i);
    function shuffle(){for(let i=80;i>0;i--){const j=int(i+1);[order[i],order[j]]=[order[j],order[i]]}}
    shuffle();for(const i of order.slice(0,Math.round(val()*.81)))s[i]*=-1;
    const W=seq(81,i=>seq(81,j=>i===j?0:patterns.reduce((a,p)=>a+p[i]*p[j],0)));
    const field=i=>W[i].reduce((a,w,j)=>a+w*s[j],0);
    return {step(){
      shuffle();for(const i of order)s[i]=Math.sign(field(i))||s[i];
    },touch(x,y){
      const i=Math.floor((x-171)/16),j=Math.floor((y-35)/16);
      if(i>=0&&i<9&&j>=0&&j<9)s[i+9*j]*=-1;
    },paint(){
      label('目标图案',13,23);label('网络状态',172,23);
      [target,s].forEach((p,k)=>p.forEach((v,i)=>box(11+160*k+16*(i%9),35+16*Math.floor(i/9),15,15,v>0?gold:dim)));
      return '符合率 '+pct(s.filter((v,i)=>v===target[i]).length/81)+'，能量 '+s.reduce((a,v,i)=>a-v*field(i)/2,0)+'。'+(s.every((v,i)=>v*field(i)>=0)?'已稳定。':'仍有格子可以翻转。');
    }};
  }
  function glider(){
    const w=32,h=20,index=(x,y)=>((x+w)%w)+w*((y+h)%h);
    const start=mode?[[14,10],[15,10],[16,10]]:[[6,4],[7,5],[5,6],[6,6],[7,6]];
    let s=new Set(start.map(p=>index(...p)));
    return {touch(x,y){const i=index(Math.floor(x/10),Math.floor(y/10));if(!s.delete(i))s.add(i)},step(){
      const counts=new Uint8Array(w*h);
      for(const i of s)for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)if(x||y)counts[index(i%w+x,Math.floor(i/w)+y)]++;
      const next=new Set();counts.forEach((n,i)=>{if(n===3||(n===2&&s.has(i)))next.add(i)});s=next;
    },paint(){
      for(let i=0;i<w*h;i++)box(i%w*10,Math.floor(i/w)*10,9,9,s.has(i)?gold:'#1f4849');
      const d=mode?0:Math.floor(tick/4);
      const ref=start.map(([x,y])=>index(x+d,y+d));g.strokeStyle=white;g.lineWidth=1;
      for(const i of ref)g.strokeRect(i%w*10+.5,Math.floor(i/w)*10+.5,8,8);
      return '亮格 '+s.size+' 个。'+(tick%(mode?2:4)?'还未到下一次对照时刻。':ref.length===s.size&&ref.every(i=>s.has(i))?'与细框预报一致。':'与细框预报不同。');
    }};
  }
  let simulation;
  function draw(){
    sliders.forEach((s,i)=>{s.previousElementSibling.textContent=s.value;s.disabled=(key==='cross'&&i===0&&mode===1)||(key==='flock'&&i===0&&mode===1)});
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));
    box(0,0,320,200,'#103537');
    out.textContent='第 '+tick+' 步　'+simulation.paint();
  }
  function reset(){
    stop();tick=0;seed=51;
    simulation=({temperature,flock,ising,cross,spots,memory,glider})[key]();
    draw();
  }
  function advance(n){
    for(let i=0;i<n;i++){simulation.step();tick++}
    draw();
  }
  function change(){if(restart)reset();else draw()}
  panel.oninput=change;
  lab.querySelector('.reset32').onclick=()=>{mode=0;sliders.forEach((s,i)=>s.value=params[i][4]);reset()};
  reset();
  if(simulation.touch){
    canvas.dataset.touch='';
    canvas.onclick=e=>{const r=canvas.getBoundingClientRect();simulation.touch(320*(e.clientX-r.left)/r.width,200*(e.clientY-r.top)/r.height);draw()};
  }
})();
