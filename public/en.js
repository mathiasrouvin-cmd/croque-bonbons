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
Retire les {} cœurs du gardien|Take away the guardian's {} hearts
Récolte {} bonbons {}|Collect {} {} candies
Efface toute la gelée|Clear all the jelly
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
Tu gagnes {} !|You win {}!
{} étoiles à {} points|{} stars at {} points
Tu as terminé toute l'aventure !|You have finished the whole adventure!
Glisse un bonbon vers son voisin pour en aligner 3.|Slide a candy onto its neighbour to line up 3.
Un L ou un T donne un bonbon explosif : une petite bombe qui souffle tout autour d'elle.|An L or a T makes an explosive candy: a little bomb that blasts everything around it.
5 alignés donnent une boule magique : échange-la avec une couleur pour tout retirer.|5 in a row make a magic ball: swap it with a colour to clear them all.
Échange deux bonbons spéciaux entre eux pour un effet géant.|Swap two special candies together for a giant effect.
Forme un carré de 4 : le bonbon-hélice s'envole vers la case la plus utile. Échange-le avec un rayé ou un explosif pour qu'il l'emporte !|Make a square of 4: the propeller candy flies to the most useful square. Swap it with a striped or explosive one and it carries it along!
Aligne 4 bonbons pour créer un rayé qui vide toute une ligne.|Line up 4 candies to make a striped one that clears a whole line.
La gelée turquoise disparaît quand tu détruis le bonbon posé dessus.|Turquoise jelly disappears when you destroy the candy on top.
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
La gelée|Jelly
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
`;
export default t.split('\n').filter(l => l.includes('|')).map(l => l.split('|'));
