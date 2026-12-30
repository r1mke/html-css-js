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
  var polje = document.getElementById("razred");
  var greska = document.getElementById("razred_error");
  var ok = /^[1-4]$/.test(polje.value);

  prikazi(polje, greska, ok);
  return ok;
}
