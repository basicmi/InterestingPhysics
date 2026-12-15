(()=>{
  const filters=[...document.querySelectorAll('.filter button')];
  function show(active){
    for(const button of filters)button.setAttribute('aria-pressed',button===active);
    for(const article of document.querySelectorAll('article')){
      article.hidden=active!==filters[0]&&article.dataset.tag!==active.textContent;
    }
  }
  if(filters.length){
    filters.forEach(b=>b.onclick=()=>show(b));
    function reveal(){
      show(filters[0]);
      const target=document.getElementById(location.hash.slice(1));
      if(target)target.scrollIntoView();
    }
    reveal();window.addEventListener('hashchange',reveal);
    document.querySelectorAll('.jump a').forEach(a=>a.onclick=()=>show(filters[0]));
  }
  for(const group of document.querySelectorAll('.choice')){
    const buttons=[...group.querySelectorAll('button')];
    buttons.forEach((b,i)=>b.onclick=()=>{
      buttons.forEach(x=>x.setAttribute('aria-pressed',b===x));
      group.lastElementChild.textContent=i===Number(group.dataset.correct)?'判断正确。看看推理中用了哪些条件。':'再核对一次问题里的条件，也可以展开推理。';
      group.nextElementSibling.open=true;
    });
  }
})();
