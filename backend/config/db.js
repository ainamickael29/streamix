const mongoose = require("mongoose");

/**
 * Établit la connexion à MongoDB via Mongoose.
 * Arrête le processus si la connexion échoue, car l'API ne peut
 * fonctionner correctement sans base de données.
 */
async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connecté : ${conn.connection.host}`);
  } catch (error) {
    console.error(`Erreur de connexion MongoDB : ${error.message}`);
    process.exit(1);
  }
}

module.exports = connectDB;
