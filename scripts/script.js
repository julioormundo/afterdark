// interações do lado do cliente

document.addEventListener("DOMContentLoaded", function () {
    // Atualiza o ano do rodapé automaticamente
    const yearElement = document.querySelector("#currentYear");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Abre e fecha o menu em telas menores.
    const menuToggle = document.querySelector("#menuToggle");
    const mainNav = document.querySelector("#mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const menuIsOpen = mainNav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", menuIsOpen);
            menuToggle.textContent = menuIsOpen ? "✕" : "☰";
        });
    }

    // Validação adicional do formulário com JavaScript.
    const feedbackForm = document.querySelector("#feedbackForm");
    if (feedbackForm) {
        feedbackForm.addEventListener("submit", function (event) {
            const nameInput = document.querySelector("#nome");
            const titleInput = document.querySelector("#titulo");
            const commentInput = document.querySelector("#comentario");
            const feedback = document.querySelector("#formFeedback");
            const namePattern = /^[A-Za-zÀ-ÿ ]{3,60}$/;

            feedback.textContent = "";

            if (!namePattern.test(nameInput.value.trim())) {
                event.preventDefault();
                feedback.textContent = "Confira o nome: use pelo menos 3 letras, sem números.";
                nameInput.focus();
                return;
            }

            if (titleInput.value.trim().length < 2) {
                event.preventDefault();
                feedback.textContent = "Informe o nome da obra (pelo menos 2 caracteres).";
                titleInput.focus();
                return;
            }

            if (commentInput.value.trim().length < 10) {
                event.preventDefault();
                feedback.textContent = "Sua recomendação precisa ter pelo menos 10 caracteres.";
                commentInput.focus();
            }
        });
    }

    // Lê os parâmetros GET da URL e exibe os valores na página.
    const submittedData = document.querySelector("#submittedData");
    if (submittedData) {
        const params = new URLSearchParams(window.location.search);
        const fields = [
            ["Nome", "nome"],
            ["E-mail", "email"],
            ["Categoria", "tipo"],
            ["Obra indicada", "titulo"],
            ["Avaliação", "avaliacao"],
            ["Comentário", "comentario"],
            ["Confirmação", "termos"]
        ];

        const hasData = fields.some(function (field) {
            return params.has(field[1]);
        });

        submittedData.textContent = "";

        if (!hasData) {
            document.querySelector("#resultMessage").textContent =
                "Nenhum dado foi recebido. Volte ao formulário para enviar sua indicação.";
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "Não encontramos informações nesta página.";
            submittedData.appendChild(emptyMessage);
        } else {
            document.querySelector("#resultMessage").textContent =
                "Confira os dados que chegaram pelo método GET:";

            fields.forEach(function (field) {
                const value = params.get(field[1]);
                if (value !== null && value !== "") {
                    const row = document.createElement("div");
                    row.classList.add("data-row");

                    const label = document.createElement("strong");
                    label.textContent = field[0];

                    const content = document.createElement("span");
                    content.textContent = value;

                    row.appendChild(label);
                    row.appendChild(content);
                    submittedData.appendChild(row);
                }
            });
        }
    }
});
