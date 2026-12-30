var unos = document.getElementById("unos");
var dugme = document.getElementById("btn");
var p1 = document.getElementById("p1");
var p2 = document.getElementById("p2");

dugme.onclick = function() {
  p1.innerText = unos.value;
  p2.innerHTML = unos.value;
};

// Upiši <b>tekst</b>:
// p1 (innerText) pokaže cijelu oznaku kao običan tekst,
// p2 (innerHTML) izvrši oznaku, pa se tekst podeblja.
