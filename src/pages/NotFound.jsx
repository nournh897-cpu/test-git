import { Link } from "react-router-dom";
function NotFound(){
    return (
        <section>
            <h1>404</h1>
            <p>Oups! Cette page n'existe pas.</p>
            <Link to ="/" > Retour a l'acceuil</Link>

        </section>
    )
}
export default NotFound;