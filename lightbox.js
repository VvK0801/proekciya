(function(){
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `
    <button class="lb-close" aria-label="Закрыть"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <button class="lb-nav prev" aria-label="Назад"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button class="lb-nav next" aria-label="Вперёд"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
    <img src="" alt="">
    <div class="lb-cap"></div>
  `;
  document.body.appendChild(lb);
  const img = lb.querySelector('img');
  const cap = lb.querySelector('.lb-cap');
  let items = [], idx = 0, zoomed = false;

  function collect(){
    const cards = [...document.querySelectorAll('.port-card')];
    items = cards.map(c => {
      const im = c.querySelector('img');
      const t = c.querySelector('h3')?.textContent || im?.alt || '';
      const p = c.querySelector('p')?.textContent || '';
      return { src: im?.src, title: t, desc: p };
    });
  }
  function show(i){
    if(!items.length) return;
    idx = (i + items.length) % items.length;
    img.src = items[idx].src;
    img.alt = items[idx].title;
    cap.textContent = items[idx].title + (items[idx].desc ? ' — ' + items[idx].desc : '');
    img.classList.remove('zoomed'); zoomed = false;
  }
  function open(i){
    collect();
    if(!items.length) return;
    show(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    lb.classList.remove('open');
    document.body.style.overflow = '';
    img.classList.remove('zoomed'); zoomed = false;
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.port-card');
    if(card && !card.closest('.dir-card')){
      e.preventDefault();
      const all = [...document.querySelectorAll('.port-card')];
      open(all.indexOf(card));
    }
  });

  img.addEventListener('click', (e) => { e.stopPropagation(); zoomed = !zoomed; img.classList.toggle('zoomed', zoomed); });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.prev').addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.next').addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', (e) => { if(e.target === lb) close(); });

  document.addEventListener('keydown', (e) => {
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft') show(idx - 1);
    if(e.key === 'ArrowRight') show(idx + 1);
  });
})();