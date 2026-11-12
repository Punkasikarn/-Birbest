(() => {
  const profiles=Object.freeze([
    Object.freeze({id:'millet',name:'อุด้ง & เต้าหู้',handle:'udon_taohu.cockatiel',url:'https://www.instagram.com/udon_taohu.cockatiel/',species:'ค็อกคาเทล',bio:'คนหนึ่งช่างฝัน อีกคนช่างป่วน สองเพื่อนซี้ประจำบ้าน',photo:Object.freeze({file:'real-udon-taohu-profile-source.png',width:491,height:244,x:50,y:91,size:112})}),
    Object.freeze({id:'sunny',name:'แรปเตอร์',handle:'raptor.sunconure',url:'https://www.instagram.com/raptor.sunconure/',species:'ซันคอนัว',bio:'ไดโนเสาร์ตัวจิ๋ว ชอบเต้นและฟังเพลง',photo:Object.freeze({file:'real-raptor-profile-source.png',width:633,height:289,x:23,y:75,size:130})})
  ]);
  // Frame only the avatar area; keep the founder's source screenshots unmodified.
  const portrait=p=>`<span class="real-friend-avatar"><img src="assets/${p.photo.file}" alt="${p.name}" width="${p.photo.width}" height="${p.photo.height}" loading="lazy" style="width:${p.photo.width/p.photo.size*100}%;left:${-p.photo.x/p.photo.size*100}%;top:${-p.photo.y/p.photo.size*100}%"></span>`;
  const markup=items=>`<div class="section-heading"><p class="eyebrow">THE REAL LITTLE FRIENDS</p><h2>รู้จักเพื่อนตัวจริง</h2><p>นอกโลกนิทาน ยังมีเรื่องน่ารักในชีวิตจริงให้ติดตาม</p></div><div class="real-friend-profiles">${items.map(p=>`<article class="real-friend-profile"><div class="real-friend-identity"><img src="assets/social/instagram.svg" alt="" width="28" height="28" loading="lazy"><span>Instagram</span><span class="real-friend-species">${p.species}</span></div><div class="real-friend-person">${portrait(p)}<div><h3>${p.name}</h3><p class="real-friend-handle">@${p.handle}</p></div></div><p class="real-friend-bio">${p.bio}</p><a class="real-friend-follow" href="${p.url}" target="_blank" rel="noopener noreferrer"><span>ตามไปดูชีวิตจริง</span><span aria-hidden="true">↗</span><span class="skip">เปิดในแท็บใหม่</span></a></article>`).join('')}</div>`;
  window.BirbestRealFriends=Object.freeze({profiles});
  const friends=document.querySelector('#home-view #friends');
  if(friends && !document.querySelector('#real-friends')){
    const section=document.createElement('section');
    section.id='real-friends';section.className='real-friends section';
    section.innerHTML=markup(profiles);friends.after(section);
  }
  const view=document.querySelector('#route-view');
  function attach(){
    if(!view || view.querySelector('.real-friends'))return;
    const route=location.hash.replace(/^#\//,'').split('?')[0];
    if(!/^characters(?:\/(?:millet|sunny))?$/.test(route))return;
    const id=route.split('/')[1];
    const items=id?profiles.filter(p=>p.id===id):profiles;
    const section=document.createElement('section');
    section.className='real-friends';section.innerHTML=markup(items);
    view.append(section);
  }
  if(view)new MutationObserver(attach).observe(view,{childList:true});
  addEventListener('hashchange',attach);attach();
})();
