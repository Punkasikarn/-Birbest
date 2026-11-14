(() => {
  const hero=document.querySelector('.hero.layered-village');
  if(!hero) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const translated=text=>typeof window!=='undefined' && window.BirbestLanguage?.language==='en' ? window.BirbestLanguage.translate(text) : text;
  const segments=text=>typeof Intl.Segmenter==='function' ? [...new Intl.Segmenter('th',{granularity:'grapheme'}).segment(text)].map(s=>s.segment) : Array.from(text);
  const speakers=[
    ['millet','อุด้ง','สวัสดี อุด้งเอง มาเรียนรู้ด้วยกัน'],
    ['sunny','แรปเตอร์','สวัสดี แรปเตอร์เอง มาตอบคำถามกัน']
  ].map(([id,name,text])=>{
    const link=hero.querySelector('[data-mascot="'+id+'"]');
    const bubble=link?.querySelector('span');
    if(!bubble) return null;
    bubble.className='hero-speech';
    bubble.setAttribute('aria-hidden','true');
    bubble.innerHTML='<b class="speech-size" data-no-translate>'+translated(text)+'</b><em data-no-translate></em>';
    link.insertAdjacentHTML('beforeend','<strong class="hero-mascot-name">'+name+'</strong>');
    return {bubble,message:bubble.querySelector('em'),text,letters:segments(translated(text))};
  }).filter(Boolean);
  let active=false, timers=[];
  function clear(){timers.forEach(clearTimeout);timers=[];}
  function sync(){
    const ready=hero.dataset.speechReady==='true';
    if(ready===active) return;
    active=ready;clear();
    speakers.forEach((speaker,i)=>{
      speaker.message.textContent='';
      speaker.letters=segments(translated(speaker.text));
      speaker.bubble.classList.toggle('speech-visible',ready);
      if(!ready)return;
      if(reduced.matches){speaker.message.textContent=translated(speaker.text);return;}
      let position=0;
      function type(){
        if(!active)return;
        speaker.message.textContent=speaker.letters.slice(0,++position).join('');
        if(position<speaker.letters.length)timers.push(setTimeout(type,55));
      }
      timers.push(setTimeout(type,i*450));
    });
  }
  new MutationObserver(sync).observe(hero,{attributes:true,attributeFilter:['data-speech-ready']});
  reduced.addEventListener('change',()=>{
    if(reduced.matches && active){clear();speakers.forEach(s=>s.message.textContent=translated(s.text));}
  });
  if(typeof window!=='undefined' && window.addEventListener)window.addEventListener('birbest:languagechange',()=>{
    speakers.forEach(s=>{s.bubble.querySelector('.speech-size').textContent=translated(s.text);});
    active=! (hero.dataset.speechReady==='true');
    sync();
  });
  sync();
})();
