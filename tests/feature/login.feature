#language: fr
@login @smoketest @tnr
Fonctionnalité: Login
  Je souhaite me connecter sur l'application COMET

  @login_valide
  Scénario: Je souhaite me connecter avec des données valides
    Etant donné que Je suis sur la page de connexion de l'application COMET
    Quand Je saisis les identifiants de connexion
      | username                   | admin@comet.fr       |
      | password                   | admin                |
    Et Je clique sur le bouton Se connecter
    Alors Je suis redirigé vers la page d'accueil avec l'adresse