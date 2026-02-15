require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

// --- IMPORTATION DES ROUTES ---
const userRoutes = require('./routes/users');
const catwayRoutes = require('./routes/catways'); 

// --- DOCUMENTATION API 
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const swaggerDocument = YAML.load('./swagger.yaml');

// --- CONNEXION DATABASE ---
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((error) => console.log(error));

const app = express();

app.use(express.json());


app.use(express.static('public'));



// --- ROUTES ---
// Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API
app.use('/api', userRoutes); 
app.use('/api/catways', catwayRoutes);

// --- DÉMARRAGE DU SERVEUR ---
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur : http://localhost:${PORT} 🚀`);
});

module.exports = app;