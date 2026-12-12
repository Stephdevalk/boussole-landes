// Script commun des pages communes de La Boussole.
// Mesure d'audience : à brancher ici (GoatCounter, sans cookies).


// Estimation en ligne : les boutons « Estimation offerte » des pages communes
// mènent vers /estimation/, avec la commune déjà remplie.
(function(){
  var p=location.pathname.replace(/^\/|\/$/g,'').split('/')[0];
  if(!p||p==='estimation'||p==='stephan-de-valk') return;
  var url='/estimation/?c='+encodeURIComponent(p);
  document.querySelectorAll('a.btn.gold').forEach(function(a){
    var h=a.getAttribute('href')||'';
    if(h==='#contact'||h.indexOf('mailto:')===0){
      a.setAttribute('href',url);
      if(h.indexOf('mailto:')===0) a.textContent='Estimer ma maison en ligne';
    }
  });
})();
