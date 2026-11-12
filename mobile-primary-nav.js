(() => {
  const nav = document.querySelector('.mobile-primary-nav');
  const dialog = document.querySelector('#bird-match');
  if (!nav || !dialog) return;
  const learnButton = nav.querySelector('[data-mobile-learn]');
  const panel = nav.querySelector('#mobile-learn-panel');
  panel.innerHTML = document.querySelector('.learn-species').innerHTML;
  panel.insertAdjacentHTML('beforeend','<a href="#/learn">ดู Bird School ทั้งหมด →</a>');
  function closeLearn(restore=false) {
    panel.hidden = true;
    learnButton.setAttribute('aria-expanded','false');
    if(restore)learnButton.focus();
  }
  learnButton.addEventListener('click',()=>{
    const open = panel.hidden;
    const menu = document.querySelector('.menu-toggle');
    if(menu.getAttribute('aria-expanded')==='true')menu.click();
    panel.hidden = !open;
    learnButton.setAttribute('aria-expanded',String(open));
  });
  panel.addEventListener('click',e=>{if(e.target.closest('a'))closeLearn();});
  document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))closeLearn();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closeLearn(true);});
  nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget))closeLearn();});
  nav.querySelector('[data-bird-match]').addEventListener('click',()=>closeLearn());
  addEventListener('hashchange',()=>closeLearn());
  const mainNav = document.querySelector('.site-header nav');
  mainNav.insertAdjacentHTML('beforeend','<a class="mobile-extra-link" href="#/characters">เพื่อนของเรา</a><a class="mobile-extra-link" href="#/contact">ติดต่อและติดตาม</a><a class="mobile-extra-link" href="#/privacy">ข้อมูลและความเป็นส่วนตัว</a>');
  mainNav.querySelectorAll('.mobile-extra-link').forEach(link=>link.addEventListener('click',()=>{
    const menu=document.querySelector('.menu-toggle');
    if(menu.getAttribute('aria-expanded')==='true')menu.click();
  }));
  document.querySelector('.menu-toggle').addEventListener('click',()=>closeLearn());
  function update() {
    const section = location.hash.replace(/^#\//, '').split(/[/?]/)[0];
    nav.querySelectorAll('a').forEach(link => {
      if (!dialog.open && link.dataset.mobileSection === section) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    nav.querySelector('[data-bird-match]').setAttribute('aria-expanded', String(dialog.open));
    if (!dialog.open && section==='learn') learnButton.setAttribute('aria-current','page');
    else learnButton.removeAttribute('aria-current');
  }
  addEventListener('hashchange',update);
  dialog.addEventListener('close',update);
  new MutationObserver(update).observe(dialog,{attributes:true,attributeFilter:['open']});
  const phone = matchMedia('(max-width:600px)');
  const header = document.querySelector('.site-header');
  if(header) new ResizeObserver(() => {
    nav.style.setProperty('--mobile-header-height',header.getBoundingClientRect().height+'px');
  }).observe(header);
  function headerAccess() {
    const header = document.querySelector('.site-header');
    if (header) {
      header.inert = header.dataset.cloudNav === 'hidden';
      nav.inert = header.dataset.cloudNav === 'hidden';
    }
  }
  new MutationObserver(headerAccess).observe(document.querySelector('.site-header'),{attributes:true,attributeFilter:['data-cloud-nav']});
  phone.addEventListener('change',headerAccess);
  headerAccess();
  update();
})();
