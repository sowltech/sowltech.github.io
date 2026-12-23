const cards=[...document.querySelectorAll('#grid .card')],q=document.getElementById('q'),count=document.getElementById('count');
let cat='all',max=999;
function apply(){let n=0;const s=q.value.trim().toLowerCase();cards.forEach(c=>{const ok=(cat==='all'||c.dataset.cat.split(' ').includes(cat))&&+c.dataset.price<=max&&(!s||c.dataset.name.includes(s)||c.textContent.toLowerCase().includes(s));c.classList.toggle('hide',!ok);if(ok)n++});count.textContent=n===cards.length?'Showing all '+n+' products':'Showing '+n+' of '+cards.length+' products'}
q.addEventListener('input',apply);
document.querySelectorAll('#cats .chip').forEach(b=>b.onclick=()=>{document.querySelectorAll('#cats .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');cat=b.dataset.cat;apply()});
document.querySelectorAll('#prices .chip').forEach(b=>b.onclick=()=>{document.querySelectorAll('#prices .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');max=+b.dataset.max;apply()});
apply();
