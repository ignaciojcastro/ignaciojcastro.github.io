const obs=new IntersectionObserver(entries=>entries.forEach((e,i)=>{
  if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),60*(i%4));obs.unobserve(e.target)}
}),{threshold:.07});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
