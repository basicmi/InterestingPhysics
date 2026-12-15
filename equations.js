(()=>{
  const root=document.querySelector('[data-equation]'),panel=root.querySelector('.inputs31'),report=root.querySelector('.answer31');
  // contents.js runs next; register the in-panel menu after deferred scripts.
  document.addEventListener('DOMContentLoaded',()=>{
    const menu=document.getElementById('reader-open');
    if(!menu||!window.IntersectionObserver)return;
    const b=document.createElement('button');b.className='eq-menu';b.textContent='☰ 目录';
    b.setAttribute('aria-controls','reader-index');b.onclick=()=>menu.click();
    root.querySelector('.reset32').before(b);
    new IntersectionObserver(([e])=>document.body.classList.toggle('eq-visible',e.isIntersecting)).observe(root.querySelector('.lab31'));
  });
  const gold='#ffd38e',green='#90e5c8',gray='#507574',pi=Math.PI;
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const text=(x,y,t,c='white')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${t}</text>`;
  const line=(x,y,u,v,c=gray,w=1)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ring=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2"/>`;
  const graph=(fn,c,dash='')=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.3" stroke-dasharray="'+dash+'" points="'+seq(301,i=>fn(i/300).map(x=>x.toFixed(2)).join(',')).join(' ')+'"/>';
  const num=(x,n=2)=>Number(x.toFixed(n)).toString();
  let frame=0,play;
  const params=[],labels=[];
  function pause(){cancelAnimationFrame(frame);frame=0;if(play)play.textContent='播放'}
  function sliders(...defs){
    defs.forEach(([title,min,max,step,value,unit,format])=>{
      const label=document.createElement('label');
      label.innerHTML=title+'　<b></b><input type="range">';
      const s=label.lastChild;
      Object.assign(s,{min,max,step,defaultValue:value,value});
      s.oninput=()=>{pause();draw()};
      labels.push(()=>label.firstElementChild.textContent=format?format(+s.value):s.value+' '+unit);
      panel.append(label);params.push(s);
    });
  }
  function animate(){
    const s=params.at(-1);
    play=document.createElement('button');panel.append(play);play.textContent='播放';
    play.onclick=()=>{
      if(frame){pause();draw();return}
      if(+s.value>=+s.max)s.value=s.min;
      play.textContent='暂停';
      const start=performance.now(),v=+s.value;
      function tick(t){
        s.value=v+(s.max-s.min)*Math.max(0,t-start)/8000;
        if(+s.value>=+s.max)pause();else frame=requestAnimationFrame(tick);
        draw();
      }
      frame=requestAnimationFrame(tick);
    };
  }
  function draw(){
    const [g,msg]=model(...params.map(s=>+s.value));
    labels.forEach(fn=>fn());
    root.querySelector('.plot31').innerHTML='<svg viewBox="0 0 380 238" role="img" aria-label="'+root.querySelector('.lab31 h3').textContent+'">'+g+'</svg>';
    report.setAttribute('aria-live',frame?'off':'polite');
    if(report.textContent!==msg)report.textContent=msg;
  }
  let model;
  switch(root.dataset.equation){
    case 'rethink-shadow':
      sliders(['缝宽',50,250,10,200,'μm'],['波长',450,650,10,650,'nm']);
      model=(a,w)=>{
        const delta=w/a, X=x=>190+11*x;
        let g=text(190,26,'归一化光强 · 屏上位置 / mm')+line(25,180,355,180);
        for(const x of [-15,-10,-5,0,5,10,15])g+=text(X(x),212,x);
        g+=graph(t=>{
          const x=30*t-15,z=pi*x/delta;
          return [X(x),180-130*(z?Math.sin(z)/z:1)**2];
        },green);
        for(const x of [-delta,delta])g+=line(X(x),115,X(x),180,gold)+dot(X(x),180,4,'white');
        return [g,'第一暗纹在中心两侧各 '+num(delta)+' mm 处。中央亮带宽 '+num(2*delta)+' mm。'];
      };break;
    case 'rethink-water':
      sliders(['流速',0,10,.5,7,'m/s'],['折射率',1,1.8,.01,1.33,'']);
      model=(v,n)=>{
        const a=v*(1-1/n**2),b=a/(1+v/(n*299792458));
        let g=text(190,28,'相对静水的速度增量 / m·s⁻¹');
        [v,a,b].forEach((d,i)=>{
          const y=81+i*60,c=i?green:gold;
          g+=text(86,y-14,['全量相加','菲涅耳一阶','相对论'][i],c)+text(300,y-14,d.toFixed(3),c)+line(30,y,350,y,gray,11)+line(30,y,30+32*d,y,c,11);
        });
        return [g,'后两项相差约 '+num((a-b)*1e9,2)+' 纳米/秒。'+(v&&n>1?'把读数保留到千分之一米每秒，两者在这里几乎无法分辨。':'此时两项都为零。')];
      };break;
    case 'rethink-pairs':
      sliders(['答题卡',1,16,1,1,'号'],['偏振角 θ',0,45,.5,0,'°']);
      model=(id,t)=>{
        const [a,b,c,d]=seq(4,i=>(id-1)&(1<<i)?1:-1),x=t*pi/90;
        const L=Math.abs(a*(c+d)+b*(c-d)),Q=Math.abs(3*Math.cos(x)-Math.cos(3*x));
        let g=text(190,28,'卡片上的四个答案 · 第 '+id+' 号');
        [a,b,c,d].forEach((v,i)=>g+=text(61+86*i,64,['A','A′','B','B′'][i]+(v>0?' +1':' −1'),gold));
        [L,Q].forEach((v,i)=>{
          const y=122+54*i;
          g+=text(58,y+5,i?'量子 |S|':'卡片 |S|')+line(107,y,302,y,gray,13)+line(107,y,107+65*v,y,i?green:gold,13)+text(343,y+5,num(v,3));
        });
        return [g+line(237,94,237,199,'white')+text(237,222,'局域界限 2'),'卡片 |S| = '+L+'，量子 |S| ≈ '+num(Q,3)+'。'+(Q>2+1e-9?'量子期望超出局域界限。':'这个角度未显示越界。')];
      };break;
    case 'rethink-lambda':
      sliders(['相对尺度 a',.7,1.3,.01,1,'']);
      model=a=>{
        const X=x=>45+480*(x-.7),Y=y=>200-78*y,D=a-1/a**2;
        let g=text(190,24,'物质引力（金）与 Λ 项（绿）');
        for(const n of [0,1,2])g+=text(21,Y(n)+5,n)+line(45,Y(n),333,Y(n),gray,.6);
        for(const n of [.7,1,1.3])g+=text(X(n),221,n);
        g+=line(45,200,333,200)+line(X(a),35,X(a),200);
        for(const [f,c] of [[x=>1/x**2,gold],[x=>x,green]])g+=graph(t=>{const x=.7+.6*t;return [X(x),Y(f(x))]},c)+dot(X(a),Y(f(a)),5,c);
        return [g,'向外 '+num(a,3)+'，向内 '+num(1/a**2,3)+'。'+(D===0?'两者抵消。试着向任一方向移动一格。':'净加速度为 '+num(D,3)+'（归一值），指向'+(D>0?'膨胀':'收缩')+'方向。')];
      };break;
    case 'rethink-pauli':
      sliders(['等待窗口',0,100,1,2,'μs'],['背景率',10,200,10,20,'次/秒']);
      model=(t,r)=>{
        const X=v=>40+3*v,Y=n=>188-140*n/Math.max(10,.1*r),good=x=>-10*Math.expm1(-x/5),noise=x=>r*x/1000;
        let g=text(190,26,'每千次提示 · 真配对（绿）与偶然配对（金）');
        for(const n of [0,5,10,...(r>=150?[15]:[]),...(r===200?[20]:[])])g+=line(40,Y(n),340,Y(n))+text(20,Y(n)+5,n);
        for(const n of [0,25,50,75,100])g+=text(X(n),218,n+' μs');
        g+=line(X(t),42,X(t),188,'white');
        for(const [f,c] of [[good,green],[noise,gold]])g+=graph(u=>[X(100*u),Y(f(100*u))],c)+dot(X(t),Y(f(t)),4,c);
        return [g,'预计真配对 '+num(good(t))+' 次，偶然配对 '+num(noise(t))+' 次。'+(t>=25?'超过 99% 的真事件已在窗口内，继续等待主要增加背景。':'拉长窗口，观察两条线的斜率。')];
      };break;
    case 'rethink-hawking':
      sliders(['关联强度',0,100,5,90,'%'],['查看方式',0,1,1,0,'',i=>i?'两位是否相同':'只看首位']);
      model=(r,m)=>{
        const p=(100+r*m)/2;
        let g=text(190,26,m?'两位相同（绿）与不同（金）':'首位为 0（绿）或 1（金）');
        [p,100-p].forEach((v,i)=>{
          const y=90+i*70;
          g+=text(50,y-22,i?'乙书':'甲书')+text(270,y-22,v+'% / '+(100-v)+'%')+line(30,y,350,y,gold,21)+line(30,y,30+3.2*v,y,green,21);
        });
        return [g+text(190,211,'单次最优猜中率 '+p+'%'),m?(r?'读到相同就猜甲，不同就猜乙。两本书各有一半机会被选中。':'关联消失，联合分布也相同。'):'两本书的首位都像公平硬币。换一种查看方式。'];
      };break;
    case 'trace-xray':
      sliders(['B 的厚度',.5,5,.1,3,'mm'],['光子能量',0,1,1,0,'',i=>i?'高能':'低能']);
      model=(x,k)=>{
        const a=1000*Math.exp(-4*(k ? .12:.2)),b=1000*Math.exp(-x*(k ? .16:.4));
        let g=text(190,28,'直射光子期望计数 / 入射 1000');
        [a,b].forEach((v,i)=>{
          const y=82+i*70,c=i?green:gold;
          g+=text(38,y+5,i?'B':'A',c)+line(65,y,290,y,gray,20)+line(65,y,65+.225*v,y,c,20)+text(333,y+5,num(v,1),c);
        });
        return [g+text(190,212,'A 固定 4 mm　·　B '+num(x,1)+' mm'),Math.abs(a-b)<.01?'两束计数相同。保持厚度，切换能量再测一次。':(a>b?'B':'A')+' 的影子更深。两束相差约 '+num(Math.abs(a-b),1)+' 个光子。'+(k&&x===2?'低能下的巧合被打破了。':'')];
      };break;
    case 'trace-uranium':
      sliders(['共同灰雾',0,60,5,5,'%'],['预测',0,2,1,0,'',i=>['只有灰雾','须照光才发射','避光也发射'][i]]);
      model=(fog,m)=>{
        let g=text(151,30,'空白板')+text(288,30,'放铀盐');
        for(let i=0;i<2;i++){
          const y=48+95*i;
          g+=text(45,y+39,i?'避光':'日照');
          for(let j=0;j<2;j++){
            const x=96+j*137;
            g+='<rect x="'+x+'" y="'+y+'" width="110" height="70" fill="#fff4dc" rx="5"/><rect x="'+x+'" y="'+y+'" width="110" height="70" fill="#131b24" opacity="'+fog/100+'"/>';
            if(j&&m>i)g+=dot(x+55,y+35,24,'#18222c');
          }
        }
        return [g,['四块一起变灰，无法解释只在晶体下方出现的轮廓。','只有日照组留下轮廓。抽屉里显出的黑影与此预测冲突。','两组都有轮廓。仍需比较避光时间，才能追查先前储存的光能。'][m]];
      };break;
    case 'trace-dipole':
      sliders(['补偿速度',0,740,5,0,'km/s']);
      model=v=>{
        const A=2725/299792.458,dy=370-v;
        let g=text(190,26,'观测与残差 / 毫开尔文')+line(48,120,350,120);
        for(const [s,c] of [[370,gold],[dy,green]])g+=graph(t=>[48+302*t,120-22*A*s*Math.cos(pi*t)],c);
        return [g+text(48,225,'迎面')+text(190,225,'侧向')+text(338,225,'背后')+text(35,51,'+3')+text(35,188,'−3'), '迎面减背后，残差为 '+num(2*dy*A,3)+' mK。'+(dy===0?'运动偶极恰好消去。':dy<0?'冷热方向已反转，补偿过量。':v?'迎面仍偏热。':'绿线与金线重合，尚未扣除运动。')];
      };break;
    case 'trace-mercury':
      sliders(['温度',4,4.4,.005,4.4,'K'],['检测限',0,2,1,0,'',i=>['1%','0.1%','0.01%'][i]]);
      model=(t,i)=>{
        const limit=10**(-i-2),r=x=>Math.min(1,Math.max(0,(x-4.19)/.02)),X=x=>55+700*(x-4),Y=v=>55-34*Math.log10(Math.max(v,.00001));
        const read=v=>v<limit?'低于检测限':num(v*100,3)+'%';
        let g=text(190,23,'相对电阻 · 对数刻度');
        [1,.01,.0001].forEach(v=>g+=text(32,Y(v)+5,v*100+'%')+line(65,Y(v),350,Y(v),gray,0.5));
        g+='<path d="M65 '+Y(limit)+'H350" stroke="white" stroke-dasharray="5 5"/>'+line(X(t),42,X(t),225);
        for(const [f,c] of [[x=>.005,gold],[r,green]])g+=graph(u=>[X(4+u*.4),Y(f(4+u*.4))],c)+dot(X(t),Y(f(t)),5,c);
        return [g,'汞（绿）'+read(r(t))+'，对照（金）'+read(.005)+'。'+(r(t)<limit&&i===0?'两者都读不出，试着降低检测限。':'低于图示范围的值压在图底。')+' 横轴从 4 到 4.4 K。'];
      };break;
    case 'trace-pulse':
      sliders(['补偿 DM',0,60,1,0,'pc/cm³'],['视线',0,1,1,0,'',i=>i?'电子较多':'电子较少']);
      model=(d,i)=>{
        const delta=(i?48:24)-d,delay=f=>4.149*delta*(1/f**2-1/1.5**2);
        let g=text(190,26,'相对到达时刻 / 毫秒')+line(223,40,223,205);
        [1.5,1.2,1].forEach((f,j)=>{
          const y=82+58*j;
          g+=text(43,y,f+' GHz')+graph(u=>[85+276*u,y-35*Math.exp(-1*(((u-.5)*240-delay(f))/9)**2)],j?green:gold);
        });
        return [g+text(99,228,'−120')+text(223,228,'0')+text(345,228,'120'),'最低频相对最高频偏移 '+num(delay(1),1)+' ms。'+(delta===0?'三峰重合，此时补偿量就是模拟视线的 DM。':delta>0?'低频还在右边，需要再提前。':'低频已经跑到前面，减小补偿。')];
      };break;
    case 'trace-hall':
      sliders(['填充因子 ν',1,4,.05,2,''],['电流',1,10,1,2,'μA']);
      model=(v,I)=>{
        const K=25.81280746,R=x=>{const n=Math.floor(x),t=Math.max(0,Math.min(1,(x-n-.3)/.4));return K*((1-t)/n+t/(n+1))};
        const X=x=>55+95*(x-1),Y=r=>196-5.8*r;
        let g=text(190,26,'霍尔电阻 / kΩ　·　横轴 ν')+line(X(v),39,X(v),195);
        for(let j=1;j<=4;j++)g+=text(X(j),220,j)+line(58,Y(K/j),345,Y(K/j))+text(28,Y(K/j)+5+(j===4?8:j===3?-2:0),num(K/j,1));
        for(const [f,c] of [[x=>K/x,gold],[R,green]])g+=graph(u=>[X(1+u*3),Y(f(1+u*3))],c)+dot(X(v),Y(f(v)),5,c);
        return [g,'经典（金）'+num(K/v,3)+' kΩ，量子示意（绿）'+num(R(v),3)+' kΩ。相应横向电压分别为 '+num(I*K/v,2)+' 和 '+num(I*R(v),2)+' mV。'];
      };break;
    case 'life-gps':
      sliders(['离地高度',200,36000,1,20200,'km'],['累计时间',1,24,1,24,'小时']);
      model=(h,t)=>{
        const R=6371000,r=R+h*1000,A=3.986004418e14*t*3600e6/299792458**2;
        const terms=[A*(1/R-1/r),-A/(2*r)];
        const dt=terms[0]+terms[1];
        let g=text(190,25,'相对地表的钟差 / 微秒')+line(161,40,161,186);
        [...terms,dt].forEach((v,i)=>{
          const y=65+49*i,x=161+2.44*v,c=v<0?gold:green;
          g+=text(41,y+5,['引力','运动','合计'][i])+line(161,y,x,y,c,12)+dot(x,y,3,c)+text(335,y+5,(v>0?'+':'')+num(v,3),c);
        });
        return [g+text(161,201,'0')+text(190,225,'慢 ←　　　　　　→ 快'),'卫星钟'+(Math.abs(dt)<1e-7?'与地表钟同速':dt>0?'走得更快':'走得更慢')+'。若不修正，钟差对应光程 '+num(Math.abs(dt)*299.792458,1)+' 米。这个模型的抵消高度是地球半径的一半，约 3186 km。'];
      };break;
    case 'life-magnet':
      sliders(['两磁铁中心距',1,3,.05,1,'倍'],['相对磁极',0,1,1,0,'',v=>v?'异极相吸':'同极相斥']);
      model=(r,flip)=>{
        const F=1/r**4;
        let g=text(190,26,flip?'异极相对 · 吸引':'同极相对 · 排斥');
        for(const s of [-1,1]){
          const x=190+s*48*r,dir=s*(flip?-1:1);
          for(const k of [-1,1]){
            const north=s===-1?k===1:(flip?k===1:k===-1);
            g+=line(x+14*k-14,86,x+14*k+14,86,north?'#aa4938':'#366b98',30)+text(x+14*k,91,north?'N':'S');
          }
          const tip=x+dir*(9+30*F);
          g+=line(x,129,tip,129,gold,3)+line(tip-6*dir,123,tip,129,gold,2)+line(tip-6*dir,135,tip,129,gold,2);
        }
        g+=line(24,176,356,176,gray,8)+line(24,176,24+332*F,176,green,8);
        return [g+text(190,212,'相对力的大小　'+num(100*F,2)+'%',green),'箭头标方向，横条按力的大小绘制。中心距为原来的 '+num(r)+' 倍，力的大小为原来的 1/'+num(r**4,2)+'。磁极固定，忽略转动。'];
      };break;
    case 'life-window':
      sliders(['室内亮度 / 室外亮度',-2,2,.05,1,'',v=>num(10**v,3)+' 倍'],['窗面材质',0,1,1,0,'',v=>v?'抛光金属':'普通玻璃']);
      model=(x,metal)=>{
        const R=metal ? .90 : 2*.04/1.04,T=metal?0:1-R;
        const inside=10**x*R,q=inside/(inside+T);
        let g=text(190,25,'眼睛收到的光 · 按来源分配');
        g+=line(190,42,190,152,metal?gray:green,7)+text(65,60,'室内',gold)+text(307,60,'室外',green);
        g+=line(49,80,190,110,gold,2)+line(190,110,49,140,gold,2)+dot(49,80,6,gold)+ring(49,140,7,'white');
        if(!metal)g+=line(331,80,49,140,green,2);
        g+=dot(331,80,6,green)+line(25,180,355,180,green,16)+line(25,180,25+330*q,180,gold,16);
        return [g+text(95,216,'倒影 '+num(q*100,1)+'%',gold)+text(287,216,'街景 '+num((1-q)*100,1)+'%',green),
          '整块材料反射 '+num(R*100,2)+'%，透射 '+num(T*100,2)+'%。'+(metal?'剩余约 10% 被吸收。图中 100% 来自倒影，不代表金属反射了全部入射光。':'室内约为室外 12 倍亮时，倒影和街景对眼睛的贡献相等。试着挡住室内光。')];
      };break;
    case 'life-chip':
      sliders(['等效氧化层厚度 EOT',.6,2,.1,1,'nm'],['候选材料 κ',3.9,25,.1,19.5,'']);
      model=(e,k)=>{
        const t=e*k/3.9;
        let g=text(190,25,'相同面积 · 相同栅电容');
        [e,t].forEach((v,i)=>{
          const x=98+i*184,y=172-6.9*v;
          g+=text(x,52,i?'候选介质':'SiO₂ 基准')+line(x-64,185,x+64,185,'#507574',26);
          g+=line(x,y,x,172,i?gold:green,112)+line(x-56,y-10,x+56,y-10,'#a6bac3',20)+text(x,y-5,'栅极','#142e31')+text(x,190,'沟道');
          g+=text(x,221,num(v,3)+' nm',i?gold:green);
        });
        return [g,'单位面积电容约 '+num(34.53/e,2)+' fF/μm²。候选层能做到基准厚度的 '+num(k/3.9,2)+' 倍。两边电容相同，不意味着漏电相同。'];
      };break;
    case 'life-sun':
      sliders(['可聚变氢占总质量',1,20,1,10,'%'],['平均光度',.5,3,.1,1,'倍太阳光度']);
      model=(f,L)=>{
        const M=1.989e30,w=3.828e26*L*31557600;
        const t=[6.6743e-11*M*M/6.957e8/w,.007*f/100*M*299792458**2/w];
        let g=text(190,25,'按同一光度估算 · 对数时间轴');
        for(let j=6;j<=11;j++){
          const x=35+(j-6)*62;g+=line(x,42,x,184)+text(x,206,['百万','千万','亿','十亿','百亿','千亿'][j-6]);
        }
        t.forEach((v,i)=>{
          const y=91+75*i,c=i?gold:green,x=35+(Math.log10(v)-6)*62;
          g+=line(35,y,x,y,c,8)+dot(x,y,6,c)+text(190,y-20,(i?'氢聚变　':'引力收缩　')+num(v/1e8,2)+' 亿年',c);
        });
        return [g+text(190,229,'年'),'在这些假设下，氢聚变能维持的时间约为引力收缩的 '+num(t[1]/t[0],1)+' 倍。平均光度改变时，两段时长一起改变，比值不变。'];
      };break;
    case 'life-wall':
      sliders(['电子数',1,8,1,3,'颗'],['盒宽',.5,2,.1,1,'nm']);
      model=(N,L)=>{
        const base=.37603/L**2;
        let g=text(190,24,'每层两个自旋位置 · 能级按序排列');
        let total=0;
        for(let n=1;n<=4;n++){
          const y=205-41*n+22,e=n*n*base;
          g+=text(45,y+4,'n = '+n)+line(85,y,246,y)+text(309,y+4,num(e,3)+' eV');
          for(let j=0;j<2;j++){
            const x=135+60*j,filled=2*n-2+j<N;
            g+=ring(x,y,15,filled?green:gray);
            if(filled){total+=e;g+=dot(x,y,14,green)+text(x,y+5,j?'↓':'↑','#123538')}
          }
        }
        return [g+text(190,226,'总动能 '+num(total,4)+' eV',gold),'最高占据能级 n = '+Math.ceil(N/2)+'。'+(N===8?'四层已满。':'再加入一颗电子，最低需要占据第 '+(Math.floor(N/2)+1)+' 层。')+' 图中能级间隔为排版示意，实际能量按 n²/L² 变化。'];
      };break;
    case 'force':
      sliders(['推力',1,10,1,6,'N'],['质量',2,10,1,4,'kg'],['经过时间',0,5,.01,0,'秒']);animate();
      model=(F,m,t)=>{
        const a=F/m,s=u=>u<=2?a*u*u/2:2*a*(u-1),v=a*Math.min(2,t),x=u=>25+8*s(u);
        let g=text(190,28,t<2?'持续推车':'已松手 · 忽略摩擦')+line(12,140,370,140);
        for(let i=0;i<=5;i++)if(i<=t)g+=dot(x(i),82,4,green);
        g+=line(x(t)-14,115,x(t)+14,115,gold,19)+dot(x(t)-9,132,6,green)+dot(x(t)+9,132,6,green);
        for(let i=0;i<=40;i+=10)g+=line(25+i*8,140,25+i*8,150)+text(25+i*8,169,i+' m');
        return [g+text(190,203,'速度 '+num(v)+' m/s　 ·　 位移 '+num(s(t))+' m',gold),'每秒留下一个绿点。前两秒加速度为 '+num(a)+' m/s²，松手后的速度保持在 '+num(2*a)+' m/s。'];
      };break;
    case 'gravity':
      sliders(['外圈半径',1,4,.1,2,'AU'],['经过时间',0,8,.01,0,'年']);animate();
      model=(r,t)=>{
        const T=r**1.5;
        let g=dot(190,117,6,gold);
        for(const R of [r,1]){
          const a=2*pi*t/R**1.5;
          g+=ring(190,117,22*R,gray)+dot(190+22*R*Math.cos(a),117-22*R*Math.sin(a),R===1?4:6,R===1?'white':green);
        }
        return [g+text(190,225,'外圈周期 '+num(T)+' 年　 ·　 '+num(360/T,1)+'° / 年',green),'只计太阳的引力，以地球公转周期为 1 年。外圈速度是内圈的 '+num(1/Math.sqrt(r),3)+' 倍。两者的半径相同时，轨道重合。'];
      };break;
    case 'heat':
      sliders(['细纹阶数',3,7,2,5,'阶'],['无量纲时间 αt/L²',0,.03,.0001,.003,'']);animate();
      model=(n,t)=>{
        const decay=k=>Math.exp(-pi*pi*k*k*t);
        const curve=u=>x=>[20+340*x,183-100*Math.sin(pi*x)*Math.exp(-pi*pi*u)-40*Math.sin(n*pi*x)*Math.exp(-pi*pi*n*n*u)];
        return [text(190,24,'相对端点的温差')+line(20,183,360,183)+graph(curve(0),gold,'5 4')+graph(curve(t),green)+text(190,217,'棒的左端　　　　　　　　　右端'),'主波保留 '+num(100*decay(1),1)+'%，细纹保留 '+num(100*decay(n),5)+'%。横轴是位置，纵轴是相对端点的温差。'];
      };break;
    case 'maxwell':
      sliders(['传播方向',0,1,1,1,'',v=>v?'向右 →':'← 向左'],['画面内的波长数',1,4,1,2,'个'],['时间',0,2,.005,0,'周期']);animate();
      model=(d,n,t)=>{
        const sign=d?1:-1,w=x=>Math.cos(2*pi*(n*x-sign*t));
        let g='';
        for(const [y,c,f,name] of [[68,gold,1,'电场 Eᵧ'],[179,green,sign,'磁场 cBz']]){
          g+=text(190,y-43,name,c)+line(15,y,365,y)+graph(x=>[15+x*350,y-f*33*w(x)],c)+dot(190,y-f*33*w(.5),4,'white');
        }
        return [g,'真空平面波沿 x 轴运动。电场沿 y 轴，磁场沿 z 轴。固定在时间零点翻转方向，E 不变，B 反向，能流 E × B 随之反向。图中时间以各自周期为单位。'];
      };break;
    case 'entropy':
      sliders(['粒子总数',8,40,2,20,'颗'],['左侧所占比例',0,100,1,50,'%']);
      model=(N,p)=>{
        const n=Math.round(N*p/100),c=[1];
        for(let i=1;i<=N;i++)c.push(Math.round(c[i-1]*(N+1-i)/i));
        const w=342/(N+1);
        let g=text(190,23,'左边 '+n+' 颗　 ·　 右边 '+(N-n)+' 颗');
        c.forEach((v,i)=>{const x=19+(i+.5)*w;g+=line(x,183,x,183-Math.max(1,138*v/c[N/2]),i===n?gold:green,w*.79)});
        g+=text(29,204,'0')+text(190,204,N/2)+text(350,204,N)+text(190,227,'左侧粒子数');
        return [g,'最接近该比例的是 '+n+' 颗。共 '+c[n].toLocaleString('zh-CN')+' 种分法，概率 '+(c[n]*100/2**N).toPrecision(4)+'%，S/kB = '+num(Math.log(c[n]),3)+'。柱高按峰值归一，极小值保留一像素。'];
      };break;
    case 'energy':
      sliders(['最初存入',1,100,1,10,'kWh'],['已逸出比例',0,100,1,20,'%']);
      model=(k,p)=>{
        const left=k*(1-p/100),mass=left*3.6e6/299792458**2*1e12;
        let g=text(190,32,'最初储能 '+k+' kWh')+'<rect x="27" y="65" width="326" height="74" rx="6" fill="none" stroke="#a7c9bd" stroke-width="2"/>';
        g+=line(36,102,36+308*(1-p/100),102,green,55)+text(190,175,'盒内还保留 '+num(left)+' kWh')+text(190,211,'质量增加 '+num(mass,3)+' 纳克',gold);
        return [g,'横条按最初存入的能量归一。盒内电池即使全放电，只要热没有逸出，整盒的静质量就不变。忽略物质交换和整体反冲。'];
      };break;
    case 'gravity-field':
      sliders(['透镜质量',.25,4,.25,1,'倍'],['光源偏角 β',-2,2,.05,1,'']);
      model=(m,b)=>{
        const d=Math.sqrt(b*b+4*m),a=(b+d)/2,z=(b-d)/2,X=v=>190+49*v;
        let g=text(190,23,'爱因斯坦角半径 '+num(Math.sqrt(m),3))+line(14,119,366,119)+dot(190,119,8,'#040d13')+ring(X(b),119,11,green);
        if(b===0)g+=ring(190,119,49*Math.sqrt(m),gold);
        else g+=dot(X(a),119,5,gold)+dot(X(z),119,5,gold);
        return [g+text(190,228,b===0?'完全对齐 · 爱因斯坦环':'两像位置 '+num(z,3)+' 和 '+num(a,3),gold),'距离固定，角度以基准质量的爱因斯坦角为单位。质量变为四倍，环半径变为两倍。点的大小仅作标记，不代表亮度。'];
      };break;
    case 'schrodinger':
      sliders(['盒宽 L',.5,2,.1,1,'nm'],['量子数 n',1,5,1,2,'']);
      model=(L,n)=>{
        const width=160*L,X=x=>190+width*(x-.5),wave=x=>Math.sin(n*pi*x);
        let g=line(X(0),16,X(0),207)+line(X(1),16,X(1),207)+line(X(0),69,X(1),69)+line(X(0),190,X(1),190);
        g+=graph(x=>[X(x),69-33*wave(x)],gold)+graph(x=>[X(x),190-50*wave(x)**2],green);
        return [g+text(190,24,'波函数 · 固定时刻',gold)+text(190,126,'概率密度',green)+text(190,228,'能量 '+num(.37603*(n/L)**2,4)+' eV'),'两幅图各按峰值缩放。盒内有 '+(n-1)+' 个节点。波函数可以为负，概率密度总是非负。基态的能量也不为零。'];
      };break;
    case 'dirac':
      sliders(['动量 p / (mc)',-3,3,.05,1,'']);
      model=x=>{
        const E=u=>Math.sqrt(1+u*u),X=u=>190+54*u,Y=e=>118-27*e;
        let g=line(18,118,362,118)+line(190,16,190,218);
        for(const [f,c,d] of [[E,gold,''],[p=>-E(p),green,''],[p=>1+p*p/2,'white','4 4']]){
          g+=graph(u=>[X(6*u-3),Y(f(6*u-3))],c,d);
          if(Y(f(x))>0)g+=dot(X(x),Y(f(x)),4,c);
        }
        return [g+text(190,232,'横轴 p / (mc)　 ·　纵轴 E / (mc²)'),'正能支 '+num(E(x),4)+'，负能支 −'+num(E(x),4)+'，经典近似 '+num(1+x*x/2,4)+'。虚线超出画框时仍可比较数值。'];
      };break;
    case 'standard':
      sliders(['选择粒子',0,2,1,1,'',i=>['电子','μ 子','τ 子'][i]],['真空值 v',123,492,1,246,'GeV']);
      model=(i,v)=>{
        const masses=[.510999,105.658,1776.86],names=['电子','μ 子','τ 子'];
        let g=text(190,26,'质量 / MeV　 ·　 对数刻度');
        for(let j=-1;j<=4;j++)g+=line(78+53*(j+1),46,78+53*(j+1),193)+text(78+53*(j+1),216,['0.1','1','10','100','10³','10⁴'][j+1]);
        masses.forEach((m,j)=>{
          const x=78+53*(1+Math.log10(m*v/246)),y=72+j*46,c=j===i?gold:green;
          g+=text(37,y+5,names[j],c)+line(78,y,x,y,c,4)+dot(x,y,6,c);
        });
        return [g,names[i]+'的 y ≈ '+(masses[i]*Math.sqrt(2)/246000).toExponential(3)+'，质量约 '+num(masses[i]*v/246,4)+' MeV。用已知质量反算 y，再作假想变化。三种质量之间的比值不变。'];
      };break;
  }
  root.querySelector('.reset32').onclick=()=>{pause();params.forEach(s=>s.value=s.defaultValue);draw()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();draw()}});
  window.addEventListener('pagehide',pause);
  draw();
})();

