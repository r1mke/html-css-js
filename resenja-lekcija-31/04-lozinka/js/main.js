var lozinka = document.getElementById("lozinka");
var dugme = document.getElementById("btn");
var rez = document.getElementById("rez");

dugme.onclick = function() {
  var tekst = lozinka.value;
  var dugacka = tekst.length >= 6;
  var imaCifru = /[0-9]/.test(tekst);

  if (dugacka && imaCifru) {
    rez.innerText = "Ispravno";
  } else {
    rez.innerText = "Pogrešno";
  }
};
