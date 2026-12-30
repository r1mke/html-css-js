var ime = document.getElementById("ime");
var dugme = document.getElementById("btn");
var naslov = document.getElementById("naslov");

dugme.onclick = function() {
  naslov.innerText = "Zdravo, " + ime.value + "!";
};
