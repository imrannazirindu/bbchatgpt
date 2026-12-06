const WA='880155072055';
const waLink=(msg='Hi Book Bunny! I would like to discuss a coloring book illustration project.')=>`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll('[data-wa]').forEach(a=>a.href=waLink(a.dataset.message||undefined));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#inquiry-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=`Project inquiry: ${d.get('service')||'Book Bunny'}`;const body=[`Name: ${d.get('name')}`,`Email: ${d.get('email')}`,`Service: ${d.get('service')}`,`Budget: ${d.get('budget')||'Not specified'}`,`Timeline: ${d.get('timeline')||'Not specified'}`,`Project details: ${d.get('details')}`].join('\n');window.location.href=`mailto:bookbunnycoloring@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;});}
