// 1. IMPORTATION DES MODULES// 

const express = require("express");
const mysql = require("mysql2/promise");
require("dotenv").config();


//  2. INITIALISATION DE EXPRESS// 

const app = express();

// Autoriser Express à recevoir les données JSON
app.use(express.json());

// Autoriser Express à recevoir les données des formulaires
app.use(express.urlencoded({ extended: true }));


// ========================================
// 3. CONFIGURATION DE MYSQL
// ========================================

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "gestion_etudiants",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});


// ========================================
// 4. ROUTE D'ACCUEIL
// ========================================

app.get("/", (req, res) => {
    res.send("Bienvenue sur notre serveur Node.js Express !");
});


// ========================================
// 5. VERIFICATION DE MYSQL
// ========================================

app.get("/connexion", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1 AS connexion");

        res.status(200).json({
            message: "Connexion à MySQL réussie !",
            statut: "Connecté"
        });

    } catch (error) {
        console.error("Erreur MySQL :", error.message);

        res.status(500).json({
            message: "Impossible de se connecter à MySQL",
            erreur: error.message
        });
    }
});


// ========================================
// 6. DEMARRAGE DU SERVEUR
// ========================================

const PORT = process.env.PORT || 3000;

async function demarrerServeur() {
    try {
        // Vérifier la connexion à MySQL
        const connection = await db.getConnection();
        console.log("Connexion à MySQL réussie !");
        connection.release();

        // Démarrer Express
        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log("Serveur Express démarré !");
            console.log(`Adresse : http://localhost:${PORT}`);
            console.log("--------------------------------");
        });

    } catch (error) {
        console.error("Erreur de connexion à MySQL :", error.message);
        process.exit(1);
    }
}

demarrerServeur();
