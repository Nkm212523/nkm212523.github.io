// Shared helpers for prototype pages
function go(n){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));
  const el=document.getElementById('s'+n); el.classList.add('on'); el.scrollTop=0;
  document.querySelectorAll('#steps li').forEach(li=>{
    const s=+li.dataset.s; li.className = s===n?'on':(s<n?'done':'');
  });
}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2200)}
const aed=(n,d=0)=>'AED '+n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
function pick(btn){btn.parentElement.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));btn.classList.add('sel')}
// chat helpers
function chatEl(){return document.querySelector('.screen.on .chat')}
function scrollChat(){const c=chatEl();if(c)c.scrollTop=c.scrollHeight}
function say(cls,html){const c=chatEl();c.insertAdjacentHTML('beforeend','<div class="'+(cls==='tool'?'tool':'msg '+cls)+'">'+html+'</div>');scrollChat()}
function typing(on){const c=chatEl();const t=c.querySelector('.typing');if(on&&!t){c.insertAdjacentHTML('beforeend','<div class="typing"><i></i><i></i><i></i></div>');scrollChat()}else if(!on&&t)t.remove()}
// run a scripted sequence: [[delayMs, cls, html], ...] then callback
function play(seq,done){let t=0;seq.forEach(([d,cls,html])=>{t+=d;setTimeout(()=>{typing(false);if(cls==='typing'){typing(true)}else say(cls,html)},t)});setTimeout(()=>{typing(false);done&&done()},t+50)}
function setChips(id,html){document.getElementById(id).innerHTML=html}
