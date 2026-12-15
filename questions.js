(()=>{
  const app=document.querySelector('.lab31'),plot=app.querySelector('.plot31'),controls=app.querySelector('.inputs31'),answer=app.querySelector('.answer31');
  const mint='#95e0c8',gold='#ffca83',gray='#58797c';
  const text=(x,y,t,c='white',anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
  const line=(x,y,a,b,c=gray,w=1)=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" fill="${c}" r="4"/>`;
  function render(title,items,msg){
    plot.innerHTML='<svg viewBox="0 0 380 236" role="img" aria-label="'+title+'">'+items+'</svg>';
    answer.textContent=msg;
  }
  function options(labels,onpick){
    const row=document.createElement('div');controls.append(row);
    const buttons=labels.map((s,i)=>{
      const el=document.createElement('button');el.type='button';el.textContent=s;
      row.append(el);el.onclick=()=>onpick(i);return el;
    });
    return active=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',active===i));
  }
  function slider(title,min,max,change){
    const el=document.createElement('label');el.innerHTML=title+'<input type="range" min="'+min+'" max="'+max+'">';
    controls.append(el);el.lastChild.oninput=e=>change(+e.target.value);return el.lastChild;
  }
  function orbit(){
    // Circumradius divided by inradius. Dual polyhedra have equal ratios.
    const dual=Math.sqrt(15-6*Math.sqrt(5));
    const solids=['正八面体','正二十面体','正十二面体','正四面体','正方体'];
    const radii=[.3871,.7233,1,1.5237,5.2028,9.5388];
    const ratios=[Math.sqrt(3),dual,dual,3,Math.sqrt(3)];
    const names=['水星与金星','金星与地球','地球与火星','火星与木星','木星与土星'];
    let i=4,visible=false;
    const choose=options(names,j=>{i=j;visible=false;draw()});
    const check=options(['只看几何预言','揭开观测值'],j=>{visible=!!j;draw()});
    function draw(){
      choose(i);check(+visible);
      const model=ratios[i],real=radii[i+1]/radii[i],err=100*(model/real-1);
      const ring=(r,c,dash='')=>'<circle cx="107" cy="120" r="'+r+'" stroke="'+c+'" stroke-width="2" stroke-dasharray="'+dash+'" fill="none"/>';
      const scale=85/Math.max(model,visible?real:0);
      let g=ring(scale,gray)+ring(scale*model,gold)+dot(107,120,'white')+line(107,120,107+scale,120);
      if(visible)g+=ring(scale*real,mint,'5 3');
      g+=text(107,22,'内圈半径 = 1')+text(284,52,solids[i])+text(284,91,'几何预言',gold)+text(284,114,model.toFixed(3),gold)+text(284,150,'轨道半长轴比',mint)+text(284,173,visible?real.toFixed(3):'？',mint)+text(190,225,'同心圆截面　·　外圈半径比较');
      render(names[i]+'的半径比',g,visible?'外轨道 '+radii[i+1]+' AU ÷ 内轨道 '+radii[i]+' AU。模型比观测值'+(err>0?'高':'低')+Math.abs(err).toFixed(1)+'%，'+(Math.abs(err)<=10?'在':'超出')+'预设的 10% 误差范围。':'外接球与内切球的半径比由形状决定。若你只允许 10% 的相对误差，这层能通过吗？');
    }
    draw();
  }
  function train(){
    let v=.6,frame=0;
    const frames=options(['站台的钟','列车的钟'],i=>{frame=i;draw()});
    const speed=slider('车速 · 向左为负，向右为正（光速的百分比）',-70,70,x=>{v=x/100;draw()});
    const presets=options(['向左 0.60 c','静止','向右 0.60 c'],i=>{v=(i-1)*.6;draw()});
    function draw(){
      frames(frame);speed.value=Math.round(v*100);presets([-.6,0,.6].indexOf(v));
      const gamma=1/Math.sqrt(1-v*v),x=t=>106+73*t;
      let g=text(190,23,(frame?'列车系':'站台系')+'　 ·　 v = '+v.toFixed(2)+' c')+line(x(0),40,x(0),185);
      for(let t=-1;t<=3;t++)g+=text(x(t),207,t)+line(x(t),181,x(t),189);
      for(const sign of [-1,1]){
        const y=sign<0?77:151,c=sign<0?gold:mint;
        const emit=frame?-sign*gamma*v:0,receive=frame?gamma*(1-sign*v):1/(1+sign*v);
        const fmt=t=>t.toFixed(2);
        g+=line(x(emit),y,x(receive),y,c,3)+dot(x(emit),y,c)+dot(x(receive),y,c);
        g+=text(12,y-16,(sign<0?'左灯':'右灯')+'　发光 '+fmt(emit)+' s　 →　乘客收到 '+fmt(receive)+' s',c,'start');
      }
      g+=line(16,185,363,185)+text(190,229,'时间 / 秒　·　中点相遇时记为零');
      const side=v>0?'右':'左';
      render('两次发光与乘客两次接收的时间轴',g,'站台两灯相距 2 光秒。'+(!v?'车停在中点，两灯同时发光，乘客同时收到。':frame?'列车系里'+side+'灯早发光 '+(2*gamma*Math.abs(v)).toFixed(2)+' 秒。两段光各走 '+gamma.toFixed(2)+' 秒，所以接收也相差同样久。':'站台系里两灯同时发光。乘客朝'+side+'灯运动，先收到它的光。切换到列车的钟，比较两条线段的长度。'));
    }
    draw();
  }
  function chaos(){
    let r=4,digits=6,end=40;
    const regime=options(['稳定 · 2.8','交替 · 3.2','混沌 · 4.0'],i=>{r=[2.8,3.2,4][i];draw()});
    const delta=slider('初值差 · 10 的负几次方',3,10,x=>{digits=x;draw()});
    const steps=slider('推算代数 · 1 至 60',1,60,x=>{end=x;draw()});
    function draw(){
      regime([2.8,3.2,4].indexOf(r));delta.value=digits;steps.value=end;
      let a=.21,b=a+10**(-digits),first=0;
      const x=i=>33+325*i/60,y=q=>186-q*132;
      let g=text(190,25,'初值差 10'+String(-digits).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]||'⁻').join('')+'　 ·　 第 '+end+' 代');
      for(const z of [0,.5,1])g+=line(33,y(z),358,y(z))+text(15,y(z)+5,z);
      for(let i=0;i<=60;i+=10)g+=text(x(i),205,i);
      for(let i=1;i<=end;i++){
        const u=r*a*(1-a),v=r*b*(1-b);
        g+=line(x(i-1),y(a),x(i),y(u),gold,1.8)+line(x(i-1),y(b),x(i),y(v),mint,1.4);
        a=u;b=v;if(!first&&Math.abs(a-b)>.1)first=i;
      }
      g+=dot(x(end),y(a),gold)+dot(x(end),y(b),mint)+text(95,229,'甲 '+a.toFixed(5),gold)+text(280,229,'乙 '+b.toFixed(5),mint);
      render('两组相近初值的逐代演化',g,'甲从 0.21 开始，乙多 '+(10**-digits).toFixed(digits)+'。'+(first?'两者在第 '+first+' 代首次相差超过 0.1。'+(digits<10?'把初值差再缩小十倍，能多争取几代？':'这是滑块能设的最小差异。换到稳定区，比较同样的初值。'):'目前两者之差尚未超过 0.1。曲线重合时，绿色会盖住金色。试试延长推算，或换一条增长规则。'));
    }
    draw();
  }
  ({train,orbit,chaos})[app.dataset.demo]();
})();
