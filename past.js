(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    fire:[['反应进度',0,100,5,75,'%']],
    heat:[['累计输入功',0,8368,209.2,4184,' J']],
    wind:[['假想风速',0,60,1,30,' km/s']],
    venus:[['本轮相位',0,360,1,45,'°']],
    knot:[],
    sky:[['黑体温度',2.5,3,.001,2.85,' K']],
    chaos:[['初值差异为 10 的负几次方',3,12,1,6,''],['迭代步数',5,60,1,30,' 步']]
  }[key];
  const names={
    fire:['只称固体','只称气体','整瓶称重'],wind:['臂长不变','纵向收缩'],
    venus:['传统内侧本轮','金星绕太阳'],knot:['三个同向交叉','增加一对反向交叉','翻转中间交叉'],
    sky:['频谱','残差与误差棒']
  }[key]||[];
  const gold='#ffd08b',green='#8adad0',white='#fff9ed',bg='#123538';
  const text=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const line=(x,y,u,v,c=green,w=1.6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(pts,c,w=2)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  // NASA LAMBDA firas_monopole_spec_v1.txt columns 1–4 (cm^-1, MJy/sr, kJy/sr, kJy/sr)
  const firas=[[2.27,200.723,5,14],[2.72,249.508,9,19],[3.18,293.024,15,25],[3.63,327.77,4,23],[4.08,354.081,19,22],[4.54,372.079,-30,21],[4.99,381.493,-30,18],[5.45,383.478,-10,18],[5.9,378.901,32,16],[6.35,368.833,4,14],[6.81,354.063,-2,13],[7.26,336.278,13,12],[7.71,316.076,-22,11],[8.17,293.924,8,10],[8.62,271.432,8,11],[9.08,248.239,-21,12],[9.53,225.94,9,14],[9.98,204.327,12,16],[10.44,183.262,11,18],[10.89,163.83,-29,22],[11.34,145.75,-46,22],[11.8,128.835,58,23],[12.25,113.568,6,23],[12.71,99.451,-6,23],[13.16,87.036,6,22],[13.61,75.876,-17,21],[14.07,65.766,6,20],[14.52,57.008,26,19],[14.97,49.223,-12,19],[15.43,42.267,-19,19],[15.88,36.352,8,21],[16.34,31.062,7,23],[16.79,26.58,14,26],[17.24,22.644,-33,28],[17.7,19.255,6,30],[18.15,16.391,26,32],[18.61,13.811,-26,33],[19.06,11.716,-6,35],[19.51,9.921,8,41],[19.97,8.364,26,55],[20.42,7.087,57,88],[20.87,5.801,-116,155],[21.33,4.523,-432,282]];
  function planck(ghz,T){
    const h=6.62607015e-34,c=299792458,k=1.380649e-23,f=ghz*1e9;
    return 2*h*f**3/(c*c*Math.expm1(h*f/(k*T)))*1e20;
  }
  panel.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...panel.querySelectorAll('input')];
  let mode=0;
  const row=document.createElement('div');
  const buttons=names.map((name,i)=>{
    const el=document.createElement('button');el.textContent=name;
    el.onclick=()=>{mode=i;draw()};row.append(el);return el;
  });
  if(buttons.length)panel.prepend(row);
  if(key==='sky'){
    const fine=document.createElement('div');
    for(const [title,delta] of [['−0.001 K',-1],['2.725 K',0],['+0.001 K',1]]){
      const btn=document.createElement('button');btn.textContent=title;
      btn.onclick=()=>{sliders[0].value=delta?(+sliders[0].value+delta/1000).toFixed(3):2.725;draw()};
      fine.append(btn);
    }
    panel.append(fine);
  }
  function draw(){
    const [a,b]=sliders.map((el,i)=>{
      panel.querySelectorAll('b')[i].textContent=el.value+params[i][5];
      return +el.value;
    });
    buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===mode));
    let g='',msg='';
    if(key==='fire'){
      [-a/100,a/100].forEach((d,i)=>{
        const solid=mode===1?0:10+d,gas=mode===0?0:5-d,y=36+79*i;
        g+=text(16,y,(i?'吸收氧气':'燃素逸出')+'　'+(solid+gas).toFixed(2)+' 克')+
          bar(16,y+13,solid*20,21,gold)+bar(16+solid*20,y+13,gas*20,21,green);
      });
      g+=text(16,194,'固体',gold)+text(100,194,'气体',green)+text(206,194,'满条 15 克');
      msg=mode===2?'整瓶都是 15 克。仅凭总重无法区分这两种流向。':
        '两种预测相差 '+(a*.02).toFixed(2)+' 克。再把固体和气体一起称，差别还在吗？';
    }else if(key==='heat'){
      const delta=a/4184;
      g=text(16,26,'两杯混合后均为 40 ℃');
      [0,delta].forEach((d,i)=>{
        const y=66+i*66;
        g+=text(16,y,(i?'能量转换':'只允许热质转移')+'　'+(40+d).toFixed(2)+' ℃')+
          line(18,y+20,318,y+20,'#557879',8)+line(18,y+20,18+150*d,y+20,gold,8)+dot(18+150*d,y+20,6,green);
      });
      g+=text(14,195,'+0 ℃')+text(145,195,'+1 ℃')+text(279,195,'+2 ℃');
      msg='若功全部转为水的内能，温升为 '+delta.toFixed(2)+' ℃。上行只模拟比热不变且无热质进入或释放的情形。';
    }else if(key==='wind'){
      const beta2=(a/299792.458)**2,s=Math.sqrt(1-beta2);
      // Rationalized difference of the two round-trip times, doubled on rotation.
      const n=mode?0:4*11/550e-9*beta2/((1-beta2)*(1+s));
      [0,n].forEach((shift,i)=>{
        const y=36+i*85;
        g+=text(16,y-10,i?'旋转后':'旋转前');
        for(let j=0;j<300;j++){
          const t=.5+.5*Math.cos(2*Math.PI*((j-150)/50-shift));
          g+=`<rect x="${20+j}" y="${y}" width="1" height="48" fill="${gold}" fill-opacity="${t}" shape-rendering="crispEdges"/>`;
        }
      });
      g+=line(170,33,170,173,green)+text(16,199,'位移　'+n.toFixed(3)+' 条');
      msg=mode?'纵向收缩抵消了时间差。这次测量还无法区分这种补偿与相对论的预言。':'位移约 '+n.toFixed(3)+' 条。若跨过一整条，只比较首尾照片可能漏计一周期。';
    }else if(key==='venus'){
      const t=a*Math.PI/180,c=mode?1:.5,r=.72*c;
      const x=c+r*Math.cos(t),y=r*Math.sin(t),d=Math.hypot(x,y),sun=Math.hypot(1-x,y);
      const cosPhase=Math.max(-1,Math.min(1,(d*d-x)/(d*sun))),lit=(1+cosPhase)/2;
      const elong=Math.abs(Math.atan2(y,x)*180/Math.PI);
      const X=20+112*x,Y=106-112*y;
      g+=`<circle cx="${20+112*c}" cy="106" r="${r*112}" stroke="#66948f" fill="none"/>`
        +line(20,106,X,Y)+line(132,106,X,Y,gold)+dot(20,106,6,green)+dot(132,106,10,gold)+dot(X,Y,4,white)
        +text(6,130,'地球')+text(116,134,'太阳')+text(219,38,'所见亮面');
      const R=37;
      g+=dot(261,99,R,'#385459');
      const limb=seq(81,i=>Math.PI*(i/80-.5));
      const edge=(angle,k)=>[261+R*k*Math.cos(angle),99+R*Math.sin(angle)];
      const pts=limb.map(t=>edge(t,1)).concat(limb.reverse().map(t=>edge(t,-cosPhase)));
      g+=`<polygon points="${pts.join(' ')}" fill="${white}"/>`;
      g+=text(232,166,(lit*100).toFixed(1)+'%')+text(16,207,'离角 '+elong.toFixed(1)+'°');
      msg='亮面 '+(lit*100).toFixed(1)+'%，日地距离取 1 时，金星离地 '+d.toFixed(2)+'。右图统一大小，只比较亮面比例。';
    }else if(key==='knot'){
      const crossings=[[1,1,1],[1,1,1,1,-1],[1,-1,1]][mode];
      const dy=160/crossings.length;
      [1,-1].forEach(s=>{
        const x=114+s*33,xx=x+s*83;
        g+=`<path d="M${x} 27 C${xx} 0 ${xx} 214 ${x} 187" stroke="${green}" stroke-width="5" fill="none"/>`;
      });
      crossings.forEach((s,i)=>{
        const y=27+i*dy;
        g+=line(114+33*s,y,114-33*s,y+dy,green,5)+line(114-33*s,y,114+33*s,y+dy,bg,12)+line(114-33*s,y,114+33*s,y+dy,gold,5)+text(223,y+dy/2+5,s>0?'正交叉':'反交叉');
      });
      msg='抵消相反的交叉后，'+(mode===2?'只剩一个交叉，闭合后是无结。':'留下三个同向交叉，闭合后仍是三叶结。');
    }else if(key==='sky'){
      const data=firas.map(([wave,value,res,sigma])=>{
        const f=wave*29.9792458;
        return [f,value,res+1000*(planck(f,2.725)-planck(f,a)),sigma];
      });
      const bound=Math.ceil(Math.max(...data.map(([,v,r,s])=>Math.abs(r)+s)));
      const X=f=>40+f*.43,Y=v=>mode?106-70*v/bound:177-v*.27;
      g+=text(10,20,mode?'观测减模型　±'+bound+' kJy/sr':'频谱亮度　MJy/sr')+line(40,34,40,177,white,1)+line(40,Y(0),320,Y(0),white,1);
      if(!mode){
        g+=path(seq(161,i=>[X(4*i),Y(planck(4*i,a))]),gold);
        for(let v of [0,250,500])g+=text(6,Y(v)+4,v);
      }else g+=text(13,111,'0');
      data.forEach(([f,v,r,s])=>{
        if(mode)g+=line(X(f),Y(r-s),X(f),Y(r+s),gold,1);
        g+=dot(X(f),Y(mode?r:v),2.35,green);
      });
      for(let f of [0,200,400,600])g+=text(X(f)-6,199,f);
      g+=text(245,199,'GHz');
      msg='43 个频点。'+(mode?'绿色为观测减模型，金色为 ±1σ。最大绝对残差约 '+Math.round(Math.max(...data.map(d=>Math.abs(d[2]))))+' kJy/sr。':'绿色为公开表的频谱值。试把温度调到 2.725 K，再看残差。');
    }else{
      const series=[.217,.217+10**(-a)].map(x=>seq(b+1,i=>i?(x=4*x*(1-x)):x));
      const X=i=>25+289*i/b,Y=v=>176-135*v;
      const first=series[0].findIndex((v,i)=>Math.abs(v-series[1][i])>.1);
      g=text(15,23,'初始差　10⁻'+String(a).split('').map(n=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[n]).join(''))+line(25,176,314,176,white,1)+text(6,48,'1')+text(6,177,'0');
      series.forEach((s,i)=>g+=path(s.map((v,j)=>[X(j),Y(v)]),i?green:gold,i?1.6:3.4));
      if(first>=0)g+=line(X(first),36,X(first),176,white,1);
      g+=text(15,203,'起点')+text(249,203,'第 '+b+' 步');
      msg=first<0?'到第 '+b+' 步，两条轨迹的差还没有超过 0.1。':'第 '+first+' 步，两条轨迹第一次相差超过 0.1（白线）。';
    }
    graph.innerHTML=g;out.textContent=msg;
  }
  panel.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{
    mode=0;sliders.forEach((el,i)=>el.value=params[i][4]);draw();
  };
  draw();
})();
