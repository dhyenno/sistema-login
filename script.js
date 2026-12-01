const formRegistro = document.getElementById("formRegistro");
const formLogin = document.getElementById("formLogin");

// CADASTRO
if (formRegistro) {
  formRegistro.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    if (nome.length === 0 || senha.length < 8) {
      mensagem.textContent =
        "Preencha os dados corretamente. A senha deve ter pelo menos 8 caracteres.";
      return;
    }

    // Verifica se já existe uma conta com este e-mail
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    const existe = usuarios.some((usuario) => usuario.email === email);

    if (existe) {
      mensagem.textContent = "Este e-mail já está cadastrado!";
      return;
    }

    // Guarda a conta para este projeto de aprendizagem
    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensagem.textContent = "Cadastro realizado! A redirecionar para o login...";

    formRegistro.reset();

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  });
}

// LOGIN
if (formLogin) {
  formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    const usuario = usuarios.find(
      (usuario) => usuario.email === email && usuario.senha === senha,
    );

    if (!usuario) {
      mensagem.textContent = "E-mail ou senha incorretos!";
      return;
    }

    // Guarda o utilizador que iniciou sessão
    sessionStorage.setItem(
      "usuarioLogado",
      JSON.stringify({
        nome: usuario.nome,
        email: usuario.email,
      }),
    );

    window.location.href = "painel.html";
  });
}
