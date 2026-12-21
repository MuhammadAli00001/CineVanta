'use strict';
const box=document.querySelector('#tickets');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>'PKR '+Number(v).toLocaleString('en-PK');
function refresh(){
  const tickets=CineVantaDemo.list();
  box.className='';
  box.innerHTML=tickets.length?tickets.map(b=>`<article class="ops-card ops-ticket"><div><span class="status-tag ${b.status==='reserved'?'reserved':'cancelled'}">${esc(b.status)}</span><h2>${esc(b.movie)}</h2><p>${esc(b.cinema)} · ${esc(b.date)} · ${esc(b.time)} · ${esc(b.screen)}</p><p>Seats: ${esc(b.seats.join(', '))} · <strong>${money(b.total)}</strong></p><p class="muted">Local simulation · No valid ticket or payment</p></div><div><p class="muted">Demo reference</p><p class="reference">${esc(b.ref)}</p>${b.status==='reserved'?`<button class="ops-button" data-cancel="${esc(b.ref)}">Cancel reservation</button>`:''}</div></article>`).join(''):'<div class="ops-card">You have no demo reservations in this browser tab. <a href="index.html" class="ops-button primary">Find movies</a></div>';
}
box.addEventListener('click',e=>{const b=e.target.closest('[data-cancel]');if(!b||!confirm('Cancel this demo reservation?'))return;CineVantaDemo.cancel(b.dataset.cancel);refresh()});refresh();
