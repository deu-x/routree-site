// ヘッダーの下の線: 少しスクロールしたら出す
(function(){
  var h=document.querySelector('.site-header'); if(!h) return;
  function f(){ h.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll',f,{passive:true}); f();
})();
