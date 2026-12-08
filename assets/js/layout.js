
document.addEventListener("DOMContentLoaded", () => {

  const basePath = window.location.pathname.startsWith("/hopital/")
    ? "/hopital/"
    : "/";

  const loadPartial = (selector, url) => {
    const element = document.querySelector(selector);
    if (!element) return;

    fetch(basePath + url)
      .then(res => {
        if (!res.ok) {
          throw new Error(`Erreur ${res.status} : ${url}`);
        }
        return res.text();
      })
      .then(html => {
        element.innerHTML = html;
      })
      .catch(err => console.error(err));
  };

  loadPartial("#navbar", "partials/navbar.html");
  loadPartial("#footer", "partials/footer.html");

});
