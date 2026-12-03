import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";

function Etudiants() {
  const {
    etudiants,
    ajouterEtudiant,
    supprimerEtudiant,
    modifierPrenom,
  } = useContext(StudentContext);

  const [filtre, setFiltre] = useState("");

  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(filtre.toLowerCase())
  );

  return (
    <div>
      <h1>Liste des étudiants</h1>

      <StudentForm onAjouterEtudiant={ajouterEtudiant} />

      <input
        type="text"
        placeholder="Filtrer par filière..."
        value={filtre}
        onChange={(e) => setFiltre(e.target.value)}
      />

      <main className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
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
    </div>
  );
}

export default Etudiants;