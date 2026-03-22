// Voiture.js
import PropTypes from 'prop-types';

function Voiture({ marque, modele, couleur, annee, photo }) {
    return (
        <div className="voiture-card">
            <img src={photo} alt={`${marque} ${modele}`} className="voiture-img" />
            <div className="voiture-info">
                <h2>{marque} {modele}</h2>
                <p> Couleur : <strong>{couleur}</strong></p>
                <p> Année : <strong>{annee}</strong></p>
            </div>
        </div>
    );
}

Voiture.propTypes = {
    marque: PropTypes.string.isRequired,
    modele: PropTypes.string.isRequired,
    couleur: PropTypes.string.isRequired,
    annee: PropTypes.number.isRequired,
    photo: PropTypes.string.isRequired,
};

export default Voiture;