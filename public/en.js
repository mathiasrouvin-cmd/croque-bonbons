// Traduction anglaise : [français, anglais]. {} remplace une partie variable. Les modèles sont essayés dans l'ordre.
const t = `
Aventure|Adventure
Boutique|Shop
Guilde|Guild
Classement|Ranking
Profil|Profile
Paramètres|Settings
Cadeau|Gift
Cadeau du jour : +50 pièces !|Daily gift: +50 coins!
{} pièces|{} coins
Navigation principale|Main navigation
Marteau|Hammer
Mélange|Shuffle
un marteau|a hammer
un mélange|a shuffle
Écrase la case de ton choix, sans utiliser de coup.|Smash the square of your choice without using a move.
Redistribue tous les bonbons du plateau, sans utiliser de coup.|Rearranges every candy on the board without using a move.
Tu en as {}|You have {}
Acheter {} pour {} pièces|Buy {} for {} coins
{} ajouté à ton stock !|{} added to your stock!
Il te manque {} pièces. |You need {} more coins. 
Offert en réussissant le niveau {}.|Free when you complete level {}.
Revenir au niveau en cours|Back to current level
Niveau {}, {}, verrouillé|Level {}, {}, locked
Niveau {}, verrouillé|Level {}, locked
Niveau {}, {}, {} étoiles|Level {}, {}, {} stars
Niveau {}, {}, {} étoile|Level {}, {}, {} star
Niveau {}, {} étoiles|Level {}, {} stars
Niveau {}, {} étoile|Level {}, {} star
Niveau suivant|Next level
Niveau {}|Level {}
Difficile|Hard
Super difficile|Super hard
Gardien|Guardian
Gardien : {}|Guardian: {}
fraise|strawberry
orange|orange
citron|lemon
pomme|apple
myrtille|blueberry
framboise|raspberry
Crée {} bonbons rayés|Make {} striped candies
Crée {} bonbon rayé|Make {} striped candy
Crée {} bonbons explosifs|Make {} explosive candies
Crée {} bonbon explosif|Make {} explosive candy
Crée {} bonbons-hélices|Make {} propeller candies
Crée {} bonbon-hélice|Make {} propeller candy
Crée {} boules magiques|Make {} magic balls
Crée {} boule magique|Make {} magic ball
Élimine tout le chocolat|Clear all the chocolate
Casse les {} œufs surprise|Break the {} surprise eggs
Libère les {} bonbons du sucre filé|Free the {} candies from the spun sugar
Désamorce les {} pétards|Defuse the {} firecrackers
Désamorce le pétard|Defuse the firecracker
Attrape les {} abeilles|Catch the {} bees
Fais éclater les {} ballons|Pop the {} balloons
Fais éclater le ballon|Pop the balloon
Éclate les {} bulles|Pop the {} bubbles
Éclate la bulle|Pop the bubble
Ouvre les {} coffres|Open the {} chests
Ouvre le coffre|Open the chest
Fais avancer le train de {} cases|Move the train {} squares
Le ballon|The balloon
Les bulles|Bubbles
Le coffre|The chest
Le petit train|The little train
Le miroir|The mirror
Les géants vivants|Living giants
Ballons|Balloons
Bulles|Bubbles
Coffres|Chests
Petits trains|Little trains
Miroir|Mirror
Chaque alignement à côté gonfle le ballon. Au troisième coup, il éclate et casse tout autour de lui !|Each match next to the balloon pumps it up. The third time, it pops and smashes everything around it!
La bulle monte d'une case après chaque coup. Éclate-la avec un alignement à côté : arrivée en haut, elle repart d'en bas !|The bubble rises one square after each turn. Pop it with a match next to it: once at the top, it starts again from the bottom!
Chaque cadenas s'ouvre avec un alignement de sa couleur, juste à côté. Le coffre ouvert t'offre deux bonbons spéciaux !|Each padlock opens with a match of its colour right next to it. The open chest gives you two special candies!
Le train avance d'une case à chaque alignement fait à côté de lui. Conduis-le jusqu'au drapeau vert !|The train moves one square with each match made next to it. Drive it to the green flag!
Le miroir recopie ton alignement de l'autre côté du plateau. Joue à gauche pour casser à droite !|The mirror copies your match on the other side of the board. Play on the left to smash on the right!
Certains géants sont vivants ! L'un marche après chaque coup, l'un lance un bonbon spécial quand on le touche, l'autre se coupe en deux.|Some giants are alive! One walks after each turn, one throws a special candy when hit, and another splits in two.
Détruis les {} géants|Destroy the {} giants
Détruis le géant|Destroy the giant
Trouve les {} trésors sous la neige|Find the {} treasures under the snow
Trouve le trésor sous la neige|Find the treasure under the snow
Étale la confiture sur {} cases|Spread the jam over {} squares
Casse les {} clés|Break the {} keys
Casse les {} flacons|Break the {} bottles
Retire les {} cœurs du gardien|Take away the guardian's {} hearts
Récolte {} bonbons {}|Collect {} {} candies
Efface toute la neige|Clear all the snow
Casse les {} caramels|Break the {} toffees
Fais descendre {} cerises|Bring down {} cherries
Fais descendre la cerise|Bring down the cherry
{} coups|{} moves
Chaque coup économisé : +{} points|Each move saved: +{} points
Série de {} victoires : {} bonbons spéciaux offerts|{} wins in a row: {} free special candies
Série de {} victoire : {} bonbon spécial offert|{} win in a row: {} free special candy
À gagner : {}|To win: {}
Record : {}|Best: {}
Jouer|Play
Le pétard a explosé !|The firecracker went off!
Plus de coups !|Out of moves!
Continue : 5 coups et des mèches plus longues.|Keep going: 5 moves and longer fuses.
Tu y étais presque.|You were almost there.
Tu as {} pièces.|You have {} coins.
Abandonner|Give up
+5 coups ({} pièces)|+5 moves ({} coins)
Raté…|Not this time…
Ce niveau t'a résisté. Une autre disposition t'attend.|This level beat you. A new layout is waiting.
Carte|Map
Réessayer|Try again
Parfait !|Perfect!
Bravo !|Well done!
Chapitre {} terminé !|Chapter {} complete!
Chapitre {}|Chapter {}
Tu gagnes {} !|You win {}!
{} étoiles à {} points|{} stars at {} points
Tu as terminé toute l'aventure !|You have finished the whole adventure!
Glisse un bonbon vers son voisin pour en aligner 3.|Slide a candy onto its neighbour to line up 3.
Un L ou un T donne un bonbon explosif : une petite bombe qui souffle tout autour d'elle.|An L or a T makes an explosive candy: a little bomb that blasts everything around it.
5 alignés donnent une boule magique : échange-la avec une couleur pour tout retirer.|5 in a row make a magic ball: swap it with a colour to clear them all.
Échange deux bonbons spéciaux entre eux pour un effet géant.|Swap two special candies together for a giant effect.
Forme un carré de 4 : le bonbon-hélice s'envole vers la case la plus utile. Échange-le avec un rayé ou un explosif pour qu'il l'emporte !|Make a square of 4: the propeller candy flies to the most useful square. Swap it with a striped or explosive one and it carries it along!
Aligne 4 bonbons pour créer un rayé qui vide toute une ligne.|Line up 4 candies to make a striped one that clears a whole line.
La neige fond quand tu détruis le bonbon posé dessus. Si elle est prise dans la glace bleue, il faut deux coups.|Snow melts when you destroy the candy on top. If it is frozen under blue ice, it takes two hits.
Les caramels se cassent quand tu fais un alignement juste à côté.|Toffees break when you make a match right next to them.
Vide les cases sous la cerise pour la faire tomber tout en bas.|Clear the squares under the cherry to drop it to the bottom.
Casse le chocolat en faisant un alignement à côté. Si tu n'en casses pas pendant un coup, il s'étend !|Break chocolate by matching next to it. If you break none during a move, it spreads!
Le gardien ne craint que les bonbons spéciaux : chaque effet lui retire un cœur. Tous les 3 coups, il lance un caramel.|The guardian only fears special candies: each effect takes one heart. Every 3 moves it throws a toffee.
Un bonbon pris dans le sucre filé ne bouge pas. Aligne-le avec ses voisins pour le libérer.|A candy caught in spun sugar cannot move. Match it with its neighbours to free it.
Casse l'œuf surprise par des alignements voisins : un bonbon spécial en sort !|Break the surprise egg with matches beside it: a special candy comes out!
Le caméléon change de couleur à chaque coup. La pastille montre sa prochaine couleur.|The chameleon changes colour every move. The dot shows its next colour.
Monde à l'envers : ici, les bonbons tombent vers le haut !|Upside-down world: here, candies fall upwards!
Le pétard perd un point à chaque coup. Fais-le disparaître avant zéro, sinon c'est perdu !|The firecracker loses a point every move. Clear it before zero or you lose!
Son|Sound
Quitter la partie|Leave the game
Quitter la partie ?|Leave the game?
Ta progression dans ce niveau sera perdue.|Your progress in this level will be lost.
Quitter|Leave
Annuler|Cancel
Fermer|Close
Coups|Moves
Score|Score
Aucun|None
Plateau de bonbons. Flèches pour se déplacer, Entrée pour choisir, puis une flèche pour échanger.|Candy board. Arrows to move, Enter to select, then an arrow to swap.
Monde à l'envers : tout tombe vers le haut|Upside-down world: everything falls upwards
3 étoiles atteintes !|3 stars reached!
Encore {} pour {} étoiles · +{} / coup restant|{} more for {} stars · +{} / move left
Plus de marteau. Gagne-en dans l'aventure ou passe à la boutique.|No hammers left. Win some in the adventure or visit the shop.
Plus de mélange. Gagne-en dans l'aventure ou passe à la boutique.|No shuffles left. Win some in the adventure or visit the shop.
Touche la case à écraser.|Tap the square to smash.
Le marteau ne casse pas les cerises.|The hammer cannot break cherries.
Touche l'écran pour passer|Tap the screen to skip
Sucré !|Sweet!
Terminé !|Finished!
On mélange !|Shuffling!
Boum !|Boom!
Doux !|Lovely!
Délicieux !|Delicious!
Supernova !|Supernova!
Méga boum !|Mega boom!
Divin !|Divine!
{} coups : +{}|{} moves: +{}
{} coup : +{}|{} move: +{}
Version {}|Version {}
Version…|Version…
Version inconnue|Unknown version
Chercher une mise à jour|Check for updates
Recherche en cours…|Checking…
Tu as déjà la dernière version.|You already have the latest version.
Impossible de vérifier. Regarde ta connexion et réessaie.|Could not check. Check your connection and try again.
La version {} n'a pas pu être téléchargée. Réessaie dans un moment.|Version {} could not be downloaded. Try again in a moment.
Mise à jour disponible|Update available
Nouvelle version prête|New version ready
Mise à jour du jeu…|Updating the game…
Jeu mis à jour : version {}|Game updated: version {}
Le fichier se télécharge dans ton navigateur : ouvre-le pour l'installer. Ta progression est conservée.|The file downloads in your browser: open it to install. Your progress is kept.
Plus tard|Later
Télécharger|Download
Mettre à jour|Update
Choisis ton pseudo|Choose your nickname
Mon personnage|My character
Ton compte est créé ! C'est le nom que verront les autres joueurs.|Your account is ready! This is the name other players will see.
C'est parti|Let's go
Enregistrer|Save
Enregistré.|Saved.
Bienvenue {} !|Welcome {}!
Pseudo|Nickname
Mot de passe|Password
Avatar|Avatar
Avatar {}|Avatar {}
Inscription|Sign up
Connexion|Log in
Créer mon compte|Create my account
Me connecter|Log in
Ta progression d'invité sera conservée. Garde bien ton mot de passe : sans compte Google lié, il ne peut pas être récupéré.|Your guest progress will be kept. Keep your password safe: without a linked Google account it cannot be recovered.
Ta progression est enregistrée sur ton compte.|Your progress is saved to your account.
Serveur de jeu|Game server
À remplir seulement si tu héberges ton propre serveur.|Only fill this in if you host your own server.
Adresse|Address
Adresse invalide.|Invalid address.
Adresse enregistrée.|Address saved.
Utiliser un pseudo et un mot de passe|Use a nickname and password
Joue avec ton compte|Play with your account
Continuer avec Google|Continue with Google
Ton compte est créé en un appui et ta progression est conservée. Ton nom Google n'est jamais montré aux autres joueurs.|Your account is created in one tap and your progress is kept. Your Google name is never shown to other players.
Invité|Guest
Compte connecté|Signed in
Progression gardée sur cet appareil|Progress kept on this device
Étoiles|Stars
Niveaux|Levels
Pièces|Coins
{} résultat(s) en attente de synchronisation.|{} result(s) waiting to sync.
Compte Google lié.|Google account linked.
Compte Google lié !|Google account linked!
Lier mon compte Google|Link my Google account
Pour retrouver ton compte même sans mot de passe.|So you can get your account back even without a password.
Changer mon pseudo|Change my nickname
Se déconnecter ?|Log out?
Des résultats ne sont pas encore synchronisés et seront perdus.|Some results are not synced yet and will be lost.
Me déconnecter|Log out
Recopie ton pseudo ({})|Type your nickname again ({})
Supprimer le compte ?|Delete account?
Progression, pièces, messages et place dans la guilde seront effacés définitivement.|Progress, coins, messages and your place in the guild will be permanently erased.
Supprimer|Delete
Compte supprimé.|Account deleted.
Supprimer mon compte|Delete my account
Règles de confidentialité|Privacy policy
Connecte-toi depuis l'onglet Profil pour te mesurer aux autres joueurs.|Log in from the Profile tab to compete with other players.
Chargement…|Loading…
Oups|Oops
Joueurs|Players
Guildes de la semaine|Guilds of the week
Niveau {} · {}|Level {} · {}
Dégâts de raid|Raid damage
Personne pour l'instant|Nobody yet
Termine un niveau pour ouvrir le classement.|Finish a level to open the ranking.
La première guilde à attaquer un boss prendra la tête.|The first guild to attack a boss will take the lead.
À plusieurs, c'est plus sucré|Sweeter together
Rejoins une guilde de 30 joueurs, affrontez ensemble un boss chaque semaine et défiez-vous en duel.|Join a guild of 30 players, fight a boss together every week and challenge each other to duels.
Hors ligne|Offline
Pas encore de description.|No description yet.
Options de la guilde|Guild options
Raid|Raid
Discussion|Chat
Membres|Members
Duels|Duels
Coffre du palier {}|Tier {} chest
Boss vaincu, bravo !|Boss defeated, well done!
+{} pièces !|+{} coins!
Palier {}|Tier {}
{} points de vie sur {}|{} of {} health points
Attaquer|Attack
Reviens demain|Come back tomorrow
{} attaques aujourd'hui · ton score = tes dégâts|{} attacks today · your score = your damage
{} attaque aujourd'hui · ton score = tes dégâts|{} attack today · your score = your damage
Tes 3 attaques du jour sont utilisées.|Your 3 attacks for today are used.
Dégâts de la semaine|Damage this week
Personne n'a encore attaqué. Le boss change chaque lundi.|Nobody has attacked yet. The boss changes every Monday.
Bonus désactivés : tout le monde joue à armes égales.|Boosters off: everyone plays on equal terms.
Score non envoyé|Score not sent
Cette attaque sera perdue.|This attack will be lost.
Boss vaincu !|Boss defeated!
Touché !|Hit!
Un coffre t'attend dans l'onglet Raid.|A chest is waiting in the Raid tab.
Il lui reste {} points de vie.|It has {} health points left.
Continuer|Continue
Chef|Leader
Officier|Officer
Membre|Member
{} / 30 membres|{} / 30 members
Défier en duel|Challenge to a duel
Rétrograder membre|Demote to member
Nommer officier|Make officer
Transmettre le commandement|Hand over leadership
Transmettre le commandement ?|Hand over leadership?
{} deviendra chef et tu deviendras officier.|{} will become leader and you will become an officer.
Transmettre|Hand over
Exclure|Remove
Exclure {} ?|Remove {}?
Ce membre devra rejoindre à nouveau la guilde.|This member will have to join the guild again.
{} étoiles · {} dégâts cette semaine|{} stars · {} damage this week
Défi lancé !|Challenge sent!
Aucun duel|No duels
Même plateau pour les deux joueurs, 8 coups chacun, le meilleur score gagne 30 pièces.|Same board for both players, 8 moves each, the best score wins 30 coins.
Choisir un adversaire|Choose an opponent
Victoire|Win
Défaite|Loss
Égalité|Draw
À toi de jouer|Your turn
Partie abandonnée|Game abandoned
En attente de {}|Waiting for {}
Victoire · {} à {}|Win · {} to {}
Défaite · {} à {}|Loss · {} to {}
Égalité · {} à {}|Draw · {} to {}
En attente de {} · {}|Waiting for {} · {}
Contre {}|Against {}
Duel contre {}|Duel against {}
Ce duel ne pourra pas être rejoué.|This duel cannot be replayed.
Score envoyé|Score sent
Victoire !|You win!
Défaite…|You lose…
Au tour de {} de jouer.|It is {}'s turn.
{} a fait {}.|{} scored {}.
Écris à ta guilde|Write to your guild
Message|Message
Envoyer|Send
Supprimer ce message|Delete this message
Supprimer ce message ?|Delete this message?
Ma guilde|My guild
Code d'invitation|Invitation code
Description|Description
Ouverte à tous (sinon, sur code)|Open to all (otherwise by code)
Quitter la guilde|Leave the guild
Quitter la guilde ?|Leave the guild?
Tu es seul : la guilde sera supprimée.|You are alone: the guild will be deleted.
Tes duels en cours seront annulés.|Your current duels will be cancelled.
Chercher une guilde|Search for a guild
Bienvenue dans la guilde !|Welcome to the guild!
Rejoindre|Join
Aucune guilde ouverte trouvée. Et si tu fondais la tienne ?|No open guild found. Why not start your own?
Trouve ta guilde|Find your guild
Fonder une guilde|Start a guild
Entrer|Enter
Blason {}|Crest {}
Nom|Name
Ouverte à tous|Open to all
Fonder|Create
{} a fondé la guilde !|{} started the guild!
{} a rejoint la guilde !|{} joined the guild!
{} a quitté la guilde.|{} left the guild.
{} défie {} en duel !|{} challenges {} to a duel!
{} inflige {} dégâts au boss !|{} deals {} damage to the boss!
Boss palier {} vaincu ! Un coffre attend chaque participant.|Tier {} boss defeated! A chest is waiting for everyone who took part.
Serveur injoignable. Vérifie ta connexion.|Cannot reach the server. Check your connection.
Serveur injoignable. Vérifie ta connexion. Tu pourras changer de pseudo dans le profil.|Cannot reach the server. Check your connection. You can change your nickname in your profile.
Serveur indisponible pour le moment.|Server unavailable right now.
Session expirée, reconnecte-toi.|Session expired, please log in again.
Action refusée.|Action refused.
La connexion Google n'est pas encore activée sur le serveur.|Google login is not enabled on the server yet.
Connexion Google annulée.|Google login cancelled.
Connexion Google refusée, recommence.|Google login refused, please try again.
Connexion Google invalide, recommence.|Google login invalid, please try again.
Pas assez de pièces.|Not enough coins.
Tu n'en as plus : la boutique en vend.|You have none left: the shop sells them.
Plus de marteau : la boutique en vend.|No hammers left: the shop sells them.
Plus de mélange : la boutique en vend.|No shuffles left: the shop sells them.
Adversaire introuvable.|Opponent not found.
Article inconnu.|Unknown item.
Attaque invalide.|Invalid attack.
Aucun coffre à ouvrir.|No chest to open.
Bonus inconnu.|Unknown booster.
Cadeau déjà récupéré aujourd'hui.|Gift already collected today.
Ce compte Google est déjà lié à un autre joueur.|This Google account is already linked to another player.
Ce nom de guilde est déjà pris.|This guild name is already taken.
Ce pseudo est déjà pris.|This nickname is already taken.
Cette guilde est complète (30 membres).|This guild is full (30 members).
Coffre déjà ouvert.|Chest already opened.
Création impossible, réessaie.|Could not create it, please try again.
Doucement ! Attends quelques secondes.|Slow down! Wait a few seconds.
Duel introuvable.|Duel not found.
Guilde introuvable ou fermée.|Guild not found or closed.
Guilde introuvable.|Guild not found.
Le mot de passe doit faire au moins 8 caractères.|The password must be at least 8 characters.
Le pseudo ne correspond pas.|The nickname does not match.
Membre introuvable.|Member not found.
Message : 1 à 300 caractères.|Message: 1 to 300 characters.
Mot de passe incorrect.|Wrong password.
Pseudo ou mot de passe incorrect.|Wrong nickname or password.
Mot de passe trop long.|Password too long.
Niveau encore verrouillé.|Level still locked.
Niveau inconnu.|Unknown level.
Nom de guilde : 3 à 24 caractères.|Guild name: 3 to 24 characters.
Pseudo : 3 à 16 lettres, chiffres, - ou _.|Nickname: 3 to 16 letters, digits, - or _.
Quitte d'abord ta guilde actuelle.|Leave your current guild first.
Réservé au chef de guilde.|Guild leader only.
Réservé au chef et aux officiers.|Leader and officers only.
Rôle inconnu.|Unknown role.
Score invalide.|Invalid score.
Score refusé.|Score refused.
Suppression impossible.|Could not delete.
Tu as déjà joué ce duel.|You have already played this duel.
Tu as utilisé tes 3 attaques du jour.|You have used your 3 attacks for today.
Tu n'es dans aucune guilde.|You are not in a guild.
Tu ne peux pas exclure ce membre.|You cannot remove this member.
Un duel est déjà en cours avec ce membre.|A duel with this member is already under way.
Trop d'essais. Réessaie dans quelques minutes.|Too many attempts. Try again in a few minutes.
Musique|Music
Vibration|Vibration
Indices|Hints
Montre un coup possible quand tu hésites.|Shows a possible move when you hesitate.
Notifications|Notifications
Un rappel par jour pour ton cadeau, si tu n'as pas encore joué.|One reminder a day for your gift, if you have not played yet.
Indisponible sur cet appareil.|Not available on this device.
Autorise les notifications si ton téléphone te le demande.|Allow notifications if your phone asks.
Les notifications sont bloquées dans les réglages Android du jeu.|Notifications are blocked in the game's Android settings.
Enregistrer ma progression|Save my progress
Progression enregistrée sur ton compte.|Progress saved to your account.
Connecte-toi pour enregistrer ta progression.|Log in to save your progress.
Pas de connexion : ta progression sera envoyée plus tard.|No connection: your progress will be sent later.
Langue|Language
Choisis la langue|Choose the language
Assistance|Help
Voir ma guilde|See my guild
Tu es dans une guilde : quitte-la d'abord pour en changer.|You are in a guild: leave it first to change.
Confidentialité|Privacy
Contrôle parental|Parental controls
Contrôle parental (actif)|Parental controls (on)
Inviter|Invite
Lien copié ! Colle-le dans un message.|Link copied! Paste it into a message.
Rejoins-moi sur Croque-Bonbons : {}|Join me on Croque-Bonbons: {}
Rejoins-moi sur Croque-Bonbons : {} Code de ma guilde : {}|Join me on Croque-Bonbons: {} My guild code: {}
Copie ce message|Copy this message
Nouvelle appli nécessaire|New app needed
Cette option demande la dernière appli Android. Installe-la par-dessus l'ancienne : ta progression est conservée.|This option needs the latest Android app. Install it over the old one: your progress is kept.
Comment gagner 3 étoiles ?|How do I get 3 stars?
Remplis l'objectif en utilisant peu de coups : chaque coup restant rapporte beaucoup de points. La jauge montre ce qu'il te manque.|Reach the goal in few moves: each move left is worth many points. The gauge shows what you still need.
Comment avoir des marteaux et des mélanges ?|How do I get hammers and shuffles?
Un mélange est offert au 10e niveau de chaque chapitre et un marteau pour chaque gardien battu. La boutique en vend aussi.|You get a shuffle at the 10th level of each chapter and a hammer for each guardian defeated. The shop sells them too.
Comment retrouver ma progression sur un autre téléphone ?|How do I get my progress on another phone?
Connecte-toi avec le même compte Google, ou avec ton pseudo et ton mot de passe.|Log in with the same Google account, or with your nickname and password.
Le jeu ne se met pas à jour ?|The game is not updating?
Ouvre le Profil et appuie sur « Chercher une mise à jour ».|Open Profile and tap "Check for updates".
Écrire à l'assistance|Email support
Choisis un code|Choose a code
Entre le code|Enter the code
Code à 4 chiffres|4-digit code
Ce code protège les réglages sur cet appareil. Note-le bien : il ne peut pas être récupéré.|This code protects the settings on this device. Write it down: it cannot be recovered.
Il faut 4 chiffres.|It must be 4 digits.
Code incorrect.|Wrong code.
Valider|Confirm
Masquer la discussion de guilde|Hide guild chat
Temps de jeu par jour|Play time per day
Illimité|Unlimited
30 minutes|30 minutes
1 heure|1 hour
2 heures|2 hours
Désactiver le contrôle|Turn off controls
Contrôle parental activé.|Parental controls on.
Contrôle parental désactivé.|Parental controls off.
C'est fini pour aujourd'hui|That's all for today
Le temps de jeu fixé par tes parents est écoulé. À demain !|The play time set by your parents is up. See you tomorrow!
Ton cadeau du jour t'attend !|Your daily gift is waiting!
Viens chercher tes 50 pièces.|Come and collect your 50 coins.
Comment jouer|How to play
Revoir l'explication|Show me again
J'ai compris|Got it
Nouveau|New
Démonstration animée|Animated demo
Aligner 3 bonbons|Match 3 candies
Le bonbon rayé|The striped candy
Le bonbon explosif|The exploding candy
La neige|Snow
La boule magique|The magic ball
Mélanger deux spéciaux|Combine two specials
Les caramels|Toffees
Le bonbon-hélice|The propeller candy
Les cerises|Cherries
Le chocolat|Chocolate
Le gardien|The guardian
Le sucre filé|Spun sugar
L'œuf surprise|The surprise egg
Le caméléon|The chameleon
Le monde à l'envers|The upside-down world
Le pétard|The firecracker
Les trésors cachés|Hidden treasures
Les géants|Giants
Les abeilles|Bees
La confiture|Jam
Le tapis roulant|The conveyor belt
Les clés et les portes|Keys and gates
Les flacons|Bottles
Trésors cachés|Hidden treasures
Géants|Giants
Abeilles|Bees
Confiture|Jam
Tapis roulants|Conveyor belts
Clés et portes|Keys and gates
Flacons|Bottles
Pétards|Firecrackers
Prisons de sucre|Sugar cages
Œufs surprise|Surprise eggs
Caméléons|Chameleons
Chocolat|Chocolate
Monde à l'envers|Upside-down world
En route !|Let's go!
Ouvert !|Open!
Un trésor est caché sous la neige. Efface toute la neige qui le recouvre pour le trouver !|A treasure is hidden under the snow. Clear all the snow covering it to find it!
Ce géant prend plusieurs cases. Fais des alignements à côté pour l'user : le chiffre montre les coups qui restent.|This giant fills several squares. Make matches next to it to wear it down: the number shows the hits left.
L'abeille change de bonbon à chaque coup. Aligne le bonbon où elle s'est posée pour l'attraper !|The bee moves to another candy every turn. Match the candy it is sitting on to catch it!
Fais un alignement qui touche la confiture : elle s'étale sur toutes les cases du coup.|Make a match that touches the jam: it spreads to every square of the match.
Le tapis roulant avance d'une case après chaque coup. Prévois où iront les bonbons !|The belt moves one square after each turn. Plan where the candies will go!
Casse les clés avec des alignements à côté. La dernière ouvre toutes les portes !|Break the keys with matches next to them. The last one opens every gate!
Un flacon ne se casse qu'avec un alignement de sa couleur, juste à côté. Les bonbons spéciaux le cassent aussi.|A bottle only breaks with a match of its own colour right next to it. Special candies break it too.
Le coffre de la plage|The chest on the beach
Les filets du port|The harbour nets
La barque à la dérive|The drifting boat
Le nid des tortues|The turtle nest
Les marches de la falaise|The cliff steps
Les poulpes farceurs|The prankster octopuses
L'épave brisée|The broken wreck
L'étoile de mer|The starfish
Le château de sable|The sandcastle
Le galion de Myrtille|The Blueberry galleon
La marée noire|The black tide
La cloche de plongée|The diving bell
La grande digue|The great sea wall
La pêche miraculeuse|The miraculous catch
Le parc à huîtres|The oyster beds
Le vieux phare|The old lighthouse
La grotte engloutie|The sunken cave
Les fusées de la jetée|Fireworks on the pier
Le grand X de la carte|The big X on the map
Le Grand Crabe|The Great Crab
Le premier glaçon|The first ice block
Trois nids au camp|Three nests at camp
Les deux tentes|The two tents
L'escalier de la moraine|The moraine staircase
Le nid du gypaète|The vulture's nest
Les deux crevasses|The two crevasses
Le mur de séracs|The wall of ice
Soupe chaude au refuge|Hot soup at the hut
Le téléphérique|The cable car
Le Mont Meringue|Mount Meringue
La thermos renversée|The spilled thermos
Les stalactites|The icicles
L'avalanche|The avalanche
La piste de luge|The sledge run
L'aurore boréale|The northern lights
L'expédition perdue|The lost expedition
La face nord|The north face
Le bonhomme de neige|The snowman
La dernière cordée|The last climb
Le Yéti du sommet|The Summit Yeti
Bzzz sur le ponton|Buzzing on the jetty
Le nénuphar aux caméléons|The chameleon lily pad
Le pont vermoulu|The rotten bridge
Deux îlots, deux essaims|Two islands, two swarms
Le gué du sablier|Hourglass ford
La vase monte|The mud is rising
Le rideau de roseaux|The curtain of reeds
La barque du passeur|The ferryman's boat
La toile de l'araignée|The spider's web
Le vieux moulin|The old mill
Les lanternes de l'écluse|The lock lanterns
Le nid du héron|The heron's nest
Maman tortue et ses petits|Mother turtle and her babies
Autour de l'étang|Around the pond
Les trois criques|The three creeks
La ruche fermée|The closed hive
La nuit de la brume noire|The night of black mist
Le vol des libellules|The flight of the dragonflies
Le ponton en zigzag|The zigzag jetty
La reine du marais|The Queen of the Marsh
Le premier pot|The first jar
La terre de cacao|Cocoa soil
Les trois sillons|The three furrows
L'allée étroite|The narrow path
L'arche aux rosiers|The rose arch
Le vieux cerisier|The old cherry tree
Le labyrinthe de haies|The hedge maze
Le bal des abeilles|The dance of the bees
Sous la tonnelle|Under the arbour
La grande fraise|The giant strawberry
Les trois citrouilles|The three pumpkins
Les carottes cachées|The hidden carrots
La serre aux caméléons|The chameleon greenhouse
La sieste au hamac|A nap in the hammock
L'échelle du poulailler|The henhouse ladder
Le filet à fraises|The strawberry net
Le pont des deux potagers|The bridge between two gardens
Le panier du soir|The evening basket
La grande bassine|The big jam pan
La limace de minuit|The Midnight Slug
Le premier courant|The first current
Le plafond de corail|The coral ceiling
Cerises à la dérive|Cherries adrift
La passe du récif|The reef passage
Noix de coco flottantes|Floating coconuts
La méduse endormie|The sleeping jellyfish
La marée au chocolat|The chocolate tide
La sieste du hamac|The hammock nap
Les trois cheminées|The three chimneys
L'archipel aux cinq trésors|The five-treasure islands
La marée de confiture|The jam tide
Le grand poisson pris|The big fish is caught
La baleine et ses petits|The whale and her calves
Caméléons en pirogue|Chameleons in a canoe
L'œil du tourbillon|The eye of the whirlpool
Le miel de la mangrove|Mangrove honey
Au cœur de la tempête|In the heart of the storm
L'arc-en-ciel après l'orage|The rainbow after the storm
La malle du capitaine|The captain's trunk
Le gardien des courants|The Keeper of the Currents
La première porte|The first gate
Les deux cachots|The two cells
Le puits aux cerises|The cherry well
Le lac souterrain|The underground lake
La clé des prisonniers|The prisoners' key
Le coffre-fort|The strongroom
Les geôles étroites|The narrow jails
Les wagonnets|The mine carts
Les deux trolls|The two trolls
La salle des cristaux|The crystal hall
Les lucioles|The fireflies
Le grenier scellé|The sealed attic
Les oubliettes|The dungeons
La source de confiture|The jam spring
Les chauves-souris endormies|The sleeping bats
La rivière de chocolat|The chocolate river
La banque des nains|The dwarves' bank
Le nid des caméléons|The chameleon nest
Les galeries jumelles|The twin tunnels
Le geôlier de la grotte|The Cave Jailer
Cinq flacons de lait|Five bottles of milk
Le réveil du poulailler|The henhouse wakes up
La boîte à huit œufs|The box of eight eggs
Rouge ici, bleu là-bas|Red here, blue there
L'omelette arc-en-ciel|The rainbow omelette
Tartines du matin|Morning toast
La laiterie aux trois couloirs|The three-aisle dairy
Sieste dans le foin|A nap in the hay
Marguerite et sa sœur|Marguerite and Her Sister
Arc-en-ciel sur la plaine|Rainbow over the plain
Le tri des œufs|Sorting the eggs
Les clapiers à lapins|The rabbit hutches
La grange fermée|The locked barn
Les ruches au soleil|Hives in the sun
Le grenier à l'envers|The upside-down attic
Les carottes du potager|Carrots from the garden
La foire aux flacons|The bottle fair
La cueillette des cerises|Cherry picking
Le comptoir qui défile|The moving counter
Le taureau de la foire|The Bull of the Fair
Au pied du volcan|At the foot of the volcano
Le sentier en lacet|The winding path
La palette du caméléon|The chameleon's palette
La première coulée|The first lava flow
Les quatre foyers|The four hearths
Le pont de basalte|The basalt bridge
Le golem de lave|The lava golem
Les sources chaudes|The hot springs
Étincelles et mèches|Sparks and fuses
Le grand cratère|The great crater
Dans la cheminée|Inside the chimney
Les rails de la forge|The forge rails
La porte de la fonderie|The foundry gate
La veine de cristal|The crystal vein
La couronne de cendres|The crown of ashes
Les nids de dragon|The dragon nests
L'éruption|The eruption
Le nuage de cendre|The ash cloud
Les deux marteaux-pilons|The two power hammers
Le cœur du volcan|The Heart of the Volcano
La source aux abeilles|The spring of bees
Le coffre du ruisseau|The stream chest
Derrière la cascade|Behind the waterfall
Les roseaux|The reeds
Les grands nénuphars|The big lily pads
Les ruches de la berge|The riverbank hives
L'écluse|The lock
Sieste sous le saule|A nap under the willow
Les méandres|The meanders
Le grand moulin|The great mill
Le bac aux cerises|The cherry ferry
Le barrage des castors|The beaver dam
L'épave engloutie|The sunken wreck
Sirop de grenadine|Pomegranate syrup
Les saumons remontent|The salmon swim upstream
Le vieux pont|The old bridge
Le marécage de chocolat|The chocolate swamp
Le goûter des abeilles|The bees' snack
Les trois bras du delta|The three arms of the delta
La reine de l'estuaire|The Queen of the Estuary
Les portes de la ville|The city gates
Le premier tramway|The first tram
Le marché aux flacons|The bottle market
La statue du fondateur|The founder's statue
La chaîne d'emballage|The packing line
Les escalators du magasin|The store escalators
La chocolaterie déborde|The overflowing chocolate factory
Le kiosque à musique|The bandstand
La couveuse automatique|The automatic incubator
Le rideau du Grand Théâtre|The Grand Theatre curtain
Le bal masqué|The masked ball
La montgolfière du maire|The mayor's hot-air balloon
Les artificiers pressés|The hurried firework makers
Une tasse au salon de thé|A cup at the tea room
Les abeilles du fleuriste|The florist's bees
Le grand défilé des chars|The grand float parade
Le beffroi enfermé|The locked belfry
Le lâcher de ballons|The balloon release
La guirlande de lampions|The lantern garland
Le Roi Nougat|The Nougat King
Marée basse|Low Tide
Le vent de la falaise|The Cliff Wind
L'escalier des embruns|The Sea Spray Stairs
L'arche rayée|The Striped Arch
La cordée des cerises|The Cherry Climbers
Les trois galets géants|The Three Giant Pebbles
La cheminée du vertige|The Dizzy Chimney
Pique-nique sur la corniche|Picnic on the Ledge
Les nids des macareux|The Puffin Nests
Le grand berlingot|The Great Humbug
Les abeilles face au vent|Bees in the Wind
La grotte à marée haute|The High Tide Cave
L'aiguille de sucre|The Sugar Needle
Le goûter du gardien de phare|The Lighthouse Keeper's Snack
Bouteilles soufflées par la mer|Bottles Blown by the Sea
Les stalactites de cacao|The Cocoa Stalactites
La nuit des grandes vagues|The Night of the Big Waves
Feux de joie sur la grève|Bonfires on the Shore
Le trésor des contrebandiers|The Smugglers' Treasure
Le Grand Goéland|The Great Gull
L'aube sur les dunes|Dawn on the Dunes
Les lanternes de la caravane|The Caravan Lanterns
Les ballots du chameau|The Camel's Bundles
Le puits à sec|The Dry Well
Les sables mouvants|Quicksand
Le serpent à sonnette|The Rattlesnake
Sésame, ouvre-toi !|Open Sesame!
La sieste à l'oasis|Nap at the Oasis
La tempête de sable|The Sandstorm
La grande pyramide|The Great Pyramid
Le mirage|The Mirage
Le couloir des torches|The Torch Corridor
Les jarres du scribe|The Scribe's Jars
Les tapis volants|The Flying Carpets
La course des scarabées|The Beetle Race
Les deux obélisques|The Two Obelisks
La chambre du pharaon|The Pharaoh's Chamber
Mille et une étoiles|A Thousand and One Stars
Le chameau têtu|The Stubborn Camel
Le Sphinx gourmand|The Greedy Sphinx
Les manchots frileux|The Chilly Penguins
La partie cachée de l'iceberg|The Hidden Part of the Iceberg
Ouvrir le chenal|Opening the Channel
Le trou de pêche|The Fishing Hole
Les phoques jongleurs|The Juggling Seals
La glissade des manchots|The Penguin Slide
La passe étroite|The Narrow Pass
Chocolat chaud à bord|Hot Chocolate on Board
Les clés de la cale|The Keys to the Hold
L'Empereur de la banquise|The Emperor of the Ice
Sous la glace|Under the Ice
La débâcle|The Big Thaw
Les défenses du morse|The Walrus Tusks
Les patins à glace|The Ice Skates
L'igloo fermé|The Closed Igloo
La fonte du sorbet|The Melting Sorbet
Au cœur de l'iceberg|At the Heart of the Iceberg
Bataille de boules de neige|Snowball Fight
Le chenal du retour|The Channel Home
Le Roi des Glaces|The King of Ice
Au pied du vieux pommier|Under the Old Apple Tree
La clôture du verger|The Orchard Fence
Les pommes de la plus haute branche|Apples on the Highest Branch
Trois paniers d'osier|Three Wicker Baskets
Le jardinier étourdi|The Scatterbrained Gardener
Des guêpes dans la compote|Wasps in the Applesauce
Le grand pressoir|The Great Press
La balançoire du pommier|The Apple Tree Swing
Le trognon et ses pépins|The Core and Its Pips
La tarte renversée|The Upside-Down Tart
Le trousseau du caviste|The Cellar Keeper's Keys
Trois fûts dans la pénombre|Three Barrels in the Gloom
Les deux celliers|The Two Cellars
Des cerises parmi les pommes|Cherries Among the Apples
Les bouchons sautent|Popping Corks
Les clayettes du fruitier|The Fruit Racks
Le caramel déborde|The Caramel Overflows
Les longues pelures|The Long Peels
La plus grande bouteille du monde|The Biggest Bottle in the World
La Reine des reinettes|The Queen of Pippins
Les ballots oubliés|The Forgotten Bundles
Le quai roulant|The Rolling Quay
Les mouettes de la criée|The Fish Market Gulls
La grue soulève tout|The Crane Lifts It All
Les trois cales sèches|The Three Dry Docks
Le tonneau percé|The Leaky Barrel
Le damier des conteneurs|The Container Checkerboard
La gamelle des dockers|The Dockers' Lunch
Les fûts de sirop|The Syrup Barrels
Le grand cargo|The Great Cargo Ship
Le chalut trop plein|The Overfull Net
Le cacao sur les rails|Cocoa on the Rails
Les hangars de la douane|The Customs Sheds
L'ancre du musée|The Museum Anchor
Haut, bas, fragile|This Way Up, Fragile
Le mur de conteneurs|The Container Wall
Le sous-marin secret|The Secret Submarine
Les cornes de brume|The Foghorns
Les fusées de détresse|The Distress Flares
Le Baron des quais|The Baron of the Docks
Le quai du bout du monde|The Platform at the End of the World
Les lézards au soleil|Lizards in the Sun
La gorge aux deux falaises|The Gorge Between Two Cliffs
Les deux trains des pépites|The Two Nugget Trains
Le grand cactus|The Great Cactus
Les portes du saloon|The Saloon Doors
Le défilé des ombres|The Canyon of Shadows
Feu de camp à la belle étoile|Campfire Under the Stars
Les nids sous la corniche|The Nests Under the Ledge
L'aigle aux ailes déployées|The Eagle Spreads Its Wings
Le tamis des orpailleurs|The Gold Panners' Sieve
Le château d'eau percé|The Leaky Water Tower
La mine du vieux Pépin|Old Pip's Mine
Quadrille au saloon|Square Dance at the Saloon
Le troupeau de bisons|The Bison Herd
Les dynamiteurs du tunnel|The Tunnel Blasters
L'attaque du train|The Train Robbery
Le wagon-restaurant|The Dining Car
Le sentier du vertige|The Dizzy Trail
Le Grand Aigle doré|The Great Golden Eagle
L'aube sur la colline|Dawn on the Hill
Le premier panier de violettes|The First Basket of Violets
La brouette du cueilleur|The Picker's Wheelbarrow
Les deux haies d'aubépine|The Two Hawthorn Hedges
La butineuse gourmande|The Greedy Forager
Le toit de l'atelier|The Workshop Roof
Le grand alambic|The Great Still
Un bouquet pour Mamie|A Bouquet for Granny
L'orgue à parfums|The Perfume Organ
La grande violette|The Great Violet
La nappe à carreaux|The Checkered Tablecloth
Les fourmis déménagent|The Ants Move House
Le panier d'osier fermé|The Closed Wicker Basket
Les bulles de savon|The Soap Bubbles
Les cerfs-volants jumeaux|The Twin Kites
La ficelle emmêlée|The Tangled String
L'orage sur la récolte|Storm Over the Harvest
Des rubans dans le vent|Ribbons in the Wind
Le dernier char de fleurs|The Last Flower Float
Le Dragon de papier|The Paper Dragon
Le palan du gardien|The Keeper's Hoist
La cave aux tonneaux|The Barrel Cellar
Le toit du hangar à bateaux|The Boathouse Roof
La jauge d'huile|The Oil Gauge
L'escalier en colimaçon|The Spiral Staircase
Le ramonage du poêle|Sweeping the Stove Pipe
La trappe des machines|The Machine Hatch
Le cerf-volant jaune|The Yellow Kite
Les papillons de la lampe|The Lamp Moths
Le phare s'allume|The Lighthouse Lights Up
Le message en morse|The Morse Message
La corne de brume|The Foghorn
Les volets battants|The Banging Shutters
Le chat du phare|The Lighthouse Cat
Le bateau en bouteille|The Ship in a Bottle
Fusées rouges au large|Red Flares Offshore
La nuit sans lumière|The Night Without Light
L'aube après la tempête|Dawn After the Storm
Le bateau de la relève|The Relief Boat
Le kraken amoureux du phare|The Kraken in Love with the Lighthouse
Le camp des archéologues|The Archaeologists' Camp
Les dalles piégées|The Trapped Tiles
Les colonnes tronquées|The Broken Columns
Le soleil de mosaïque|The Mosaic Sun
L'aqueduc|The Aqueduct
Les amphores du cellier|The Cellar Amphorae
Le labyrinthe|The Labyrinth
Les thermes|The Baths
Le fronton du temple|The Temple Pediment
Le grand temple|The Great Temple
L'amphithéâtre|The Amphitheatre
Les œufs du scarabée|The Beetle's Eggs
Les deux salles scellées|The Two Sealed Rooms
La vitrine du musée|The Museum Display
La citerne à l'envers|The Upside-Down Cistern
Les scarabées dorés|The Golden Beetles
Au cœur de la pyramide|At the Heart of the Pyramid
Le carnet de croquis|The Sketchbook
La boule de pierre|The Stone Ball
Le Sphinx Spéculoos|The Gingersnap Sphinx
Le réveil de la petite carpe|The Little Carp Wakes Up
La doyenne des carpes|The Eldest Carp
Les pas japonais|The Stepping Stones
Le jardin de mousse|The Moss Garden
Les lanternes de pierre|The Stone Lanterns
Le ruisseau de cacao|The Cocoa Stream
Le jardin de pierres|The Rock Garden
La pluie d'érable|Maple Rain
La boîte à gâteaux|The Cake Box
Le pont en demi-lune|The Half-Moon Bridge
La forêt de bambous|The Bamboo Forest
La glycine en fleur|Wisteria in Bloom
Le pavillon de thé|The Tea Pavilion
La lune dans l'étang|The Moon in the Pond
Les grues en papier|The Paper Cranes
L'île tortue et l'île grue|Turtle Island and Crane Island
La Porte du Dragon|The Dragon Gate
Pique-nique sous les cerisiers|Picnic Under the Cherry Trees
Le bol de matcha|The Bowl of Matcha
Le dragon de l'étang|The Pond Dragon
Le lever de lune|Moonrise
Toc toc au terrier|Knock Knock at the Burrow
La cabane dans l'arbre|The Treehouse
Les ronces emmêlées|The Tangled Brambles
Faut-il ouvrir ?|Should We Open It?
Sous les racines du chêne|Under the Oak Roots
Trois cabanes, deux ruelles|Three Cabins, Two Alleys
Le bolet de minuit|The Midnight Mushroom
Les fioles de la fée|The Fairy's Phials
Le renard aux yeux clos|The Fox with Closed Eyes
La marmite de mûres|The Blackberry Pot
Le village des champignons|The Mushroom Village
Le carrefour des quatre chemins|The Crossroads
La ronde des fées|The Fairy Ring
La chouette compte les abeilles|The Owl Counts the Bees
Les chenilles chapardeuses|The Thieving Caterpillars
Le garde-manger du Blaireau|The Badger's Pantry
Les mûres trop mûres|The Overripe Blackberries
Les feux follets|The Will-o'-the-Wisps
Le vieux Blaireau grognon|The Grumpy Old Badger
Le bouquet du hall|The Lobby Bouquet
Le tapis rouge à valises|The Red Carpet for Suitcases
La porte à tambour|The Revolving Door
Les deux ascenseurs|The Two Lifts
Le passe-plat des sirops|The Syrup Hatch
Les minuteries du four|The Oven Timers
Les deux contrepoids|The Two Counterweights
Le boudoir rose|The Pink Boudoir
Parfum pour abeilles|Perfume for Bees
La Tour Macaron|The Macaron Tower
La princesse aux petits pois|The Princess and the Peas
Le dressing suspendu|The Hanging Wardrobe
Les tuyaux à sirop|The Syrup Pipes
Le présentoir à trois étages|The Three-Tier Stand
Les étages de travers|The Crooked Floors
Les coffrets à ruban|The Ribboned Boxes
Le coffre de l'Architecte|The Architect's Safe
La tête dans les nuages|Head in the Clouds
La crème du dernier étage|The Top Floor Cream
L'Architecte de la démesure|The Architect of Excess
Des empreintes dans le sable|Footprints in the Sand
Deux tentes trop calmes|Two Very Quiet Tents
Les deux palmiers|The Two Palm Trees
Le seau remonte|The Bucket Comes Up
Les étals du souk|The Souk Stalls
Le thé à la menthe|Mint Tea
La palmeraie|The Palm Grove
Le panier de dattes|The Date Basket
Les dromadaires boudeurs|The Sulky Dromedaries
Le grand palmier de l'oasis|The Great Palm of the Oasis
L'autruche couve un collier|The Ostrich Hatches a Necklace
Le sirop renversé|The Spilled Syrup
Sous le tapis berbère|Under the Berber Rug
Le luth du musicien|The Musician's Lute
Les fennecs déguisés|The Foxes in Disguise
La vieille kasbah|The Old Kasbah
Le repaire des fennecs|The Fennec Hideout
La main au henné|The Henna Hand
La fuite à dos de dromadaire|Escape by Dromedary
Le Grand Fennec|The Great Fennec
Un filet de sirop|A Trickle of Syrup
Les œufs de la rainette|The Tree Frog's Eggs
Les grandes marches|The Giant Steps
Le radeau de rondins|The Log Raft
Le panier de la tyrolienne|The Zip Line Basket
Le rideau de lianes|The Curtain of Vines
Les trois vasques|The Three Pools
La baignade des grenouilles|The Frogs' Bath
L'échelle de corde|The Rope Ladder
La Grande Cascade|The Great Waterfall
Le passage secret|The Secret Passage
Le geyser de sirop|The Syrup Geyser
Les deux grenouilles de pierre|The Two Stone Frogs
Le concours de ricochets|The Stone Skipping Contest
Le nid embourbé|The Muddy Nest
Le tourbillon|The Whirlpool
La salle de l'œuf d'or|The Golden Egg Room
Le goûter des explorateurs|The Explorers' Snack
La dernière tyrolienne|The Last Zip Line
Le Grand Crapaud du bassin|The Great Pool Toad
Les voyageurs de cinq heures|The Five O'Clock Travellers
La verrière enfumée|The Smoky Glass Roof
Le filet à bagages|The Luggage Net
Les trois guichets|The Three Ticket Windows
Averse sur le quai|Shower on the Platform
Le carrousel à bagages|The Luggage Carousel
La vieille locomotive|The Old Locomotive
Croissants au buffet|Croissants at the Buffet
Le tableau des départs|The Departures Board
La grande horloge|The Great Clock
Le passage à niveau|The Level Crossing
Service en première classe|First Class Service
La consigne automatique|The Luggage Lockers
Un somme en salle d'attente|A Nap in the Waiting Room
Dernier appel !|Last Call!
La suie du tunnel|The Tunnel Soot
Le grand aiguillage|The Great Junction
Le petit train électrique|The Little Electric Train
Les couchettes du train de nuit|The Night Train Bunks
Le Grand Contrôleur|The Chief Conductor
Les pirogues du matin|The Morning Canoes
Les casiers sous les pilotis|The Traps Under the Stilts
Le collier de grand-mère|Grandma's Necklace
Le radeau de litchis|The Lychee Raft
Les raies sous le sable|The Rays Under the Sand
Le marché flottant|The Floating Market
Les murènes boudeuses|The Sulky Morays
À l'ombre du parasol|In the Shade of the Parasol
Le bénitier têtu|The Stubborn Giant Clam
L'atoll vu du ciel|The Atoll from Above
Retenir son souffle|Hold Your Breath
La pieuvre collectionneuse|The Octopus Collector
Les trois passes du récif|The Three Reef Passes
Les colliers de fleurs|The Flower Garlands
Les poissons-clowns|The Clownfish
Le volcan ronfle|The Volcano Snores
La chambre de la perle|The Pearl Chamber
La grande course de pirogues|The Great Canoe Race
Le chemin du cratère|The Crater Path
Le Volcan mal réveillé|The Half-Awake Volcano
Livraison au village|Delivery to the Village
Le berger couché dans les blés|The Shepherd Lying in the Wheat
Petit déjeuner au lit|Breakfast in Bed
La clé sous les sacs de farine|The Key Under the Flour Sacks
La pâte monte, monte…|The Dough Rises and Rises…
Le troupeau traverse la route|The Flock Crosses the Road
Le géant qui faisait le pont|The Giant Who Was a Bridge
La brioche à tête|The Topknot Brioche
Les trois frères ronfleurs|The Three Snoring Brothers
La colline qui respire|The Hill That Breathes
Une abeille sur le nez|A Bee on the Nose
Le clafoutis du centenaire|The Hundred-Year Clafoutis
Coincé dans la porte du four|Stuck in the Oven Door
Pétrir à deux mains|Kneading with Both Hands
Le boulanger s'est endormi|The Baker Fell Asleep
Un ronflement soulève la grange|A Snore Lifts the Barn
Le banquet des cent ans|The Hundred-Year Banquet
Le mouton dans les nuages|The Sheep in the Clouds
Le chariot de sirops|The Syrup Cart
L'Ogresse au petit creux|The Peckish Ogress
La cage de l'ascenseur|The Lift Cage
Cric, crac, géode !|Crick, Crack, Geode!
L'armoire aux lampes|The Lamp Cupboard
La trémie et le tapis de tri|The Hopper and the Sorting Belt
La herse du premier sous-sol|The Gate of the First Level
Les canaris en vadrouille|Canaries on the Loose
La foreuse coincée|The Jammed Drill
Le casque de Lucie|Lucie's Helmet
La veine de charbon|The Coal Seam
Le Grand Cristal endormi|The Great Sleeping Crystal
La voûte aux améthystes|The Amethyst Vault
La machine à vapeur|The Steam Engine
Les quatre galeries|The Four Galleries
La médaille de la Sainte-Barbe|The Miners' Medal
L'établi du lapidaire|The Gem Cutter's Bench
Reculez, ça va sauter !|Stand Back, It's Going to Blow!
La chambre des cristaux noirs|The Black Crystal Chamber
Les cristaux changeants|The Changing Crystals
La grande remontée|The Great Climb
La Grande Taupe|The Great Mole
La péniche chocolatière|The Chocolate Barge
La part de tarte|The Slice of Tart
La boîte du bouquiniste|The Bookseller's Box
Les marches du quai|The Quay Steps
D'une péniche à l'autre|From One Barge to the Next
L'accordéon grippé|The Jammed Accordion
Le bateau-mouche|The Riverboat
La marelle à la craie|The Chalk Hopscotch
Ça mord !|It's Biting!
La guinguette s'allume|The Riverside Café Lights Up
La palette du peintre|The Painter's Palette
Le soleil et son reflet|The Sun and Its Reflection
La passerelle relevée|The Raised Footbridge
La robe qui tourne|The Twirling Dress
Les canetons en file|Ducklings in a Row
Les lampions de papier|The Paper Lanterns
La soute de « La Gourmande »|The Hold of “La Gourmande”
Des ronds dans l'eau|Ripples in the Water
Les croisillons de la tarte|The Tart Lattice
Le Silure gourmand|The Greedy Catfish
La dernière braise|The Last Ember
L'ours couché sur son miel|The Bear Asleep on Its Honey
Cinq chiens et un traîneau|Five Dogs and a Sled
La corde de bois|The Woodpile
Des yeux entre les troncs|Eyes Between the Trunks
Les raquettes du trappeur|The Trapper's Snowshoes
La meute encercle le camp|The Pack Circles the Camp
Le samovar siffle|The Samovar Whistles
Le garde-manger perché|The Raised Pantry
Le sapin aux cent bougies|The Hundred-Candle Fir
L'isba aux volets clos|The Shuttered Cabin
Les poupées gigognes|The Nesting Dolls
Le blizzard|The Blizzard
Les moufles au sec|Mittens Out to Dry
L'hermine change de manteau|The Ermine Changes Its Coat
La descente aux flambeaux|The Torchlit Descent
La nuit la plus longue|The Longest Night
Les poêles se rallument|The Stoves Light Up Again
Le grand élan aux bougies|The Great Candle Elk
Le Grand Ours Blanc|The Great White Bear
La mangue en sucre filé|The Spun Sugar Mango
Le chaudron des moines|The Monks' Cauldron
Les bassins sacrés|The Sacred Pools
Le goûter tombé du toit|The Snack That Fell from the Roof
Le plateau d'offrandes|The Offering Tray
Maman éléphant et son petit|Mother Elephant and Her Calf
Le figuier étrangleur|The Strangler Fig
Le bol du matin|The Morning Bowl
Les cinq niches à parfum|The Five Perfume Niches
L'Éléphant de pierre|The Stone Elephant
Suspendus par la queue|Hanging by the Tail
Les bâtons d'encens|The Incense Sticks
Les trois singes sages|The Three Wise Monkeys
Le bain de l'éléphanteau|The Baby Elephant's Bath
La crypte aux deux chapelles|The Crypt with Two Chapels
La procession du soir|The Evening Procession
Le sanctuaire du singe d'or|The Golden Monkey Sanctuary
La bataille de mangues|The Mango Fight
La cloche retrouve sa voix|The Bell Finds Its Voice
Le Roi des singes|The Monkey King
Le nid du rouge-gorge|The Robin's Nest
La bassine renversée|The Overturned Basin
Les nids sous la branche|The Nests Under the Branch
Le chemin creux|The Sunken Lane
Quatre boules de piquants|Four Prickly Balls
L'échelle de la cabane perchée|The Perched Cabin Ladder
La haie qui repousse|The Hedge That Grows Back
Une tartine au clair de lune|Toast by Moonlight
Maman chouette couve|Mother Owl on the Nest
Le vieux chêne têtard|The Old Pollard Oak
Le bal des vers luisants|The Firefly Ball
Les quatre prés|The Four Meadows
La cave aux bocaux|The Jam Jar Cellar
Les ornières du tracteur|The Tractor Ruts
Les œufs à la minute|Three-Minute Eggs
La marmite indécise|The Undecided Pot
Le laboratoire de cassis|The Blackcurrant Laboratory
Les cassis s'envolent|The Blackcurrants Fly Away
Le balai s'emballe|The Runaway Broom
La Sorcière confiturière|The Jam-Making Witch
La porte du moulin|The Mill Door
Les chats dans la farine|Cats in the Flour
Une empreinte de patte|A Paw Print
Le monte-sacs|The Sack Hoist
Chacun son bol|A Bowl Each
Le grain entre deux meules|Grain Between Two Millstones
L'escalier de la tour|The Tower Stairs
Le chat Chouquette|Chouquette the Cat
Le gruyère de Grignote|Nibbler's Cheese
La grande roue dentée|The Great Cogwheel
Le tamis à farine|The Flour Sieve
Les trappes du grenier|The Attic Trapdoors
La balance du meunier|The Miller's Scales
Bataille de farine|Flour Fight
Cacao dans les rouages|Cocoa in the Gears
Le vent se lève|The Wind Picks Up
L'orage sur le moulin|Storm Over the Mill
La lune à la lucarne|The Moon at the Skylight
Le nid de Grignote|Nibbler's Nest
Le Gros Matou du meunier|The Miller's Big Tomcat
Les tonneaux du départ|The Departure Barrels
La chaîne du port|The Harbour Chain
Le trousseau à la dérive|Keys Adrift
La tablée affamée|The Hungry Table
La première pierre à runes|The First Rune Stone
La baleine dit bonjour|The Whale Says Hello
La cascade prise dans la glace|The Frozen Waterfall
La gaufre en cœur|The Heart Waffle
Le drakkar sur les rondins|The Longship on Rollers
Cap au nord sur La Tartine|Northward on La Tartine
Le péage du troll|The Troll's Toll
Les trois pierres levées|The Three Standing Stones
Le mur de boucliers|The Shield Wall
Les nattes d'Astrid|Astrid's Braids
Le casque à marmelade|The Marmalade Helmet
Le serpent de mer|The Sea Serpent
Le garde-manger du troll|The Troll's Pantry
La grande corne à boire|The Great Drinking Horn
Les bergamotes à la dérive|Bergamots Adrift
Le Vieux Troll du fjord|The Old Troll of the Fjord
L'arche aux mille ampoules|The Arch of a Thousand Bulbs
La pomme d'amour nappée|The Dipped Toffee Apple
La pêche aux canards|Hook-a-Duck
La fontaine déborde|The Fountain Overflows
Le chamboule-tout|The Tin Can Alley
Le palais des glaces|The Hall of Mirrors
Les wagonnets dans la descente|The Coaster Drop
Un nuage sur un bâton|A Cloud on a Stick
Trois fantômes chatouilleux|Three Ticklish Ghosts
La grande roue|The Ferris Wheel
La tombola de Pépé Marcel|Grandpa Marcel's Raffle
Au galop, chevaux de bois !|Gallop, Wooden Horses!
Le train fantôme|The Ghost Train
Les tasses qui tournent|The Spinning Teacups
Des guêpes au stand de gaufres|Wasps at the Waffle Stand
Le stand de tir|The Shooting Gallery
Les coulisses de la fête|Behind the Scenes of the Fair
Une pluie de confettis|A Rain of Confetti
Le pompon au bout du fil|The Pompom on a String
L'Ours que personne n'a gagné|The Bear Nobody Won
Le premier rayon de soleil|The First Ray of Sunshine
L'oiseau qui montre le miel|The Bird That Shows the Honey
Les trois termitières|The Three Termite Mounds
Le zèbre a perdu ses rayures|The Zebra Lost Its Stripes
La girafe a la tête en l'air|The Giraffe Has Its Head in the Air
Trompe, queue, trompe, queue|Trunk, Tail, Trunk, Tail
Le gué des crocodiles|The Crocodile Ford
À l'ombre de l'acacia|In the Shade of the Acacia
Chacun son tour au point d'eau|Taking Turns at the Waterhole
Le vieux baobab à miel|The Old Honey Baobab
Les suricates au garde-à-vous|Meerkats at Attention
Les nids des tisserins|The Weaver Bird Nests
Cache-cache sur le rocher|Hide-and-Seek on the Rock
Pause dans la nacelle|A Break in the Basket
Ça bouge dans les hautes herbes|Something Moves in the Tall Grass
La traversée des gnous|The Wildebeest Crossing
Le cœur creux du baobab|The Baobab's Hollow Heart
Tartines de miel pour tous|Honey Toast for Everyone
Les grands derrière !|Tall Ones at the Back!
La Lionne qui ne sourit jamais|The Lioness Who Never Smiles
La tortue du débarcadère|The Turtle at the Jetty
Le tonneau qui fuit|The Leaking Barrel
Trois tortues sur la dune|Three Turtles on the Dune
La volière aux perroquets|The Parrot Aviary
Une tartine pour Cacahuète|Toast for Peanut
La statue du pont de lianes|The Rope Bridge Statue
Les statues au long nez|The Long-Nosed Statues
Jus de goyave à la paille|Guava Juice with a Straw
Le canon bouché|The Blocked Cannon
La grande bataille de confiture|The Great Jam Battle
Le rempart aux perroquets|The Parrot Rampart
Sous le ventre de la tortue|Under the Turtle's Belly
Le fort de l'Anse Sucrée|The Fort of Sugar Cove
La trêve des deux équipages|The Two Crews' Truce
Le totem aux trois têtes|The Three-Headed Totem
Les feux de la crique|The Fires in the Cove
Le temple des statues oubliées|The Temple of Forgotten Statues
La longue-vue de Noa|Noa's Spyglass
L'île qui marche|The Walking Island
Le capitaine Barbe-Goyave|Captain Guava-Beard
Le levier de l'apesanteur|The Zero Gravity Lever
Les étoiles en bocal|Stars in a Jar
La Grande Casserole|The Big Dipper
Le grand télescope|The Great Telescope
Des bocaux au plafond|Jars on the Ceiling
La planète aux anneaux|The Ringed Planet
Les trois lentilles|The Three Lenses
Le pyjama à étoiles|The Starry Pyjamas
Les phases de la lune|The Phases of the Moon
L'éclipse|The Eclipse
La Voie lactée déborde|The Milky Way Overflows
Le planétaire mécanique|The Mechanical Planetarium
La réserve aux constellations|The Constellation Store
Une pluie d'étoiles filantes|A Shower of Shooting Stars
La fusée en carton|The Cardboard Rocket
La comète et sa traîne|The Comet and Its Tail
La station en panne|The Broken-Down Station
Trois petits bonds sur la lune|Three Little Hops on the Moon
Les ballons-sondes|The Weather Balloons
Le petit Trou noir gourmand|The Hungry Little Black Hole
Colette a perdu ses œufs|Colette Lost Her Eggs
Suivez la fourmi !|Follow That Ant!
Un trou dans le sentier|A Hole in the Path
Le cœur du coquelicot|The Heart of the Poppy
La fenêtre qui voyage|The Travelling Window
Le concours de sauterelles|The Grasshopper Contest
Trois taupinières fraîches|Three Fresh Molehills
La balançoire en brin d'herbe|The Blade of Grass Swing
Les parachutes du pissenlit|Dandelion Parachutes
La fourmilière en coupe|Inside the Anthill
La clé fait sa ronde|The Key Does Its Rounds
Les deux puits de miellat|The Two Honeydew Wells
De la boue dans les galeries|Mud in the Tunnels
Sieste dans une corolle|Nap in a Flower
La tondeuse arrive !|The Mower Is Coming!
Les points de la coccinelle|The Ladybird's Spots
La chambre aux provisions|The Food Store
Bain de rosée|Dew Bath
Le cortège du retour|The Parade Home
Sa Majesté la Fourmi|Her Majesty the Ant
Hic ! fait le pont-levis|Hic! Goes the Drawbridge
La tunique réversible|The Reversible Tunic
L'écu à la croix blanche|The White Cross Shield
L'épée dans le nougat|The Sword in the Nougat
La herse est tombée|The Gate Has Fallen
La cotte de mailles|The Chain Mail
La queue dans l'escalier|The Tail on the Stairs
La couronne au clou|The Crown on the Hook
La joute du dimanche|The Sunday Joust
Le château de Truffe|Truffle's Castle
La catapulte à choux|The Cabbage Catapult
Le passage dans la cheminée|The Chimney Passage
Les douves de framboise|The Raspberry Moat
Le tour d'honneur|The Lap of Honour
La bibliothèque qui pivote|The Revolving Bookcase
Les bougies du banquet|The Banquet Candles
La montagne d'or du dragon|The Dragon's Mountain of Gold
Boire la tête en bas|Drinking Upside Down
Chut, il digère|Shh, He's Digesting
Truffe, le dragon au hoquet|Truffle, the Hiccuping Dragon
La serre ouvre ses volets|The Greenhouse Opens Its Shutters
L'escalier des élixirs|The Elixir Stairs
Les mangeoires des colibris|The Hummingbird Feeders
Deux pots pour un baobab|Two Pots for One Baobab
Le colibri en vol stationnaire|The Hovering Hummingbird
La plante-cobra a le hoquet|The Cobra Plant Has the Hiccups
Les jarres du népenthès|The Pitcher Plant's Jars
Le thé rouge de Capucine|Capucine's Red Tea
La brume passe en rafales|Gusts of Mist
Le papillon Atlas se réveille|The Atlas Moth Wakes Up
La chambre des orchidées|The Orchid Room
Le caméléon goûte les élixirs|The Chameleon Tastes the Elixirs
La dionée a la bouche pleine|The Flytrap Has Its Mouth Full
Un arrosoir et trois arcs-en-ciel|One Watering Can and Three Rainbows
L'herbier de l'arrière-grand-mère|Great-Grandmother's Herbarium
Les lianes chatouillent la verrière|The Vines Tickle the Glass Roof
Les élixirs sous clé|Elixirs Under Lock and Key
Averse tiède sur les palmes|Warm Rain on the Palms
Minuit, le bouton s'entrouvre|Midnight, the Bud Opens
Madame Gobe-Tout a un petit creux|Madam Gulp Is Peckish
Des miettes sur la serviette|Crumbs on the Towel
La bouée canard se dandine|The Waddling Duck Ring
Un trou jusqu'à l'autre bout du monde|A Hole to the Other Side of the World
À l'ombre du grand parasol|In the Shade of the Big Parasol
Vite, les glaces fondent !|Quick, the Ice Creams Are Melting!
Trois cabines à rayures|Three Striped Cabins
Embouteillage de bouées|Float Traffic Jam
Une tranche bien fraîche|A Nice Cool Slice
Le ballon dans le filet|The Ball in the Net
Midi pile, plage bondée|High Noon, Packed Beach
La marée emporte les seaux|The Tide Takes the Buckets
Château contre château|Castle Versus Castle
Le crocodile gonflable|The Inflatable Crocodile
Poc, poc, les raquettes|Tick, Tock, the Bats
Alerte aux mouettes|Seagull Alert
Papi enterré jusqu'au cou|Grandpa Buried Up to His Neck
La cachette sous le poste de secours|The Hideout Under the Lifeguard Post
Un tour de pédalo|A Pedalo Ride
Trois truffes sous la barque|Three Noses Under the Boat
Le Grand Flamant prend le large|The Great Flamingo Sets Sail
Le portail est resté ouvert|The Gate Was Left Open
L'alouette niche par terre|The Lark Nests on the Ground
Le muret de pierres sèches|The Dry Stone Wall
La tonte des brebis|Shearing the Sheep
Sous la table du dolmen|Under the Dolmen Table
Des sabots dans l'herbe|Hoofprints in the Grass
Au fond de l'aven|At the Bottom of the Sinkhole
L'amandier en fleurs|The Almond Tree in Bloom
L'ombre du planeur|The Glider's Shadow
Le cercle de menhirs|The Circle of Standing Stones
La cave aux tommes|The Cheese Cellar
La gaule et le panier|The Pole and the Basket
Versant soleil, versant ombre|Sunny Side, Shady Side
La cloche à fromage|The Cheese Dome
Le vent rase le plateau|The Wind Sweeps the Plateau
Deux planeurs dans les nuages|Two Gliders in the Clouds
Perdus dans le brouillard|Lost in the Fog
Pluie de pétales|A Rain of Petals
Qui dort dans la paille ?|Who Is Sleeping in the Straw?
Le Vieux Bélier fait la tête|The Sulky Old Ram
La bouche de métro|The Metro Entrance
Le confluent à sec|The Dry River Junction
La rame de 8 h 12|The 8:12 Train
La champignonnière en étages|The Mushroom Farm Floors
Rouge, jaune, vert|Red, Yellow, Green
Deux gros cèpes sur la berge|Two Big Mushrooms on the Bank
Rentrez le ventre !|Tuck In Your Tummy!
Vous êtes ici|You Are Here
La fuite du vieux réservoir|The Old Tank Leaks
Taupinville sous sa voûte|Moletown Under Its Vault
Tickets, s'il vous plaît !|Tickets, Please!
Les taupinières vues d'en dessous|Molehills Seen from Below
Le grand orgue des égouts|The Great Sewer Organ
La fanfare du quai numéro 3|The Platform 3 Brass Band
Après vous, je vous en prie|After You, I Insist
Le fossile de Gaufrosaure|The Fossil of the Wafflosaurus
La station fantôme|The Ghost Station
Le toboggan de ganache|The Ganache Slide
La pression monte|The Pressure Rises
Le Crocodile dans son bain|The Crocodile in His Bath
On déneige la piste|Clearing the Snowy Track
Les guirlandes clignotent|The Garlands Blink
Chacun son trottoir|To Each Their Own Pavement
Les trois piles du chantier|The Three Bridge Piers
Les noix sous l'auvent|The Nuts Under the Awning
Le glaçage du tablier|Icing the Bridge
Embouteillage de traîneaux|Sleigh Traffic Jam
Le bonhomme sort du four|The Gingerbread Man Leaves the Oven
La chorale a le trac|The Choir Has Stage Fright
Le grand pont dans la nuit|The Great Bridge at Night
La boutique aux casse-noisettes|The Nutcracker Shop
Le péage aux lanternes|The Lantern Toll
La clé de voûte|The Keystone
Le cornet de marrons chauds|The Cone of Hot Chestnuts
Le pot de miel renversé|The Spilled Honey Pot
Les lanternes s'envolent|The Lanterns Fly Away
La panne générale|The Blackout
Glissades sur le verglas|Sliding on the Ice
Le grand M de Mille|The Great M for Thousand
Le Grand Casse-Noisette|The Great Nutcracker
Le dernier flocon|The Last Snowflake
Des abeilles trop matinales|Bees Up Too Early
Le traîneau sans neige|The Sled Without Snow
La source fume|The Steaming Spring
Un renne dans la gadoue|A Reindeer in the Mud
Les saules nains givrés|The Frosted Dwarf Willows
L'embâcle|The Ice Jam
Le soleil de minuit|The Midnight Sun
Deux yourtes, une marmite|Two Yurts, One Pot
Dix mille ans de sieste|A Ten-Thousand-Year Nap
Atchoum !|Atchoo!
Tisane d'eucalyptus|Eucalyptus Tea
La nuit a tout regelé|The Night Froze Everything Again
La botte de feutre|The Felt Boot
La danse en huit|The Figure-Eight Dance
Les oies reviennent|The Geese Are Back
Le dernier rameau|The Last Branch
La toundra en fleurs|The Tundra in Bloom
Le miel décoince tout|Honey Unsticks Everything
Le Mammouth enrhumé|The Mammoth with a Cold
La lampe à deux sous|The Tuppenny Lamp
Le tapis ondule|The Rippling Carpet
Des ballots sous les arcades|Bundles Under the Arcades
Le marchand bavard|The Chatty Merchant
Le grand lustre|The Great Chandelier
Embouteillage de tapis volants|Flying Carpet Traffic Jam
Le café déborde|The Coffee Boils Over
Quatre loukoums poudrés|Four Powdered Delights
Le prix change tout le temps|The Price Keeps Changing
Dans la lampe de Pouf|Inside Pouf's Lamp
La ronde des parfums|The Perfume Ring
Le marchand de serrures|The Lock Seller
La coupole aux mosaïques|The Mosaic Dome
Le thé versé de très haut|Tea Poured from Up High
Le sac de safran percé|The Torn Saffron Sack
Deux parfumeurs fâchés|Two Quarrelling Perfumers
Le grimoire du parfait génie|The Perfect Genie's Handbook
Mille lanternes s'envolent|A Thousand Lanterns Take Flight
Que Pouf soit libre !|Set Pouf Free!
Grand-père Tonnerre|Grandfather Thunder
La sacoche percée|The Torn Satchel
Un œuf sur chaque pupitre|An Egg on Every Desk
En rang par deux|In Rows of Two
La photo de classe|The Class Photo
La poche de papa hippocampe|Daddy Seahorse's Pouch
Le manège des hippocampes|The Seahorse Carousel
Les anémones serrent fort|The Anemones Hold Tight
Bercé par les tentacules|Rocked by the Tentacles
Les grappes du plafond|Clusters on the Ceiling
L'épave aux trois locataires|The Wreck with Three Tenants
Les encriers de la seiche|The Cuttlefish's Inkwells
Le goûter dans l'escalier|Snack on the Stairs
La cabine du capitaine Crevette|Captain Shrimp's Cabin
La mer dans un coquillage|The Sea in a Shell
Un mot pour la surface|A Note for the Surface
Les sardines font la flèche|The Sardines Make an Arrow
Le bureau des colis perdus|The Lost Parcels Office
Le timbre retrouvé|The Stamp Is Found
Toc, toc, ça éclot !|Knock, Knock, It's Hatching!
Le Homard bien timbré|The Stamp-Crazy Lobster
Qui a neigé devant la porte ?|Who Snowed on the Doorstep?
Des clés prises pour des os|Keys Mistaken for Bones
Trois cabines sur un câble|Three Cabins on a Cable
La boule de neige a trop roulé|The Snowball Rolled Too Far
Barnabé fait la sourde oreille|Barnaby Turns a Deaf Ear
Les marmottes jouent à coucou|The Marmots Play Peekaboo
La meule en quatre quartiers|The Cheese in Four Quarters
Le bonnet à pompon|The Bobble Hat
Les cloisons de la cave|The Cellar Partitions
La plus grande fondue du monde|The Biggest Fondue in the World
Deux bonshommes se font face|Two Snowmen Face to Face
Les télésièges à l'arrêt|The Stopped Chairlifts
Le chasse-neige en panne|The Broken Snowplough
L'edelweiss du balcon|The Balcony Edelweiss
Raclette pour six|Raclette for Six
Quatre sur la luge|Four on a Sledge
Le refuge sous la neige|The Refuge Under the Snow
Les aiguilles deviennent roses|The Peaks Turn Pink
Une table pour toute la vallée|A Table for the Whole Valley
Barnabé garde la dernière clé|Barnaby Guards the Last Key
Le château entre en scène|The Castle Takes the Stage
Une main dans le décor|A Hand in the Scenery
La jupe de la diva|The Diva's Skirt
La loge de maquillage|The Dressing Room
La scène tournante|The Revolving Stage
La marionnette emmêlée|The Tangled Puppet
Perchés dans les cintres|Perched in the Rigging
Esquimaux à l'entracte !|Ice Creams at the Interval!
Le trou du souffleur|The Prompter's Box
Le velours rouge s'ouvre|The Red Velvet Opens
La malle aux moustaches|The Moustache Trunk
Vite, on change de costume !|Quick, Costume Change!
Au cinquième dessous|The Fifth Basement
Bravo, des roses !|Bravo, Roses!
Les feux de la rampe|The Footlights
Le vol du bourdon|The Flight of the Bumblebee
Le lac sous l'Opéra|The Lake Under the Opera
Le masque tombe|The Mask Falls
Tartes à la crème, acte trois|Custard Pies, Act Three
Le Fantôme du troisième balcon|The Phantom of the Third Balcony
Le pied dans la grappe|Feet in the Grapes
Trop verts, dit le renard|Too Green, Says the Fox
Les murets des terrasses|The Terrace Walls
Le filet aux étourneaux|The Starling Net
La flaque sous la treille|The Puddle Under the Vine
Le tracteur et sa remorque|The Tractor and Its Trailer
La presse est descendue|The Press Comes Down
Les moustaches violettes|Purple Whiskers
Le terrier de Goupil|Reynard's Den
La cave aux trois voûtes|The Three-Vaulted Cellar
Le petit train des bouteilles|The Little Bottle Train
Les ronces de la vieille vigne|The Old Vineyard Brambles
Le jus sous les verrous|Juice Under Lock and Key
L'épouvantail prend la pose|The Scarecrow Strikes a Pose
Le chaudron de confiture|The Jam Cauldron
La vigne grimpe au clocher|The Vine Climbs the Bell Tower
Minuit au pressoir|Midnight at the Press
La ronde autour du puits|Dancing Round the Well
La charrette fleurie|The Flowery Cart
Goupil goûte enfin|Reynard Tastes at Last
Huit feux sous la marmite|Eight Fires Under the Pot
La toque du chef s'envole|The Chef's Hat Flies Off
La montgolfière de cendre|The Ash Balloon
Le mortier de grand-mère|Grandmother's Mortar
Le sablier de braise|The Ember Hourglass
La coulée arrive en cuisine|The Lava Reaches the Kitchen
Trois ballons amarrés|Three Moored Balloons
Un piment pour la photo|A Chilli for the Photo
Du doux au très fort|From Mild to Very Hot
La marmite géante|The Giant Cooking Pot
L'omelette collée au plafond|The Omelette Stuck to the Ceiling
Le petit train des réchauds|The Little Stove Train
La douane aux épices|The Spice Customs
Un grand verre de lait|A Big Glass of Milk
Deux salamandres au chaud|Two Cosy Salamanders
Le serpentin de vapeur|The Steam Coil
La cachette des piments d'or|The Golden Chilli Hideout
Bouquet final au paprika|Paprika Grand Finale
Chaud devant !|Hot Stuff Coming Through!
La Grande Salamandre|The Great Salamander
La double croche de minuit|The Midnight Quaver
Des œufs qui boudent|The Sulking Eggs
Le grand rideau de lianes|The Great Vine Curtain
Un nid à chaque étage|A Nest on Every Floor
Ne secouez pas les ruches|Don't Shake the Hives
Le fromager ne sent pas le fromage|The Kapok Tree
Une queue dépasse des feuilles|A Tail Sticks Out of the Leaves
Un kiwi à la petite cuillère|Kiwi with a Teaspoon
Cette liane a des yeux|That Vine Has Eyes
Tico le toucan prend la pose|Tico the Toucan Strikes a Pose
La pirogue file toute seule|The Canoe Drifts Off Alone
Le nectar goutte de feuille en feuille|Nectar Drips from Leaf to Leaf
Un œuf sur chaque marche|An Egg on Every Step
Tam-tam sur le tronc creux|Drums on the Hollow Trunk
Le monde vu par le paresseux|The World Through a Sloth's Eyes
Chut, les rainettes !|Hush, Tree Frogs!
La chambre du sommet|The Chamber at the Top
Le petit déjeuner de Tico|Tico's Breakfast
Chacun sa branche au concert|A Branch Each at the Concert
La Panthère Timide ose enfin|The Shy Panther Dares at Last
Six moules qui collent|Six Sticky Moulds
La rosace change d'avis|The Rose Window Changes Its Mind
Sous les arcades du cloître|Under the Cloister Arches
Les livres enchaînés|The Chained Books
Le jardin de simples|The Herb Garden
Sous les matelas des novices|Under the Novices' Mattresses
Trois cloches, trois cordes|Three Bells, Three Ropes
Trempée dans le tilleul|Dipped in Lime Blossom Tea
La lettrine dorée|The Golden Initial
Le vitrail de Mère Madeleine|Mother Madeleine's Window
La tartine fait le tour|The Toast Goes Round
Le coffre aux trois serrures|The Chest with Three Locks
La glacière oubliée|The Forgotten Icehouse
Pétanque dans l'allée|Boules on the Path
Pas un bruit, la pâte dort|Not a Sound, the Dough Is Asleep
Coincés dans la porte|Stuck in the Doorway
Le tout premier moule|The Very First Mould
Oh, la belle bosse !|Oh, What a Lovely Hump!
À demi trempées|Half Dipped
Le vieux Four boude|The Old Oven Sulks
Des pieds grands comme des tables|Feet as Big as Tables
Les kilts sèchent au vent|Kilts Drying in the Wind
Des moutons plein la route|Sheep All Over the Road
Le cairn du bout du monde|The Cairn at the End of the World
Suis les feux follets|Follow the Will-o'-the-Wisps
Au pied de l'arc-en-ciel|At the Foot of the Rainbow
Le donjon qui penche|The Leaning Keep
Un chardon à la boutonnière|A Thistle in the Buttonhole
La clé est sous le paillasson|The Key Is Under the Doormat
C'était donc toi, Nessine !|So It Was You, Nessine!
N'ouvre qu'un enclos à la fois|Open One Pen at a Time
L'écharpe de douze mètres|The Twelve-Metre Scarf
Le trou le plus profond du lac|The Deepest Hole in the Loch
Un trèfle à quatre feuilles|A Four-Leaf Clover
Le train passe sur le viaduc|The Train Crosses the Viaduct
La vache poilue a tout léché|The Hairy Cow Licked Everything
Réglisse a invité ses cousins|Liquorice Invited His Cousins
Le plus long cou de la lande|The Longest Neck on the Moor
Souffle, Nessine, souffle !|Blow, Nessine, Blow!
Nessine n'ose pas entrer au bal|Nessine Is Too Shy for the Ball
Tic à gauche, tac à droite|Tick to the Left, Tock to the Right
Une goutte sur la roue|A Drop on the Wheel
Le balancier ne balance plus|The Pendulum Stopped Swinging
Le chalet du coucou|The Cuckoo's Chalet
La courroie à dents|The Toothed Belt
La parade des automates|The Automaton Parade
Les deux pommes de pin|The Two Pine Cones
La montre de poche|The Pocket Watch
Qui a retourné le sablier ?|Who Turned the Hourglass?
Le cœur de l'horloge|The Heart of the Clock
Les fioles de l'atelier|The Workshop Phials
La réserve d'huile|The Oil Store
De la rouille au cacao|Cocoa Rust
Le métronome prend son temps|The Metronome Takes Its Time
Les ressorts font des bonds|The Bouncing Springs
La machine à billes|The Marble Run
La mâchoire des grandes roues|The Jaws of the Great Wheels
Tiens, un petit lit|Look, a Little Bed
Le secret du coucou|The Cuckoo's Secret
L'Horloger qui dort debout|The Clockmaker Asleep on His Feet
Dix heures pile, et rien|Ten O'Clock Sharp, and Nothing
Le parapluie de Zeste|Zest's Umbrella
Grosse bulle, petite bulle|Big Bubble, Small Bubble
La barrière du sentier|The Trail Barrier
Priorité aux bisons|Bison Have Right of Way
Deux pailles, un seul verre|Two Straws, One Glass
Trois évents bouchés|Three Blocked Vents
Les orteils au chaud|Warm Toes
Les bouteilles suspendues au rail|Bottles Hanging from the Rail
Le grand bassin arc-en-ciel|The Great Rainbow Pool
Le bouchon qui ne saute pas|The Cork That Won't Pop
Les guêpes aiment aussi la limonade|Wasps Like Lemonade Too
La salle des vannes|The Valve Room
Citron ou menthe ?|Lemon or Mint?
Bain de boue à trente-huit degrés|Mud Bath at Thirty-Eight Degrees
Les chapeaux envolés|The Flyaway Hats
Sous la grande dalle|Under the Great Slab
Un arc-en-ciel dans la brume|A Rainbow in the Mist
La bulle dans la gorge|A Bubble in the Throat
Le Vieux Ponctuel se retient|Old Punctual Holds It In
Frrrt, la porte de papier|Swish, the Paper Door
Crounch, ça pousse !|Crunch, It's Growing!
Ploc, un yuzu dans le bain|Plop, a Yuzu in the Bath
Zzz, assis sur les clés|Zzz, Sitting on the Keys
Chuuut entre deux chambres|Shhh Between Two Rooms
Pfff, les lanternes de papier|Pfff, the Paper Lanterns
Touuu, la flûte de bambou|Tooo, the Bamboo Flute
Flap flap, le grand éventail|Flap Flap, the Big Fan
Cri-cri, la cage aux grillons|Chirp Chirp, the Cricket Cage
Miam, maman panda|Yum, Mother Panda
Plouf, les carpes koï|Splash, the Koi Carp
Psst, derrière le paravent|Psst, Behind the Screen
Bong ! le gong emballé|Bong! The Wrapped Gong
Clic clic, les baguettes|Click Click, the Chopsticks
Glouglou, les théières bouchées|Glug Glug, the Blocked Teapots
Toc ! fait la fontaine|Tock! Goes the Fountain
… la chambre du silence|… the Chamber of Silence
Frou-frou dans les feuilles|Rustling in the Leaves
Crounch, crounch, crounch|Crunch, Crunch, Crunch
Hi hi ! Le Maître du Silence|Hee Hee! The Master of Silence
L'écho répond de travers|The Echo Answers Wrong
Mille marrons en papier doré|A Thousand Chestnuts in Gold Paper
Ça roule encore|Still Rolling
Encordés par cinq|Roped Together in Fives
L'air chaud de la vallée|Warm Air from the Valley
Le métro des marmottes|The Marmot Metro
Chut, sous le sérac|Hush, Under the Ice Tower
La gourde en peau|The Leather Flask
Les lits superposés|The Bunk Beds
Le poêle ronfle plus fort que nous|The Stove Snores Louder Than Us
Le lac répète aussi|The Lake Repeats Too
La crème de marrons remonte|The Chestnut Cream Rises
On ne voit plus ses moufles|Can't See Our Mittens
L'anorak oublié|The Forgotten Parka
L'aigle a couvé un marron|The Eagle Hatched a Chestnut
Le garde-manger givré|The Frosty Pantry
Une nuit accrochés à la paroi|A Night Hanging on the Cliff
La feuille du châtaignier|The Chestnut Leaf
Des sabots jusqu'à la porte|Hoofprints to the Door
Le Bouquetin qui faisait l'écho|The Ibex Who Played the Echo
Un char encore tout blanc|A Float Still All White
L'étincelle s'est échappée|The Spark Got Away
La collerette de la grosse tête|The Big Head's Ruff
Bataille de confettis !|Confetti Battle!
La fanfare marche au pas|The Brass Band Marches
Arlequin a perdu ses losanges|Harlequin Lost His Diamonds
Le char coincé sous l'arche|The Float Stuck Under the Arch
Pouêt ! fait le nez rouge|Honk! Goes the Red Nose
Attrapez les oranges !|Catch the Oranges!
Le paon fait la roue|The Peacock Fans Its Tail
Beau masque, qui es-tu ?|Handsome Mask, Who Are You?
Des œufs pleins de confettis|Eggs Full of Confetti
Le char en chocolat fond|The Chocolate Float Is Melting
Bugnes et sucre glace|Fritters and Icing Sugar
Emmêlés dans les serpentins|Tangled in Streamers
D'un balcon à l'autre|From Balcony to Balcony
La réserve de l'artificier|The Firework Maker's Store
La samba des plumes|The Feather Samba
Le bouquet de toutes les couleurs|The Bouquet of Every Colour
Le Roi Carnaval et sa reine|King Carnival and His Queen
Prêts ? Doucement… partez !|Ready? Gently… go!
Le courant ne sait pas lire|The Current Can't Read
Cinq mirabelles à la dérive|Five Plums Adrift
Échalas ne bouge plus|Stilts Won't Budge
Un kilo, mais un par un|A Kilo, One at a Time
Les deux nasses|The Two Fish Traps
La porte est sous l'eau|The Door Is Underwater
La planche, tout simplement|Just a Plank
Une forêt de pattes|A Forest of Legs
Le delta vu du ciel|The Delta from Above
Les clés tombées à l'eau|Keys Overboard
Ça fuit dans la cale|A Leak in the Hold
Le limon fait des îles|Silt Makes Islands
Plouf ! font les petits Rondin|Splash! Go the Little Rondins
Le barrage baladeur|The Wandering Dam
Mille bougies sur l'eau|A Thousand Candles Afloat
Perdus dans la grande roselière|Lost in the Great Reeds
Passez donc, j'insiste !|After You, I Insist!
L'arrivée en marche arrière|Finishing in Reverse
Le Grand Castor dort sur la ligne|The Great Beaver Sleeps on the Line
Bonjour, vieille enclume|Good Morning, Old Anvil
La lettre à l'encre changeante|The Colour-Changing Letter
Le grand soufflet s'essouffle|The Big Bellows Is Out of Breath
Quatre gants à deux doigts|Four Two-Fingered Gloves
Do, mi, sol en escalier|Do, Mi, Sol on the Stairs
La louche déborde|The Ladle Overflows
Lâchez cette plaque, les tenailles !|Drop That Plate, Tongs!
Chamallows à la braise|Marshmallows on the Embers
En vert ! Non, en rose !|In Green! No, in Pink!
L'armure debout sur son pied|The Armour on Its Stand
Un étui en colimaçon|A Snail-Shell Case
Un œil en haut, un œil en bas|One Eye Up, One Eye Down
Chut, on ne la réveille pas !|Shh, Don't Wake Her!
La meule fait des étincelles|The Grindstone Throws Sparks
Il paie en mouches|He Pays in Flies
Quatre bottes trop chaudes|Four Boots Too Hot
Le heaume au fond du fourneau|The Helmet Deep in the Furnace
Ding, dong, grelin !|Ding, Dong, Jingle!
Mais où est le client ?|But Where Is the Customer?
Le Grand Caméléon veut perdre|The Great Chameleon Wants to Lose
Un fer à cheval pour la chance|A Horseshoe for Luck
La sacoche a une fuite|The Saddlebag Has a Leak
Saute le ravin, Galette !|Jump the Ravine, Galette!
Safran, paprika et menthe|Saffron, Paprika and Mint
La colline aux deux versants|The Two-Sided Hill
Les chevaux sauvages passent|The Wild Horses Pass By
L'ombre de l'aigle|The Eagle's Shadow
Le grand bol de lait tiède|The Big Bowl of Warm Milk
Au bout de la ficelle|At the End of the String
Le cheval du ciel|The Sky Horse
Atchoum dans le paprika|Achoo in the Paprika
Les lutteurs se disent bonjour|The Wrestlers Say Hello
Le caravansérail ferme tôt|The Caravanserai Closes Early
Une partie d'osselets|A Game of Knucklebones
Neuf feux dans la nuit|Nine Fires in the Night
Les abricots dévalent la pente|Apricots Down the Slope
La boue jusqu'aux étriers|Mud up to the Stirrups
Le violon à tête de cheval|The Horse-Head Fiddle
Un halva grand comme une yourte|A Halva as Big as a Yurt
Le Khan craint les chatouilles|The Khan Is Ticklish
La grosse pompe se réveille|The Big Pump Wakes Up
Le bassin qu'on a le droit de toucher|The Touching Pool
Deux méduses dans l'ascenseur|Two Jellyfish in the Lift
Papa manchot ne lâche pas son œuf|Papa Penguin Won't Drop His Egg
Le sas des hippocampes|The Seahorse Airlock
Les loutres se tiennent la patte|Otters Holding Paws
Le requin-marteau dans le couloir|The Hammerhead in the Corridor
Le poisson-lune bâille|The Sunfish Yawns
Les anguilles font sauter les plombs|The Eels Blow the Fuses
Le tunnel de verre|The Glass Tunnel
Trois huîtres au plafond|Three Oysters on the Ceiling
La forêt de varech|The Kelp Forest
La salle des pompes|The Pump Room
L'axolotl sourit toujours|The Axolotl Always Smiles
Ventouse ouvre toutes les portes|Suction Opens Every Door
Le dîner colle au plafond|Dinner Sticks to the Ceiling
Gélatine ne passe pas|Gelatine Doesn't Fit
Le goûter de cinq heures du matin|The Five a.m. Snack
La navette des poissons-clowns|The Clownfish Shuttle
Gélatine a le fou rire|Gelatine Gets the Giggles
Admire donc la grille !|Do Admire the Gate!
La ganache prend l'escalier|The Ganache Takes the Stairs
Il pleut sous la pergola|Rain Under the Pergola
Trois terrasses de figuiers|Three Terraces of Fig Trees
La vasque pleine à ras bord|The Basin Full to the Brim
Qui a sali la longue-vue ?|Who Smudged the Spyglass?
Deux lions qui bâillent|Two Yawning Lions
Une figue bien mûre|A Nice Ripe Fig
Arroser les jardins suspendus|Watering the Hanging Gardens
La villa sur sa colline|The Villa on Its Hill
Les perruches font la sieste|The Budgies Take a Nap
Trois cyprès très chatouilleux|Three Very Ticklish Cypresses
Au fond de la citerne|At the Bottom of the Cistern
Nonna triche aux cartes|Nonna Cheats at Cards
Des cerises dans le tablier|Cherries in the Apron
Le chandelier à trois branches|The Three-Branched Candlestick
N'entre pas dans la cuisine !|Stay Out of the Kitchen!
Le soleil touche la colline|The Sun Touches the Hill
Quatre-vingts bougies à caser|Eighty Candles to Fit
Nonna savait tout depuis midi|Nonna Knew Since Noon
La poule qui ne tient pas la pose|The Hen Who Can't Hold a Pose
Le vernis sous les lampes|Varnish Under the Lamps
Fragile, ne pas couver|Fragile, Do Not Hatch
Deux pattes sur le parquet|Two Feet on the Parquet
Nature morte à la bougie|Still Life with Candle
Le retable à deux volets|The Two-Panel Altarpiece
La statue a le hoquet|The Statue Has Hiccups
La chaise de Baptistin|Baptistin's Chair
Dix mille petits carreaux|Ten Thousand Little Tiles
La Dame au panier d'œufs|The Lady with the Egg Basket
Un peu plus à gauche… non, à droite|A Bit to the Left… No, Right
Le mobile du plafond|The Ceiling Mobile
Ne touche pas aux rayons|Don't Touch the Beams
Des pois, et encore des pois|Dots and More Dots
Le pot de noir s'est renversé|The Black Paint Has Spilled
La fresque se peint au frais|Frescoes Are Painted Fresh
Les photographes sont en avance|The Photographers Are Early
Le nœud papillon de Florentin|Florentin's Bow Tie
Le ruban de six heures|The Six O'Clock Ribbon
La Grande Toile blanche|The Great White Canvas
Les libellules donnent le départ|The Dragonflies Start the Race
Debout, Guibolle !|On Your Feet, Guibolle!
Il manque une planche sur deux|Every Other Plank Is Missing
Floc, jusqu'aux genoux|Squelch, up to the Knees
Saute-mouton chez les rainettes|Leapfrog with the Tree Frogs
Les droséras ont les doigts collants|The Sundews Have Sticky Fingers
Blop… blop… BLOP !|Blop… blop… BLOP!
Crêpes au ravitaillement|Pancakes at the Rest Stop
Une toile en travers du chemin|A Web Across the Path
La cabane qui court|The Running Hut
Une botte, un casque, un parapluie|A Boot, a Helmet, an Umbrella
Le tronc fait semblant de dormir|The Log Pretends to Sleep
La mélasse noire a faim|The Black Treacle Is Hungry
Le concours de plops|The Plop Contest
Le bac ne part pas sans ses clés|No Keys, No Ferry
Suivez le bourdonnement|Follow the Buzzing
Demi-tour, on ne laisse personne|Turn Back, We Leave No One
Les mûres du bord de piste|Trackside Blackberries
Coude à coude|Neck and Neck
Philibert ronfle sur une patte|Philibert Snores on One Leg
La potion à trois étages|The Three-Storey Potion
Atchoum, fait Séraphin|Achoo, Goes Séraphin
La lettre du hibou postier|The Owl Postman's Letter
Le chaudron du premier rang|The Front-Row Cauldron
Trois balais au décollage|Three Brooms Taking Off
Le musée des sortilèges ratés|The Museum of Failed Spells
La main en caramel|The Caramel Hand
L'étoile de la baguette|The Star on the Wand
Virgule dort debout|Virgule Sleeps Standing Up
Le cloître vu du ciel|The Cloister from the Sky
Le lustre s'est envolé|The Chandelier Flew Away
La porte aux devinettes|The Riddle Door
Des cannelures jusqu'au cou|Fluted up to the Neck
Les cerises de la cantine|Canteen Cherries
Ça bout, ça bout !|It's Boiling, It's Boiling!
Le point d'interrogation|The Question Mark
L'armoire de l'antidote|The Antidote Cupboard
Hum, ça sent la vanille|Mmm, Smells Like Vanilla
Dix minutes avant la cloche|Ten Minutes to the Bell
Le Chaudron examinateur|The Examining Cauldron
La Pelure prend l'eau|The Peel Springs a Leak
Cinq, quatre, trois, deux|Five, Four, Three, Two
Faux départ, tout le monde recule|False Start, Everyone Back
Slalom entre deux bouées|Slalom Between Two Buoys
Vernis frais, pas touche|Wet Varnish, Hands Off
Les mouettes arbitres délibèrent|The Gull Referees Deliberate
La bouée du large|The Offshore Buoy
Pique-nique sur le pont|Picnic on Deck
Escale au chantier naval|Stop at the Boatyard
Toutes voiles dehors|All Sails Set
Rouge à bâbord, vert à tribord|Red to Port, Green to Starboard
La Pelure fait le bouchon|The Peel Bobs Like a Cork
L'écluse de la mère Tournevanne|Mother Tournevanne's Lock
Le grand spi se gonfle|The Big Spinnaker Fills
Des algues plein la quille|Seaweed All over the Keel
La nuit, la mer s'allume|At Night, the Sea Lights Up
Les récifs du Casse-Quille|The Keel-Cracker Reefs
Le courant de Bâbord|Portside's Current
Photo-finish|Photo Finish
Le Commodore Pamplemousse|Commodore Grapefruit
Rivet cligne des yeux|Rivet Blinks
La louche au fond de la cuve|The Ladle at the Bottom of the Vat
La clé longue comme ça|A Key This Long
La pointeuse a tout bloqué|The Time Clock Jammed Everything
Le ruban des indécis|The Conveyor of the Undecided
Robot-Balai étale tout|Robot Broom Spreads It All
Ça crépite au bout du coude|Crackling at the End of the Pipe
La gamelle du midi|The Midday Lunchbox
La vitrine des goûts ratés|The Display of Failed Flavours
Le volcan vu en coupe|The Volcano in Cross-Section
Cinq cabines, cinq langues|Five Booths, Five Tongues
Les bottes d'Huguette|Huguette's Boots
Court-circuit au poste sept|Short Circuit at Station Seven
Surtout, ne pas appuyer|Whatever You Do, Don't Press
Les grains sauteurs|The Jumping Grains
Coincé dans la cheminée|Stuck in the Chimney
La réserve du treizième goût|The Thirteenth Flavour Store
Rivet entend le goût|Rivet Hears the Taste
Le tout premier sachet de Rivet|Rivet's Very First Bag
La Grande Chaudière veut goûter|The Great Boiler Wants a Taste
Firmin renverse le pot|Firmin Spills the Jar
Le portillon à cinq piquets|The Five-Picket Gate
Trois carottes bien plantées|Three Well-Planted Carrots
Paulette pousse la clôture|Paulette Pushes the Fence
La serre a quatre carreaux|The Greenhouse Has Four Panes
Une brouette bien trop petite|A Far Too Small Wheelbarrow
Le compost a bon appétit|The Compost Has a Good Appetite
À l'ombre d'une rhubarbe|In the Shade of a Rhubarb
Tombé dans les patates|Fell in the Potatoes
La cabane à outils|The Tool Shed
Le tuyau fait des nœuds|The Hose Ties Itself in Knots
Les poireaux au garde-à-vous|Leeks Standing to Attention
Perdus dans le maïs|Lost in the Corn
Les gros nuages crèvent|The Big Clouds Burst
Le derby des escargots|The Snail Derby
Les haricots montent au ciel|Beans Climb to the Sky
Paulette a avalé la cabane|Paulette Swallowed the Shed
Le jury sort son mètre ruban|The Jury Gets Out the Tape
La foire déménage au potager|The Fair Moves to the Garden
Paulette sur la balance|Paulette on the Scales
Le paillasson est au plafond|The Doormat Is on the Ceiling
Le mochi qui gonfle|The Swelling Mochi
La pâte a sauté trop haut|The Dough Jumped Too High
Un chapeau ou un bateau ?|A Hat or a Boat?
Don, doko, don !|Don, Doko, Don!
Cinq clochettes au vent|Five Bells in the Wind
Le mortier renversé|The Upturned Mortar
Isao pose le sac|Isao Puts Down the Bag
Six lanternes, deux lucarnes|Six Lanterns, Two Skylights
La pagode vue du balcon|The Pagoda from the Balcony
L'escalier vu d'en dessous|The Stairs from Below
Haut ou bas ?|Up or Down?
Les sumos se font un câlin|The Sumos Have a Hug
La cocotte en papier|The Paper Hen
Les avions en papier d'Isao|Isao's Paper Planes
La boîte de douze mochis|The Box of Twelve Mochis
L'étage plié en quatre|The Floor Folded in Four
Les pieds dans les nuages|Feet in the Clouds
Quatre-vingt-quatre bougies|Eighty-Four Candles
Maître Gorobei attend son tour|Master Gorobei Awaits His Turn
Cinq allées, cinq sirops|Five Paths, Five Syrups
Le trottoir n'est pas d'accord|The Moving Walkway Disagrees
Pétunia a mangé la carte|Petunia Ate the Map
Le tourniquet têtu|The Stubborn Turnstile
Une impasse très bien fournie|A Very Well-Stocked Dead End
Anselme et ses reflets|Anselme and His Reflections
Escalier A, escalier A, escalier A|Staircase A, Staircase A, Staircase A
Oups, on a croqué le mur|Oops, We Nibbled the Wall
Le sirop remplit les alvéoles|Syrup Fills the Pockets
Le Dédale vu du mirador|The Maze from the Lookout
La balise est au plafond|The Marker Is on the Ceiling
Les portes battantes|The Swinging Doors
L'averse au chocolat|The Chocolate Shower
Suivez la flèche, non, l'autre|Follow the Arrow… No, the Other
Six impasses et un parapluie|Six Dead Ends and an Umbrella
Toute la course nous suit|The Whole Race Is Following Us
Le cœur du Dédale|The Heart of the Maze
Goûter dans une alvéole|Snack in a Waffle Pocket
Bons derniers, et alors ?|Dead Last, So What?
Le Minotaure cherche la sortie|The Minotaur Can't Find the Exit
Tope là, dit le colibri|Shake on It, Said the Hummingbird
Le ciel est en bas, tu verras|The Sky Is Down There, You'll See
Paresser, ça se travaille|Laziness Takes Practice
Cent fleurs avant midi|A Hundred Flowers Before Noon
La balançoire a perdu le nord|The Swing Has Lost Its Bearings
Trois fleurs prennent de l'altitude|Three Flowers Gain Altitude
L'ananas aux mille écailles|The Pineapple of a Thousand Scales
L'ananas du goûter|The Snack Pineapple
La liane pousse plus vite que lui|The Vine Grows Faster Than He Does
Anatole et ses locataires|Anatole and His Lodgers
Vent de pollen|Pollen Wind
Quatre-vingts gorgées à l'heure|Eighty Sips an Hour
La passiflore a le bras long|The Passionflower Has Long Arms
Une valse au ralenti|A Slow-Motion Waltz
Les graines sauteuses s'impatientent|The Jumping Seeds Grow Impatient
Les papillons changent de tenue|The Butterflies Change Outfits
L'escalier de la couronne|The Crown Staircase
Le vestiaire des danseurs|The Dancers' Cloakroom
Le bal des colibris|The Hummingbird Ball
Sa Majesté Tête-Bêche tranche|His Majesty Topsy-Turvy Decides
Compte jusqu'à dix-neuf|Count to Nineteen
Deux plateaux d'éclairs|Two Trays of Éclairs
Le plus et le moins|The Plus and the Minus
Trois tours, deux câbles|Three Towers, Two Cables
Le ballon de Mamie Dynamo|Granny Dynamo's Balloon
Les étincelles s'échappent|The Sparks Get Away
La grande bobine|The Big Coil
L'ampoule au miel|The Honey Bulb
Les plombs ont sauté|The Fuses Have Blown
La Citadelle Éclair|The Lightning Citadel
Le caramel fait passer le courant|Caramel Carries the Current
Un cerf-volant pour l'orage|A Kite for the Storm
La cage de Faraday|The Faraday Cage
Un nuage, un petit essai|One Cloud, One Little Test
La ganache a débordé|The Ganache Boiled Over
Le laboratoire sous le toit|The Lab Under the Roof
Hissez le Grand Mât|Raise the Great Mast
Plus un souffle de vent|Not a Breath of Wind
À vos marques, tous les deux|On Your Marks, You Two
Zéro seconde, et baoum !|Zero Seconds, and Boom!
La station sur pilotis|The Station on Stilts
Un glaçon qui pétille|An Ice Cube That Fizzes
Les carottes dans leurs gouttières|Ice Cores in Their Trays
La motoneige tousse|The Snowmobile Coughs
Le bleu tout au fond|The Blue at the Very Bottom
Cinq chiens dans la neige|Five Dogs in the Snow
Le pont de neige|The Snow Bridge
Le poêle ronfle en do|The Stove Hums in C
Les partitions s'envolent|The Sheet Music Flies Away
Les orgues de glace|The Ice Organ
La contrebasse craint le froid|The Double Bass Hates the Cold
Le xylophone de glace|The Ice Xylophone
La génératrice a le trac|The Generator Has Stage Fright
Huit branches d'anis|Eight Branches of Star Anise
On arrose la scène|Watering the Stage
Qui a garé ça comme ça ?|Who Parked It Like That?
La grotte qui résonne|The Echoing Cave
Ting ! fait le triangle|Ting! Goes the Triangle
Des gradins taillés dans la neige|Seats Carved in the Snow
Le Vieux Glacier joue sa note|The Old Glacier Plays Its Note
Pas de rubans, pas de lait|No Ribbons, No Milk
Une bouteille à deux étages|A Two-Storey Bottle
Deux tresses bien serrées|Two Tight Braids
Des aiguilles dans la botte de foin|Needles in the Haystack
Le savon a glissé dans la baignoire|The Soap Slipped into the Bath
Les quatre premières gouttes|The First Four Drops
L'écrémeuse à deux becs|The Two-Spout Separator
Vernis à sabots|Hoof Polish
Les poules signent aussi|The Hens Sign Too
La plus belle étable du monde|The Finest Cowshed in the World
Le tracteur fait taxi|The Tractor Taxi
La crème monte toute seule|Cream Rises All by Itself
Le piquet de grève|The Picket Line
Fouettez, fouettez encore|Whip, and Whip Again
Un chasse-mouches chacune|A Fly Swatter Each
Défilé sur le tapis rouge|Parade on the Red Carpet
Le lait sur le feu|Milk on the Stove
Les fanions de la fête|The Party Bunting
La plus haute chantilly du canton|The Tallest Whipped Cream Around
La ligne vingt, tachée de crème|Line Twenty, Stained with Cream
Chers parents, venez me chercher|Dear Parents, Come and Get Me
Les libellules se moquent de moi|The Dragonflies Laugh at Me
Le facteur pêche en ramant|The Postman Fishes as He Rows
Le canoë ne tourne qu'à gauche|The Canoe Only Turns Left
Une goutte sur chaque nénuphar|A Drop on Every Lily Pad
Mon reflet est en retard|My Reflection Is Late
Le brevet des vingt-cinq mètres|The Twenty-Five-Metre Badge
Le lac à l'aquarelle|The Lake in Watercolour
Il pleut dans la tente|It's Raining in the Tent
L'île aux mille pépins|The Island of a Thousand Seeds
Le goûter est quelque part|Our Snack Is Somewhere
Placide n'attrape que des bottes|Placide Only Catches Boots
Huit guimauves sur la braise|Eight Marshmallows on the Embers
Des bracelets pour la chambrée|Bracelets for the Whole Dorm
Grand gala sur l'eau|Grand Gala on the Water
À la boum, tout le monde colle au mur|Wallflowers at the Party
J'ai traversé tout le lac !|I Swam Across the Whole Lake!
Une grenade pour vingt-deux|One Pomegranate for Twenty-Two
Surtout, ne venez plus !|Whatever You Do, Don't Come!
Papa, maman et le pédalo-cygne|Mum, Dad and the Swan Pedalo
La tour une crie très fort|Tower One Shouts Very Loud
La marmite de Bolo|Bolo's Cooking Pot
Des bœufs partout, vraiment ?|Oxen Everywhere, Really?
Un troupeau sur le chemin de ronde|A Flock on the Wall Walk
La fumée fait des fautes|The Smoke Makes Spelling Mistakes
Tombées entre les créneaux|Dropped Between the Battlements
Deux postes qui ne se parlent pas|Two Posts Not on Speaking Terms
Pompon a vu de l'herbe|Pompon Spotted Some Grass
Les drapeaux disent autre chose|The Flags Say Something Else
La muraille sur ses collines|The Wall on Its Hills
Des yeux dans la brume|Eyes in the Mist
Plus gros que la tour|Bigger Than the Tower
Les greniers de la tour treize|The Granaries of Tower Thirteen
Un feu sur chaque tour|A Fire on Every Tower
Les pigeons ont tout mélangé|The Pigeons Mixed It All Up
On colmate au riz gluant|Patched with Sticky Rice
La Porte aux Mille Clous|The Gate of a Thousand Nails
Tous cachés sous un casque|All Hiding Under One Helmet
Tiens, ça sent drôlement bon|Hey, That Smells Really Good
Tout noir, avec des yeux partout|All Black, with Eyes Everywhere
C'est ici qu'on fait la queue ?|Is This Where We Queue?
Un cornet pour patienter|A Cone While We Wait
Plus petit que la girafe|Shorter Than the Giraffe
Quatre autos, une seule flaque|Four Bumper Cars, One Puddle
Mais qui surveille la marmite ?|But Who's Minding the Pot?
Le maïs saute au plafond|Corn Hits the Ceiling
Clac, clac, clac, la grande montée|Clack, Clack, Clack, the Big Climb
Des oreilles pour tout le monde|Ears for Everyone
La rivière aux bûches|The Log River
Le Grand Huit|The Big Dipper
Silence, le film commence|Quiet, the Film Is Starting
La fermeture de Poupou l'ours|Poupou the Bear's Zip
La tête en bas dans le looping|Upside Down in the Loop
Un banc ! Garde ma place|A Bench! Save My Place
La pince aux peluches|The Claw Machine
Les moineaux font aussi la queue|The Sparrows Queue Too
La file se mord la queue|The Queue Bites Its Tail
Le fou rire de la file|The Queue Gets the Giggles
Puisqu'on est déjà en rang|Since We're Already in Line
La machine prête à craquer|The Machine Is Ready to Burst
Qui n'est pas là lève la main|Raise Your Hand If You're Absent
Les cartables sont au plafond|The Schoolbags Are on the Ceiling
Le goûter prend l'ascenseur|Snack Takes the Lift
Arpège lève toujours la pince|Arpège Always Raises His Claw
Trois lampes sous la surface|Three Lamps Below the Surface
Cache-cache entre les racines|Hide-and-Seek Among the Roots
La pirogue s'est retournée|The Canoe Has Flipped
La récré dans les lianes|Break Time in the Vines
La plume plonge, l'encre aussi|The Pen Dips, and So Does the Ink
Le palétuvier et son reflet|The Mangrove and Its Reflection
Les clés flottent, le coffre non|Keys Float, Chests Don't
Le petit violon du crabe|The Crab's Little Violin
De la vase plein les poutres|Mud All over the Beams
Dessine-moi un poisson|Draw Me a Fish
La sieste sous la moustiquaire|A Nap Under the Mosquito Net
Un lamantin passe dans la classe|A Manatee Crosses the Classroom
Le tableau noir a pris l'eau|The Blackboard Got Soaked
Une mangue chacun, il en manque une|A Mango Each, One Short
Quatre lettres dans la nuit|Four Letters in the Night
La Lune lève la main|The Moon Raises Her Hand
Le premier café fredonne|The First Coffee Hums
Deux croches bien collantes|Two Very Sticky Quavers
Les touches noires sont en chocolat|The Black Keys Are Chocolate
La harpe rouge et bleue|The Red and Blue Harp
La chorale attrape l'air|The Choir Catches the Tune
Du coton dans les oreilles|Cotton in Your Ears
Le contre-ut de la Chantillini|La Chantillini's High C
Une demi-pause a l'air d'un chapeau|A Minim Rest Looks Like a Hat
Quatre pages dans le courant d'air|Four Pages in the Draught
Soixante musiciens, un seul air|Sixty Musicians, One Tune
L'opéra, c'est aussi un gâteau|Opera Is Also a Cake
La coulisse du trombone|The Trombone Slide
En canon, à trois voix|A Round for Three Voices
Ce disque est rayé|This Record Is Scratched
Le violon s'est noué les cordes|The Violin Tied Itself in Knots
Six cafetières sifflent en chœur|Six Coffee Pots Whistle Together
Tutti ! Et plus personne ne s'arrête|Tutti! And Now No One Can Stop
Le doigt levé d'Eudoxie|Eudoxie's Raised Finger
Deux petits points de trop|Two Little Dots Too Many
L'accord final du Percolateur|The Percolator's Final Chord
Un yaourt, ça s'endort|A Yoghurt Must Fall Asleep
Trois bidons qui font gling|Three Milk Churns Go Clang
Des claquettes sur le toit de tôle|Tap Dancing on the Tin Roof
Le vélo du facteur couine|The Postman's Bike Squeaks
Une chaussette dans le cor|A Sock in the Horn
Le petit train à dents|The Little Cog Train
Le tunnel répète tout|The Tunnel Repeats Everything
On chuchote dans les trèfles|Whispering in the Clover
Des chaussons pour les bourdons|Slippers for the Bumblebees
La montagne retient son souffle|The Mountain Holds Its Breath
Une lettre, et sans sonner|A Letter, and No Ringing
Les petits pots attendent leur tour|The Little Pots Wait Their Turn
Le troupeau sur la pointe des sabots|The Herd on Tiptoe
Le soleil se couche sans bruit|The Sun Sets Without a Sound
Toujours liquide !|Still Liquid!
Rendez-leur leurs grelots|Give Them Back Their Bells
Et maintenant, tous ensemble !|And Now, All Together!
Le feu crépite, tant mieux|The Fire Crackles, and Good!
Quatre carrés de laine pour le border|Four Wool Squares to Tuck It In
Le Grand Yaourt ronfle enfin|The Great Yoghurt Snores at Last
Toc, toc, toc contre la jetée|Knock, Knock, Knock on the Jetty
Le Grand Zeste a trois cheminées|The Grand Zest Has Three Funnels
Quatre hublots sur la mer|Four Portholes on the Sea
La piscine penche à bâbord|The Pool Tilts to Port
Allô, allô ? Ici le bout du monde|Hello? World's End Speaking
Trois barques au marché flottant|Three Boats at the Floating Market
Rentrez le ventre, on passe|Breathe In, We're Squeezing Past
Les dauphins font la révérence|The Dolphins Take a Bow
Quelle heure est-il chez vous ?|What Time Is It over There?
La mappemonde de Perrine|Perrine's Globe
Tout le monde en chaloupe !|Everyone to the Lifeboats!
De la purée de pois, droit devant|Pea Soup Dead Ahead
La réponse est dans un conteneur|The Answer Is in a Container
Bons baisers du grand bleu|Love from the Deep Blue
La boussole a perdu le nord|The Compass Has Lost North
Hier à gauche, demain à droite|Yesterday Left, Tomorrow Right
Ça roule, ça tangue, ça valse|It Rolls, It Pitches, It Waltzes
Plus un pli sur l'eau|Not a Ripple on the Water
Les deux bords se touchent|The Two Edges Touch
Le Vieux Cap attendait la réponse|The Old Cape Awaited the Answer
Quatre-vingt-dix-neuf ans de retard|Ninety-Nine Years Overdue
Ce livre goutte !|This Book Is Dripping!
Des dents, mais jamais faim|Teeth, but Never Hungry
Plus on m'en ôte, plus je grandis|The More You Take, the More I Grow
L'encrier sous clé|The Locked Inkwell
Deux ventres et un cou|Two Bellies and a Neck
L'aile interdite|The Forbidden Wing
La petite lampe verte|The Little Green Lamp
La salle de lecture au plafond|The Reading Room on the Ceiling
Mille dos de cuir|A Thousand Leather Spines
Les mites ont tout lu|The Moths Have Read It All
Pleine de trous, et je bois|Full of Holes, Yet I Drink
Dis mon nom, je disparais|Say My Name and I Vanish
Les taches montrent le chemin|The Stains Show the Way
Ton ombre a grandi|Your Shadow Has Grown
Les archives sur rails|The Archives on Rails
Plus il y en a, moins on y voit|The More There Is, the Less You See
Une étoile par la fente|A Star Through the Crack
Le dôme avait besoin de nuit|The Dome Needed Some Night
Le Grand Rouleau fait les comptes|The Great Scroll Does the Sums
La sacoche qui bourdonne|The Buzzing Mailbag
Un timbre pour la Lune, combien ?|How Much Is a Stamp to the Moon?
Trois, deux, un, timbrez !|Three, Two, One, Stamp!
Les colis nagent au plafond|Parcels Swim on the Ceiling
Quatre pattes et pas un accroc|Four Legs and Not a Scratch
Une porte à la fois, dit le sas|One Door at a Time, Says the Airlock
La jeep au fond du trou|The Jeep Down the Hole
Le thé flotte hors de la tasse|Tea Floats out of the Cup
Trois dômes, trois sonnettes|Three Domes, Three Doorbells
La Terre se lève, tout s'arrête|Earthrise, Everything Stops
Premier jour de travail à la serre|First Day at the Greenhouse
Le robot tamponne plus vite|The Robot Stamps Faster
La nuit dure quatorze jours|The Night Lasts Fourteen Days
Un petit saut, dix mètres|One Small Hop, Ten Metres
Ici, une trace ne s'efface jamais|Here, a Footprint Never Fades
Le doyen rouille debout|The Oldest Robot Rusts Standing
Pluie de cailloux sur la serre|Pebble Rain on the Greenhouse
« Allumez la lumière »|"Turn on the Light"
Une fenêtre, puis deux, puis toutes|One Window, Then Two, Then All
Le Grand Projecteur ouvre l'œil|The Great Spotlight Opens Its Eye
C'est où, en haut ?|Which Way Is Up?
Il y a quelqu'un ?|Is Anybody There?
Ça tient comment ?|How Does It Stay Up?
Il fait froid, dehors ?|Is It Cold Outside?
Qui était là avant moi ?|Who Was Here Before Me?
Elles vont où, les grandes ?|Where Do the Big Ones Go?
Et derrière cette porte ?|And Behind That Door?
On mange quoi, ici ?|What Do We Eat Here?
Il faut vraiment dormir ?|Do I Really Have to Sleep?
C'est quoi, cette ombre ?|What's That Shadow?
Et si je tombe ?|What If I Fall?
Je serai grande comment ?|How Big Will I Be?
Et s'il fait tout noir ?|What If It's Pitch Dark?
Ça chatouille, de briller ?|Does Shining Tickle?
Faut-il choisir une couleur ?|Must I Choose a Colour?
Il y a quoi, dans la brume ?|What's Inside the Mist?
Elles naissent toutes, ce soir ?|Are They All Hatching Tonight?
Et toi, tu seras là ?|And You, Will You Be There?
Pourquoi tu dis « tu » ?|Why Do You Say "You"?
On sort ensemble ?|Shall We Go Out Together?
Une comète ne s'arrête jamais|A Comet Never Stops
Le pouce levé|Thumbs Out
Ça ronfle dans le caramel|Snoring in the Caramel
Billets, s'il vous plaît !|Tickets, Please!
Un glaçon qui n'a jamais ri|An Ice Cube That Never Laughed
Pour retrouver son chemin ?|To Find Its Way Back?
Cailloux droit devant|Rocks Dead Ahead
Cent coups de peigne|A Hundred Strokes of the Comb
Des nœuds plein la chevelure|A Mane Full of Knots
La voilà tout entière|There It Is, All of It
Pour la remuer quand on est content ?|To Wag When You're Happy?
Attention, on descend en marche|Mind the Step, We're Moving
La queue passe devant|The Tail Goes First
Deux queues pour le prix d'une|Two Tails for the Price of One
Pour s'en faire une écharpe ?|To Wear as a Scarf?
Eusèbe n'a pas de billet non plus|Eusèbe Has No Ticket Either
Comment ça se freine, une comète ?|How Do You Brake a Comet?
On déplie le grand parachute|Unfold the Big Parachute
Sur le bout de la langue|On the Tip of the Tongue
Pour dire au revoir plus longtemps|To Say Goodbye for Longer
Le plein, et personne au volant|Fill It Up, Nobody at the Wheel
Plouf, dans la flaque de cacao|Splash, into the Cocoa Puddle
Boing sur le gros pneu|Boing on the Big Tyre
Le manège d'astéroïdes|The Asteroid Carousel
Collé sous la banquette|Stuck Under the Seat
Le trampoline du terrain vague|The Trampoline in the Vacant Lot
Opaline et ses tiroirs à bagues|Opaline and Her Ring Drawers
Une bulle qui fait une bulle|A Bubble Blowing a Bubble
Une bague pour la petite lune|A Ring for the Little Moon
Vu d'en haut, tout est rond|From Above, Everything Is Round
L'élastique tendu aux quatre coins|Elastic Stretched to Four Corners
Le bar des cerises qui rebondissent|The Bouncing Cherry Bar
L'anneau s'est cassé net|The Ring Snapped Clean
Trois minutes assise sur l'anneau|Three Minutes Sitting on the Ring
Le lave-fusée à gros rouleaux|The Rocket Wash
Le collier de la vitrine|The Necklace in the Window
Rendez-lui sa boule !|Give Her Back Her Ball!
Et là, elle fait demi-tour|And Then It Turns Around
Quatre fusées devant la pompe|Four Rockets at the Pump
La Boule grosse comme une lune|The Ball as Big as a Moon
Une passagère qui a mal aux pieds|A Passenger with Sore Feet
Le Cygne ne pousse pas ses ailes|The Swan Won't Move His Wings
Le laitier des étoiles est pressé|The Star Milkman Is in a Hurry
Cassiopée garde son fauteuil|Cassiopeia Keeps Her Armchair
Les Gémeaux finissent leurs phrases|Gemini Finish Each Other's Sentences
Un pont pour se dire bonsoir|A Bridge to Say Good Evening
Orion et le Scorpion ne se parlent plus|Orion and Scorpius Aren't Speaking
La Girafe a trop soif pour discuter|The Giraffe Is Too Thirsty to Talk
Le lait monte, le lait monte !|The Milk Is Rising!
Dîner chez les deux Ourses|Dinner with the Two Bears
La Petite Ourse compte jusqu'à sept|The Little Bear Counts to Seven
La Balance pèse le pour et le contre|Libra Weighs It Up
Le Dragon prend toute la place|The Dragon Takes All the Room
Trois ricochets sur la crème|Three Skips on the Cream
Le Verseau verse à côté|Aquarius Misses the Glass
Des fourmis dans les branches|Pins and Needles in the Points
Tout le ciel tape du poing|The Whole Sky Bangs Its Fist
Rames levées, on se tait|Oars Up, Hush Now
Leurs escales, reliées d'un trait|Their Stops, Joined by a Line
Le Cocher contrôle les billets|The Charioteer Checks the Tickets
Une cliente tout en noir|A Customer All in Black
Trois cuves au plafond|Three Vats on the Ceiling
Le rouge d'un ballon envolé|The Red of a Runaway Balloon
La fermeture est coincée|The Zip Is Stuck
Les mites aiment la lumière|Moths Love the Light
Qui a posé ce dé ici ?|Who Left This Thimble Here?
L'armoire aux mille étoffes|The Cupboard of a Thousand Fabrics
Ourlet dort dans la laine|Hem Sleeps in the Wool
Mesurer la Nuit|Measuring the Night
L'aurore vue d'en haut|The Aurora from Above
Le bleu d'un vieux jean|The Blue of an Old Pair of Jeans
Les grands ciseaux|The Big Scissors
Le fil est tout emmêlé|The Thread Is All Tangled
Un coup de queue dans la neige|A Flick of the Tail in the Snow
La moufle restée toute seule|The Mitten Left on Its Own
La machine pique droit|The Machine Sews Straight
Tous les boutons sautent|All the Buttons Pop
La robe pend au cintre|The Dress on Its Hanger
Noir dehors, couleurs dedans|Black Outside, Colours Inside
La Nuit tourne sur elle-même|The Night Twirls Around
Joyeux anniversaire, encore !|Happy Birthday, Again!
Rien à déclarer ?|Anything to Declare?
L'ambassade est un peu petite|The Embassy Is a Bit Small
Le printemps ferme dans une heure|Spring Closes in an Hour
Deux volcans à la réglisse|Two Liquorice Volcanoes
Au sud, on marche sur la tête|Down South, We Walk Upside Down
Le placard aux quatre saisons|The Four-Season Cupboard
Une heure de feuilles mortes|An Hour of Falling Leaves
Largo s'assoit, et il fait nuit|Largo Sits Down, and Night Falls
La planète en un coup d'œil|The Planet at a Glance
Il gèle jusqu'à seize heures|Frost Until Four O'Clock
La malle aux deux siècles|The Trunk of Two Centuries
Qui remonte la planète ?|Who Winds Up the Planet?
La fanfare tient dans un dé|The Band Fits in a Thimble
Un gâteau plus haut que les nuages|A Cake Taller Than the Clouds
Des cerises sans passeport|Cherries Without a Passport
Quatre cents saisons en une heure|Four Hundred Seasons in an Hour
Chut, il arrive|Shh, He's Coming
Trois cents ans, ça se souffle|Three Hundred Candles to Blow
Le Grand Volcan fait la bougie|The Great Volcano Plays Candle
Il reste un mardi à faire|One More Tuesday to Make
Rose, ou plutôt doré ?|Pink, or Rather Gold?
Le miel passe au tamis|Honey Through the Sieve
Le matin, marche après marche|Morning, Step by Step
Des taches sur le tablier|Spots on the Apron
De tiède à presque tiède|From Warm to Nearly Warm
Indice cinquante, trois tubes|Factor Fifty, Three Tubes
Et une pincée de midi|And a Pinch of Noon
Un nuage en trois morceaux|A Cloud in Three Pieces
Répétition générale du lever|Sunrise Dress Rehearsal
L'éclipse était pour jeudi|The Eclipse Was for Thursday
Une ombre pour chaque chat|A Shadow for Every Cat
Midi attache à la casserole|Noon Sticks to the Pan
La récré dure dix minutes de plus|Break Lasts Ten More Minutes
Les cerises de quatre heures|Four O'Clock Cherries
La flamme fait une boucle|The Flame Makes a Loop
Deux midis et pas de soir|Two Noons and No Evening
Zénith goûte et ne dit rien|Zenith Tastes and Says Nothing
On garde l'éclipse pour jeudi|Saving the Eclipse for Thursday
La Nuit voudrait voir le jour|The Night Would Like to See the Day
La colle était au miel|The Glue Was Made of Honey
Le chariot penche un peu|The Trolley Leans a Little
Un manteau à quatre manches|A Coat with Four Sleeves
Des bottes pour enjamber les villes|Boots for Stepping over Cities
Pique-nique pour trente cousins|A Picnic for Thirty Cousins
Les pas perdus, enfin retrouvés|Lost Footsteps, Found at Last
La pile qui touche le plafond|The Pile That Touches the Ceiling
Le banc du milieu, un thermos|The Middle Bench, a Flask
Rangée trop près du radiateur|Stored Too Close to the Heater
Tous les nez en l'air|All Noses in the Air
La reine voyage avec son palais|The Queen Travels with Her Palace
Vingt et un tubes, pas un pinceau|Twenty-One Tubes, Not One Brush
Au fond des objets trouvés|Deep in Lost Property
Le formulaire B fait un bel avion|Form B Makes a Fine Plane
Des cerises la tête en bas|Cherries Upside Down
Dix réveils dans la même malle|Ten Alarm Clocks in One Trunk
Tout l'univers au dernier guichet|The Whole Universe at the Last Desk
Il en reste une, sous le banc|One Left, Under the Bench
Les abeilles recollent un nom|The Bees Stick a Name Back On
La Porte n'attendait plus que lui|The Gate Was Only Waiting for Him
Toc, toc, chez les géants|Knock, Knock, Giants at Home
Le roi danse, les meubles aussi|The King Dances, So Does the Furniture
Barnabé a encore enterré les clés|Barnabé Buried the Keys Again
Une fourchette de deux étages|A Two-Storey Fork
Pouf monte la table|Pouf Sets the Table
Le four a le hoquet|The Oven Has Hiccups
Trois marches de géant|Three Giant Steps
La reine Pavlova a chaud|Queen Pavlova Is Hot
La recette commence par la fin|The Recipe Starts at the End
Le palais ouvre ses fenêtres|The Palace Opens Its Windows
Paulette est venue en roulant|Paulette Rolled All the Way Here
La cuillère tient toute seule|The Spoon Stands Up by Itself
Le gâteau lève un peu trop|The Cake Rises a Bit Too Much
Rivet goûte avec les oreilles|Rivet Tastes with His Ears
Bas les pattes !|Paws Off!
La Nuit a mis sa robe de couleurs|The Night Wears Her Colourful Dress
Un gâteau de cent étages|A Hundred-Storey Cake
Zig brille, Baoum gronde|Zig Shines, Baoum Rumbles
Un trône pour tout le monde|A Throne for Everyone
La dernière part est pour toi|The Last Slice Is for You
Blocs inédits : le ballon à gonfler (niveau 301), les géants vivants (361) et les bulles qui montent (401), chacun avec son mini-tuto.|Brand new blocks: the balloon you pump up (level 301), living giants (361) and rising bubbles (401), each with its mini tutorial.
Niveaux 301 à 500 refaits : beaucoup moins de gros blocs à taper, plus de choses à chercher.|Levels 301 to 500 remade: far fewer big blocks to hit, more to figure out.
Ces dix chapitres ont chacun leurs couleurs, leur emblème et une petite histoire avant chaque niveau.|These ten chapters each have their own colours, emblem and a little story before every level.
Le premier ballon|The First Balloon
Cinq ballons sur un fil|Five Balloons on a String
Pas si vite, Ploum !|Not So Fast, Ploum!
Les deux galets géants|The Two Giant Pebbles
À gauche ou à droite ?|Left or Right?
Pschitt sur les mèches|Fizzle Go the Fuses
Bouteilles à la mer|Messages in Bottles
Trois ballons dans le cacao|Three Balloons in the Cocoa
Le bouquet de ballons|The Balloon Bouquet
La première montgolfière|The First Hot-Air Balloon
La pelle qui fait boum|The Shovel That Goes Boom
Le chapelet de Mamie Zahra|Granny Zahra's Garland
Le bouchon du puits|The Plug in the Well
Les torches du temple|The Temple Torches
Le bivouac sous les toiles|Camping Under the Canvas
Chut, le sable dort|Hush, the Sand Is Asleep
Lâchez les amarres !|Cast Off!
Le nez du Sphinx|The Sphinx's Nose
Bonjour, Largesse !|Hello, Bounty!
Trottin fait les cent pas|Trotter Paces About
La pyramide du marché|The Market Pyramid
Moitié coincée dans la haie|Halfsie Stuck in the Hedge
Trottin dans son enclos|Trotter in His Pen
Moitié bouche l'allée|Halfsie Blocks the Aisle
Les rouleaux à pâtisserie|The Rolling Pins
Largesse cernée par le caramel|Bounty in the Caramel
Les bouées en balade|Buoys on Parade
Livraison par les deux bouts|Delivery at Both Ends
Le distributeur de bouées|The Buoy Dispenser
Quatre bouées, pas une de plus|Four Buoys, Not One More
Le cacao sur les quais|Cocoa on the Quays
Les conteneurs somnambules|The Sleepwalking Containers
Les trois sources bouchées|Three Plugged Springs
Le Grand Geyser|The Great Geyser
Le savon à la violette|Violet Soap
Les cloches du jardinier|The Gardener's Cloches
La haie de bulles|The Bubble Hedge
La statue qui s'étire|The Stretching Statue
La statue généreuse|The Generous Statue
Les outres du cellier|The Cellar Wineskins
La ronde du labyrinthe|The Maze Patrol
La cheminée aux étoiles|The Star Shaft
La citerne|The Cistern
La statue qui range tout|The Tidy Statue
Le linteau endormi|The Sleepy Lintel
La traînée de poudre|The Powder Trail
Ses toutes premières bulles|Her Very First Bubbles
Le couvercle de vase|A Lid of Mud
L'ascenseur à cerises|The Cherry Lift
Pouf, les lanternes du thé|Poof, the Tea Lanterns
Le ballet des carpes|The Carp Ballet
Le grand plongeon|The Big Dive
Le manège des bulles|The Bubble Carousel
Les cageots du matin|The Morning Crates
Les deux sillons|The Two Furrows
Le rayon de miel|The Honeycomb
Le parapluie des abeilles|The Bees' Umbrella
Le bocal géant|The Giant Jam Jar
Le goûter sur la nappe|Tea on the Tablecloth
Le potager (niveaux 161 à 180) est entièrement redessiné : beaucoup moins de caisses, un caractère pour chaque plateau.|The garden (levels 161 to 180) has been fully redrawn: far fewer crates, and every board has its own character.
D'autres chapitres refaits arriveront petit à petit.|More redrawn chapters will arrive little by little.
La barque de la passeuse|The Ferry Boat
Le papillon qui se souvient|The Butterfly Who Remembers
Les trois jetées|The Three Jetties
La lune dans l'eau|The Moon in the Water
Philippine fait la sieste|Philippine Takes a Nap
La botte embourbée|The Stuck Boot
Le toboggan des cerises|The Cherry Slide
Le seau de l'écluse|The Upside-Down Bucket
Deux seaux sur l'épaule|Two Pails on a Yoke
Le bol à moustaches|The Mustache Mug
L'épouvantail coquet|The Dapper Scarecrow
Le cochon prend son bain|The Pig Takes a Bath
Babette couve l'affaire|Babette Hatches a Plan
Les trous du fromage|The Holes in the Cheese
Le tri des poussins|Sorting the Chicks
L'arc-en-ciel tout pâle|The Pale Rainbow
Le cadenas du verger|The Orchard Padlock
La botte de Lubin|Lubin's Boot
L'omelette de cent œufs|The Hundred-Egg Omelet
Une boule ou deux ?|One Scoop or Two?
La pyramide de flacons|The Bottle Pyramid
La première étincelle|The First Spark
La mitaine de Fournette|Fournette's Oven Mitt
Le refuge aux deux cheminées|The Two-Chimney Lodge
Les wagonnets de cannelle|The Cinnamon Carts
L'enclume qui danse|The Dancing Anvil
L'escalier aux épices|The Spice Staircase
La toque trop grande|The Oversized Chef's Hat
La grande tasse de cacao|The Big Cup of Cocoa
Le carrefour des galeries|The Tunnel Crossroads
Les trois conduits|The Three Flues
Le puits aux clés|The Key Well
La cloche du goûter|The Snack Bell
La croisée des tuyaux|The Pipe Crossing
Les stalactites de sucre|The Sugar Stalactites
La charrette du goûter|The Snack Cart
La gueule du four|The Mouth of the Oven
Le volcan ouvre la bouche|The Volcano Opens Wide
Trois chapitres redessinés : le marais (niveaux 150 à 160), la ferme de Marguerite (221 à 240) et la boulangerie du volcan (241 à 260).|Three redrawn chapters: the marsh (levels 150 to 160), Marguerite's farm (221 to 240) and the volcano bakery (241 to 260).
Beaucoup moins de caisses, un caractère pour chaque plateau et une petite histoire avant chaque niveau.|Far fewer crates, a character for every board and a little story before each level.
L'atoll tranquille|The Quiet Atoll
Le voilier aux abeilles|The Bee Sailboat
Les deux rives|The Two Shores
Le bazar entre deux eaux|The Bazaar on the Tide
La méduse gourmande|The Greedy Jellyfish
La noix dans la passe|The Nut in the Strait
Le goûter sous le cocotier|Snack Under the Coconut Tree
L'escalier du phare|The Lighthouse Stairs
La tortue-taxi|The Turtle Taxi
Le poisson à rayures|The Striped Fish
Le cargo des tropiques|The Tropical Freighter
Coquille déjà prise|Shell Already Taken
Le papillon des îles|The Island Butterfly
Dans le bigorneau|Inside the Periwinkle
Le ventre de la baleine|The Whale's Belly
Tempête dans une tasse|Storm in a Teacup
Le soleil se couche|The Sun Goes Down
Le courant de cacao|The Cocoa Current
Le Grand Tourbillon|The Great Whirlpool
La herse|The Portcullis
Les lucioles prêtent leur lampe|The Fireflies Lend a Light
Le tri du courrier|Sorting the Mail
La tasse du troll|The Troll's Mug
Le grand escalier|The Grand Staircase
Bonjour, monsieur le troll|Hello, Mister Troll
La chauve-souris somnambule|The Sleepwalking Bat
La chambre forte|The Strongroom
Le sablier de confiture|The Jam Hourglass
La tartine du mineur|The Miner's Toast
Les dormeuses du plafond|The Ceiling Sleepers
La couronne oubliée|The Forgotten Crown
La lettre du colis|The Parcel's Letter
Le geôlier enfermé|The Locked-In Jailer
La source est fermée|The Spring Is Closed
Larguez les amarres|Cast Off
Le nid du martin-pêcheur|The Kingfisher's Nest
L'éclusier fait la grasse matinée|The Lock-Keeper Sleeps In
La colline de vase|The Mud Hill
Le tourbillon de sirop|The Syrup Whirlpool
Le nénuphar entamé|The Nibbled Lily Pad
La bouteille de Tilou|Tilou's Bottle
La demoiselle de la rivière|The River Damselfly
Madame Cane couve|Mrs. Duck Is Brooding
Les rapides|The Rapids
Le gros cadenas|The Big Padlock
Le mascaret|The Tidal Bore
Trois chapitres redessinés : les îles Coco (niveaux 181 à 200), la grotte Praline (201 à 220) et la rivière Grenadine (261 à 280).|Three redrawn chapters: the Coco Isles (levels 181 to 200), Praline Cave (201 to 220) and Grenadine River (261 to 280).
Tous les niveaux de 150 à 280 ont maintenant leur nouveau plateau.|Every level from 150 to 280 now has its new board.
La grande pharmacie|The Big Pharmacy
Le camion de livraison|The Delivery Truck
Le manège de la place|The Merry-Go-Round
Le rond-point fleuri|The Flowery Roundabout
La clé du grand hôtel|The Grand Hotel Key
Le peintre change d'avis|The Painter Changes His Mind
La valise du passager|The Passenger's Suitcase
Le nœud papillon|The Bow Tie
La roue de la fête|The Ferris Wheel
Les lumières de la ville|City Lights
La fontaine de cacao|The Cocoa Fountain
La vague emporte tout|The Wave Takes It All
Le bateau du pêcheur|The Fisherman's Boat
Les balcons fleuris|The Flowery Balconies
Le dernier palier|The Last Landing
La tournée de sirop|Syrup on the House
Des abeilles en moufles|Bees in Mittens
L'igloo bourdonnant|The Buzzing Igloo
Trois chapitres redessinés : le tramway de la cité Nougat (niveaux 281 à 300), les falaises Berlingot (301 à 320) et la banquise des manchots (341 à 360).|Three redrawn chapters: the Nougat City tram (levels 281 to 300), the Berlingot Cliffs (301 to 320) and the penguins' ice floe (341 to 360).
La piste en zigzag|The Zigzag Trail
La teinture de la soie|Dyeing the Silk
Le fil de Mamie Zahra|Granny Zahra's Thread
Le sablier du caméléon|The Chameleon's Hourglass
Le tapis volant|The Flying Carpet
La croix du Nil|The Cross of the Nile
Le masque du pharaon|The Pharaoh's Mask
La moitié de la lune|Half of the Moon
L'échelle du verger|The Orchard Ladder
La compote au chocolat|Chocolate Applesauce
Le nid dans le tronc|The Nest in the Trunk
Le pressoir grince|The Creaky Cider Press
Quatre cerises à la cave|Four Cherries in the Cellar
Des pommes qui rougissent|Blushing Apples
Le gâteau coincé dans le four|The Cake Stuck in the Oven
Le grand rouleau à pâtisserie|The Big Rolling Pin
Tout le monde en cuisine !|All Hands in the Kitchen!
La table est mise|The Table Is Set
Les feux du port|The Harbour Lights
L'œuf à la coque des dockers|The Dockers' Boiled Egg
Le conteneur somnambule|The Sleepwalking Container
Les passagères clandestines|The Stowaways
La sardine gourmande|The Greedy Sardine
L'hélice coincée|The Stuck Propeller
La chaudière généreuse|The Generous Boiler
Rosalie se fait belle|Rosalie Gets Dolled Up
Trop de bouées !|Too Many Buoys!
Trois chapitres redessinés : le désert Sésame (niveaux 321 à 340), le verger Tatin (361 à 380) et le port Calisson (381 à 400).|Three redrawn chapters: Sesame Desert (levels 321 to 340), Tatin Orchard (361 to 380) and Calisson Harbor (381 to 400).
Le tamis de Fanette|Fanette's Pan
Le geyser promeneur|The Wandering Geyser
Le geyser qui éternue|The Sneezing Geyser
Le petit train des pépites|The Little Nugget Train
Le bar à sirops|The Syrup Bar
Le bouchon du tunnel|The Tunnel Plug
La montgolfière rapiécée|The Patched-Up Hot-Air Balloon
La couronne de pépites|The Crown of Nuggets
La confiture de cactus|Cactus Jam
Le troc du jardinier|The Gardener's Trade
Les limonades au frais|Lemonades on Ice
Les œufs à la confiture|Eggs and Jam
La cloche du jardinier|The Gardener's Cloche
La bouilloire qui chante|The Singing Kettle
L'ampoule aux abeilles|The Bees' Light Bulb
Le nid sur le balcon|The Nest on the Balcony
Le phare prend son bain|The Lighthouse Takes a Bath
L'armoire à fusibles|The Fuse Cabinet
La fosse en gradins|The Stepped Pit
L'amphore aux trois secrets|The Amphora of Three Secrets
Les greniers du labyrinthe|The Maze Granaries
Le sablier du Sphinx|The Sphinx's Hourglass
L'escalier au chocolat|The Chocolate Stairs
Le buffet pétillant|The Fizzy Buffet
La croix à anse|The Looped Cross
La tasse sans ébréchure|The Unchipped Cup
Le lotus de ballons|The Balloon Lotus
L'épuisette percée|The Leaky Landing Net
La cascade aux parfums|The Perfume Waterfall
La barque aux cerises|The Cherry Boat
Les pétards mouillés|Soggy Firecrackers
Le rouleau du calligraphe|The Calligrapher's Scroll
Cinq chapitres redessinés, du niveau 401 au 500 : le canyon Noisette, les champs Violette, le phare Citron, les ruines Spéculoos et l'étang Matcha.|Five redrawn chapters, from level 401 to 500: Hazelnut Canyon, Violet Fields, Lemon Lighthouse, Speculoos Ruins and Matcha Pond.
Tous les niveaux de 150 à 500 ont maintenant leur nouveau plateau.|Every level from 150 to 500 now has its new board.
Remplir les vies ({} pièces)|Refill lives ({} coins)
Remplir les vies coûte {} pièces. Il t'en manque {}.|Refilling lives costs {} coins. You need {} more.
Gagne {} niveaux|Win {} levels
Encore {} victoires : {} bonbons offerts|{} more wins in a row: {} free candies
Encore {} victoires : {} bonbon offert|{} more wins in a row: {} free candy
Encore {} victoire : {} bonbons offerts|{} more win in a row: {} free candies
Encore {} victoire : {} bonbon offert|{} more win in a row: {} free candy
Coupe|Cup
Réglages|Settings
En attente|Waiting
Toi|You
coups|moves
Plein|Full
{} vies sur {}|{} of {} lives
{} vies|{} lives
{} vie|{} life
Tes vies|Your lives
Tu n'as plus de vie|You have no lives left
Prochaine vie dans|Next life in
Tes vies sont au complet.|Your lives are full.
On perd une vie quand un niveau nouveau est raté. Rejouer un niveau réussi est gratuit.|You lose a life when you fail a new level. Replaying a completed level is free.
Retour à la carte|Back to the map
Tu peux rejouer un niveau déjà réussi : c'est gratuit.|You can replay a completed level: it's free.
Ton achat n'est pas terminé. Reprends-le : tu ne paieras pas deux fois.|Your purchase is not finished. Resume it: you will not pay twice.
Reprendre mon achat|Resume my purchase
Connexion coupée. Réessaie : tu ne paieras pas deux fois.|Connection lost. Try again: you will not pay twice.
Un instant…|One moment…
Je demande au serveur.|Asking the server.
Vies illimitées|Unlimited lives
Pour jouer sans jamais attendre.|Play without ever waiting.
Comment avoir des vies ?|How do I get lives?
Une vie revient toutes les 25 minutes, jusqu'à 5. Rejouer un niveau déjà réussi n'en coûte jamais.|A life comes back every 25 minutes, up to 5. Replaying a completed level never costs one.
Viens ouvrir la case du jour.|Come and open today's box.
Tu perds une vie.|You lose a life.
Partie interrompue : tu perds une vie.|Game interrupted: you lose a life.
Tu n'as pas encore joué : tu ne perds rien.|You have not played yet: you lose nothing.
Tes bonus de départ seront perdus.|Your starting boosters will be lost.
Il te restait à faire :|You still had to do:
Tu n'as plus de coups.|You are out of moves.
Tu en étais là :|You got this far:
Tu redescends à la marche {}.|You go back down to step {}.
Tu repars du bas de la montée.|You start again from the bottom of the climb.
Tu perds une vie. Tu redescends à la marche {}.|You lose a life. You go back down to step {}.
Tu perds une vie. Tu repars du bas de la montée.|You lose a life. You start again from the bottom of the climb.
Partie interrompue : tu perds une vie. Tu redescends à la marche {}.|Game interrupted: you lose a life. You go back down to step {}.
Partie interrompue : tu perds une vie. Tu repars du bas de la montée.|Game interrupted: you lose a life. You start again from the bottom of the climb.
Duo|Duo
Boule magique|Magic ball
un duo|a duo
une boule magique|a magic ball
Commence le niveau avec un bonbon rayé et un explosif.|Start the level with a striped and an explosive candy.
Commence le niveau avec une boule magique.|Start the level with a magic ball.
Dès le niveau {}|From level {}
Bonus de départ|Starting boosters
Acheter {} à la boutique|Buy {} in the shop
Plus de duo : la boutique en vend.|No duos left: the shop sells them.
Plus de boule magique : la boutique en vend.|No magic balls left: the shop sells them.
Série complète : 3 bonbons offerts !|Full series: 3 free candies!
Encore {} victoire !|{} more win!
Encore {} victoires !|{} more wins!
Série complète !|Full series!
Récupéré|Collected
{} Marteau|{} hammer
{} Mélange|{} shuffle
{} Duo|{} duo
{} Boule magique|{} magic ball
Récupérer|Collect
{} à récupérer|{} to collect
Ajouté à ton stock :|Added to your stock:
Voir|See
Cadeau du jour|Daily gift
Jour {}|Day {}
Un jour manqué ? Tu reprends où tu en étais.|Missed a day? You carry on where you left off.
Prendre mon cadeau|Take my gift
Événements et souvenirs|Events and keepsakes
Missions du jour|Missions of the day
Missions|Missions
Le panier de la semaine|Basket of the week
Panier|Basket
La montée du week-end|The weekend climb
Montée|Climb
Souvenirs|Keepsakes
Mes souvenirs|My keepsakes
{} souvenirs sur {}|{} of {} keepsakes
{} souvenir sur {}|{} of {} keepsakes
Bats le gardien d'un chapitre pour gagner son souvenir.|Beat a chapter's guardian to win its keepsake.
Chaque jour, trois petites missions. Joue comme d'habitude, puis viens chercher tes cadeaux !|Three little missions every day. Play as usual, then come and collect your gifts!
Chaque niveau nouveau réussi met des fruits dans ton panier. Les niveaux difficiles en donnent plus !|Every new level you win puts fruit in your basket. Hard levels give more!
Ce week-end, gagne 7 niveaux nouveaux de suite. Une défaite te fait redescendre au dernier cadeau.|This weekend, win 7 new levels in a row. A loss takes you back down to the last gift.
Encore |Ends in 
Les trois réussies|All three done
Prochain cadeau à {} fruits|Next gift at {} fruits
Le panier est plein !|The basket is full!
Marche {} sur 7|Step {} of 7
Marche {}|Step {}
+{} dans le panier|+{} in the basket
Réussis un niveau nouveau au premier essai|Win a new level on the first try
Casse {} caramels|Break {} toffees
Attrape les {} hérissons|Catch the {} hedgehogs
Attrape le hérisson|Catch the hedgehog
Croque les {} noix|Crack the {} nuts
Croque la noix|Crack the nut
Ouvre les {} boîtes en fer|Open the {} tins
Ouvre la boîte en fer|Open the tin
Allume les {} lampions|Light the {} lanterns
Allume le lampion|Light the lantern
Ramasse {} œufs dorés|Collect {} golden eggs
Ramasse un œuf doré|Collect a golden egg
Brume|Mist
Hérissons|Hedgehogs
Noix|Nuts
Poules|Hens
Boîtes en fer|Tins
Lampions|Lanterns
Cadeau inconnu.|Unknown gift.
Les événements commencent au niveau 20.|Events start at level 20.
La montée du week-end est terminée.|The weekend climb is over.
Vérifie la date et l'heure de ton téléphone.|Check the date and time on your phone.
Termine d'abord les trois missions.|Finish the three missions first.
Cadeau déjà récupéré.|Gift already collected.
Partie d'invité déjà reprise.|Guest game already carried over.
{} j {} h|{} d {} h
{} h {}|{} h {}
{} min|{} min
x {}|x {}
La brume cache une partie du plateau. Récolte les bonbons de sa couleur : à zéro, elle se lève et montre sa surprise !|Mist hides part of the board. Collect candies of its colour: at zero, it lifts and shows its surprise!
Le hérisson dort un coup sur deux. En boule, rien ne l'atteint : attrape-le avec un alignement voisin quand il est réveillé !|The hedgehog sleeps every other move. Curled up, nothing can touch it: catch it with a match next to it when it is awake!
Un premier alignement à côté ouvre la noix. Croque-la avec un second avant qu'elle se referme : le chiffre montre les coups qui restent.|A first match next to the nut opens it. Crack it with a second one before it closes: the number shows the moves left.
Tous les 3 coups reçus, la poule pond 3 œufs dorés sur le plateau. Ramasse-les avec des alignements à côté !|Every 3 hits, the hen lays 3 golden eggs on the board. Collect them with matches next to them!
La boîte en fer résiste aux alignements. Seul un bonbon spécial peut l'ouvrir !|The tin resists matches. Only a special candy can open it!
Un alignement à côté allume le lampion. Quand toute la guirlande brille, elle s'envole et laisse deux bonbons spéciaux !|A match next to a lantern lights it. When the whole garland glows, it flies away and leaves two special candies!
La brume|The mist
Le hérisson|The hedgehog
La noix|The nut
La poule|The hen
La boîte en fer|The tin
Les lampions|The lanterns
{} : {} / {}|{}: {} / {}
Le royaume des sucreries : tout le jeu a une nouvelle allure, avec un château, des paysages et de vraies fenêtres de bonbons.|The Sugar Kingdom: the whole game has a new look, with a castle, landscapes and candy windows.
Des cœurs : 5 vies, une nouvelle toutes les 25 minutes. Rejouer un niveau réussi reste gratuit.|Hearts: 5 lives, a new one every 25 minutes. Replaying a completed level stays free.
Des missions chaque jour, le panier, la montée du week-end et un album de souvenirs.|Daily missions, the basket, the weekend climb and an album of memories.
Les caméléons sont beaucoup plus lisibles et les bonbons ont un léger relief.|Chameleons are much easier to read and candies have a soft relief.
La guilde et le classement s'ouvrent tout de suite, sans attendre.|The guild and the ranking open right away, without waiting.
Un nouvel écran de démarrage, le temps que le jeu se prépare.|A new opening screen while the game gets ready.
Les explosions et les fins de partie sont plus fluides.|Explosions and end-of-level finales are smoother.
Toutes les pages sont prêtes dès l'ouverture : guilde, coupe, boutique, missions, cadeau.|Every page is ready as soon as the game opens: guild, cup, shop, missions, gift.
Des explosions bien plus légères pour le téléphone, surtout bombe et rayé ensemble.|Much lighter explosions for your phone, especially wrapped and striped together.
Un écran de chargement avant chaque partie : tout est prêt avant le premier coup.|A loading screen before each game: everything is ready before your first move.
1500 niveaux redessinés, du chapitre 26 au chapitre 100.|1500 redesigned levels, from chapter 26 to chapter 100.
Neuf nouveaux blocs : brume, hérissons, coffres, noix, poules, rails, boîtes, miroir et lampes.|Nine new blocks: mist, hedgehogs, chests, nuts, hens, rails, tins, mirror and lamps.
Android : bonbons dessinés par la carte graphique, avec des explosions plus belles.|Android: sweets are now drawn by the graphics chip, with better-looking explosions.
Les bombes cassent le sol : nouvelles fissures sous les bonbons.|Bombs now crack the floor beneath the sweets.
La gelée devient de la neige, bien plus facile à voir.|Jelly is now snow, and much easier to see.
Neige prise dans la glace bleue : il faut deux coups.|Snow frozen under blue ice takes two hits.
Boule magique + bonbon spécial : les lasers transforment chaque cible, puis tout part.|Magic ball + special sweet: lasers transform every target, then they all go off.
Bonbons spéciaux plus lents et plus forts, sans voile sombre sur le plateau.|Special sweets are slower and punchier, with no dark veil over the board.
Les mises à jour s'installent toutes seules à l'ouverture du jeu.|Updates now install by themselves when the game opens.
`;
export default t.split('\n').filter(l => l.includes('|')).map(l => l.split('|'));
