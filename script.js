document.addEventListener("DOMContentLoaded", function () {

  // ===== FORMULÁRIO =====
  const form = document.getElementById("formContato");
  const status = document.getElementById("status");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();

      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nome || !email || !mensagem) {
        status.textContent = "Preencha todos os campos!";
        status.style.color = "red";
        return;
      }

      if (!emailValido.test(email)) {
        status.textContent = "E-mail inválido!";
        status.style.color = "red";
        return;
      }

      status.textContent = "Mensagem enviada com sucesso!";
      status.style.color = "lightgreen";

      form.reset();
    });
  }

  // ===== TEMA CLARO/ESCURO =====
  const btn = document.getElementById("temaBtn");

  if (btn) {
    btn.addEventListener("click", () => {
      document.body.classList.toggle("light");
    });
  }

  // ===== ANIMAÇÃO ENTRE PÁGINAS =====
  const links = document.querySelectorAll(".menu a");

  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const url = this.href;

      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = url;
      }, 400);
    });
  });

});
