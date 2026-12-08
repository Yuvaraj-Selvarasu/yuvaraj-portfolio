"use strict";

// small helper to toggle the active class
function toggleActive(el) {
  el.classList.toggle("active");
}

// header + go top button
var header = document.querySelector("[data-header]");
var goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 10) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});

// mobile menu
var navToggleBtn = document.querySelector("[data-nav-toggle-btn]");
var navbar = document.querySelector("[data-navbar]");

navToggleBtn.addEventListener("click", function () {
  toggleActive(navToggleBtn);
  toggleActive(navbar);
  toggleActive(document.body);
});

// close the menu when a link is clicked
var navItems = document.querySelectorAll(".navbar-list li");

for (var i = 0; i < navItems.length; i++) {
  navItems[i].addEventListener("click", function () {
    navbar.classList.remove("active");
    navToggleBtn.classList.remove("active");
    document.body.classList.remove("active");
  });
}

// skills / tools tabs
var toggleBox = document.querySelector("[data-toggle-box]");
var toggleBtns = document.querySelectorAll("[data-toggle-btn]");
var skillsBox = document.querySelector("[data-skills-box]");

for (var j = 0; j < toggleBtns.length; j++) {
  toggleBtns[j].addEventListener("click", function () {
    // do nothing if this tab is already open
    if (this.classList.contains("active")) {
      return;
    }
    toggleActive(toggleBox);
    toggleActive(skillsBox);
    for (var k = 0; k < toggleBtns.length; k++) {
      toggleActive(toggleBtns[k]);
    }
  });
}

// light / dark theme
var themeBtn = document.querySelector("[data-theme-btn]");
var profilePic = document.getElementById("profilePic");
var profileImg = profilePic.querySelector("img");
var profileSources = profilePic.querySelectorAll("source");

function setTheme(theme) {
  var dark = theme === "dark";

  document.body.classList.remove("dark-theme", "light-theme");
  document.body.classList.add(dark ? "dark-theme" : "light-theme");

  if (dark) {
    themeBtn.classList.remove("active");
  } else {
    themeBtn.classList.add("active");
  }

  // the photo has a different version for each theme
  var photo = dark ? "image/pro-yuva.png" : "image/pro-yuva-lite.png";
  profileImg.src = photo;
  for (var n = 0; n < profileSources.length; n++) {
    profileSources[n].srcset = photo;
  }
}

var savedTheme = "light";
try {
  savedTheme = localStorage.getItem("theme") || "light";
} catch (err) {
  // localStorage can be blocked, just use light
}
setTheme(savedTheme);

themeBtn.addEventListener("click", function () {
  var newTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  setTheme(newTheme);
  try {
    localStorage.setItem("theme", newTheme);
  } catch (err) {}
});

// download CV
var pdfUrl =
  "https://raw.githubusercontent.com/Yuvaraj-Selvarasu/my-cv/main/Yuvaraj_Selvarasu.pdf";

function downloadPDF(button) {
  button.classList.add("active");

  var link = document.createElement("a");
  link.href = pdfUrl;
  link.download = "Yuvaraj_CV.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(function () {
    button.classList.remove("active");
  }, 5000);
}

// contact form - opens the mail app with the details filled in
var contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var message = document.getElementById("message").value;

  var body = "Name: " + name + "\nEmail: " + email + "\nPhone: " + phone + "\n\n" + message;
  var subject = "Portfolio message from " + name;

  window.location.href =
    "mailto:yuvarajselvi27@gmail.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  contactForm.reset();
});
