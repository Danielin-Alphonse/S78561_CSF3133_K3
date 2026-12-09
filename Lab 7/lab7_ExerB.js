// Contact button handler on the coach profile card
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent = "DM @KampusFitUMT or drop by the Sports Complex Weight Room (Mon–Fri, 5 PM).";
});

// Form completion progress bar (25% per filled field out of 4 required fields)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressText = document.getElementById("form-progress-text");
const membershipForm = document.getElementById("membership-form");
const submitFeedback = document.getElementById("submit-feedback");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressText.textContent = "Ready to submit!";
  } else {
    progressText.textContent = percentage + "% completed";
    submitFeedback.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  updateFormProgress();
  submitFeedback.textContent = "Pass locked in! Welcome to KampusFit Gym Club.";
});