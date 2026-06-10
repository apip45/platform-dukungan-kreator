document.addEventListener("DOMContentLoaded", () => {
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  const setActiveTab = (tab) => {
    const isLogin = tab === "login";
    tabLogin.classList.toggle("is-active", isLogin);
    tabRegister.classList.toggle("is-active", !isLogin);
    loginForm.classList.toggle("hidden", !isLogin);
    registerForm.classList.toggle("hidden", isLogin);
  };

  tabLogin.addEventListener("click", () => setActiveTab("login"));
  tabRegister.addEventListener("click", () => setActiveTab("register"));

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Registrasi berhasil! Silakan login dengan akun demo.");
    setActiveTab("login");
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === "kreator@demo.com" && password === "123456") {
      window.location.href = "home.html";
      return;
    }

    alert("Login gagal. Gunakan akun demo: kreator@demo.com / 123456.");
  });

  setActiveTab("login");
});
