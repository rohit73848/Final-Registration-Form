let plan = document.querySelector("#plan");
let bio = document.querySelector("#bio");
let planError = document.querySelector("#plan-error");
let bioError = document.querySelector("#bio-error");
let finalMessage = document.querySelector("#final-message");
let form = document.querySelector("#membership-form");

form.addEventListener("submit", function (eve) {
  eve.preventDefault();
  planError.textContent = "";
  bioError.textContent = "";

  let planVal = plan.value;
  let bioVal = bio.value;

  if (planVal === "") {
    planError.textContent = "Please select a membership plan!";
  }
  if (bioVal.length < 20) {
    bioError.textContent = "Bio must be at least 20 characters!";
  }
  if (planVal !== "" && bioVal.length >= 20) {
    finalMessage.classList.add("success-text");
    finalMessage.textContent = `Successfully registered for ${planVal} plan!`;
  }
});
