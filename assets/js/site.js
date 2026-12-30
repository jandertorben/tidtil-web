// Seiten mit Landschaft: Die Kopfzeile ist ganz oben durchsichtig und bekommt beim Scrollen eine Fläche.
(function(){
  var top=document.getElementById("top");
  function set(){top.classList.toggle("light",scrollY>8)}
  addEventListener("scroll",set,{passive:true});set();
})();
