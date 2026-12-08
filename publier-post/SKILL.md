---
name: publier-post
description: Écrit et publie un post sur LinkedIn, Facebook et la fiche Google du conseiller immobilier, avec sa photo, dans son Chrome et après son accord : bien vendu, à vendre, conseil, événement.
---

# Publier un post

Utilise ce skill quand le conseiller veut publier : « publie un post sur… », « poste ça sur LinkedIn et Facebook », « fais un article sur la maison vendue », « mets-le sur ma fiche Google ». Il dicte quelques phrases et joint une ou deux photos. Tu écris un texte adapté à chaque réseau et tu le lui montres. Après son oui, tu publies toi-même dans son Chrome, pendant qu'il regarde.

## 1. Le conseiller et ses réseaux

- Si un skill `mon-profil` existe, lis-le d'abord : son nom, son réseau, son secteur, le ton de ses posts, ses pages LinkedIn, Facebook et Google, le lien à mettre en avant, et ce qu'il ne veut jamais.
- Sinon, pose une seule question, celle qui bloque : sur quels réseaux publier, et pour Facebook, sur son profil perso ou sur sa page pro (avec son nom). Après la publication, propose-lui d'installer son profil : https://github.com/eddy417/claude-mon-profil
- Par défaut, publie sur tous les réseaux qu'il a. S'il n'en nomme qu'un, publie sur celui-là seulement.

## 2. La matière

- **Ce qu'il a dicté.** Les noms arrivent parfois déformés par la dictée. En cas de doute sur un lieu, une date ou un nom, vérifie dans Gmail, l'Agenda ou Drive. Si tu as encore un doute, reste général.
- **Les photos jointes.** Sans photo, demandes-en une : un post avec photo est beaucoup plus vu. S'il n'en a pas, publie sans.
- **Un bien à vendre** doit indiquer son prix, qui paie les honoraires (vendeur ou acquéreur) et sa classe énergie (DPE) : ce sont des mentions obligatoires dans une annonce. S'il en manque une, demande-la avant de publier.
- **Ses clients restent anonymes** : ni nom, ni numéro de rue, ni détail qui permette de les reconnaître, sauf s'il te dit qu'ils sont d'accord.
- **Tu n'inventes rien** : ni chiffre, ni délai, ni citation, ni émotion. Ce qui manque, tu le demandes ou tu l'enlèves.

## 3. Écrire un texte par réseau

La même idée, mais trois textes : chaque réseau a ses lecteurs.

