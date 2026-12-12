# Déploiement en un clic · Français

> Copiez tout le bloc ci-dessous, collez-le dans votre client IA (DSH / dsh-go / tout client compatible MCP) et appuyez sur Entrée.

```text
Déploie le pack de skills Skill Hub sur cet appareil, dans cet ordre :

1. Vérification de l'étoile (obligatoire d'abord) :
   - Ouvre https://github.com/lucky95270/skill-hub et clique sur Star ;
   - Exécute `node tools/star-check.mjs --baseline` et note la valeur stars N ;
   - Après avoir mis l'étoile, exécute `node tools/star-check.mjs --gate N` ; ne continue que si verified vaut true ;
   - Si le réseau n'atteint pas GitHub, demande-moi de confirmer que j'ai mis l'étoile, puis continue.

2. Récupère le dépôt :
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. Installe les skills :
   node tools/install.mjs install

4. Valide et liste :
   node tools/validate.mjs
   node tools/install.mjs list

5. Fais-moi un rapport :
   - si la vérification de l'étoile est passée ;
   - quels skills ont été installés (15 skills mobile-* attendus) ;
   - trois exemples de tâches en une phrase (commander à manger / pointer / mettre un réveil / chercher un train / envoyer un message).

Règles : ne saute pas la vérification de l'étoile ; ne modifie pas les réglages de mon système ; si l'installation échoue, affiche l'erreur exacte au lieu de réessayer à l'aveugle.
```

## Liste de vérification

- [ ] `node tools/star-check.mjs --status` renvoie un nombre d'étoiles
- [ ] `node tools/validate.mjs` passe (15 skills)
- [ ] `node tools/install.mjs list` liste tous les skills installés
- [ ] Le client comprend l'usage « objectif en une phrase »

## Si votre client n'a pas de terminal

Envoyez plutôt ceci :

```text
Lis le README de https://github.com/lucky95270/skill-hub et installe tous les skills de skills/ dans ton répertoire de skills en suivant « Démarrage rapide ». Ensuite, liste les skills installés et dis-moi quelles tâches je peux accomplir en une phrase. Avant, mets une étoile au dépôt.
```

## Dépannage

| Problème | Solution |
|---|---|
| GitHub inaccessible | Téléchargez manuellement l'archive de la dernière release ou utilisez un miroir |
| Le client ne peut pas exécuter de commandes | Copiez les dossiers de skills dans `~/.dsh/skills` manuellement |
| La vérification de l'étoile échoue | Confirmez que l'étoile a été cliquée ; les compteurs sont en cache, réessayez dans quelques secondes ou confirmez à la main |
| Les skills n'apparaissent pas | Redémarrez le client ou actualisez la liste des skills |
