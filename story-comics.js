(() => {
  const dialog=document.createElement('dialog');
  dialog.className='story-comic-zoom';
  dialog.setAttribute('aria-labelledby','story-comic-zoom-title');
  dialog.innerHTML='<div class="story-comic-zoom-bar"><h2 id="story-comic-zoom-title"></h2><button type="button" aria-label="ปิดภาพ" title="ปิดภาพ">×</button></div><div class="story-comic-zoom-viewport"><img alt=""></div>';
  document.body.append(dialog);
  const title=dialog.querySelector('h2'),image=dialog.querySelector('img'),viewport=dialog.querySelector('.story-comic-zoom-viewport');
  let opener;
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{if(opener?.isConnected)opener.focus({preventScroll:true});opener=null;});
  document.addEventListener('click',event=>{
    const target=event.target.closest?.('[data-story-zoom]');
    if(!target || !/^story-(?:udon|raptor)-comic-20261113\.webp$/.test(target.dataset.storyZoom))return;
    event.preventDefault();opener=target;
    title.textContent=target.dataset.storyTitle||'การ์ตูน 4 ช่อง';
    image.src='assets/'+target.dataset.storyZoom;image.alt=title.textContent;
    if(!dialog.open)dialog.showModal();
    viewport.scrollTop=0;viewport.scrollLeft=0;
  });
})();
