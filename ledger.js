(() => {
  const labs={
    blocks:[['箱子总质量',500,1350,50,800,'克'],['水面高度',100,134,2,122,'毫米']],
    oats:[['光照功率密度',100,1000,50,1000,'W/m²'],['可食部分储能效率',0,5,.1,2,'%'],['肌肉做功效率',0,35,1,25,'%']],
    sky:[['尺度因子',.5,3,.1,2,'']]
  };
  for(const [id,params] of Object.entries(labs)){
    const el=document.getElementById(id),panel=el.querySelector('.inputs31');
    panel.innerHTML=params.map(([name,min,max,step,start])=>`<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
    function draw(){
      const [a,b,c]=[...panel.querySelectorAll('input')].map((s,i)=>{
        s.previousElementSibling.textContent=s.value+' '+params[i][5];return +s.value;
      });
      let rows,msg;
      if(id==='blocks'){
        const x=(a-500)/50,y=(b-100)/2,n=11+x+y;
        rows=[['地板',11],['箱中',x],['水下',y]];
        msg='共 '+n+' 块。'+(n===28?'对上了！箱中增加一块，水下减少一块，总数仍不变。':'与原数相差 '+Math.abs(n-28)+' 块。');
      }else if(id==='oats'){
        const e=a*3.6,q=e*b/100,w=q*c/100;
        rows=[['入射光 kJ',e],['可食部分 kJ',q],['机械功 kJ',w]];
        msg='最多累计提升 '+(w*1000/98.1).toFixed(1)+' 米。每一步都以上一行的能量为基数。';
      }else{
        rows=[['冷物质',1],['辐射',1/a],['真空能',a**3]];
        msg='共动区域的物理体积变为 '+Number((a**3).toFixed(3))+' 倍。各行按自身初值比较，不能直接相加。';
      }
      const top=Math.max(...rows.map(r=>r[1]));
      el.querySelector('.answer31').innerHTML=rows.map(([k,v])=>`<div>${k}　<b>${+v.toFixed(4)}</b><meter aria-label="${k}" max="${top}" value="${v}"></meter></div>`).join('')+msg;
    }
    panel.oninput=draw;
    el.querySelector('button').onclick=()=>{panel.querySelectorAll('input').forEach((s,i)=>s.value=params[i][4]);draw()};
    draw();
  }
})();
