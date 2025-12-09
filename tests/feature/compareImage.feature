#language: fr
@image @smoketest @tnr
Fonctionnalité: Compare image
  Je souhaite comparer des iamges

  @compareImage
  Scénario: Je souhaite comparer des iamges
    Etant donné que Je suis sur la page de connexion de l'application COMET
    Quand Je saisis les identifiants de connexion
      | username                   | admin@comet.fr       |
      | password                   | admin                |
    Et Je clique sur le bouton Se connecter
    Quand Je capture une capture d'écran et je compare avec "reference-images/homepage.png"