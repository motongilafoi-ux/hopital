document.addEventListener("DOMContentLoaded", () => {

    // Récupération des éléments HTML
    const form = document.getElementById("contactForm");
    const alertBox = document.getElementById("form-alert");

    // Vérifier si le formulaire existe
    if (!form || !alertBox) {
        return;
    }

    // Événement lors de l'envoi du formulaire
    form.addEventListener("submit", (event) => {

        event.preventDefault();

        // Vérification des champs obligatoires
        if (!form.checkValidity()) {

            event.stopPropagation();

            form.classList.add("was-validated");

            alertBox.className = "alert alert-danger";
            alertBox.textContent =
                "Veuillez vérifier les champs obligatoires avant d'envoyer votre message.";

            return;
        }

        // Récupération des valeurs
        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const sujet = document.getElementById("sujet").value;
        const message = document.getElementById("message").value.trim();

        // Vérification de la longueur du message
        if (message.length < 10) {

            alertBox.className = "alert alert-danger";
            alertBox.textContent =
                "Votre message doit contenir au moins 10 caractères.";

            return;
        }

        // Affichage du message de confirmation
        alertBox.className = "alert alert-success";

        alertBox.textContent =
            `Merci ${nom} ! Votre formulaire est correctement rempli. ` +
            "Pour recevoir réellement les messages, il faudra connecter ce formulaire à un serveur.";

        // Affichage des informations dans la console
        console.log("Message de contact :", {
            nom: nom,
            email: email,
            sujet: sujet,
            message: message
        });

        // Réinitialisation du formulaire
        form.reset();

        form.classList.remove("was-validated");

    });

});
