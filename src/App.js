// App.js
import Voiture from './Voiture';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1 className="titre"> Ma Galerie Automobile</h1>

      <div className="galerie">
        <Voiture
          marque="Toyota"
          modele="Supra"
          couleur="Blanche"
          annee={2022}
          photo="/toyota.jpg"
        />
        <Voiture
          marque="Renault"
          modele="Alpine A110"
          couleur="Bleue"
          annee={2021}
          photo="/renault.jpg"
        />
        <Voiture
          marque="BMW"
          modele="M4 Competition"
          couleur="Grise"
          annee={2023}
          photo="/bmw.jpg"
        />
      </div>
    </div>
  );
}

export default App;