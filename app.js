
// Progressive enhancement only: slider zones, tabs, nav work without JS (JS-stripped phone preview).
document.querySelectorAll('.ba').forEach(function(ba){
 var range=ba.querySelector('input[type=range]');if(!range)return;
 ba.classList.add('js-on'); /* zones off, native range drag on */
 function set(){ba.style.setProperty('--pos',range.value+'%');}
 range.addEventListener('input',set);
 ba.querySelectorAll('.z-in').forEach(function(r,i){
  function sync(){range.value=i*10+5;set();} /* stage chips tap radios even with JS on */
  r.addEventListener('change',sync);r.addEventListener('click',sync);});
 set();
});
document.querySelectorAll('nav.main a').forEach(function(a){
 a.addEventListener('click',function(){
  var t=document.querySelector('.menu-toggle');if(t)t.checked=false;});
});
