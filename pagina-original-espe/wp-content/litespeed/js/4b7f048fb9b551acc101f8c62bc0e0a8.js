(function(){function init(root){if(root.getAttribute('data-ucarr-evp-init')){return}
root.setAttribute('data-ucarr-evp-init','1');var filters=root.querySelector('.ucarr-evp__filters');if(filters){filters.querySelectorAll('select').forEach(function(sel){sel.addEventListener('change',function(){if(typeof filters.requestSubmit==='function'){filters.requestSubmit()}else{filters.submit()}})})}
var vp=root.querySelector('.ucarr-evp__viewport');var tr=root.querySelector('.ucarr-evp__track');var prev=root.querySelector('.ucarr-evp__nav-btn--prev');var next=root.querySelector('.ucarr-evp__nav-btn--next');if(!vp||!tr||!prev||!next){return}
function slideStep(){var slide=tr.querySelector('.ucarr-evp-slide');if(!slide){return vp.clientWidth*0.85}
var gap=parseFloat(getComputedStyle(tr).gap)||16;return slide.offsetWidth+gap}
function update(){var max=Math.max(0,tr.scrollWidth-vp.clientWidth);prev.disabled=vp.scrollLeft<=2;next.disabled=vp.scrollLeft>=max-2}
prev.addEventListener('click',function(){vp.scrollBy({left:-slideStep(),behavior:'smooth'})});next.addEventListener('click',function(){vp.scrollBy({left:slideStep(),behavior:'smooth'})});var scrollTimer;vp.addEventListener('scroll',function(){if(scrollTimer){window.cancelAnimationFrame(scrollTimer)}
scrollTimer=window.requestAnimationFrame(update)});window.addEventListener('resize',update);if(typeof ResizeObserver!=='undefined'){var ro=new ResizeObserver(update);ro.observe(vp);ro.observe(tr)}
update()}
function boot(){document.querySelectorAll('[data-ucarr-evp]').forEach(init)}
if(document.readyState==='loading'){document.addEventListener('DOMContentLiteSpeedLoaded',boot)}else{boot()}})()
;