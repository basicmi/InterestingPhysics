(() => {
  const lab = document.querySelector('[data-observe]');
  const form = lab.querySelector('form');
  const svg = lab.querySelector('svg');
  const status = lab.querySelector('[role=status]');
  const value = key => form.elements[key].value;
  const num = key => Number(value(key));
  const text = (x,y,t,anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const line = (x,y,X,Y,color='#93a49a') => `<line x1="${x}" x2="${X}" y1="${y}" y2="${Y}" stroke="${color}"/>`;
  function plot(points,settings) {
    const {xmin,xmax,ymin,ymax,xlabel,ylabel,join,selected}=settings;
    const X=x=>44+290*(x-xmin)/(xmax-xmin), Y=y=>159-123*(y-ymin)/(ymax-ymin);
    let out=text(10,18,ylabel,'start')+text(190,202,xlabel);
    for(const frac of [0,.5,1]){
      const x=xmin+frac*(xmax-xmin),y=ymin+frac*(ymax-ymin);
      out+=line(44,Y(y),334,Y(y))+text(39,Y(y)+4,+y.toFixed(2),'end')+text(X(x),179,+x.toFixed(2));
    }
    if(join)out+='<polyline fill="none" stroke="#477d72" stroke-width="1.5" points="'+points.map(([x,y])=>X(x)+','+Y(y)).join(' ')+'"/>';
    points.forEach(([x,y,err],i)=>{
      if(err)out+=line(X(x),Y(y-err),X(x),Y(y+err),'#556e65');
      out+=`<circle cx="${X(x)}" cy="${Y(y)}" r="${i===selected?4.5:2.6}" fill="${i===selected?'#a34e2c':'#286858'}"/>`;
    });
    svg.innerHTML=out;
  }
  function brown(){
    let seed=20261211;
    function uniform(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed+.5)/4294967296;}
    const lag=num('lag'),count=num('count'),points=[[0,0]];
    let squares=0,length=0;
    for(let i=0;i<count;i++){
      let x=0;
      for(let t=1;t<=64;t++){
        x+=Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform());
        if(t===lag)squares+=x*x;
        if(i===0 && t%lag===0){length+=Math.abs(x-points.at(-1)[1]);points.push([t,x]);}
      }
    }
    plot(points,{xmin:0,xmax:64,ymin:-16,ymax:16,xlabel:'时间 / s',ylabel:'第一粒的位置 / μm',join:true});
    status.textContent=`折线路程 ${length.toFixed(2)} μm · 样本均方位移 ${(squares/count).toFixed(2)} μm² · 理论 2DΔt = ${lag} μm²。`;
  }
  function photoelectric(){
    const f=num('freq'),power=num('power'),h=.004135667696,threshold=2.2/h;
    const voltage=f*h-2.2;
    const points=[[threshold,0],[550,h*550-2.2],[650,h*650-2.2],[750,h*750-2.2],[850,h*850-2.2]];
    plot(points,{xmin:450,xmax:850,ymin:0,ymax:1.4,xlabel:'光频率 / THz',ylabel:'遏止电压 / V',join:true,selected:points.findIndex(p=>p[0]===f)});
    status.textContent=voltage<=0?'低于发射阈值。饱和电流 0 nA；没有光电子可供测量遏止电压。':`饱和电流 ${(10*power/(h*f)).toFixed(2)} nA · 遏止电压 ${voltage.toFixed(2)} V。`;
  }
  function cepheids(){
    const period=parseFloat(value('period')),fold=Number.isFinite(period);
    const points=svVul.map(([d,m])=>[fold?((d-11.6)/period)%1:d-11.6,m]);
    plot(points,{xmin:0,xmax:fold?1:860,ymin:8,ymax:6.6,xlabel:fold?'周期相位':'自首夜起 / 天',ylabel:'视星等 · 上方较亮'});
    status.textContent=fold?`候选周期 ${period} 天。第二次观测发生在首夜之后 12 天，落在相位 ${(12/period).toFixed(3)}。32 个点保留原来的亮度。`:'32 次观测跨越 856.9 天；空档表示没有记录。';
  }
  function afterglow(){
    const residual=value('mode')==='残差与误差棒',i=num('channel')-1;
    plot(firasRows.map(([k,b,r,e])=>[k,residual?r:b,residual?e:0]),{xmin:2,xmax:22,ymin:residual?-800:0,ymax:residual?800:400,xlabel:'波数 / cm⁻¹',ylabel:residual?'残差 / kJy·sr⁻¹':'总强度 / MJy·sr⁻¹',selected:i});
    const [k,b,r,e]=firasRows[i];
    status.textContent=`第 ${i+1} 点 · ${k} cm⁻¹ · ${residual?'残差 '+r+' ± '+e+' kJy/sr（'+(r/e).toFixed(2)+'σ）':'总强度 '+b+' MJy/sr'}。`;
  }
  const draw={brown,photoelectric,cepheids,afterglow}[lab.dataset.observe];
  form.addEventListener('change',draw);
  form.addEventListener('reset',ev=>{ev.preventDefault();for(const select of form.querySelectorAll('select'))select.selectedIndex=0;draw();});
  draw();
})();
