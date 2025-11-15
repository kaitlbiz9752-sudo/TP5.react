import { useState } from 'react';

function Inscription() {
  const [formulaire, setFormulaire] = useState({
    nom: '',
    email: '',
    motDePasse: ''
  });

  const [donneesSoumises, setDonneesSoumises] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulaire((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1) Affichage dans une alerte
    alert(
      `Nom : ${formulaire.nom}\nEmail : ${formulaire.email}\nMot de passe : ${formulaire.motDePasse}`
    );

    // 2) Stocker pour affichage dans un <p>
    setDonneesSoumises(formulaire);

    // Optionnel : réinitialiser le formulaire
    // setFormulaire({ nom: '', email: '', motDePasse: '' });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Nom :
            <input
              type="text"
              name="nom"
              value={formulaire.nom}
              onChange={handleChange}
              placeholder="Votre nom"
            />
          </label>
        </div>

        <div>
          <label>
            Email :
            <input
              type="email"
              name="email"
              value={formulaire.email}
              onChange={handleChange}
              placeholder="Votre email"
            />
          </label>
        </div>

        <div>
          <label>
            Mot de passe :
            <input
              type="password"
              name="motDePasse"
              value={formulaire.motDePasse}
              onChange={handleChange}
              placeholder="Votre mot de passe"
            />
          </label>
        </div>

        <button type="submit">S'inscrire</button>
      </form>

      {donneesSoumises && (
        <p>
          Vous avez inscrit : {donneesSoumises.nom} ({donneesSoumises.email})
        </p>
      )}
    </div>
  );
}

export default Inscription;
