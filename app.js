// Basic form validation + accessible error messaging demo.
//
// Key ideas:
// - Read values from inputs
// - Validate and show field-level errors
// - Use ARIA attributes so assistive tech can understand errors
// - Focus the first invalid field on submit

// Grab the elements we need from the page.
const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#form-message");

if (!form || !nameInput || !emailInput || !passwordInput || !message) {
  throw new Error("Missing expected form elements.");
}

function setDescribedBy(input, ids) {
  const value = ids.filter(Boolean).join(" ");
  if (value) {
    input.setAttribute("aria-describedby", value);
  } else {
    input.removeAttribute("aria-describedby");
  }
}

function setError(input, errorEl, text, helpId) {
  errorEl.textContent = text;
  input.setAttribute("aria-invalid", "true");
  setDescribedBy(input, [helpId, errorEl.id]);
}

function clearError(input, errorEl, helpId) {
  errorEl.textContent = "";
  input.removeAttribute("aria-invalid");
  setDescribedBy(input, [helpId]);
}

function validateName() {
  const errorEl = document.querySelector("#name-error");
  const value = nameInput.value.trim();

  if (!value) {
    setError(nameInput, errorEl, "Enter your name.", "name-help");
    return false;
  }

  if (value.length < 4) {
    setError(nameInput, errorEl, "Name must be at least 4 characters.", "name-help");
    return false;
  }

  clearError(nameInput, errorEl, "name-help");
  return true;
}

function validateEmail() {
  const errorEl = document.querySelector("#email-error");
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value) {
    setError(emailInput, errorEl, "Enter your email address.", "email-help");
    return false;
  }

  if (!emailPattern.test(value)) {
    setError(emailInput, errorEl, "Use a valid email like name@example.com. :D", "email-help");
    return false;
  }

  clearError(emailInput, errorEl, "email-help");
  return true;
}

function validatePassword() {
  const errorEl = document.querySelector("#password-error");
  const value = passwordInput.value;

  if (!value) {
    setError(passwordInput, errorEl, "Enter a password, please.", "password-help");
    return false;
  }

  if (value.length < 8) {
    setError(passwordInput, errorEl, "Password must be at least 8 characters.", "password-help");
    return false;
  }

  clearError(passwordInput, errorEl, "password-help");
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "";
  message.className = "form-message";

  const checks = [
    { input: nameInput, ok: validateName() },
    { input: emailInput, ok: validateEmail() },
    { input: passwordInput, ok: validatePassword() }
  ];

  const firstInvalid = checks.find((c) => !c.ok);

  if (firstInvalid) {
    message.textContent = "Fix the highlighted fields and try again.";
    message.classList.add("error");
    firstInvalid.input.focus();
    return;
  }

  message.textContent = "Success! Your account details look good.";
  message.classList.add("success");
  form.reset();
  nameInput.focus();
});

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
