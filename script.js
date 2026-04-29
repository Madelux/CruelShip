// Charger les données JSON
let produits = [];
let utilisateurs = [];
let config = {};

// Charger au démarrage
fetch('produits.json')
  .then(response => response.json())
  .then(data => {
    produits = data.produits;
    utilisateurs = data.utilisateurs;
    config = data.config;
    afficherProduits(produits);
  })
  .catch(() => {
    // Données par défaut si pas de fichier
    console.log('JSON non trouvé, données par défaut chargées');
  });