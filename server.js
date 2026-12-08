
const express = require("express");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Accès aux ressources du site
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/pages", express.static(path.join(__dirname, "pages")));
app.use("/partials", express.static(path.join(__dirname, "partials")));

// Page d'accueil
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.HTML"));
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("Serveur Express démarré !");
    console.log(`Adresse : http://localhost:${PORT}`);
    console.log("--------------------------------");
});
