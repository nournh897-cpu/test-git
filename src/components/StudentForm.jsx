
import { useState } from "react";
import  "./StudentForm.css";
function StudentForm(onAjouterEtudiant){
  const[nom, setNom] = useState("");
  const[prenom, setPrenom] = useState("");
  const[email, setEmail] = useState("");
  const[telephone, setTelephone] = useState("");
  const[Filiere, setFiliere] = useState("");
  const[anneeEtude, setAnneeEtude] = useState("");
  const[groupe, setGroupe] = useState("");
  const[ville, setVille] = useState("");
  const[image, setImage] = useState("");
  function handleSubmit(e){
    e.preventDefault();
    const nouvelEtudiant = {
      nom,
      prenom,
      email,
      telephone,
      Filiere,
      anneeEtude,
      groupe,
      ville,
      image,

    };
    onAjouterEtudiant(nouvelEtudiant);
     setNom("");
     setPrenom("");
      setEmail("");
      setTelephone("");
      setFiliere("");
      setAnneeEtude("");
      setGroupe("");
      setVille("");
      setImage("");

    
  }

return(

    <form onSubmit={handleSubmit}>
        <label for ="nom"> Nom:</label>
        <input type="text" 
        id="nom"
        placeholder="saisir votre nom"
         name="nom"
         value={nom}
         onChange={(e)=> setNom(e.target.value)}
         required />
         <label for ="email"> Email :</label>
         <input 
         type="email" 
         id="email" 
         placeholder ="saisir votre email"
         name="email"
         value={email}
         onChange={(e)=> setEmail(e.target.value)}
         

         required
          />
        <label for ="telephone"> Telephone:</label>
         <input 
         type="telephone"
         id="telephone"
         placeholder ="saisir votre numero"
         value={telephone}
         onChange={(e)=> setTelephone(e.target.value)}
         
         required
         />
         <label for="filiere">Filiere:</label>
         <select id="filiere" name="filire" required>
            <option value="">choisir une filiere</option>
            <option value="GLSI">GLSI</option>
            <option value="LCS">LCS</option>
            <option value="LBC">LBC</option>
         </select>
         <label for="anneeEtude">AnneeEtude:</label>
          <input 
          type="annee d'etude"
          id="annee d'etude"
         placeholder ="saisir votre annne d'etude"
         value={anneeEtude}
         onChange={(e)=> setAnneeEtude(e.target.value)}
         
         />
         <label for="groupe">Groupe:</label>
          <input 
          type="groupe"
          id="groupe"
         placeholder ="saisir votre groupe"
         value={groupe}
         onChange={(e)=> setGroupe(e.target.value)}
         
         />
         <label for="ville">Ville:</label>
          <input 
          type="ville"
          id="ville"
         placeholder ="saisir votre ville"
         value={ville}
         onChange={(e)=> setVille(e.target.value)}
         
         />
         <label htmlFor="image">Image:</label>
         <input tyoe="file" id="image" accept="image/*" />

        <button type="submit">Ajouter</button>
           
  </form>
)
}
export default StudentForm;