(() => {
  const mounted = new WeakSet();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function mount(rail) {
    if(mounted.has(rail)) return;
    const track=rail.querySelector('.season-track');
    if(!track || track.children.length<2) return;
    mounted.add(rail);
    rail.classList.add('banner-carousel');
    rail.setAttribute('role','region');
    rail.setAttribute('aria-roledescription','carousel');
    rail.setAttribute('aria-label','สินค้าเด่น Birbest');
    rail.querySelector('nav')?.remove();
    const slides=[...track.children];
    const nav=document.createElement('nav');
    nav.className='banner-controls';
    nav.setAttribute('aria-label','เลือกแบนเนอร์สินค้า');
    let selected=0, hovering=false, pressing=false, visible=false, paused=reduced.matches;
    const left=i=>slides[i].getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft;
    const page=()=>slides.reduce((best,_,i)=>Math.abs(left(i)-track.scrollLeft)<Math.abs(left(best)-track.scrollLeft)?i:best,0);
    const go=i=>track.scrollTo({left:left(i),behavior:reduced.matches?'instant':'smooth'});
    const dots=slides.map((slide,i)=>{
      const button=document.createElement('button');
      button.type='button';button.className='banner-dot';
      button.setAttribute('aria-label','ดูแบนเนอร์ที่ '+(i+1));
      button.title='แบนเนอร์ที่ '+(i+1);
      button.onclick=()=>{resetTimer();go(i);};
      nav.append(button);
      return button;
    });
    const toggle=document.createElement('button');
    toggle.type='button';toggle.className='banner-playback';
    function playback(){
      toggle.textContent=paused?'▶':'Ⅱ';
      toggle.setAttribute('aria-label',paused?'เล่นแบนเนอร์อัตโนมัติ':'พักแบนเนอร์อัตโนมัติ');
      toggle.title=toggle.getAttribute('aria-label');
    }
    toggle.onclick=()=>{paused=!paused;playback();resetTimer();};
    nav.append(toggle);rail.append(nav);playback();
    function sync(){
      selected=page();
      dots.forEach((dot,i)=>{
        dot.setAttribute('aria-current',String(i===selected));
        slides[i].inert=i!==selected;
      });
    }
    let timer, disposed=false;
    const listeners=[];
    function listen(target,event,handler,options){
      target.addEventListener(event,handler,options);
      listeners.push(()=>target.removeEventListener(event,handler,options));
    }
    function cleanup(){
      if(disposed)return;
      disposed=true;
      clearInterval(timer);
      observer.disconnect();
      listeners.forEach(remove=>remove());
      listeners.length=0;
      dots.forEach(dot=>{dot.onclick=null;});
      toggle.onclick=null;
      mounted.delete(rail);
    }
    function resetTimer(){
      clearInterval(timer);
      if(disposed)return;
      if(!rail.isConnected){cleanup();return;}
      timer=setInterval(()=>{
        if(disposed)return;
        if(!rail.isConnected){cleanup();return;}
        if(!paused && visible && !hovering && !pressing && !document.hidden && !rail.contains(document.activeElement))go((selected+1)%slides.length);
      },4000);
    }
    listen(track,'scroll',sync,{passive:true});
    listen(rail,'pointerenter',e=>{if(e.pointerType==='mouse')hovering=true;});
    listen(rail,'pointerleave',()=>{hovering=false;pressing=false;resetTimer();});
    listen(track,'pointerdown',()=>{pressing=true;});
    const release=()=>{pressing=false;resetTimer();};
    listen(track,'pointerup',release);
    listen(track,'pointercancel',release);
    listen(rail,'focusout',()=>resetTimer());
    listen(reduced,'change',()=>{
      if(disposed)return;
      if(!rail.isConnected){cleanup();return;}
      if(reduced.matches)paused=true;playback();
    });
    let firstAppearance=true;
    const observer=new IntersectionObserver(entries=>{
      if(disposed)return;
      if(!rail.isConnected){cleanup();return;}
      visible=entries[0].isIntersecting;
      if(visible && firstAppearance){
        firstAppearance=false;
        if(!paused && !document.hidden && !hovering && !pressing && !rail.contains(document.activeElement)){
          go((selected+1)%slides.length);
          resetTimer();
        }
      }
    },{threshold:.3});
    observer.observe(rail);
    sync();resetTimer();
  }
  window.BirbestBannerCarousel=mount;
  const home=document.querySelector('a.home-product-banner');
  if(home){
    const rail=document.createElement('section');
    rail.className='home-product-banner';
    rail.innerHTML='<div class="season-track"><article class="season-artwork">'+home.outerHTML.replace('class="home-product-banner"','')+'</article><article class="season-artwork"><a href="#/shop/cockatiel-hat" aria-label="ดูหมวกค็อกคาเทล Chirpy Fluffy Hat"><img src="assets/shop-fluffy-hat-banner-20261115.webp" alt="Chirpy Fluffy Hat หมวกค็อกคาเทล Birbest" width="1536" height="1024" loading="lazy"></a></article><article class="season-artwork"><a href="#/shop/chirp-snug-hut" aria-label="ดูเต็นท์นก Chirp Snug Hut"><img src="assets/shop-chirp-snug-hut-banner-20261115.webp" alt="Chirp Snug Hut สำหรับนก" width="1536" height="1024" loading="lazy"></a></article></div>';
    home.replaceWith(rail);mount(rail);
  }
  document.querySelectorAll('.season-edit').forEach(mount);
})();
