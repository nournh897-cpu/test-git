import { Link } from "react-router-dom";

function StudentCard(props) {
  return (
    <div className="student-card">

      <img src={props.image} alt="Etudiant" />

      <h2>{props.prenom} {props.nom}</h2>

      <p>Email : {props.email}</p>
      <p>Téléphone : {props.telephone}</p>
      <p>Filière : {props.filiere}</p>
      <p>Année : {props.anneeEtude}</p>
      <p>Groupe : {props.groupe}</p>
      <p>Ville : {props.ville}</p>

      <button onClick={() => props.modifierPrenom(props.email)}>
        Modifier
      </button>

      <button onClick={() => props.supprimerEtudiant(props.email)}>
        Supprimer
      </button>

      <Link to={`/etudiants/${props.id}`}>
        Voir détails
      </Link>

    </div>
  );
}

export default StudentCard;