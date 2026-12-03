import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "../data/student";

function StudentProvider({ children }) {

  const [etudiants, setEtudiants] = useState(initialEtudiants);

  // Ajouter un étudiant
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants((anciensEtudiants) => [
      ...anciensEtudiants,
      etudiantAvecId,
    ]);
  }

  // Supprimer un étudiant
  function supprimerEtudiant(email) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((e) => e.email !== email)
    );
  }

  // Modifier le prénom
  function modifierPrenom(email) {
    const nouveauPrenom = window.prompt("Nouveau prénom");

    if (!nouveauPrenom) return;

    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((e) =>
        e.email === email
          ? { ...e, prenom: nouveauPrenom }
          : e
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        modifierPrenom,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;