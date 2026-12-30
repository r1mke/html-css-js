function prikazi(polje, greska, ok) {
  if (ok) {
    greska.style.visibility = "hidden";
    polje.style.borderColor = "black";
  } else {
    greska.style.visibility = "visible";
    polje.style.borderColor = "red";
  }
}

function validation() {
  var polje = document.getElementById("sifra");
  var greska = document.getElementById("sifra_error");
  var ok = /^[A-Z]{3}[0-9]{3}$/.test(polje.value);

  prikazi(polje, greska, ok);
  return ok;
}
