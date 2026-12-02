(function(){
var b=document.getElementById('burger'),n=document.getElementById('mainnav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});}
var d=document.querySelectorAll('.dropbtn');
d.forEach(function(x){x.addEventListener('click',function(e){var li=x.parentNode;var o=li.classList.toggle('open');x.setAttribute('aria-expanded',o?'true':'false');});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.has-drop.open').forEach(function(l){l.classList.remove('open');});if(n){n.classList.remove('open');}if(b){b.setAttribute('aria-expanded','false');}}});
var f=document.getElementById('fab'),ft=document.querySelector('footer');
if(f&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(en){f.classList.toggle('fab-hide',en[0].isIntersecting);}).observe(ft);}
})();
