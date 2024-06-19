// DOM Elements
const menuIcon = document.querySelector(".responsive-menu-icon")
const modalbg = document.querySelector(".bground");
const modalBtn = document.querySelectorAll(".modal-btn");
const formData = document.querySelectorAll(".formData");

menuIcon.addEventListener("click", editNav);

// launch modal event
modalBtn.forEach((btn) => btn.addEventListener("click", launchModal));

function editNav() {
  const topNav = document.querySelector("#myTopnav");
  topNav.classList.toggle("responsive")
}
// launch modal form
function launchModal() {
  modalbg.style.display = "block";
}


