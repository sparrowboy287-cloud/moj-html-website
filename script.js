console.log("JavaScript radi!");
const dugme = document.getElementById("tema-dugme");

if (localStorage.getItem("tema") === "svetla") {
  document.body.classList.add("svetla-tema");
  dugme.textContent = "Tamna tema";
}

dugme.addEventListener("click", function () {
  document.body.classList.toggle("svetla-tema");

  if (document.body.classList.contains("svetla-tema")) {
    dugme.textContent = "Tamna tema";
    localStorage.setItem("tema", "svetla");
  } else {
    dugme.textContent = "Svetla tema";
    localStorage.setItem("tema", "tamna");
  }
});
