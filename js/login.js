/**
 * Login page — frontend only (UX helpers, no authentication).
 * Set window.__loginDesignMode = false when the form POSTs to PHP.
 */
(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("uni-email");
  var passwordInput = document.getElementById("password");

  if (!form || !emailInput || !passwordInput) return;

  function clearErrors() {
    form.querySelectorAll(".form-group.has-error").forEach(function (el) {
      el.classList.remove("has-error");
    });
  }

  form.addEventListener("submit", function (e) {
    clearErrors();

    var email = emailInput.value.trim();
    var pass = passwordInput.value;
    var ok = true;

    if (!email) {
      emailInput.closest(".form-group").classList.add("has-error");
      ok = false;
    }
    if (!pass) {
      passwordInput.closest(".form-group").classList.add("has-error");
      ok = false;
    }

    if (!ok) {
      e.preventDefault();
      if (!email) emailInput.focus();
      else passwordInput.focus();
      return;
    }

    if (typeof window.__loginDesignMode !== "undefined" && window.__loginDesignMode === false) {
      return;
    }

    e.preventDefault();
  });
})();
