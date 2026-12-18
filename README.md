# tele-radio

🟦 **Catégorie :** Logiciel  
📁 **Secteur :** Nouvelles catégories consolidées — Télé & Radio  
🔗 **Lien :** https://github.com/secouworld/tele-radio

## Liste personnelle hors ligne

`examples/liste-medias/` organise une liste de programmes TV, émissions radio et podcasts saisis manuellement. Elle permet le filtrage accent-insensible, le changement de statut, l’ouverture explicite d’une URL HTTPS fournie par l’utilisateur et l’export CSV.

Ouvrir `examples/liste-medias/index.html` directement ou lancer `python src/main.py` depuis la racine, puis visiter `http://127.0.0.1:8000/examples/liste-medias/`. Pour changer le port : `python src/main.py --port 8080`. Le serveur reste lié à `127.0.0.1`.

La liste est temporaire et disparaît à la fermeture ou à l’actualisation. Aucun flux audio/vidéo, programme, téléchargement, abonnement ou compte n’est fourni. Vérifier les conditions et droits des sources indépendamment.

## Ressources

- [`RESSOURCES.md`](RESSOURCES.md) : XMLTV et AzuraCast, avec précisions sur les limites de droits.
- [`docs/GUIDE-LISTE-MEDIAS.md`](docs/GUIDE-LISTE-MEDIAS.md) : démarrage, vie privée et sources.
- [`tests/media-list.test.cjs`](tests/media-list.test.cjs) : validation, recherche et export.

Suivi central : https://github.com/secouworld/github-sync/blob/main/GITHUB_PROJECTS_SYNC.md
