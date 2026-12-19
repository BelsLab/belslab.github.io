(()=>{
const modal=document.getElementById('dev-notice');
if(!modal)return;
const card=modal.querySelector('.notice-card');
const closeBtn=modal.querySelector('.notice-close');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lastFocus=null,closing=false,closeTimer=0;
function focusables(){return [...modal.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled&&!el.hidden)}
function onKey(e){
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key!=='Tab')return;
  const items=focusables();
  if(!items.length){e.preventDefault();card.focus();return}
  const first=items[0],last=items[items.length-1],active=document.activeElement;
  if(e.shiftKey){
    if(active===first||active===card||!modal.contains(active)){e.preventDefault();last.focus()}
  }else if(active===last){
    e.preventDefault();first.focus()
  }
}
function open(){
  lastFocus=document.activeElement;
  modal.hidden=false;
  document.documentElement.classList.add('notice-open');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    modal.classList.add('open');
    card.focus({preventScroll:true});
  }));
  document.addEventListener('keydown',onKey);
}
function close(){
  if(closing)return;
  closing=true;
  modal.classList.remove('open');
  document.removeEventListener('keydown',onKey);
  document.documentElement.classList.remove('notice-open');
  clearTimeout(closeTimer);
  closeTimer=setTimeout(()=>{
    modal.hidden=true;
    closing=false;
    if(lastFocus&&typeof lastFocus.focus==='function')lastFocus.focus({preventScroll:true});
  },reduced.matches?0:500);
}
modal.addEventListener('click',e=>{if(e.target===modal)close()});
closeBtn.addEventListener('click',close);
setTimeout(open,reduced.matches?0:450);
})();
