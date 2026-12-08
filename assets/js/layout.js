
document.addEventListener("DOMContentLoaded", () => {

    // Déterminer la racine du site
    const basePath = window.location.pathname.startsWith("/hopital/")
        ? "/hopital/"
        : "/";

    // Charger les composants HTML
    const loadPartial = (selector, url) => {
        const element = document.querySelector(selector);
        if (!element) return;

        fetch(basePath + url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Erreur ${response.status} : ${url}`);
                }
                return response.text();
            })
            .then(html => {
                element.innerHTML = html;

                // Adapter les liens de navigation
                if (selector === "#navbar") {
                    element.querySelectorAll("[data-site-path]")
                        .forEach(link => {
                            link.href = basePath + link.dataset.sitePath;
                        });
                }
            })
            .catch(error => console.error(error));
    };

    loadPartial("#navbar", "partials/navbar.html");
    loadPartial("#footer", "partials/footer.html");

});
