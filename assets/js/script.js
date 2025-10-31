document.addEventListener("DOMContentLoaded", function() {
    const modalOverlay = document.getElementById("modalOverlay");
    const acceptButton = document.getElementById("acceptButton");

    // Verifica se o usuário já aceitou a política
    if (localStorage.getItem("privacyAccepted") !== "true") {
        // Se não aceitou, mostra o modal
        modalOverlay.classList.remove("hidden");
    }

    // Adiciona evento de clique ao botão para fechar o modal
    acceptButton.addEventListener("click", function() {
        // Esconde o modal
        modalOverlay.classList.add("hidden");
        // Salva a preferência do usuário no localStorage
        localStorage.setItem("privacyAccepted", "true");
    });
});