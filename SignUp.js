$(document).ready(function () {
  const USER_KEY = "student_test_user";

  function displayMessage(text, type) {
    $("#message")
      .text(text)
      .removeClass()
      .addClass(type)
      .fadeIn(300)
      .delay(3000)
      .fadeOut(300);
  }

  if (sessionStorage.getItem("isLoggedIn") === "true") {
    window.location.href = "feedback.html";
    return;
  }

  $("#show-login").on("click", function (e) {
    e.preventDefault();
    $("#registration-section").hide();
    $("#login-section").show();
  });

  $("#show-register").on("click", function (e) {
    e.preventDefault();
    $("#login-section").hide();
    $("#registration-section").show();
  });

  $("#register-form").on("submit", function (e) {
    e.preventDefault();
    const username = $("#reg-username").val().trim();
    const password = $("#reg-password").val().trim();

    if (!username || !password) {
      displayMessage("Username and password are required.", "error");
      return;
    }

    if (JSON.parse(localStorage.student_test_user).username === username) {
      displayMessage("Test user already registered. Please login.", "error");
      return;
    }

    const userData = JSON.stringify({ username, password });
    localStorage.setItem(USER_KEY, userData);
    displayMessage("Registration successful! Please login.", "success");

    $("#register-form")[0].reset();
    $("#show-login").click();
  });

  $("#login-form").on("submit", function (e) {
    e.preventDefault();
    const username = $("#log-username").val().trim();
    const password = $("#log-password").val().trim();

    const storedData = localStorage.getItem(USER_KEY);

    if (!storedData) {
      displayMessage("No user registered. Please register first.", "error");
      return;
    }

    const user = JSON.parse(storedData);

    if (user.username === username && user.password === password) {
      sessionStorage.setItem("isLoggedIn", "true");
      sessionStorage.setItem("currentUsername", username);

      displayMessage("Login successful! Redirecting...", "success");

      setTimeout(function () {
        window.location.href = "feedback.html";
      }, 1000);
    } else {
      displayMessage("Invalid username or password.", "error");
    }
  });
});
