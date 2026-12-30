var unos = document.getElementById("unos");
var dugme = document.getElementById("btn");
var rez = document.getElementById("rez");
var broj = document.getElementById("broj");

dugme.onclick = function() {
  var tekst = unos.value;
  var novo = tekst.replace(/[aeiou]/gi, "");

  rez.innerText = novo;
  // broj samoglasnika = razlika dužina starog i novog teksta
  broj.innerText = "Samoglasnika: " + (tekst.length - novo.length);
};
