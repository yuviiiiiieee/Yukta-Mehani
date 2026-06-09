(function () {
  "use strict";

  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const toggleBtn = document.getElementById("toggle-password");

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, errorEl, message) {
    const field = input.closest(".field");
    if (message) {
      field.classList.add("has-error");
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", "true");
    } else {
      field.classList.remove("has-error");
      errorEl.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      setFieldError(emailInput, emailError, "Email is required.");
      return false;
    }
    if (!EMAIL_RE.test(value)) {
      setFieldError(emailInput, emailError, "Enter a valid email address.");
      return false;
    }
    setFieldError(emailInput, emailError, "");
    return true;
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
      setFieldError(passwordInput, passwordError, "Password is required.");
      return false;
    }
    if (value.length < 8) {
      setFieldError(passwordInput, passwordError, "Password must be at least 8 characters.");
      return false;
    }
    setFieldError(passwordInput, passwordError, "");
    return true;
  }

  function setStatus(message, type) {
    formStatus.textContent = message;
    formStatus.classList.remove("is-error", "is-success");
    if (type) {
      formStatus.classList.add("is-" + type);
    }
  }

  emailInput.addEventListener("blur", validateEmail);
  passwordInput.addEventListener("blur", validatePassword);
  emailInput.addEventListener("input", function () {
    if (emailInput.closest(".field").classList.contains("has-error")) validateEmail();
  });
  passwordInput.addEventListener("input", function () {
    if (passwordInput.closest(".field").classList.contains("has-error")) validatePassword();
  });

  toggleBtn.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    toggleBtn.textContent = isPassword ? "Hide" : "Show";
    toggleBtn.setAttribute("aria-pressed", String(isPassword));
    toggleBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
    passwordInput.focus();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    setStatus("", null);

    const emailValid = validateEmail();
    const passwordValid = validatePassword();
    if (!emailValid || !passwordValid) {
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Signing in...";

    // Simulated authentication request. Replace with a real API call.
    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Sign in";
      setStatus("Signed in successfully. Redirecting...", "success");
    }, 900);
  });
})();
