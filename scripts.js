document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. MENU RESPONSIVO PARA DISPOSITIVOS MÓVEIS ---
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-item");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Fecha o menu móvel automaticamente ao clicar em um item da âncora
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });


    // --- 2. ALTERNADOR DE TEMA CLARO / ESCURO ---
    const themeToggle = document.getElementById("themeToggle");
    
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        
        if (document.body.classList.contains("light-theme")) {
            themeToggle.textContent = "☀️";
        } else {
            themeToggle.textContent = "🌙";
        }
    });


    // --- 3. VALIDAÇÃO OBRIGATÓRIA E SIMULAÇÃO DE ENVIO ---
    const form = document.getElementById("formContato");
    const successModal = document.getElementById("successModal");
    const closeModal = document.getElementById("closeModal");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Bloqueia o comportamento padrão de atualizar a página

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        const erroNome = document.getElementById("erroNome");
        const erroEmail = document.getElementById("erroEmail");
        const erroMensagem = document.getElementById("erroMensagem");

        let isValid = true;

        // Limpa avisos anteriores
        erroNome.textContent = "";
        erroEmail.textContent = "";
        erroMensagem.textContent = "";

        // Validação do campo Nome
        if (nome === "") {
            erroNome.textContent = "O campo nome é obrigatório.";
            isValid = false;
        }

        // Validação do campo E-mail com regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            erroEmail.textContent = "O campo e-mail é obrigatório.";
            isValid = false;
        } else if (!emailRegex.test(email)) {
            erroEmail.textContent = "Insira um formato de e-mail válido (ex: usuario@dominio.com).";
            isValid = false;
        }

        // Validação do campo Mensagem
        if (mensagem === "") {
            erroMensagem.textContent = "O campo mensagem é obrigatório.";
            isValid = false;
        }

        // Se passar nas validações lógicas, executa a simulação
        if (isValid) {
            form.reset(); // Limpa as caixas de input
            successModal.style.display = "flex"; // Abre a modal estilizada na tela
        }
    });

    // Fechamento da Caixa Modal
    closeModal.addEventListener("click", () => {
        successModal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === successModal) {
            successModal.style.display = "none";
        }
    });
});







