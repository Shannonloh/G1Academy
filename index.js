const formOpenBtn = document.querySelector("#form-open"),
  home = document.querySelector(".home"),
  formContainer = document.querySelector(".form_container"),
  formCloseBtn = document.querySelector(".form_close"),
  signupBtn = document.querySelector("#signup"),
  loginBtn = document.querySelector("#login"),
  pwShowHide = document.querySelectorAll(".pw_hide");

formOpenBtn.addEventListener("click", () => home.classList.add("show"));
formCloseBtn.addEventListener("click", () => home.classList.remove("show"));
pwShowHide.forEach((icon) => {
  icon.addEventListener("click", () => {
    let getPwInput = icon.parentElement.querySelector("input");
    if (getPwInput.type === "password") {
      getPwInput.type = "text";
      icon.classList.replace("uil-eye-slash", "uil-eye");
    } else {
      getPwInput.type = "password";
      icon.classList.replace("uil-eye", "uil-eye-slash");
    }
  });
});

signupBtn.addEventListener("click", (e) => {
  e.preventDefault();
  formContainer.classList.add("active");
});

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  formContainer.classList.remove("active");
});
const aboutLink = document.getElementById("about-link");
const aboutDropdown = document.getElementById("about-dropdown");

aboutLink.addEventListener("mouseenter", () => {
  aboutDropdown.style.display = "flex";
});

aboutLink.addEventListener("mouseleave", () => {
  setTimeout(() => {
    if (!aboutDropdown.matches(":hover")) {
      aboutDropdown.style.display = "none";
    }
  }, 100);
});

aboutDropdown.addEventListener("mouseenter", () => {
  aboutDropdown.style.display = "flex";
});

aboutDropdown.addEventListener("mouseleave", () => {
  aboutDropdown.style.display = "none";
});

const loginForm = document.querySelector(".login_form form");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const studentId = document.getElementById("studentId").value.trim();
  // alert("Login successful!\nWelcome " + studentId);
  window.location.href = "studentHome-sidebar.html";
});
