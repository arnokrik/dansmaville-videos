# Kit « Dans ma ville… »

Une vidéo verticale 3D de 62 à 75 s par épisode : une ville fictive, une règle absurde, une chute.

## 1. Histoire
- Regarder `journal.json` (règles déjà racontées) et `idees.md`. Une idée déjà utilisée ou trop proche est exclue.
- 220 à 260 mots, phrases de 5 à 12 mots, ton pince-sans-rire, 28 à 36 phrases. La règle est dite dans les 3 premières secondes et commence par « Dans ma ville, ».
- Trois ou quatre preuves rapides, de plus en plus absurdes. Un enjeu pour le héros. Une chute qui change le sens du début, avec un indice visible tôt dans l'image. Dernière phrase adressée au spectateur, puis une question à l'écran.
- Changer vraiment d'un épisode à l'autre : héros (âge, sexe, allure), lieux, structure, émotion (drôle, inquiétant, touchant), type de chute, couleur du ciel, musique. YouTube ne monétise pas les vidéos IA répétitives.
- Tout public : ni gore, ni arme, ni suicide ou automutilation, ni drogue, ni sexe, ni danger qu'un enfant pourrait imiter, ni moquerie d'un groupe de personnes. Aucune personne réelle, marque, personnage connu, parole de chanson ni histoire reprise d'un autre compte. Aucune vraie ville.

## 2. Dossier de travail
Copier `kit/` ailleurs que dans le dépôt, puis `./installer.sh`.

## 3. Voix
- `script.py` (modèle : `exemple_script.py`) écrit `script.json` : une liste par scène, chaque phrase = [voix, texte parlé, sous-titre, pause en s]. Dans le texte parlé, nombres en lettres et sigles avec des points.
- `python3 voix.py '{"n":[5,1.2,1.06],"m":[9,0.95,0.8],"v":[6,1.15,1.4]}' 4 ok` écrit `ok.wav` et `tl_ok.json`. Clé : [numéro de voix 0 à 9, vitesse, hauteur]. 0 à 4 voix de femme, 5 à 9 voix d'homme. Le narrateur peut changer selon le héros.
- Ligne « !! » : si un mot est vraiment déformé (pas un simple homophone ou un nombre), reformuler la phrase.
- Durée totale visée : 62 à 75 s. Uniquement ces voix intégrées, jamais de voix clonée.

## 4. Images
- Écrire `episode.js` sur le modèle de `exemple_episode.js` (épisode complet) et de `exemple_decors.js` (objets, pluie d'objets, moments de la journée, personnages variés). Les commentaires en tête de chaque fonction de `moteur.js` donnent les options.
- Personnages : `new Perso({skin, top, pants, hair, iris, style, motif, ...})`. style : short long bun epi bald couettes frise carre. motif : rayures poche salopette coeur etoile boutons capuche. Aussi jupe, sac, cap, hat, cils, beard, glasses, tie, lamp. Méthodes : set(hauteur, largeur), at(x,y,z,rotation), face(bouche, sourcils, yeux, inclinaison, humeur de -1 triste à 1 sourire), talk(t), blink(t), walk(phase). Donner au héros une allure vraiment reconnaissable et varier les figurants.
- Décors prêts : S1 rue, S2 classe, S3 cuisine, S4 coupe du sous-sol, S5 tunnel, S6 petit salon, S7 salle de bain. Pour en créer : `scene(ciel, soleil, ambiance)`, `sky(haut, bas)`, `ville(scene)`, `house`, `tree`, `cloud`, `herbes`, `voiture`, `banc`, `lampadaire`, `boite`, `pot`, `fenetre`, `mesh`.
- Accessoires : `objet(nom, couleur)` et `pluieObjets(scene, noms, nombre, options)`.

### Ce qui rend l'image belle (à faire à chaque épisode)
- Lumière : `moment(scene, 'matin' | 'midi' | 'soir' | 'nuit' | 'orage')` sur les scènes d'extérieur. Choisir un moment principal selon l'émotion, et en changer au moins une fois dans l'histoire.
- Air : `ambiance(scene, 'pollen' | 'petales' | 'feuilles' | 'neige' | 'pluie' | 'lucioles' | 'poussiere', ...)`, avec `.visible` pour l'arrêter.
- Matières : `MT(couleur, motif)` pour tout grand mur, sol ou toit (herbe, bitume, brique, bois, tuile, platre, carreau, pave, terre), `M` pour les objets et les personnages, `MB` pour ce qui brille. Jamais un grand mur nu : meubler (étagère, cadre, plante, fenêtre, tapis, lampe) et placer quelque chose au premier plan, au milieu et au fond.
- Un nouveau décor fixe se termine par `fusion(groupe)`, sinon le rendu ralentit. Ne pas fusionner ce qui bouge.
- Ombres : pour un petit décor, `s.box(rayon, x, y, z)` centre la lumière sur la pièce (rayon 5 à 9 en intérieur, 10 à 24 dehors). Plus le rayon est petit, plus l'ombre est nette.
- Réglages par scène : `s.image = {flou, ex, sat, vig, teinte}` (flou du fond, exposition, saturation, bords sombres, teinte). Visage trop sombre : monter `ex` à 1.15. Ne pas activer ANTICRENELAGE (deux fois plus lent).
- Caméra : angle 35 à 50, à hauteur des yeux ou un peu dessous, mouvement doux. Alterner très gros plan, plan moyen et plan large.
- `shot(p(i), decor, (u,t)=>{…look(…)}, [{t,x,y,s,c}])` : un plan qui débute avec la phrase i. u = secondes depuis le début du plan. Placer dans chaque plan tout ce qui doit être visible : les personnages ajoutés avec `add(decor, nom, perso)` sont masqués à chaque image.
- `EV.push([temps, son])` : cut, whoosh, grow, pop, boom, hit, drip, rise, fall, creak, zip, water, stop.
- Finir par `lancer({fin:'Question ?', finA: temps})`.
- Au moins deux décors nouveaux et un héros nouveau par épisode. Un plan toutes les 1,5 à 2,2 s, caméra toujours en mouvement. Visages lisibles, étiquettes hors des visages, rien d'important sous y = 1520 ni à droite de x = 940. Sous-titres à y = 1290.
- Personnages cubiques maison : ne copier aucun jeu existant.
- Une étiquette ne couvre jamais un visage ni un sous-titre.
- `python3 page.py && python3 planche.py` puis regarder pl0.png et pl1.png. Corriger tout personnage coupé, caché, flottant, objet qui masque un visage ou plan vide, et recommencer.

## 5. Son, rendu, contrôle
- `son.json` : bpm 90 à 135, ton -5 à 5, mode mystere / rigolo / tension / triste, echo {phrase: 0 à .4}, silences [[phrase finie, phrase suivante]], etouffe [début, fin]. Puis `python3 son.py`.
- En arrière-plan et en parallèle : `python3 rendu.py 0 2` et `python3 rendu.py 1 2` (environ 15 min par vidéo ; attendre la fin sans relancer), jusqu'à p0.mp4 et p1.mp4.
- `./assembler.sh sortie.mp4` assemble, contrôle et crée fin.png : la regarder. Il faut « CONTRÔLE OK », et la règle comme la chute doivent être bien comprises.

## 6. Dépôt
Branche `videos`. Garder une seule vidéo dans `videos/` : supprimer la précédente dans le même commit. Nom : `NN-titre-court.mp4`, sans accent ni espace. Lien direct : `https://raw.githubusercontent.com/arnokrik/dansmaville-videos/videos/videos/NN-titre-court.mp4`
