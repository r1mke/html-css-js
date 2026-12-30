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
  var name = document.getElementById("name");
  var age = document.getElementById("age");
  var city = document.getElementById("city");
  var ne = document.getElementById("name_error");
  var ae = document.getElementById("age_error");
  var ce = document.getElementById("city_error");

  var okName = /^[A-Za-z]+$/.test(name.value);
  var okAge = /^[0-9]+$/.test(age.value);
  var okCity = city.value.length > 0;

  prikazi(name, ne, okName);
  prikazi(age, ae, okAge);
  prikazi(city, ce, okCity);

  return okName && okAge && okCity;
}
