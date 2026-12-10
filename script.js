// Project 5: Signup form validator

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confPassInput = document.getElementById("confirmPassword");
const attemptsEl = document.getElementById("attempts");
let attempts = 0;

// factory functions
function makeMinLength(n) {
  return function (string) {
    return string.length >= n;
  };
}

function makePattern(expression) {
  return function (string) {
    return expression.test(string);
  };
}

function validateField(fieldValue, fieldRules, formValues) {
  for (const testRule of fieldRules) {
    if (testRule.rule(fieldValue, formValues) === false) {
      return testRule.message;
    }
  }
  return "";
}

function checkSpaces(fieldValue) {
  return fieldValue.trim().length > 0;
}

function matchesPassword(fieldValue, formValues) {
  return fieldValue === formValues.password;
}

// rules object
const rules = {
  name: [
    { rule: checkSpaces, message: "field required" },
    { rule: makeMinLength(2), message: "too short" },
  ],
  email: [
    { rule: checkSpaces, message: "field required" },
    { rule: makePattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/), message: "invalid email" },
  ],
  password: [
    { rule: checkSpaces, message: "field required" },
    { rule: makeMinLength(8), message: "too short" },
    { rule: makePattern(/\d/), message: "invalid password. Must include a number" },
    { rule: makePattern(/[A-Z]/), message: "invalid password. Must include an uppercase letter" },
  ],
  confirmPassword: [
    { rule: checkSpaces, message: "field required" },
    { rule: matchesPassword, message: "Passwords do not match!" },
  ],
};

function getFormValues() {
  const formValues = {
    name: nameInput.value,
    email: emailInput.value,
    password: passwordInput.value,
    confirmPassword: confPassInput.value,
  };
  return formValues;
}

function validateForm(formValues) {
  const errors = Object.keys(rules).reduce((acc, currentField) => {
    acc[currentField] = validateField(formValues[currentField], rules[currentField], formValues);
    return acc;
  }, {});
  if (Object.values(errors).some((message) => message !== "")) {
    const err = new Error("Form has errors");
    err.errors = errors;
    throw err;
  }
  return errors;
}

Object.keys(rules).forEach((fieldName) => {
  const input = document.getElementById(fieldName);
  input.addEventListener("blur", () => {
    const formValues = getFormValues();
    const message = validateField(input.value, rules[fieldName], formValues);
    setFieldError(fieldName, message);
  });
});

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formMessage = document.getElementById("form-message");
  const formValues = getFormValues();
  try {
    validateForm(formValues);
    formMessage.textContent = "Success";
    formMessage.hidden = false;
  } catch (e) {
    formMessage.hidden = true;
    for (const fieldName of Object.keys(e.errors)) {
      setFieldError(fieldName, e.errors[fieldName]);
    }
  } finally {
    attemptsEl.textContent = ++attempts;
  }
});

function setFieldError(fieldName, message) {
  const input = document.getElementById(fieldName);
  const error = document.getElementById(`${fieldName}-error`);
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
}
