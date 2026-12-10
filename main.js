(function () {
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function isEmail(value) {
    return value.length <= 254 && emailPattern.test(value);
  }

  function showError(form, input, message) {
    var error = form.querySelector("[data-error]");
    error.textContent = message;
    input.setAttribute("aria-invalid", "true");
    input.focus();
  }

  function reveal(panel, email) {
    var form = panel.querySelector("[data-signup-form]");
    var success = panel.querySelector("[data-success]");
    var detail = panel.querySelector("[data-success-detail]");
    form.hidden = true;
    success.hidden = false;
    detail.textContent =
      "If this were live, the guide would be on its way to " +
      email +
      ". This is a mockup, so nothing was emailed. Open it here.";
  }

  document.querySelectorAll("[data-signup-form]").forEach(function (form) {
    var emailInput = form.querySelector('input[type="email"]');

    emailInput.addEventListener("input", function () {
      var error = form.querySelector("[data-error]");
      if (error.textContent) {
        error.textContent = "";
        emailInput.removeAttribute("aria-invalid");
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = emailInput.value.trim();

      if (!email) {
        showError(form, emailInput, "Add your email so we know where to send the guide.");
        return;
      }

      if (!isEmail(email)) {
        showError(form, emailInput, "That email does not look quite right. Try name@email.com.");
        return;
      }

      form.querySelector("[data-error]").textContent = "";
      emailInput.setAttribute("aria-invalid", "false");

      // EMAIL PROVIDER: wire the real signup here later.
      // POST { firstName, email } to the email service, and only reveal the
      // success state after that request succeeds. This mockup does not call a
      // provider, store the address, or load any third-party script.
      var firstNameInput = form.querySelector('input[name="firstName"]');
      var payload = {
        firstName: firstNameInput ? firstNameInput.value.trim() : "",
        email: email
      };
      void payload;

      var origin = form.closest("[data-signup]");
      document.querySelectorAll("[data-signup]").forEach(function (panel) {
        reveal(panel, email);
      });
      var title = origin.querySelector(".success-title");
      if (title) {
        title.focus();
      }
    });
  });

  document.querySelectorAll(".faq-item").forEach(function (item) {
    var button = item.querySelector(".faq-q");
    button.addEventListener("click", function () {
      var willOpen = button.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".faq-item").forEach(function (other) {
        var otherButton = other.querySelector(".faq-q");
        var panel = other.querySelector(".faq-panel");
        var open = willOpen && other === item;
        other.classList.toggle("is-open", open);
        otherButton.setAttribute("aria-expanded", open ? "true" : "false");
        panel.setAttribute("aria-hidden", open ? "false" : "true");
      });
    });
  });
})();
