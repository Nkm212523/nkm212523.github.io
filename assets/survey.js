(function(){
  const n=document.getElementById('nps');
  for(let i=0;i<=10;i++){const b=document.createElement('button');b.textContent=i;b.onclick=()=>pick(i,b);n.appendChild(b)}
  const F={
    det:{q:'Sorry to hear that. What is the main thing we should fix?',o:['Creating invoices is slow','Customers don\'t use the pay-link','E-invoicing errors / rejections','Price','Missing a feature','Support'],t:'Detractor (0–6): ask what to fix, offer a call from the team'},
    pas:{q:'What would make Fawtar a 10 for you?',o:['More payment methods','Better reminders','Accounting software sync','Arabic invoices','Multi-user access'],t:'Passive (7–8): ask what is missing. These are the easiest to win over'},
    pro:{q:'Great! What do you value most?',o:['Getting paid faster','Compliance peace of mind','Easy to use','Saves me time'],t:'Promoter (9–10): ask what they value, then invite a review or referral'}
  };
  function pick(i,b){
    [...n.children].forEach(c=>c.className='');b.className='on';
    const k=i<=6?'det':(i<=8?'pas':'pro'),f=F[k];
    let h='<div class="tag-s '+k+'">'+f.t+'</div><div class="sv-q" style="margin-top:14px">'+f.q+'</div><div class="opts">'+
      f.o.map(o=>'<button onclick="this.classList.toggle(\'on\')">'+o+'</button>').join('')+'</div><textarea placeholder="Anything else? (optional)"></textarea>';
    if(k==='det') h+='<label class="cb"><input type="checkbox" checked> Yes, someone from the team can call me about this</label>';
    if(k==='pro') h+='<div class="cta-s">⭐ Would you leave us a quick review? <b>Write a review →</b></div>';
    h+='<button class="send" onclick="this.parentElement.innerHTML=\'<div class=done-s>✓ Thank you, your feedback goes straight to the product team.</div>\'">Send</button>';
    document.getElementById('follow').innerHTML=h;
  }
})();
