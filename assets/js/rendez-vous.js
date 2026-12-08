
document.addEventListener("DOMContentLoaded", () => {

    const formulaire = document.getElementById("formRendezVous");

    // Si le formulaire n'existe pas sur cette page,
    // on arrête l'exécution du script.
    if (!formulaire) {
        return;
    }

    const dateRdv = document.getElementById("date");
    const message = document.getElementById("messageRdv");

    if (!dateRdv || !message) {
        return;
    }

    // Empêcher de choisir une date passée
    const aujourdHui = new Date();

    const annee = aujourdHui.getFullYear();
    const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
    const jour = String(aujourdHui.getDate()).padStart(2, "0");

    const dateMinimum = `${annee}-${mois}-${jour}`;

    dateRdv.min = dateMinimum;

    // Traitement du formulaire
    formulaire.addEventListener("submit", (event) => {

        event.preventDefault();

        message.textContent =
            "Votre demande a été préparée avec succès. Cette démonstration ne transmet pas encore les informations à l'hôpital.";

        message.style.color = "green";

        formulaire.reset();

        dateRdv.min = dateMinimum;

    });

});