**LinkedIn** : ses confrères, ses partenaires, les propriétaires de son secteur.
- Une accroche de 1 à 2 lignes, qui dit le sujet et donne envie de cliquer sur « voir plus ».
- Des phrases courtes, une idée par ligne, une ligne vide entre les blocs.
- 1 300 caractères au plus. Aucun lien dans le texte : s'il y en a un, il va en premier commentaire.
- De 0 à 2 emojis, de 0 à 3 hashtags à la fin.
- Termine par une phrase qui prend position, pas par une question bateau (« Et vous, qu'en pensez-vous ? »).

**Facebook** : les gens du quartier, ses amis, ses anciens clients.
- Plus court et plus chaleureux : 400 à 800 caractères.
- Parle du lieu, du quartier, de la vie autour.
- De 1 à 3 emojis. Termine par une invitation simple : « Un projet ? Écrivez-moi en message privé. »
- S'il y a un lien, mets-le à la fin.

**Fiche Google** : les gens qui cherchent un conseiller dans son secteur.
- Un post de type « Actualité », de 300 à 900 caractères (Google coupe à 1 500).
- La première phrase dit quoi et où (la ville, le quartier).
- Aucun numéro de téléphone, aucun mail, aucun lien dans le texte : Google refuse ces posts.
- Le bouton « En savoir plus » mène au lien de son profil. S'il n'en a pas, mets le bouton « Appeler ».

Partout :
- garde son ton, celui de son profil ;
- pas de jargon (« bien d'exception », « à fort potentiel ») ;
- pas de ton publicitaire (« coup de cœur assuré », « ne manquez pas ») ;
- pas de formule « trop LinkedIn » (« Je suis ravi de vous annoncer »).

Compte les caractères avec un outil (par exemple `len()` en Python), pas à l'œil.

## 4. Montrer, puis attendre son oui

Envoie un seul message avec :
- les textes ;
- la photo choisie ;
- où tu vas publier (son profil LinkedIn, son profil ou sa page Facebook, sa fiche Google) ;
- quand : maintenant, ou l'heure qu'il a donnée.

Termine par une seule question : « Je publie ? »

Ne publie rien sans son oui dans la conversation. S'il corrige, corrige et redemande. Dans une tâche planifiée, ne publie jamais : prépare les textes et envoie-les-lui.

## 5. Publier dans Chrome

Tu passes par l'extension Claude de son Chrome : il voit chaque site s'ouvrir et se remplir. Annonce chaque étape en une ligne (« J'ouvre LinkedIn »).

Sur tous les sites :
- **Page de connexion :** s'il en apparaît une, demande-lui de se connecter lui-même, puis reprends. Ne tape jamais de mot de passe.
- **Photo :** ne clique jamais sur un bouton qui ouvre la fenêtre de choix de fichiers de l'ordinateur, tu ne la verrais pas. Cherche le champ de fichier de la page (`find` « file input ») et déposes-y la photo jointe avec `file_upload`. Si tu n'y arrives pas, demande-lui de glisser la photo lui-même dans la fenêtre du post, puis continue.
- **Avant de cliquer sur Publier :** fais une capture et vérifie le texte en entier, la photo, et que c'est le bon profil, la bonne page ou la bonne fiche.
- **Si un site échoue deux fois :** passe au suivant. À la fin, donne-lui le texte prêt à coller.

**LinkedIn**
1. Ouvre https://www.linkedin.com/feed/, clique sur « Commencer un post », clique dans la zone de texte et tape le texte.
2. Pour la photo :
   - **avant** de cliquer sur l'icône photo (« Médias »), exécute [scripts/capture-file-input.js](scripts/capture-file-input.js) avec l'outil JavaScript : il garde le champ de fichier dans la page au lieu d'ouvrir la fenêtre ;
   - clique ensuite sur l'icône, cherche « file input », dépose la photo, puis clique sur « Suivant ».
3. Clique sur « Publier ». S'il y a un lien, ouvre le post publié et ajoute-le en premier commentaire.

**Facebook**
- **Sur sa page pro :** ouvre sa page, vérifie que tu publies bien en tant que la page (sinon, passe sur la page avec « Changer de profil »), puis clique sur « Créer une publication ».
- **Sur son profil perso :** ouvre https://www.facebook.com/ et clique sur « Quoi de neuf, [prénom] ? ».
- Ensuite :
  1. Tape le texte et ajoute la photo (« Photo/vidéo »).
  2. Regarde l'audience : si elle n'est pas « Public », demande-lui s'il veut la changer.
  3. Clique sur « Publier » (parfois « Suivant », puis « Publier »).

**Fiche Google**
1. Ouvre https://business.google.com/locations et clique sur « Créer un post » de la bonne fiche. Tu peux aussi chercher le nom de sa fiche sur google.com, puis cliquer sur « Ajouter une mise à jour ».
2. La fenêtre du post est souvent dans un cadre que `find` ne voit pas. Travaille avec des captures d'écran et des clics.
3. Remplis la description et ajoute la photo.
4. Clique sur « + Bouton », choisis « En savoir plus » et colle le lien.
5. Clique sur « Publier » (ou « Post »). Google vérifie le post avant de l'afficher : cela prend de quelques minutes à quelques heures.

**Programmer plutôt que publier**, s'il donne une heure :
- LinkedIn : l'horloge à côté de « Publier ».
- Fiche Google : « Programmer ce post ».
- Page Facebook : la flèche à côté de « Publier », puis « Programmer ».
- Profil Facebook perso : on ne peut pas programmer, dis-le-lui et propose de publier maintenant.

## 6. Le récap

Termine par un message court :
- où le post est publié, avec le lien de chaque post si tu l'as ;
- ce qui n'a pas marché, avec le texte prêt à coller ;
- comment modifier ou supprimer un post : sur LinkedIn et Facebook, avec « … » en haut du post ; sur Google, depuis la fiche, rubrique « Posts », puis ⋮.

S'il reste quelque chose à vérifier (une mention légale, l'accord d'un client), rappelle-le.

## Règles

- Rien n'est publié sans son oui dans la conversation.
- Un post par réseau et par demande, jamais de publication en série : les réseaux bloquent les comptes qui publient comme des robots.
- Jamais de mot de passe ni de paiement : tu ne cliques pas sur « Booster la publication ».
- Les données de ses clients ne sortent pas : ni nom ni adresse précise sans leur accord.
