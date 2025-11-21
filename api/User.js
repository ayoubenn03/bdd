const mongoose = require('mongoose');

// Définition du schéma d'utilisateur
const UserSchema = new mongoose.Schema({
    // Champ 'name' (Nom de l'utilisateur)
    name: {
        type: String,
        required: [true, 'Le nom est requis'], // Rendu obligatoire
        trim: true // Supprime les espaces blancs inutiles
    },
    // Champ 'email' (Email de l'utilisateur)
    email: {
        type: String,
        required: [true, 'L\'email est requis'],
        unique: true, // Assure que l'email est unique dans la base
        lowercase: true,
        match: [/\S+@\S+\.\S+/, 'Veuillez utiliser un format d\'email valide'] // Validation de format de base
    },
    
    // NOUVEAU : Champ 'age' (Âge de l'utilisateur)
    age: {
        type: Number,
        required: [true, 'L\'âge est requis'], // L'âge est obligatoire
        min: [1, 'L\'âge minimum est de 1 an'], // Validation : L'âge doit être supérieur ou égal à 1
        max: [120, 'L\'âge maximum est de 120 ans'] // Validation : L'âge ne doit pas dépasser 120
    },

    // Champ 'createdAt' (Date de création)
    createdAt: {
        type: Date,
        default: Date.now // Définit la date par défaut à la date actuelle
    }
});

// Création du modèle basé sur le schéma
const User = mongoose.model('User', UserSchema);

// Exportation du modèle pour qu'il soit utilisé dans 'index.js'
module.exports = User;