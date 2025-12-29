// Signup
const signupForm = document.getElementById("signupForm");
const signupMessage = document.getElementById("signupMessage");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(signupForm).entries());
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
      });
      const result = await res.json();
      signupMessage.textContent = result.message;
      if (res.ok) signupForm.reset();
    } catch (err) {
      signupMessage.textContent = "Server error";
    }
  });
}

// Login
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(loginForm).entries());
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
      });
      const result = await res.json();
      loginMessage.textContent = result.message;
      if (res.ok) window.location.href = "/html/dashboard.html";
    } catch (err) {
      loginMessage.textContent = "Server error";
    }
  });
}
