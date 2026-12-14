window.cosmicFigures=({figure,text,line,teal,rust})=>{
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const pale='#deebe7';
 figure(0,1,'目标星比参照星暗多少倍',1,100,25,1,f=>{
  const d=Math.sqrt(f);
  let g=text(160,17,'教学示意 · 两星光度相等')+text(52,55,'参照星')+text(52,106,'目标星');
  for(const [y,v] of [[51,1],[102,d]]){
   g+=line(96,y,96+20*v,y,teal)+dot(96,y,4,teal)+dot(96+20*v,y,8,rust);
  }
  g+=text(160,141,'青点为观测者，棕点为恒星');
  return [g,f+' 倍','忽略尘埃消光。通量随距离平方反比变化，目标距离为参照距离的 '+d.toFixed(2)+' 倍。'];
 });
 figure(1,1,'红移 z',0,1.2,0.5,.05,z=>{
  const x=t=>28+4.6*t;
  let g=text(78,15,'棕色 · 节拍不变')+text(235,15,'青色 · 膨胀')+line(28,120,304,120,teal,1)+line(28,70,304,70,'#c6c6b9',1)+text(13,74,'½');
  for(const t of [0,20,40,60])g+=text(x(t),139,t+'天');
  for(const [k,c] of [[1+z,teal],[1,rust]]){
   const y=t=>120-100*2**(-t/(20*k));
   let pts='';
   for(let t=0;t<=60;t++)pts+=x(t)+','+y(t)+' ';
   g+='<polyline points="'+pts+'" fill="none" stroke="'+c+'" stroke-width="2.4"/>'+dot(x(20*k),70,4,c);
  }
  return [g,z.toFixed(2),'示意衰减曲线，纵轴为相对亮度。降到峰值一半，固定节拍用 20 天，膨胀模型用 '+(20*(1+z)).toFixed(1)+' 天。'];
 });
 figure(2,2,'温度演化指数 β',0,1.5,1,.01,b=>{
  const T=2.725*3.33771**b,x=t=>20+t*280/18;
  let g=text(160,16,'固定红移 2.33771 · 观测范围 6 至 14 K');
  g+='<rect x="'+x(6)+'" y="30" width="'+(x(14)-x(6))+'" height="72" fill="'+pale+'"/>';
  g+=line(20,95,300,95,teal,1)+line(x(2.725),36,x(2.725),95,rust,3)+dot(x(T),66,6,teal);
  for(const n of [0,3,6,9,12,14,18])g+=text(x(n),112,n);
  g+=text(160,141,'棕线 · 今天的温度　青点 · 模型预测（K）');
  return [g,b.toFixed(2),'T = 2.725 × (1+z)ᵝ，预测 '+T.toFixed(2)+' K，'+(T>6&&T<14?'落在':'落在观测范围之外。试着让预测回到')+'绿色区间'+(T>6&&T<14?'内。':'。')];
 });
};
