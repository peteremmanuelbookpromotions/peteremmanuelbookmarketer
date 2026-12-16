document.documentElement.classList.add('js');
const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}));
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',async e=>{
  e.preventDefault();const s=f.querySelector('.status'),b=f.querySelector('button');
  b.disabled=true;s.textContent='Sending...';
  try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
    if(!r.ok)throw 0;f.reset();s.textContent=f.dataset.done;}
  catch{s.textContent='Your message was not sent. Please try again or email peteremmanuelbookpromotions@gmail.com.';}
  b.disabled=false;
}));
