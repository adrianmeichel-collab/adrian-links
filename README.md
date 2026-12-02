# Page de liens d'Adrian meichel

Contenu du dossier :

- `index.html` : la page (photo de profil, nom animé, cartes YouTube / Instagram / TikTok, galerie, code promo ToXyo).
- `assets/` : tes photos, la vidéo et le logo ToXyo.
- `api/stats.js` : petite fonction qui va chercher tes abonnés. Les clés restent cachées côté serveur.
- `package.json` : requis par l'hébergeur.

La page affiche déjà tes chiffres actuels (YouTube 129, Instagram 2 891, TikTok 15,9k). Dès que la fonction renvoie un vrai chiffre, il remplace celui de la page. Si une clé manque ou ne marche pas, le chiffre écrit dans `index.html` reste affiché : tu peux donc commencer par YouTube seul.

Tes liens (déjà dans `index.html`) :
- YouTube : youtube.com/@adrianmeichel6447
- Instagram : instagram.com/adrian_meichel
- TikTok : tiktok.com/@adrian.meichel
- ToXyo : www.toxyo.fr

## Étape 1 : YouTube (clé gratuite, ~5 min)

1. Va sur <https://console.cloud.google.com/> et crée un projet.
2. Dans « API et services » > « Bibliothèque », active **YouTube Data API v3**.
3. Dans « Identifiants », crée une **clé API** et restreins-la à YouTube Data API v3.
4. Garde la clé : ce sera `YOUTUBE_API_KEY`.

Le handle utilisé est `adrianmeichel6447` (déjà réglé par défaut). S'il change, ajoute la variable `YOUTUBE_HANDLE` (sans le @).

## Étape 2 : Instagram (plus long)

Il faut un compte Instagram **professionnel ou créateur** (Instagram > Paramètres > Type de compte et outils).

1. Va sur <https://developers.facebook.com/> et crée une application.
2. Ajoute le produit Instagram (API avec connexion Instagram) et ajoute ton compte comme testeur ou utilisateur de l'application.
3. Génère un jeton d'accès avec l'autorisation de lecture du profil, puis échange-le contre un **jeton longue durée** (valable 60 jours).
4. Garde ce jeton : ce sera `INSTAGRAM_ACCESS_TOKEN`.

Les menus de Meta changent souvent : suis la documentation officielle « Instagram API with Instagram Login » si un intitulé diffère.

**Renouvellement** : un jeton longue durée expire au bout de 60 jours. Avant l'expiration, il se prolonge avec :

```
https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=TON_JETON
```

Remplace ensuite la valeur dans Vercel. Mets-toi un rappel tous les ~50 jours.

## TikTok : à la main

TikTok n'a pas d'API publique simple pour lire un nombre d'abonnés. Deux options :

- Modifier directement le chiffre `15,9k` dans `index.html` (cherche `id="tk-count"`).
- Ou ajouter la variable `TIKTOK_FOLLOWERS` dans Vercel (ex. `15900`) : pratique, tu changes le chiffre sans toucher au code.

## Étape 3 : mise en ligne sur Vercel (gratuit)

1. Crée un compte sur <https://vercel.com/>.
2. Mets ce dossier dans un dépôt GitHub, puis dans Vercel : « Add New » > « Project » > importe le dépôt. (Sans GitHub : installe Node, puis lance `npx vercel` dans ce dossier.)
3. Dans « Settings » > « Environment Variables », ajoute :
   - `YOUTUBE_API_KEY`
   - `INSTAGRAM_ACCESS_TOKEN`
   - (optionnel) `TIKTOK_FOLLOWERS`
   - (optionnel) `YOUTUBE_HANDLE`
4. Redéploie. Ton lien sera du type `https://ton-projet.vercel.app`, à mettre dans ta bio Instagram, YouTube et TikTok.

## Tester

Ouvre `https://ton-projet.vercel.app/api/stats` : tu dois voir quelque chose comme `{"youtube":129,"instagram":2891,"tiktok":15900,...}`. Une valeur `null` veut dire que la clé correspondante manque ou est invalide ; la page garde alors le chiffre écrit dedans.

## Bon à savoir

- Les chiffres sont mis en cache 10 minutes, la page se rafraîchit toute seule toutes les 5 minutes.
- Ne mets jamais tes clés dans `index.html` : elles seraient visibles par tout le monde.
- Les polices viennent de Google Fonts : il faut une connexion internet pour les voir.
