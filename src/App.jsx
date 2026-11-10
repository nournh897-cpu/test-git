import "./App.css";
import { useState } from "react";

import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/Footer.jsx";

import image from "./assets/heron.png";

function App() {

  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      nom: "Nahali",
      prenom: "Nourelhouda",
      email: "nahalinour@gmail.com",
      telephone: "+216 22245145",
      filiere: "Genie Logiciel et Systèmes d'Information",
      anneeEtude: "2",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: image,
    },
    {
      id: 2,
      nom: "Nahali",
      prenom: "Mariem",
      email: "nahalimariem@gmail.com",
      telephone: "+216 22245125",
      filiere: "Genie Logiciel et Systèmes d'Information",
      anneeEtude: "2",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: image,
    },
    {
      id: 3,
      nom: "Nahali",
      prenom: "Faten",
      email: "faten@gmail.com",
      telephone: "+216 94345145",
      filiere: "Genie Logiciel et Systèmes d'Information",
      anneeEtude: "2",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: image,
    },
  ]);

  const [filtre, setFiltre] = useState("");

  // Ajouter un étudiant
  function ajouterEtudiant() {
    const nouvelEtudiant = {
      id: Date.now(),
      nom: "Nouveau",
      prenom: "Etudiant",
      email: `nouveau${Date.now()}@gmail.com`,
      telephone: "+216 00 000 000",
      filiere: "Genie Logiciel et Systèmes d'Information",
      anneeEtude: "2",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: image,
    };

    setEtudiants([...etudiants, nouvelEtudiant]);
  }

  // Supprimer un étudiant
  function supprimerEtudiant(email) {
    setEtudiants(
      etudiants.filter((e) => e.email !== email)
    );
  }

  // Modifier le prénom
  function modifierPrenom(email) {
    const nouveauPrenom = window.prompt("Nouveau Prenom");

    if (!nouveauPrenom) return;

    setEtudiants(
      etudiants.map((e) =>
        e.email === email
          ? { ...e, prenom: nouveauPrenom }
          : e
      )
    );
  }

  // Filtrer les étudiants
  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(filtre.toLowerCase())
  );

  return (
    <div className="app-container">

      <Header />

      <Navbar />

      <div className="toolbar">

        <input
          type="text"
          placeholder="Filtrer par filière..."
          value={filtre}
          onChange={(e) => setFiltre(e.target.value)}
        />

        <button onClick={ajouterEtudiant}>
          Ajouter un étudiant
        </button>

      </div>

      <main className="container">

        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            supprimerEtudiant={supprimerEtudiant}
            modifierPrenom={modifierPrenom}
          />
        ))}

      </main>

      <Footer />

    </div>
  );
}

export default App;