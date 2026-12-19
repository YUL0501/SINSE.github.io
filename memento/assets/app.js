const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));}
const tabs=document.querySelectorAll('.tab');
const peopleGrid=document.querySelector('.people-grid');
const people=[...document.querySelectorAll('.person')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(t=>t.classList.remove('active'));tab.classList.add('active');const group=tab.dataset.group;people.forEach(card=>{card.hidden=group!=='all'&&card.dataset.group!==group;});}));
const modal=document.querySelector('.modal-backdrop');
document.querySelectorAll('[data-book]').forEach(button=>button.addEventListener('click',()=>{if(modal){modal.classList.add('open');modal.setAttribute('aria-hidden','false');}}));
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>{modal?.classList.remove('open');modal?.setAttribute('aria-hidden','true');}));
modal?.addEventListener('click',event=>{if(event.target===modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}});
document.querySelectorAll('form[data-demo]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const message=form.dataset.message||'접수 화면 시연이 완료되었습니다. 실제 예약·전송은 연결되지 않았습니다.';alert(message);form.reset();if(modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}}));
