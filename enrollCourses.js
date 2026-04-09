const enrollButtons = document.querySelectorAll('.enroll-btn');

enrollButtons.forEach(button => {
  button.addEventListener('click', () => {
    const courseRow = button.closest('.course');
    const alreadyEnrolled = courseRow.getAttribute('data-enrolled') === 'true';
    let capacity = parseInt(courseRow.dataset.capacity);
    const message = courseRow.querySelector('.message');

    if (alreadyEnrolled) {
      message.textContent = "You have already enrolled in this course.";
      message.className = "message error";
      button.style.display = "none";
      return;
    }

    if (capacity > 0) {
      capacity -= 1;
      courseRow.dataset.capacity = capacity;
      courseRow.dataset.enrolled = 'true';
      message.textContent = "You have successfully enrolled!";
      message.className = "message success";
      button.style.display = "none";
    } else {
      message.textContent = "Sorry, this course is full.";
      message.className = "message error";
      button.style.display = "none";
    }
  });
});
