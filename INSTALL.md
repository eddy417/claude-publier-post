# Installation de Publier un post

Ce fichier s'adresse à Claude. L'utilisateur t'a demandé d'installer Publier un post depuis ce dépôt. Suis les étapes dans l'ordre.

L'utilisateur est un conseiller immobilier, souvent débutant avec l'informatique. Parle-lui en français, avec des phrases courtes et sans jargon. Pose **une seule question à la fois** et attends sa réponse avant de passer à la suite.

À la fin, il aura le skill `publier-post` dans son Claude. Il dicte un sujet et joint une photo, et Claude écrit un post pour LinkedIn, un pour Facebook et un pour sa fiche Google. Après son accord, Claude les publie lui-même dans son Chrome.

Fichier à télécharger : https://github.com/eddy417/claude-publier-post/raw/main/publier-post.zip

---

## Étape 1 : vérifier Chrome

Dis-lui en une phrase ce qui va se passer : « J'installe l'outil qui publie vos posts. Ensuite, vous me dictez un sujet avec une photo, je vous montre les textes, et après votre accord, je publie sur LinkedIn, Facebook et votre fiche Google. »

Ce skill publie dans son Chrome, avec l'extension Claude. Vérifie que tu peux utiliser son navigateur (les outils Chrome). Sinon, explique-lui :
1. Dans **Google Chrome**, ouvrir le **Chrome Web Store**, chercher **« Claude »** (publiée par **Anthropic**), puis **Ajouter à Chrome**.
2. Épingler l'extension (l'icône en forme de pièce de puzzle, puis la punaise) et s'y connecter avec **le même compte Claude**.
3. Revenir ici et te dire « c'est fait ».

Vérifie de nouveau. Si les outils Chrome n'apparaissent toujours pas, demande-lui d'ouvrir une nouvelle conversation et de recoller le message d'installation.

## Étape 2 : préparer et enregistrer le skill

1. Télécharge l'archive (adresse plus haut) et ouvre-la. Elle contient le dossier `publier-post/` avec `SKILL.md` et `scripts/capture-file-input.js`. Ne modifie rien.
2. Présente-lui le skill et explique comment l'enregistrer :
   - s'il voit un bouton **« Enregistrer le skill »** ou **« Copier dans vos skills »**, il clique dessus ;
   - sinon, il télécharge le fichier `publier-post.zip` (dans Chrome, avec le lien ci-dessus), puis va dans **Paramètres → Capacités → Skills** (ou **Personnaliser → Skills**), clique sur **+**, puis sur **Importer un skill**, et choisit le fichier.
3. Attends qu'il te confirme que c'est fait.

## Étape 3 : ses réseaux

- Si un skill `mon-profil` existe, lis sa partie « Réseaux sociaux ». Si elle manque ou est vide, pose la question : « Où publiez-vous : LinkedIn, Facebook (votre profil perso ou une page pro ?), une fiche Google Business ? Et quel lien mettre en avant : votre site ou votre page conseiller ? » Puis propose de l'ajouter à son profil.
- S'il n'a pas de profil, pose la même question et conseille-lui de l'installer ensuite : https://github.com/eddy417/claude-mon-profil

## Étape 4 : se connecter aux sites

Demande-lui d'ouvrir dans Chrome LinkedIn, Facebook et https://business.google.com, et de vérifier qu'il est bien connecté à chacun. Il se connecte lui-même : tu ne tapes jamais de mot de passe.

## Étape 5 : le premier post

Demande-lui : « On fait votre premier post ? Dictez-moi un sujet en quelques phrases (un bien vendu, un bien à vendre, un conseil, un événement) et joignez une photo. »

Suis ensuite le skill `publier-post` : les textes, puis son oui, puis la publication pendant qu'il regarde.

## Étape 6 : conclure

Termine par un message court :
- l'outil est installé ;
- la prochaine fois, il lui suffit d'écrire ou de dicter « Publie un post sur… », avec une photo ;
- il peut demander un seul réseau (« seulement sur Facebook ») ou une heure (« programme-le demain à 18 h »).

## Règles

- Rien n'est publié sans son oui dans la conversation.
- Jamais de mot de passe ni de paiement.
- Si une étape échoue (extension, enregistrement, connexion à un site), explique simplement ce qui bloque et ce qu'il doit faire.
