(() => {
  const q=s=>document.querySelector(s), slider=q('#range'), mode=q('#mode'), play=q('#play');
  const green='#186357', rust='#a4482c', mist='#d6e1d8', ink='#1c3a38';
  const text=(x,y,v)=>`<text x="${x}" y="${y}" text-anchor="middle">${v}</text>`;
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="2"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line=(pts,c,dash=false)=>`<polyline fill="none" stroke="${c}" stroke-width="2.3" points="${pts.join(' ')}" ${dash?'stroke-dasharray="5 4"':''}/>`;
  const series=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const tau=2*Math.PI;
  // Replay the same draws when switching models or seeking backward.
  let seed=9101;
  const draws=series(120,()=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*24)});
  const labs={
    invisible(t,off){
      const real=off?0:100*(1-Math.exp(-t/10)),noise=2*t;
      let s=text(175,22,'配对数期望值 · 相同曝光时间');
      [['真实配对',real,green],['偶然配对',noise,rust],['合计',real+noise,ink]].forEach(([name,n,c],i)=>{
        const y=42+51*i;
        s+=text(44,y+16,name)+rect(87,y,200,21,mist)+rect(87,y,n,21,c)+text(317,y+16,n.toFixed(1));
      });
      return [s,t+' μs',off?`无源时仍预计有 ${noise} 个偶然配对。`:`预计接住 ${real.toFixed(1)} 个真实配对，混入 ${noise} 个偶然配对。`];
    },
    light(deg,removed){
      const a=removed?50:100*Math.cos(deg*tau/720)**2;
      let s=line([[18,107],[80,107],[80,35],[222,35],[222,107],[308,107]],green)
        +line([[80,107],[222,107],[222,138]],rust)
        +line([[64,123],[96,91]],ink)+line([[68,47],[92,23]],ink)+line([[210,47],[234,23]],ink)
        +text(36,95,'入射')+text(151,25,deg+'°')+rect(145,27,10,16,rust)
        +text(310,93,'A')+text(246,136,'B')+text(151,90,removed?'两路分开':'两路重合');
      if(!removed)s+=line([[206,123],[238,91]],ink);
      s+=dot(310,107,5+6*a/100,green)+dot(222,139,11-6*a/100,rust)
        +rect(24,158,302*a/100,14,green)+rect(24+302*a/100,158,302*(1-a/100),14,rust)
        +text(76,191,'A　'+a.toFixed(1)+'%')+text(274,191,'B　'+(100-a).toFixed(1)+'%');
      return [s,deg+'°',`A 口 ${a.toFixed(1)}%，B 口 ${(100-a).toFixed(1)}%。`+(removed?'两路各通向一个出口。':'两路在出口前干涉。')];
    },
    arrow(n,rewind){
      const balls=Array(24).fill(0),history=[[21,125]];
      let last;
      for(let i=0;i<n;i++){
        last=draws[rewind&&i>=60?119-i:i];
        balls[last]^=1;
        history.push([21+(i+1)*308/120,125+balls.reduce((a,b)=>a+b)*2.3]);
      }
      const right=balls.reduce((a,b)=>a+b);
      let s=text(88,20,'左箱 · '+(24-right))+text(262,20,'右箱 · '+right);
      balls.forEach((side,i)=>{
        for(const b of [0,1]){
          const x=29+174*b+23*(i%6),y=37+21*Math.floor(i/6);
          s+=dot(x,y,7,side!==b?mist:i===last?rust:green);
        }
      });
      s+=rect(21,152,308,1,'#95a89c')+line(history,green)+text(175,198,'左箱数量随步数变化 · 横线为 12 颗');
      return [s,n+' 步',`左箱 ${24-right} 颗，右箱 ${right} 颗。`+(n?`刚移动了 ${last+1} 号球。`:'所有球都在左边。')+(rewind&&n>60?'正在撤销原记录。':'')];
    },
    patterns(t,uniform){
      const e=.6,focus=[247,96],start=t*tau/100;
      // Convert true anomaly to eccentric anomaly, or solve Kepler's equation.
      function eccentric(m){
        if(uniform){
          const E=Math.atan2(.8*Math.sin(m),e+Math.cos(m));
          return E+tau*Math.round((m-E)/tau);
        }
        let E=m;
        for(let i=0;i<9;i++)E-=(E-e*Math.sin(E)-m)/(1-e*Math.cos(E));
        return E;
      }
      const point=E=>[175+120*Math.cos(E),96+96*Math.sin(E)];
      const arc=series(81,i=>point(eccentric(start+tau*i/960)));
      const area=m=>{const E=eccentric(m);return E-e*Math.sin(E)};
      const pct=100*(area(start+tau/12)-area(start))/tau;
      const s=`<ellipse cx="175" cy="96" rx="120" ry="96" fill="none" stroke="${green}" stroke-width="2"/>
        <polygon points="${[focus,...arc].join(' ')}" fill="#edce8c" stroke="${rust}"/>`
        +dot(...focus,7,'#cc821b')+dot(...arc[0],5,green)+dot(...arc[80],4,rust)
        +text(175,100,pct.toFixed(2)+'%')+text(30,100,'远')+text(320,100,'近');
      return [s,t+'%',`相同的 1/12 周期内，扫过椭圆总面积的 ${pct.toFixed(2)}%。绿点为起点，红点为终点。`];
    },
    forces(p,old){
      const r=p/100,field=x=>x<=1?x:1/x;
      const xy=(x,legacy)=>[30+145*x,172-126*(legacy?0:field(x))];
      let s=text(175,20,'板间磁场 / 板缘参考值')+rect(30,46,145,126,'#e6eee7')+text(175,40,'板缘');
      for(const legacy of [!old,old])s+=line(series(101,i=>xy(i/50,legacy)),legacy===old?green:rust,legacy!==old);
      s+=dot(...xy(r,old),5,green)+text(30,193,'0')+text(175,193,'1')+text(320,193,'2');
      return [s,r.toFixed(2),`所选规则预言相对磁场为 ${(old?0:field(r)).toFixed(3)}。圈内覆盖极板面积的 ${(100*Math.min(1,r*r)).toFixed(1)}%。`];
    }
  };
  const max=Number(slider.max),step=Number(slider.step),key=document.body.dataset.path;
  function render(){
    const [svg,value,status]=labs[key](Number(slider.value),mode.checked);
    q('svg').innerHTML=svg;q('output').value=value;q('#reading').textContent=status;
  }
  let timer;
  function stop(){clearInterval(timer);timer=null;play.textContent='播放'}
  function advance(){
    slider.value=Number(slider.value)>=max?0:Number(slider.value)+step;
    render();if(Number(slider.value)>=max)stop();
  }
  play.onclick=()=>{
    if(timer){stop();return}
    play.textContent='暂停';timer=setInterval(advance,key==='arrow'?130:170);
  };
  q('#step').onclick=()=>{stop();advance()};
  q('#reset').onclick=()=>{stop();slider.value=slider.defaultValue;mode.checked=false;render()};
  slider.oninput=()=>{stop();render()};mode.onchange=render;
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  const links=[...document.querySelectorAll('nav a')];
  function mark(){
    const current=links.filter(a=>q(a.hash).getBoundingClientRect().top<=115).pop();
    links.forEach(a=>a.classList.toggle('active',a===current));
  }
  window.addEventListener('scroll',mark,{passive:true});
  mark();render();
})();
