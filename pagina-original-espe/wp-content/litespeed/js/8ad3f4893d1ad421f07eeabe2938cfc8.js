(function(){'use strict';function initRoot(root){if(!root||root.getAttribute('data-wespe-gs-init')==='1'){return}
root.setAttribute('data-wespe-gs-init','1');var trigger=root.querySelector('[data-wespe-gs-trigger]');var form=root.querySelector('[data-wespe-gs-form]');var input=root.querySelector('[data-wespe-gs-input]');if(!trigger||!form||!input){return}
var resultsUrl=root.getAttribute('data-wespe-results-url')||'/resultados/';var minLen=parseInt(root.getAttribute('data-wespe-min-chars')||'3',10);var minMsg=root.getAttribute('data-wespe-min-msg')||'';if(isNaN(minLen)||minLen<1){minLen=3}
function expand(){root.classList.add('is-expanded');window.setTimeout(function(){input.focus()},80)}
function collapse(){root.classList.remove('is-expanded')}
function goSearch(){var q=(input.value||'').trim();if(q.length<minLen){input.focus();input.setCustomValidity(minMsg||'Min '+minLen+' caracteres');input.reportValidity();return}
input.setCustomValidity('');var sep=resultsUrl.indexOf('?')>=0?'&':'?';window.location.href=resultsUrl+sep+encodeURIComponent('wespe_q')+'='+encodeURIComponent(q)}
trigger.addEventListener('click',function(e){e.preventDefault();if(!root.classList.contains('is-expanded')){expand()}});form.addEventListener('submit',function(e){e.preventDefault();goSearch()});input.addEventListener('input',function(){input.setCustomValidity('')});document.addEventListener('click',function(e){if(!root.classList.contains('is-expanded')){return}
if(root.contains(e.target)){return}
collapse()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('is-expanded')){collapse()}})}
function boot(){document.querySelectorAll('[data-wespe-global-search]').forEach(initRoot)}
if(document.readyState==='loading'){document.addEventListener('DOMContentLiteSpeedLoaded',boot)}else{boot()}
if(typeof elementorFrontend!=='undefined'&&elementorFrontend.hooks){elementorFrontend.hooks.addAction('frontend/element_ready/wespe_global_search.default',function($scope){var el=$scope[0]&&$scope[0].querySelector?$scope[0].querySelector('[data-wespe-global-search]'):null;if(el){initRoot(el)}})}})()
;