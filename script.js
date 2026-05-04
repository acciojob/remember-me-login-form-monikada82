// script.js

document.addEventListener("DOMContentLoaded", () => {
  const username = document.getElementById("username");
  const password = document.getElementById("password");
  const checkbox = document.getElementById("checkbox");
  const submitBtn = document.getElementById("submit");
  const existingBtn = document.getElementById("existing");

  // Show "Login as existing user" if credentials exist
  if (localStorage.getItem("username") && localStorage.getItem("password")) {
    existingBtn.style.display = "block";
  }

  // Handle form submission
  submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    alert(`Logged in as ${username.value}`);

    if (checkbox.checked) {
      localStorage.setItem("username", username.value);
      localStorage.setItem("password", password.value);
      existingBtn.style.display = "block";
    } else {
      localStorage.removeItem("username");
      localStorage.removeItem("password");
      existingBtn.style.display = "none";
    }
  });

  // Handle existing user login
  existingBtn.addEventListener("click", () => {
    const savedUser = localStorage.getItem("username");
    alert(`Logged in as ${savedUser}`);
  });
});
//your JS code here. If required.
