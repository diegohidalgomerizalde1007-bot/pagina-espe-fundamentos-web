(function(){'use strict';function parseCfg(root){var raw=root.getAttribute('data-wespe-config');if(!raw){return{}}
try{return JSON.parse(raw)}catch(e){return{}}}
function qs(root,sel){return root.querySelector(sel)}
function qsa(root,sel){return Array.prototype.slice.call(root.querySelectorAll(sel))}
function lockBody(lock){if(lock){document.documentElement.classList.add('wespe-mnav--lock');document.body.classList.add('wespe-mnav--lock')}else{document.documentElement.classList.remove('wespe-mnav--lock');document.body.classList.remove('wespe-mnav--lock')}}
function bind(root){if(!root||root.getAttribute('data-wespe-mobile-nav')!=='1'){return}
if(root.dataset.wespeMnavBound==='1'){return}
root.dataset.wespeMnavBound='1';var cfg=parseCfg(root);var drawer=qs(root,'.wespe-mnav__drawer');var overlay=qs(root,'[data-wespe-mnav-overlay]');var trigger=qs(root,'.wespe-mnav__trigger');var track=qs(root,'.wespe-mnav__track');var l1Nav=qs(root,'.wespe-mnav__l1');if(!drawer||!track){return}
var sheets={l2:{},l3:{}};qsa(track,'.wespe-mnav__sheet--l2').forEach(function(el){var i1=el.getAttribute('data-i1');if(i1!==null){sheets.l2[i1]=el}});qsa(track,'.wespe-mnav__sheet--l3').forEach(function(el){var i1=el.getAttribute('data-i1');var i2=el.getAttribute('data-i2');if(i1!==null&&i2!==null){if(!sheets.l3[i1]){sheets.l3[i1]={}}
sheets.l3[i1][i2]=el}});function setSheet(el,on){if(!el){return}
if(on){el.removeAttribute('hidden');el.setAttribute('aria-hidden','false');el.classList.add('is-active')}else{el.setAttribute('hidden','');el.setAttribute('aria-hidden','true');el.classList.remove('is-active')}}
function hideAllSubSheets(){Object.keys(sheets.l2).forEach(function(k){setSheet(sheets.l2[k],!1)});Object.keys(sheets.l3).forEach(function(k1){Object.keys(sheets.l3[k1]).forEach(function(k2){setSheet(sheets.l3[k1][k2],!1)})});track.setAttribute('data-wespe-depth','0')}
function openDrawer(){drawer.removeAttribute('hidden');if(overlay){overlay.removeAttribute('hidden');overlay.removeAttribute('aria-hidden')}
root.classList.add('is-open');if(trigger){trigger.setAttribute('aria-expanded','true')}
if(cfg.lockBody){lockBody(!0)}}
function closeDrawer(){drawer.setAttribute('hidden','');if(overlay){overlay.setAttribute('hidden','');overlay.setAttribute('aria-hidden','true')}
root.classList.remove('is-open');if(trigger){trigger.setAttribute('aria-expanded','false')}
if(cfg.lockBody){lockBody(!1)}
hideAllSubSheets()}
function showL2(i1){openDrawer();hideAllSubSheets();var p=sheets.l2[String(i1)];if(p){setSheet(p,!0)}
track.setAttribute('data-wespe-depth','2')}
function showL3(i1,i2){if(!root.classList.contains('is-open')){openDrawer()}
hideAllSubSheets();var p=sheets.l3[String(i1)]&&sheets.l3[String(i1)][String(i2)];if(p){setSheet(p,!0)}
track.setAttribute('data-wespe-depth','3')}
if(trigger){trigger.addEventListener('click',function(ev){ev.preventDefault();if(root.classList.contains('is-open')){closeDrawer()}else{openDrawer();hideAllSubSheets()}})}
if(overlay&&cfg.closeOnOverlay){overlay.addEventListener('click',function(){closeDrawer()})}
root.addEventListener('click',function(ev){var t=ev.target;if(t.closest('[data-wespe-mnav-close]')){ev.preventDefault();closeDrawer();return}
var goL2=t.closest('[data-wespe-go-l2]');if(goL2&&root.contains(goL2)){ev.preventDefault();var i1=goL2.getAttribute('data-i1');if(i1!==null){showL2(i1)}
return}
var goL3=t.closest('[data-wespe-go-l3]');if(goL3&&root.contains(goL3)){ev.preventDefault();var a1=goL3.getAttribute('data-i1');var a2=goL3.getAttribute('data-i2');if(a1!==null&&a2!==null){showL3(a1,a2)}
return}
var back=t.closest('[data-wespe-back]');if(back&&root.contains(back)){ev.preventDefault();var to=back.getAttribute('data-wespe-back');if(to==='l1'){closeDrawer()}else if(to==='l2'){var bi1=back.getAttribute('data-i1');if(bi1!==null){showL2(bi1)}}}});if(cfg.extraOpenSelectors){cfg.extraOpenSelectors.split(',').forEach(function(sel){sel=sel.trim();if(!sel){return}
document.addEventListener('click',function(ev){if(!ev.target.closest(sel)){return}
ev.preventDefault();if(l1Nav){l1Nav.scrollIntoView({behavior:'smooth',block:'start'});var first=l1Nav.querySelector('button, a');if(first&&typeof first.focus==='function'){first.focus()}}})})}
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&root.classList.contains('is-open')){closeDrawer()}})}
function boot(scope){var r=scope||document;r.querySelectorAll('[data-wespe-mobile-nav="1"]').forEach(bind)}
if(document.readyState==='loading'){document.addEventListener('DOMContentLiteSpeedLoaded',function(){boot(document)})}else{boot(document)}
if(typeof window.elementorFrontend!=='undefined'&&window.elementorFrontend.hooks){window.elementorFrontend.hooks.addAction('frontend/element_ready/wespe_mobile_offcanvas_nav',function($scope){var el=$scope&&$scope[0]?$scope[0]:null;if(el){boot(el)}})}})()
;