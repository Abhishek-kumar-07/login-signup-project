"use strict";

/* ---------------------------
   Helper: Email Validation
---------------------------- */
function isValidEmail(email) {
  // Basic email regex (good enough for frontend validation)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/* ---------------------------
   Helper: Show message
---------------------------- */
function showMsg(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
}

/* ---------------------------
   Toggle Password Show/Hide
---------------------------- */
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("toggle-btn")) {
    const inputId = e.target.getAttribute("data-toggle");
    const input = document.getElementById(inputId);
    if (!input) return;

    if (input.type === "password") {
      input.type = "text";
      e.target.textContent = "Hide";
    } else {
      input.type = "password";
      e.target.textContent = "Show";
    }
  }
});

/* =========================================================
   SIGNUP LOGIC (save data in localStorage for demo)
========================================================= */
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Inputs
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const pass = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    // Clear messages
    showMsg("nameMsg", "");
    showMsg("signupEmailMsg", "");
    showMsg("signupPassMsg", "");
    showMsg("confirmPassMsg", "");
    showMsg("signupSuccessMsg", "");

    let ok = true;

    // Name validation
    if (name.length < 2) {
      showMsg("nameMsg", "Name must be at least 2 characters.");
      ok = false;
    }

    // Email validation
    if (!isValidEmail(email)) {
      showMsg("signupEmailMsg", "Please enter a valid email.");
      ok = false;
    }

    // Password validation
    if (pass.length < 6) {
      showMsg("signupPassMsg", "Password must be at least 6 characters.");
      ok = false;
    }

    // Confirm password
    if (confirm !== pass) {
      showMsg("confirmPassMsg", "Passwords do not match.");
      ok = false;
    }

    if (!ok) return;

    // Save user (demo only)
    const user = { name, email, pass };
    localStorage.setItem("demoUser", JSON.stringify(user));

    showMsg("signupSuccessMsg", "Signup successful! Now you can login.");
    signupForm.reset();
  });
}

/* =========================================================
   LOGIN LOGIC (match with localStorage demoUser)
========================================================= */
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  // Optional: remember email
  const savedEmail = localStorage.getItem("rememberEmail");
  if (savedEmail) document.getElementById("loginEmail").value = savedEmail;

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPassword").value;

    // Clear messages
    showMsg("loginEmailMsg", "");
    showMsg("loginPassMsg", "");
    showMsg("loginSuccessMsg", "");

    let ok = true;

    // Email validation
    if (!isValidEmail(email)) {
      showMsg("loginEmailMsg", "Please enter a valid email.");
      ok = false;
    }

    // Password empty check
    if (pass.length === 0) {
      showMsg("loginPassMsg", "Password cannot be empty.");
      ok = false;
    }

    if (!ok) return;

    // Check saved demo user
    const userStr = localStorage.getItem("demoUser");
    if (!userStr) {
      showMsg("loginPassMsg", "No user found. Please signup first.");
      return;
    }

    const user = JSON.parse(userStr);

    if (user.email === email && user.pass === pass) {
      // Remember me
      const remember = document.getElementById("rememberMe").checked;
      if (remember) localStorage.setItem("rememberEmail", email);
      else localStorage.removeItem("rememberEmail");

      showMsg("loginSuccessMsg", `Login successful! Welcome, ${user.name}.`);

      // Demo: redirect (optional)
      // window.location.href = "dashboard.html";
      loginForm.reset();
    } else {
      showMsg("loginPassMsg", "Invalid email or password.");
    }
  });
}
