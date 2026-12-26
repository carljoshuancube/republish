// Site tour. Walks a visitor through the app using the featured project. Skippable at every step.
window.Tour=(()=>{
 const A=window.App,$=s=>document.querySelector(s),box=$('#tour'),ring=$('#tr'),card=$('#tc'),block=$('#tb'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let at=0,timer,before,opener,x;
 const home=()=>{A.mode(A.mobile()?'fold':before);A.home()},proj=(d,k)=>{A.open(x.id);setTimeout(()=>{A.drawer(d);if(k)A.slide(k)},220)};
 const steps=()=>[
  {t:'Welcome to rePBLSH',p:`We bring classic music, books, films and radio back, so the people who made them benefit. ${esc(x.title)} will show you round. It takes about a minute.`,go:home,hero:1,next:'Start the tour'},
  {t:'Then and now',p:`Drag the handle to move between the ${esc(x.year||'original')} cover and the new artwork. Try it.`,sel:'#feat .cmp',touch:1,go(){home();setTimeout(()=>{const c=$('#feat .cmp');if(c){delete c.dataset.u;A.sweep(c)}},400)}},
  {t:'Projects fill the screen',p:`${esc(x.title)} opens as a full-screen show of video, artwork and scenes. Swipe, or use these bars to move and pause.`,sel:'.segs',pad:10,go(){A.pause();proj(false,'vid')}},
  {t:'Information slides in',p:'Tap Information for the story, the remix plans and how income is shared. Tap the handle to put it away.',sel:'#dr',r:28,pad:0,go(){proj(true);setTimeout(()=>A.tab(1),700)}},
  {t:'Share any project',p:'This makes a branded picture you can send on WhatsApp.',sel:'.show .ot [data-share]',r:40,pad:6,go(){proj(false)}},
  {t:'Always in the player',p:'Music keeps playing wherever you go. Switch between Original and Restored to hear a recording before and after.',sel:'#bar',r:18,pad:0,go:home},
  {t:'The menu',p:'The glass bar slides in and out. Find the library, artists, stories and Zimbabwe’s shelf here. You can also replay this tour.',sel:'#rail',r:30,pad:2,go(){A.home();A.mode(A.mobile()?'rail':before==='fold'?'rail':before)}},
  {t:'That’s the tour',p:`Ready to explore? Start with ${esc(x.title)}.`,go:home,hero:1,next:`Open ${esc(x.title)}`,done:()=>A.open(x.id)}];
 let S=[];
 function place(){const s=S[at],vw=innerWidth,vh=innerHeight,m=14,cw=card.offsetWidth,ch=card.offsetHeight,e=s.sel&&$(s.sel),q=e&&e.getBoundingClientRect();
  if(!q||!q.width||q.right<0||q.left>vw||q.top>vh){ring.style.cssText=`left:${vw/2}px;top:${vh/2}px;width:0;height:0;border-radius:50%`;card.style.left=(vw-cw)/2+'px';card.style.top=(vh-ch)/2+'px';block.style.clipPath='';return}
  const p=s.pad??8,l=Math.max(3,q.left-p),t=Math.max(3,q.top-p),r=Math.min(vw-3,q.right+p),b=Math.min(vh-3,q.bottom+p);ring.style.cssText=`left:${l}px;top:${t}px;width:${r-l}px;height:${b-t}px;border-radius:${s.r??24}px`;
  block.style.clipPath=s.touch?`polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${l}px ${t}px,${r}px ${t}px,${r}px ${b}px,${l}px ${b}px,${l}px ${t}px)`:'';
  const cx=Math.min(vw-cw-m,Math.max(m,(l+r)/2-cw/2)),cy=Math.min(vh-ch-m,Math.max(m,(t+b)/2-ch/2));let X,Y;
  if(vh-b>=ch+m*2)[X,Y]=[cx,b+m];else if(t>=ch+m*2)[X,Y]=[cx,t-ch-m];else if(l>=cw+m*2)[X,Y]=[l-cw-m,cy];else if(vw-r>=cw+m*2)[X,Y]=[r+m,cy];else [X,Y]=[cx,t>vh-b?m:vh-ch-m];
  card.style.left=X+'px';card.style.top=Y+'px'}
 function show(i){at=i;const s=S[i],last=i===S.length-1;s.go();card.innerHTML=`${i&&!last?`<div class="tp0" role="img" aria-label="Step ${i} of ${S.length-2}">${S.slice(1,-1).map((_,j)=>`<i class="${j<i?'d':''}"></i>`).join('')}</div>`:''}${s.hero?`<div class="th"><img src="icon-head.webp" width="72" height="72" alt=""><h2 id="tt">${s.t}</h2></div>`:`<h2 id="tt">${s.t}</h2>`}<p id="tx">${s.p}</p><div class="tn"><button class="tk" data-t="skip">${last?'Close':'Skip tour'}</button>${i>1&&!last?'<button class="btn" data-t="back">Back</button>':''}<button class="btn p" data-t="next">${s.next||'Next'}</button></div>`;place();card.querySelector('.p').focus({preventScroll:true})}
 function end(done){clearInterval(timer);A.ls.set('tour',1);box.hidden=true;A.mode(A.mobile()?'fold':before);if(done)done();else A.home();opener?.isConnected&&opener.focus?.({preventScroll:true})}
 const next=()=>at>=S.length-1?end(S[at].done):show(at+1);
 card.addEventListener('click',e=>{const k=e.target.closest('[data-t]')?.dataset.t;if(!k)return;e.stopPropagation();k==='skip'?end():k==='back'?show(at-1):next()});
 document.addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape'){e.preventDefault();return end()}if(e.target.closest?.('.cmp'))return;if(e.key==='ArrowRight')next();else if(e.key==='ArrowLeft'&&at>1)show(at-1);else if(e.key==='Tab'){const f=[...card.querySelectorAll('button')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 addEventListener('resize',()=>box.hidden||place());
 return{start(){x=A.project();if(!x||!box.hidden)return;before=A.mobile()?'fold':A.menuMode()||'rail';opener=document.activeElement;S=steps();box.hidden=false;show(0);clearInterval(timer);timer=setInterval(place,160)}}})();
