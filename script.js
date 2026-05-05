document.addEventListener("DOMContentLoaded", function () {

  // ===== FORMULÁRIO =====
  const form = document.getElementById("formContato");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();

      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nome || !email || !mensagem) {
        alert("Preencha todos os campos!");
        return;
      }

      if (!emailValido.test(email)) {
        alert("E-mail inválido!");
        return;
      }

      alert("Mensagem enviada com sucesso!");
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