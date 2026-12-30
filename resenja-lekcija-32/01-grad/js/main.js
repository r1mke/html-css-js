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
  var polje = document.getElementById("grad");
  var greska = document.getElementById("grad_error");
  var ok = polje.value.length > 0;

  prikazi(polje, greska, ok);
  return ok;
}
