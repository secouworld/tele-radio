# Organiser une liste Télé, Radio et Podcasts

`examples/liste-medias/` fournit une liste personnelle hors ligne. Elle ne contient pas de programmes, podcasts, flux, audio ou vidéo et ne se connecte à aucun service de streaming.

## Utilisation

1. Ouvrir `examples/liste-medias/index.html` dans un navigateur moderne, ou depuis la racine du dépôt lancer `python src/main.py`.
2. Avec le serveur local, ouvrir `http://127.0.0.1:8000/examples/liste-medias/`; le port est personnalisable (`python src/main.py --port 8080`).
3. Ajouter le type, le titre et, si souhaité, un lien HTTPS ou une note personnelle.
4. Filtrer sans accents, modifier le statut ou retirer un élément.
5. Exporter sa liste en CSV si besoin; les valeurs ressemblant à des formules sont neutralisées.

Les éléments sont conservés en mémoire uniquement, pas dans un compte ou un stockage local persistant. Les liens sont ouverts dans un nouvel onglet après clic avec isolation de l’onglet d’origine.

## Sources et droits

XMLTV fournit des outils de traitement de données de guides TV, mais ne confère pas les droits sur les flux de données de tiers. AzuraCast est un projet libre d’auto-hébergement radio, mais cela ne fournit ni musique ni autorisation de diffusion. Lire [`../RESSOURCES.md`](../RESSOURCES.md), les licences et conditions des sources avant d’utiliser leurs données ou flux. L’application n’extrait ni ne télécharge aucun contenu.

## Vérification

Depuis la racine du dépôt : `node --test tests/media-list.test.cjs` et `python src/main.py --help`.
