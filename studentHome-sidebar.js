const availCoursesLink = document.querySelector(".availCourses");
const enrollCoursesLink = document.querySelector(".enrollCourses");
const currentlyEnrolledLink = document.querySelector(".currentlyEnrolled");
const gradesGpaLink = document.querySelector(".gradesGPA");
const logOutLink = document.querySelector(".logOut");

availCoursesLink.addEventListener("click", function () {
  document.querySelector(
    ".mainArea-content"
  ).innerHTML = `<iframe src = "availCourses.html" class="iframe"></iframe>`;

  availCoursesLink.style.fontWeight = "bold";
  enrollCoursesLink.style.fontWeight = "";
  alreadyEnrolledLink.style.fontWeight = "";
  gradesGpaLink.style.fontWeight = "";
});

enrollCoursesLink.addEventListener("click", function () {
  document.querySelector(
    ".mainArea-content"
  ).innerHTML = `<iframe src = "enrollCourses.html" class="iframe"></iframe>`;

  availCoursesLink.style.fontWeight = "";
  enrollCoursesLink.style.fontWeight = "bold";
  currentlyEnrolledLink.style.fontWeight = "";
  gradesGpaLink.style.fontWeight = "";
});

currentlyEnrolledLink.addEventListener("click", function () {
  document.querySelector(
    ".mainArea-content"
  ).innerHTML = `<iframe src = "currentlyEnrolled.html" class="iframe"></iframe>`;

  availCoursesLink.style.fontWeight = "";
  enrollCoursesLink.style.fontWeight = "";
  currentlyEnrolledLink.style.fontWeight = "bold";
  gradesGpaLink.style.fontWeight = "";
});

gradesGpaLink.addEventListener("click", function () {
  document.querySelector(
    ".mainArea-content"
  ).innerHTML = `<iframe src = "gradesGPA.html" class="iframe"></iframe>`;

  availCoursesLink.style.fontWeight = "";
  enrollCoursesLink.style.fontWeight = "";
  currentlyEnrolledLink.style.fontWeight = "";
  gradesGpaLink.style.fontWeight = "bold";
});

// logOutLink.addEventListener("click, function() {
//   document.querySelector("")
// })
