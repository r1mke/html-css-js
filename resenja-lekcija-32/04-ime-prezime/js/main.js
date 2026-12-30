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
  var polje = document.getElementById("ime");
  var greska = document.getElementById("ime_error");
  var ok = /^[A-Za-z ]+$/.test(polje.value);

  prikazi(polje, greska, ok);
  return ok;
}
