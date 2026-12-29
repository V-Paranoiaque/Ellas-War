import { Guide } from '../guide.model';

export const beginnersGuide: Guide = {
  id: 'beginners-guide',
  published: '2026-12-23',
  updated: '2026-12-27',
  screenshot: 'buildings',
  content: {
    en: {
      slug: 'beginners-guide',
      title: "Ellas War beginner's guide: your first steps in the game",
      description:
        'New to Ellas War, the free browser strategy game set in Ancient Greece? Your first week: city, resources, quests, temples, army and alliances.',
      heading: "Ellas War beginner's guide: your first steps",
      intro: [
        `Ellas War is a <a href="/guides/ancient-greece-strategy-game">free browser strategy game set in Ancient Greece</a>, multiplayer, online since 2007 and run by a volunteer team. You play in your browser or with the apps. The old wiki is gone, so this beginner's guide gathers what a new player needs for the first week, using the rules as the game itself states them.`,
        `The game does not walk you through an interactive tutorial. It gives you <strong>level quests</strong> and help icons, and expects you to read. Follow the order below and you will not get lost.`,
      ],
      sections: [
        {
          heading: 'How to start: create your account and choose a server',
          paragraphs: [
            `Registration on the <a href="/register">sign-up page</a> asks for a server, a username of at least 6 characters, an email address and a password of at least 8 characters. You can also log in with Google or Microsoft.`,
            'The server list offers French, English and "Development (International)". Each server is its own world with its own players, and each one lives on its own site, so pick the language you want to play and chat in.',
            'A small tip: you can change your username in the <strong>Options</strong> menu, and the first change is free as long as you are still level 0.',
          ],
        },
        {
          heading: 'Your Greek city and its resources',
          paragraphs: [
            'You start at level 0 with a small Greek city. The City page shows it at a glance and gives quick access to the main actions. Your city runs on twelve resources, among them drachmas, food, water, wood, iron, stone, marble, grapes, wine and gold, and everything you do costs or consumes some of them.',
            'Drachmas are the currency. The first quests explain the rest one resource at a time: water is used by your buildings and your army, wood is needed to build, food feeds your men, and stone and marble will be needed later for temples.',
            'The weather also plays a part. It can change your production, your consumption and the attack and defence of your army, so have a look at it now and then.',
          ],
        },
        {
          heading: 'Buildings and production',
          paragraphs: [
            `Buildings are the engine of your city. The <a href="/discoverthegame/constructions">constructions page</a> shows what they look like. The level quests lead you through them in a sensible order:`,
          ],
          items: [
            '<strong>Mints</strong> produce drachmas. The advice given by the game before level 1 is blunt: build as many mints as you can.',
            '<strong>Sawmills</strong>, <strong>wells</strong>, <strong>farms</strong> and <strong>iron mines</strong> cover wood, water, food and iron.',
            '<strong>Towers</strong> are your first defence.',
            '<strong>Huts</strong> house your army. No housing, no soldiers.',
            'Later, <strong>quarries</strong> bring stone and marble, and the <strong>barracks</strong> unlock new units each time you upgrade it.',
          ],
        },
        {
          heading: 'Follow the level quests',
          paragraphs: [
            `Open the Quests page from day one. Level quests tell you what to build or recruit next, explain why, and tell you when you can reach the next level. In the game's own words, progressing through the levels gives you new units, new buildings and new powers.`,
            'Early on, the quests even lend you Spartans to fight a first battle against the Persian city of Hagmatana. It is a good way to see how an attack works before you risk your own men.',
          ],
        },
        {
          heading: 'Daily quests and the quest chest',
          paragraphs: [
            'Besides level quests, you get a new quest every hour and you can store up to 10 of them. They ask for ordinary things: construct buildings, engage units, win victories.',
            'Complete at least one quest per day. After 7 days you can open a chest. Among other rewards it holds 10 bonus attacks and 6 hours of withdrawal without taxes in your treasure. It is the best reason to log in every day during your first week.',
            'Signing in also earns you <strong>Divine Bonuses</strong>, temporary advantages that you validate from the City page.',
          ],
        },
        {
          heading: 'Protect your drachmas in the treasure',
          paragraphs: [
            `Drachmas left in your city can be looted when you lose a battle. The <a href="/discoverthegame/treasure">treasure</a> shelters them. One of the first quests asks you to put 20,000 drachmas in it, and it is a habit worth keeping.`,
            'There are constraints. Up to level 5 the treasure is limited in size. From level 6 the limit disappears, but you pay a fee to take your drachmas back out. So store what you do not plan to spend soon.',
          ],
        },
        {
          heading: 'Who can attack you? The field and level rules',
          paragraphs: [
            'New cities are protected for 5 days: nobody can attack you, and the end date is shown on the City page. The protection ends at once if you attack another player, so set your defence before you go to war. After that, what protects you is the attack range, and it is worth understanding early. The attack help lists these rules for classic attacks:',
          ],
          items: [
            'You can attack cities that have between 50% and 200% of your <strong>field</strong>. The same rule applies to players looking at you.',
            'You can attack cities that have a maximum of 5 levels of difference with you, unless both players have a very large field.',
            'You cannot attack the same player more than two days in a row (anti-bashing).',
            'You cannot attack a member of your own alliance, or a player whose alliance has a pact with yours.',
          ],
        },
        {
          heading: 'Recruit your first army',
          paragraphs: [
            `Once you have huts, engage your first men. The quests ask for 50 to begin with, then for spies, and later for a barracks to train stronger units. The <a href="/discoverthegame/recruitment">recruitment page</a> and the <a href="/discoverthegame/army">army page</a> show what this looks like, and the <a href="/guides/greek-army-units">army units guide</a> tells you which unit beats which.`,
            'Two things stop units from fighting: lack of housing and lack of the resources they consume. When you prepare an attack, those units are shown in red. Check your huts and your stocks before blaming your strategy.',
            'Use your spies. The game advises it in plain words: spy on other cities to find the weak ones before you attack.',
          ],
        },
        {
          heading: 'Attack and defence order',
          paragraphs: [
            `For an <a href="/discoverthegame/attack">attack</a>, you choose which units go to battle and the order in which they enter the enemy city. You need units in your attack wave to launch anything.`,
            `<a href="/discoverthegame/defense">Defence</a> works the same way: you choose the units that defend your city and the order in which they fight. Set it up as soon as you have troops, because it is what answers for you while you are offline.`,
            'The difference between offensive and defensive strength is used to calculate building destruction and resource plunder. A stronger defence means smaller losses, even in defeat.',
          ],
        },
        {
          heading: 'Choose your Greek gods: 4 temples out of 11',
          paragraphs: [
            `There are 11 <a href="/discoverthegame/temples">temples</a> and you can only build 4. Four times during your progression, at levels 2, 6, 8 and 10, you choose a new one, and the list of Greek gods is different each time. For example, the second choice, at level 6, is between Athena and Ares, and the third, at level 8, between Artemis, Dionysus and Hephaestus.`,
            `Each temple gives a unique advantage, so the four you pick define your city. From level 10 you can change a temple with favors, but the game warns that it is expensive. Read our <a href="/guides/greek-gods-temples">guide to the Greek gods and temples</a> before you commit.`,
          ],
        },
        {
          heading: 'Buy and sell at the agora',
          paragraphs: [
            `The agora is the marketplace between players. You <a href="/discoverthegame/trade">buy the resources</a> your city or army lacks, and you <a href="/discoverthegame/sell">sell</a> what you produce or loot. The quests say it themselves: if you lack resources, have a look at the Agora.`,
            'Resources are sold in batches, and a batch stays on the agora for 7 days. Selling surplus is a simple way to earn drachmas early on.',
          ],
        },
        {
          heading: 'Join an alliance',
          paragraphs: [
            'You can join an alliance from level 1. Members cannot attack each other, pacts extend that safety to allied alliances, and experienced players are usually the fastest source of advice.',
            'You can also choose a <strong>sponsor</strong> until level 4. The sponsor must be at least level 5, can send you drachmas, and you both receive a bonus as you level up.',
          ],
        },
        {
          heading: 'Going away? Use pause mode',
          paragraphs: [
            'If you cannot play for a while, pause your account from the Options menu. While paused you cannot be attacked, but your resources, and those of your alliance, do not increase.',
            'A pause lasts between 4 and 100 days. You must wait 11 hours after your last attack before pausing, and the leader of an alliance cannot pause.',
          ],
        },
        {
          heading: 'Is Ellas War really free? Favors, honestly',
          paragraphs: [
            `Ellas War is free to play, with no subscription, and the team is made of volunteers. Servers and domain names are paid for by <strong>favors</strong>, which are bought with real money through PayPal. Favors give in-game bonuses: for example more attacks, leaving pause earlier or changing your username after level 0.`,
            `You are never required to buy any. Favors can be exchanged between players, and they can also be earned through sponsorship or the games held on the Facebook page. The <a href="/free-game">page about how the game is funded</a> explains the system. The website and apps are open source; the game server is not.`,
          ],
        },
        {
          heading: 'Where to get help',
          paragraphs: [
            `Stuck? The <a href="/help">help page</a> lets you contact the staff directly. The <a href="/community">community page</a> links to the Discord server and the Facebook page, where players answer questions.`,
            `For a broader view, read our presentation of this <a href="/guides/ancient-greece-strategy-game">Ancient Greece strategy game</a>, the <a href="/discoverthegame">Discover the game</a> pages and the <a href="/strategy-game">strategy overview</a>, or browse the other <a href="/guides">guides</a>.`,
          ],
        },
        {
          heading: 'Ready to found your city?',
          paragraphs: [
            `Build mints, follow the level quests, fill your treasure, validate one quest a day and set your defence before you log off. That is a solid first week. <a href="/register">Create your free account</a> and start building.`,
          ],
        },
      ],
      summary:
        'A practical first-week guide to Ellas War, the free browser strategy game: city, resources, treasure, quests, temples, first army, agora, alliances and pause.',
    },
    fr: {
      slug: 'guide-du-debutant',
      title: 'Guide du débutant Ellàs War : vos premiers pas dans le jeu',
      description:
        'Vous débutez sur Ellàs War, jeu de stratégie gratuit sur navigateur en Grèce antique ? Cité, quêtes, temples, armée, alliance : votre première semaine.',
      heading: 'Guide du débutant Ellàs War : vos premiers pas',
      intro: [
        `Ellàs War est un <a href="/guides/jeu-strategie-grece-antique">jeu de stratégie gratuit sur navigateur dans la Grèce antique</a>, multijoueur, en ligne depuis 2007 et animé par une équipe bénévole. Il se joue dans votre navigateur ou avec les applications. L'ancien wiki n'existe plus : ce guide du débutant réunit ce qu'il faut savoir pour votre première semaine, en reprenant les règles telles que le jeu les énonce.`,
        "Le jeu ne vous prend pas par la main avec un tutoriel interactif. Il vous donne des <strong>quêtes de niveau</strong> et des icônes d'aide, et compte sur vous pour lire. Suivez l'ordre ci-dessous et vous ne serez pas perdu.",
      ],
      sections: [
        {
          heading: 'Comment débuter : créer votre compte et choisir un serveur',
          paragraphs: [
            `L'inscription sur la <a href="/register">page d'inscription</a> demande un serveur, un nom d'au moins 6 caractères, une adresse e-mail et un mot de passe d'au moins 8 caractères. Vous pouvez aussi vous connecter avec Google ou Microsoft.`,
            'La liste propose les serveurs Français, Anglais et « Développement (International) ». Chaque serveur est un monde à part, avec ses propres joueurs et son propre site : choisissez la langue dans laquelle vous voulez jouer et discuter.',
            'Une astuce : vous pouvez changer votre nom dans le menu <strong>Options</strong>, et le premier changement est gratuit tant que vous restez niveau 0.',
          ],
        },
        {
          heading: 'Votre cité grecque et ses ressources',
          paragraphs: [
            "Vous commencez au niveau 0 avec une petite cité grecque. La page Cité vous la montre d'un coup d'œil et donne accès aux principales actions. Votre cité vit de douze ressources, parmi lesquelles les drachmes, la nourriture, l'eau, le bois, le fer, la pierre, le marbre, le raisin, le vin et l'or, et tout ce que vous faites en coûte ou en consomme.",
            "Les drachmes servent de monnaie. Les premières quêtes expliquent le reste, une ressource à la fois : l'eau est utilisée par vos bâtiments et votre armée, le bois sert à construire, la nourriture fait vivre vos hommes, et la pierre et le marbre serviront plus tard à bâtir vos temples.",
            "La météo compte aussi. Elle peut modifier vos productions, vos consommations ainsi que l'attaque et la défense de votre armée : jetez-y un œil de temps en temps.",
          ],
        },
        {
          heading: 'Bâtiments et production',
          paragraphs: [
            `Les bâtiments font tourner votre cité. La page <a href="/discoverthegame/constructions">Constructions</a> vous en donne un aperçu. Les quêtes de niveau vous les font découvrir dans un ordre logique :`,
          ],
          items: [
            "Les <strong>ateliers monétaires</strong> produisent des drachmes. Le conseil donné par le jeu avant le niveau 1 est sans détour : construisez un maximum d'ateliers monétaires.",
            "Les <strong>scieries</strong>, les <strong>puits</strong>, les <strong>fermes</strong> et les <strong>mines de fer</strong> fournissent le bois, l'eau, la nourriture et le fer.",
            'Les <strong>tours</strong> sont votre première défense.',
            'Les <strong>huttes</strong> logent votre armée. Sans logement, pas de soldats.',
            'Plus tard, les <strong>carrières</strong> apportent la pierre et le marbre, et la <strong>caserne</strong> débloque de nouvelles unités à chaque mise à jour.',
          ],
        },
        {
          heading: 'Suivez les quêtes de niveau',
          paragraphs: [
            'Ouvrez la page Quêtes dès le premier jour. Les quêtes de niveau vous indiquent quoi construire ou recruter, expliquent pourquoi, et vous préviennent quand vous pouvez passer au niveau suivant. Comme le dit le jeu, progresser dans les niveaux vous donne accès à de nouvelles unités, de nouveaux bâtiments et de nouveaux pouvoirs.',
            "Au début, les quêtes vous prêtent même des Spartiates pour livrer un premier combat contre la ville perse d'Hagmatana. C'est une bonne façon de voir comment se déroule une attaque avant de risquer vos propres hommes.",
          ],
        },
        {
          heading: 'Quête du jour et coffre des quêtes',
          paragraphs: [
            'En plus des quêtes de niveau, vous obtenez une nouvelle quête toutes les heures et vous pouvez en garder 10 au maximum. Elles demandent des choses simples : construire des bâtiments, engager des unités, remporter des victoires.',
            "Validez au moins une quête par jour. Au bout de 7 jours, vous pouvez ouvrir un coffre. Il contient entre autres 10 attaques bonus et 6 heures de retrait sans taxe dans votre trésor. C'est la meilleure raison de vous connecter chaque jour pendant votre première semaine.",
            'Vos connexions vous rapportent aussi des <strong>Bonus divins</strong>, des avantages temporaires à valider depuis la page Cité.',
          ],
        },
        {
          heading: "Mettez vos drachmes à l'abri dans le trésor",
          paragraphs: [
            `Les drachmes laissées dans votre cité peuvent être pillées quand vous perdez un combat. Le <a href="/discoverthegame/treasure">trésor</a> les met à l'abri. L'une des premières quêtes vous demande d'y déposer 20 000 drachmes : gardez cette habitude.`,
            "Il y a des contraintes. Jusqu'au niveau 5, le trésor est limité. À partir du niveau 6, il n'y a plus de limite, mais vous payez une taxe pour récupérer vos drachmes. Déposez donc ce que vous ne comptez pas dépenser tout de suite.",
          ],
        },
        {
          heading:
            'Qui peut vous attaquer ? Les règles du terrain et des niveaux',
          paragraphs: [
            "Les nouvelles cités sont protégées pendant 5 jours : personne ne peut vous attaquer, et la date de fin est affichée sur la page Cité. La protection s'arrête aussitôt si vous attaquez un autre joueur : réglez donc votre défense avant de partir en guerre. Ensuite, ce qui vous protège, ce sont les règles d'attaque, et mieux vaut les comprendre tôt. L'aide de la page Attaques donne ces règles pour les attaques classiques :",
          ],
          items: [
            'Vous ne pouvez attaquer que les joueurs qui ont entre 50 % et 200 % de votre <strong>terrain</strong>. La même règle vaut pour ceux qui vous regardent.',
            'Vous ne pouvez attaquer que les cités qui ont au maximum 5 niveaux de différence avec vous, sauf si les deux joueurs ont un très grand terrain.',
            "Vous ne pouvez pas attaquer le même joueur plus de deux jours d'affilée (anti-bashing).",
            "Vous ne pouvez pas attaquer un membre de votre alliance, ni un joueur dont l'alliance a un pacte avec la vôtre.",
          ],
        },
        {
          heading: 'Recruter votre première armée',
          paragraphs: [
            `Dès que vous avez des huttes, engagez vos premiers hommes. Les quêtes en demandent 50 pour commencer, puis des espions, et plus tard une caserne pour entraîner des unités plus fortes. Les pages <a href="/discoverthegame/recruitment">Recrutement</a> et <a href="/discoverthegame/army">Armée</a> montrent à quoi cela ressemble, et le <a href="/guides/unites-armee-grecque">guide des unités</a> vous dit laquelle est efficace contre laquelle.`,
            "Deux choses empêchent des unités de se battre : le manque de logements et le manque de ressources consommées. Quand vous préparez une attaque, ces unités apparaissent en rouge. Vérifiez vos huttes et vos stocks avant d'accuser votre stratégie.",
            "Servez-vous de vos espions. Le jeu le conseille clairement : espionnez les autres cités pour trouver les plus faibles avant d'attaquer.",
          ],
        },
        {
          heading: "Ordre d'attaque et de défense",
          paragraphs: [
            `Pour une <a href="/discoverthegame/attack">attaque</a>, vous choisissez les unités qui partent au combat et l'ordre dans lequel elles entrent dans la cité ennemie. Il faut des unités dans vos vagues offensives pour lancer quoi que ce soit.`,
            `La <a href="/discoverthegame/defense">défense</a> fonctionne de la même façon : vous choisissez les unités qui défendent votre cité et l'ordre dans lequel elles vont au combat. Réglez-la dès que vous avez des troupes, car c'est elle qui répond à votre place quand vous êtes déconnecté.`,
            'La différence entre la force offensive et la force défensive sert à calculer la destruction des bâtiments et le pillage des ressources. Une défense plus solide limite donc les pertes, même en cas de défaite.',
          ],
        },
        {
          heading: 'Choisir vos dieux grecs : 4 temples sur 11',
          paragraphs: [
            `Il existe 11 <a href="/discoverthegame/temples">temples</a> et vous ne pouvez en construire que 4. Quatre fois durant votre progression, aux niveaux 2, 6, 8 et 10, vous en choisissez un nouveau, et la liste des dieux grecs est différente à chaque fois. Par exemple, le deuxième choix, au niveau 6, se fait entre Athéna et Arès, et le troisième, au niveau 8, entre Artémis, Dionysos et Héphaïstos.`,
            `Chaque temple donne un avantage qui lui est unique : vos quatre choix définissent votre cité. À partir du niveau 10, vous pouvez changer un temple grâce aux faveurs, mais le jeu prévient que cela coûte très cher. Lisez notre <a href="/guides/dieux-grecs-temples">guide des dieux grecs et des temples</a> avant de vous décider.`,
          ],
        },
        {
          heading: "Acheter et vendre à l'agora",
          paragraphs: [
            `L'agora est le marché entre joueurs. Vous y <a href="/discoverthegame/trade">achetez les ressources</a> qui manquent à votre cité ou à votre armée, et vous y <a href="/discoverthegame/sell">vendez</a> celles que vous produisez ou pillez. Les quêtes le disent elles-mêmes : si vous manquez de ressources, allez faire un tour sur l'Agora.`,
            "Les ressources se vendent par lots, et un lot reste 7 jours dans l'agora. Vendre vos surplus est un moyen simple de gagner des drachmes au début.",
          ],
        },
        {
          heading: 'Rejoindre une alliance',
          paragraphs: [
            "Vous pouvez rejoindre une alliance à partir du niveau 1. Les membres ne peuvent pas s'attaquer entre eux, les pactes étendent cette sécurité aux alliances amies, et les joueurs expérimentés sont souvent la source de conseils la plus rapide.",
            "Vous pouvez aussi choisir un <strong>parrain</strong> jusqu'au niveau 4. Il doit être au minimum niveau 5, peut vous envoyer des drachmes, et vous recevez tous les deux un bonus quand vous passez les niveaux.",
          ],
        },
        {
          heading: 'Vous vous absentez ? Mettez votre compte en pause',
          paragraphs: [
            "Si vous ne pouvez pas jouer pendant un moment, mettez votre compte en pause depuis le menu Options. En pause, vous êtes inattaquable, mais vos ressources et celles de votre alliance n'augmentent pas.",
            "Une pause dure entre 4 et 100 jours. Vous devez attendre au moins 11 heures après votre dernière attaque pour vous mettre en pause, et le chef d'une alliance ne peut pas le faire.",
          ],
        },
        {
          heading:
            'Ellàs War est-il vraiment gratuit ? Les faveurs, en toute franchise',
          paragraphs: [
            "Ellàs War est gratuit, sans abonnement, et son équipe est bénévole. Les serveurs et les noms de domaine sont financés par les <strong>faveurs</strong>, qui s'achètent avec de l'argent réel via PayPal. Les faveurs donnent des bonus dans le jeu : par exemple lancer plus d'attaques, sortir de pause plus tôt ou changer de nom après le niveau 0.",
            `Rien ne vous oblige à en acheter. Les faveurs peuvent être échangées entre joueurs, et vous pouvez aussi en obtenir grâce au parrainage ou aux jeux organisés sur la page Facebook. La <a href="/free-game">page sur le financement du jeu</a> détaille le système. Le site web et les applications sont open source ; le serveur du jeu ne l'est pas.`,
          ],
        },
        {
          heading: "Où trouver de l'aide",
          paragraphs: [
            `Vous êtes bloqué ? La <a href="/help">page d'aide</a> permet de contacter directement le staff. La <a href="/community">page Communauté</a> mène au serveur Discord et à la page Facebook, où les joueurs répondent aux questions.`,
            `Pour une vue plus large, lisez notre présentation de ce <a href="/guides/jeu-strategie-grece-antique">jeu de stratégie en Grèce antique</a>, les pages <a href="/discoverthegame">Découvrir le jeu</a> et la <a href="/strategy-game">présentation de la stratégie</a>, ou parcourez les autres <a href="/guides">guides</a>.`,
          ],
        },
        {
          heading: 'Prêt à fonder votre cité ?',
          paragraphs: [
            `Construisez des ateliers monétaires, suivez les quêtes de niveau, remplissez votre trésor, validez une quête par jour et réglez votre défense avant de vous déconnecter : voilà une bonne première semaine. <a href="/register">Créez votre compte gratuit</a> et commencez à bâtir.`,
          ],
        },
      ],
      summary:
        'Un guide pratique pour votre première semaine sur Ellàs War, jeu de stratégie gratuit sur navigateur : cité, ressources, trésor, quêtes, temples, première armée, agora, alliance et pause.',
    },
  },
};
