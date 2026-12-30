var a = document.getElementById("a");
var b = document.getElementById("b");
var dugme = document.getElementById("btn");
var zbir = document.getElementById("zbir");
var razlika = document.getElementById("razlika");

dugme.onclick = function() {
  var x = parseInt(a.value);
  var y = parseInt(b.value);
  zbir.innerText = "Zbir: " + (x + y);
  razlika.innerText = "Razlika: " + (x - y);
};
