document.addEventListener("DOMContentLoaded", function() {
    
    // Ação do botão "Saiba Mais" na seção principal
    const btnSaibaMais = document.getElementById("btn-saiba-mais");
    
    btnSaibaMais.addEventListener("click", function() {
        const secaoPilares = document.getElementById("pilares");
        // Faz a tela rolar suavemente até a seção dos pilares
        secaoPilares.scrollIntoView({ behavior: 'smooth' });
    });

    // Manipulação do Formulário de Newsletter
    const formulario = document.getElementById("form-newsletter");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");

    formulario.addEventListener("submit", function(evento) {
        // Evita que a página recarregue ao enviar o formulário
        evento.preventDefault(); 
        
        const emailDigitado = document.getElementById("email-input").value;
        
        // Aqui você poderia integrar com um serviço de e-mail real.
        console.log("E-mail cadastrado com sucesso: " + emailDigitado);

        // Esconde o formulário e mostra a mensagem de sucesso
        formulario.style.display = "none";
        mensagemSucesso.classList.remove("escondido");
    });
});