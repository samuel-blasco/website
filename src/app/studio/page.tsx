export default function StudioPage() {
  const branch = process.env.VERCEL_GIT_COMMIT_REF || "main";
  const editor = `https://app.pagescms.org/github/samuel-blasco/website/${encodeURIComponent(branch)}/collection/entries`;
  return (
    <main lang="fr" className="studio lab-directory">
      <p className="lab-kicker">Édition du laboratoire</p>
      <h1>Mon studio</h1>
      <p>
        Pages CMS est le formulaire qui enregistre tes fiches et tes images dans
        le dépôt GitHub du site. Une même fiche alimente l’index, sa page de
        lecture et l’Atlas.
      </p>
      <a className="lab-action" href={editor}>
        Ouvrir mes fiches dans Pages CMS
      </a>
      <ol>
        <li>
          <h2>Se connecter</h2>
          <p>
            Utilise le compte GitHub samuel-blasco. À la première visite,
            autorise Pages CMS pour le dépôt website. Ouvre « Fiches du
            laboratoire ».
          </p>
        </li>
        <li>
          <h2>Créer ou modifier une fiche</h2>
          <p>
            Choisis une fiche existante ou crée une entrée. Pour un atelier de
            tricot, par exemple, choisis « Événement », renseigne le titre, la
            date et le résumé. Utilise atelier-tricot pour l’identifiant
            permanent et l’adresse courte. Garde ensuite cet identifiant pour
            conserver les relations.
          </p>
        </li>
        <li>
          <h2>Composer la page</h2>
          <p>
            Dans « Modules de la page », ajoute et ordonne les sections. Choisis
            « Illustration » pour importer une photo, décrire son contenu et
            ajouter une légende. Utilise le champ « Dépôt GitHub » pour
            l’adresse du projet. Après un transfert de dépôt, modifie simplement
            cette adresse.
          </p>
        </li>
        <li>
          <h2>Relier et publier</h2>
          <p>
            Dans « Relier à des fiches », sélectionne par exemple OpenKnit.
            Enregistre sur main. Après le déploiement Cloudflare, l’événement
            apparaît dans la chronologie et les deux fiches deviennent voisines
            dans l’Atlas.
          </p>
        </li>
      </ol>
    </main>
  );
}
