'use strict';

const en = document.documentElement.lang === 'en';
const language = document.querySelector('.language');
const sections = Array.from(document.querySelectorAll('main [id]'));
function rememberSection() {
  if (scrollY < 64) {
    language.hash = '';
    return;
  }
  const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const line = end ? innerHeight : innerHeight * .43;
  const current = sections.filter(s=>s.getBoundingClientRect().top < line).pop();
  language.hash = current ? current.id : '';
}
// Remember the reading position before focus moves back to the navigation.
let settle;
window.addEventListener('pageshow',rememberSection);
window.addEventListener('scroll',()=>{
  clearTimeout(settle);
  settle = setTimeout(rememberSection,160);
},{passive:true});

const images = document.querySelectorAll('a.enlarge');
if (images.length && typeof HTMLDialogElement !== 'undefined') {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby','figure-title');
  dialog.innerHTML = '<header><strong id="figure-title"></strong><button class="scale"></button><button class="close" autofocus></button></header><div class="viewport" tabindex="0"><img alt=""></div><p></p>';
  document.body.append(dialog);
  const canvas = dialog.querySelector('.viewport');
  const full = dialog.querySelector('img');
  const scale = dialog.querySelector('.scale');
  const close = dialog.querySelector('.close');
  close.textContent = en ? 'Close' : '关闭';
  dialog.querySelector('strong').textContent = en ? 'Figure' : '查看图件';
  function setSize(big) {
    canvas.classList.toggle('full', big);
    scale.textContent = big ? (en ? 'Fit' : '适应窗口') : (en ? 'Zoom in' : '放大');
    canvas.scrollTo(0,0);
  }
  scale.onclick = () => setSize(!canvas.classList.contains('full'));
  close.onclick = () => dialog.close();
  dialog.addEventListener('click',event=>{
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
  for (const link of images) link.addEventListener('click',event=>{
    if(event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
    event.preventDefault();
    const source = link.querySelector('img');
    full.src = source.currentSrc || link.href;
    full.alt = source.alt;
    dialog.querySelector('p').textContent = link.closest('figure').querySelector('figcaption').textContent;
    setSize(false);
    dialog.showModal();
  });
}
