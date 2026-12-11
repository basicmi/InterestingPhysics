const pick = id => document.getElementById(id);
if (pick("night-chart")) {
  const log = [
    ["●　●","●","7 日 · 木星两侧都有微光。此时背景星解释仍说得通。"],
    ["","●　●　●","8 日 · 三点全在西侧。是木星走过了它们，还是小点在动？"],
    ["","","9 日 · 阴天，缺少观测。"],
    ["●　●","","10 日 · 只见东侧两点。比较前两晚：相对位置再一次变化。"]
  ];
  let day=0;
  function night(){
    const [east,west,caption]=log[day];
    pick("night-chart").innerHTML=day===2?"☁　无记录":`<span style="display:inline-block;width:38%;text-align:right">${east}</span>　◎　<span style="display:inline-block;width:38%;text-align:left">${west}</span>`;
    pick("night-note").textContent=caption;
    pick("prev").disabled=day===0;pick("next").disabled=day===3;
  }
  pick("prev").onclick=()=>{day--;night()};pick("next").onclick=()=>{day++;night()};night();
}
if(pick("angle")){
  let counts,rounds;
  function show(){
    const angle=Number(pick("angle").value)*Math.PI/180;
    const x=165+86*Math.cos(angle),y=90-86*Math.sin(angle);
    pick("ray").setAttribute("d",`M165 90L${x} ${y}`);
    pick("screen-dot").setAttribute("cx",x);pick("screen-dot").setAttribute("cy",y);
    const ratio=rounds[0]&&rounds[1]&&counts[1]?((counts[0]/rounds[0])/(counts[1]/rounds[1])).toFixed(2):"待两角都有曝光且分母非零";
    pick("counts").textContent=`60°：${counts[0]} 次 / ${rounds[0]} 轮　·　120°：${counts[1]} 次 / ${rounds[1]} 轮　·　计数率比 ${ratio}`;
  }
  function reset(){counts=[0,0];rounds=[0,0];pick("angle").selectedIndex=0;show()}
  for(const btn of document.querySelectorAll("[data-run]"))btn.onclick=()=>{
    const i=pick("angle").selectedIndex,limit=Math.exp(-(i?2:18));
    for(let j=0;j<Number(btn.dataset.run);j++){
      let product=Math.random();
      while(product>limit){counts[i]++;product*=Math.random()}
      rounds[i]++;
    }
    show();
  };
  pick("angle").onchange=show;pick("clear-foil").onclick=reset;reset();
}
if(pick("strain")){
  function plot(){
    const delay=Number(pick("delay").value);
    const svg=pick("strain");svg.replaceChildren();
    const max=Math.max(...samples.flatMap(a=>a.map(Math.abs)));
    samples.forEach((series,id)=>{
      if((id===1&&!pick("station").checked)||(id===2&&!pick("model").checked))return;
      const offset=id===1?Math.round(delay*4.096):0;
      const points=Array.from({length:472},(_,i)=>{
        const k=Math.round((1.8+.23*i/471)*4096)-7200-offset;
        return (10+500*i/471)+","+(80-69*(id===1?-1:1)*series[k]/max);
      }).join(" ");
      const line=document.createElementNS("http://www.w3.org/2000/svg","polyline");
      for(const [attr,value] of Object.entries({points,fill:"none",stroke:["#d5efa0","#ffba92","#9fd8ef"][id],"stroke-width":1.5,"stroke-dasharray":id===2?"4 3":"none"}))line.setAttribute(attr,value);
      svg.append(line);
    });
    pick("delay").disabled=!pick("station").checked;
    pick("delay-read").textContent=pick("station").checked?`利文斯顿时移 ${delay} ms`:"当前仅显示汉福德观测；勾选第二台站以比较时移。";
  }
  pick("delay").oninput=plot;pick("station").onchange=plot;pick("model").onchange=plot;
  pick("listen").onchange=()=>{document.querySelector("audio").src="../media/"+pick("listen").value+".wav"};plot();
}