(()=>{
 const votes=[...document.querySelectorAll('.vote36')];
 if(!votes.length)return;
 const key='physics.rethink.v1.'+document.querySelector('[data-equation]').dataset.equation;
 const evidence=document.querySelector('.evidence36'),review=document.querySelector('.review36');
 const inputs=[...document.querySelectorAll('.inputs31 input')];
 const pick=[-1,-1],buttons=votes.map(v=>[...v.querySelectorAll('button')]);
 try{
  const data=JSON.parse(localStorage.getItem(key));
  if(data){
   pick.forEach((_,i)=>{if([0,1,2].includes(data.pick[i]))pick[i]=data.pick[i]});
   inputs.forEach((s,i)=>{if(Number.isFinite(data.values[i]))s.value=data.values[i]});
   evidence.open=!!data.open;
   inputs[0].dispatchEvent(new Event('input'));
  }
 }catch{}
 function save(){
  try{localStorage.setItem(key,JSON.stringify({pick,open:evidence.open,values:inputs.map(s=>+s.value)}))}catch{}
 }
 function paint(){
  buttons.forEach((row,i)=>row.forEach((b,j)=>b.setAttribute('aria-pressed',pick[i]===j)));
  votes[1].hidden=!evidence.open&&pick[1]<0;
  review.hidden=pick[1]<0;
  review.firstElementChild.textContent=pick[1]<0?'':(pick[0]<0?'未记初判':'初判「'+buttons[0][pick[0]].textContent+'」')+'　→　复判「'+buttons[1][pick[1]].textContent+'」';
 }
 buttons.forEach((row,i)=>row.forEach((b,j)=>b.onclick=()=>{
  pick[i]=j;
  if(!i)pick[1]=-1;
  paint();save();
 }));
 evidence.ontoggle=()=>{paint();save()};
 document.querySelector('.inputs31').addEventListener('input',save);
 const reset=document.querySelector('.reset32');
 reset.addEventListener('click',save);
 document.querySelector('.again36').onclick=()=>{
  pick.fill(-1);evidence.open=false;reset.click();paint();save();buttons[0][0].focus();
 };
 paint();
})();
