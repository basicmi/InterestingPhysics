(() => {
  const root = document.querySelector('[data-six]');
  if (!root) return;
  const form = root.querySelector('form');
  const green = '#22695f', gold = '#a5542d', gray = '#c8d1c7';
  const text = (x,y,t,anchor='middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const rect = (x,y,w,c,h=16) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/>`;
  const experiments = {
    superconductor(b, fieldFirst) {
      let plot = text(180,24,fieldFirst?'加场 → 冷却后':'冷却 → 加场后');
      const inside = fieldFirst ? b : 0;
      for (const [x,name] of [[94,'理想完全导体'],[266,'迈斯纳态']]) {
        const n = x===94 ? inside : 0;
        plot += `<circle cx="${x}" cy="94" r="54" fill="#fcfaf1" stroke="${green}" stroke-width="2"/>`;
        for (let i=0;i<n;i++) {
          const d = (i-(n-1)/2)*10, h = Math.sqrt(52**2-d*d);
          plot += rect(x+d-1,94-h,2,gold,2*h);
        }
        plot += text(x,171,name)+text(x,192,'内部场强 '+n);
      }
      return [plot,`外场 ${b}，完全导体内部 ${inside}，迈斯纳态内部 0。`+
        (!b?'没有外场可供检验。':fieldFirst?'两种预言分开了。':'试试让磁场先进入样品。')];
    },
    silver(angle, removed) {
      const p = removed ? 1 : Math.cos(angle*Math.PI/360)**2;
      const pass = Math.round(1000*p), up = Math.round(1000*p*p);
      const down = pass-up;
      let plot = text(180,25,removed?'直接复测竖轴':'筛选后复测竖轴');
      [['起始正支',1000],['送入末台',pass],['竖直正支',up],['竖直负支',down]].forEach(([name,n],i)=>{
        const y=45+i*40;
        plot+=text(14,y+13,name,'start')+rect(86,y,206,gray)+rect(86,y,.206*n,i===3?gold:green)+text(345,y+13,n,'end');
      });
      return [plot,`挡掉 ${1000-pass} 个。末台正支 ${up} 个，负支 ${down} 个。`+
        (pass?`负支约占送入末台原子的 ${((1-p)*100).toFixed(1)}%。`:'没有原子可供复测。')];
    },
    bell(rate, random) {
      // Each setting pair has 50 matching cards (all win) and 50 mismatches.
      const missed=rate/2;
      const kept=100-missed;
      let plot=text(180,24,'甲乙题号　　绿 · 赢　棕 · 输　灰 · 漏报'), wins=0;
      ['00','01','10','11'].forEach((pair,i)=>{
        const win=i%2===0?kept:random?kept/2:50;
        wins+=win;
        const y=43+i*40;
        plot+=text(26,y+13,pair)+rect(50,y,210,gray)+rect(50,y,2.1*win,green)+
          rect(50+2.1*win,y,2.1*(kept-win),gold)+text(308,y+13,win+' / '+kept);
      });
      return [plot,`400 轮漏报 ${4*missed} 轮。赢了 ${wins} 轮，占交卷数的 ${(25*wins/kept).toFixed(1)}%。`];
    },
    'solar-neutrinos'(rate, change) {
      const e=5.17*(1-rate/100), other=change?5.17*rate/100:0;
      let plot=text(180,25,'色条 · 你的预言　竖线 · 联合分析');
      [['电子味',e,1.76],['其他活跃味',other,3.41]].forEach(([name,n,target],i)=>{
        const y=67+i*78;
        plot+=text(20,y-10,name,'start')+text(340,y-10,'目标 '+target,'end')+
          rect(20,y,260,gray,22)+rect(20,y,n*50,i?gold:green,22)+rect(20+target*50-1,y-5,2,'#122828',32)+text(340,y+16,n.toFixed(2),'end');
      });
      return [plot,`电子味 ${e.toFixed(2)}，其他活跃味 ${other.toFixed(2)}，总量 ${(e+other).toFixed(2)}。`+
        (rate===66?(change?'两行同时对上了。':'第一行吻合了。保持滑块不动，切换解释。'):'')];
    }
  };
  function render() {
    const key=root.dataset.six, value=Number(form.elements.amount.value), mode=form.elements.mode.value==='1';
    const [plot,result]=experiments[key](value,mode);
    const unit=key==='silver'?'°':key==='superconductor'?'':'%';
    form.elements.amount.disabled=key==='silver'&&mode;
    form.querySelector('span').textContent=form.elements.amount.disabled?'已移走':value+unit;
    root.querySelector('svg').innerHTML=plot;
    root.querySelector('[role=status]').textContent=result;
  }
  form.addEventListener('input',render);
  form.addEventListener('reset',()=>setTimeout(render,0));
  render();
})();
