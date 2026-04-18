function showMessage(text) {
  document.getElementById("msg").innerText = text;
}

function redirect() {
  localStorage.setItem("auth", "true");
  window.location.href = "dashboard.html";
}

// 🔓 Vulnerável
function loginVulneravel() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user.includes("'--")) {
    showMessage(" Bypass realizado: senha ignorada!");
    redirect();
    return;
  }

  if (user === "admin" && pass === "123") {
    redirect();
  } else {
    showMessage(" Credenciais inválidas");
  }
}

// Seguro
function loginSeguro() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user.includes("'--")) {
    showMessage(" Tentativa bloqueada!");
    return;
  }

  if (user === "admin" && pass === "123") {
    redirect();
  } else {
    showMessage(" Login incorreto");
  }
}