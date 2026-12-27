import { Guide } from '../guide.model';

export const greekGodsTemplesGuide: Guide = {
  id: 'greek-gods-temples',
  published: '2026-12-23',
  updated: '2026-12-27',
  screenshot: 'temples',
  content: {
    en: {
      slug: 'greek-gods-temples',
      title: 'Greek gods and temples in Ellas War: the 11 temples guide',
      description:
        'Looking for a Greek gods game? In Ellas War, 11 gods offer a temple and your city builds 4: bonuses, units, divine powers and how to choose yours.',
      heading: 'Greek gods and temples in Ellas War',
      summary:
        'Eleven Greek gods, four temples per city. Who each god is in Greek mythology, what their temple brings in the game and how to choose yours.',
      intro: [
        'Ellas War is a free <a href="/guides/ancient-greece-strategy-game">strategy game set in Ancient Greece</a>, and it is very much a Greek gods game: the gods are not decoration. Eleven of them can have a temple in your city, and each temple gives an advantage no other one offers: a production bonus, a unit you cannot recruit otherwise, or a divine power to unleash on a rival.',
        'The catch is that you can only build <strong>four temples out of eleven</strong>. This guide introduces each god, first as the Greeks knew them, then as you will meet them in the game, so that you can choose the four that fit <a href="/strategy-game">your strategy</a>.',
      ],
      sections: [
        {
          heading: 'How do temples work in Ellas War?',
          paragraphs: [
            'Four times during your progression you are offered a new temple, and the list of gods is different each time. The first choice comes at level 2, the second at level 6, the third at level 8 and the last at level 10. At each step you pick one god among those on offer and leave the others behind.',
            'Some temples also hold divine powers that only wake up once your city has its four temples. To use a power, you visit the temple concerned. The <a href="/discoverthegame/temples">temples page</a> shows what the screen looks like.',
          ],
          facts: [
            {
              label: 'First temple (level 2)',
              value: 'Hermes, Apollo or Demeter',
            },
            { label: 'Second temple (level 6)', value: 'Ares or Athena' },
            {
              label: 'Third temple (level 8)',
              value: 'Artemis, Dionysus or Hephaestus',
            },
            {
              label: 'Fourth temple (level 10)',
              value: 'Zeus, Hades or Poseidon',
            },
          ],
        },
        {
          heading: 'Can you change a temple?',
          paragraphs: [
            'A choice is not quite final. From level 10 you can replace a temple through the <a href="/free-game">favors system</a>, but the game warns you that it is expensive, and you have to wait 60 days before changing a temple of the same tier again. Better to choose well the first time.',
          ],
        },
        {
          heading: 'Hermes, god of merchants and travellers',
          paragraphs: [
            'Son of Zeus and the nymph Maia, Hermes stole Apollo’s cattle on the very day he was born, then charmed his way out of trouble by inventing the lyre. Messenger of the gods with winged sandals, he protects travellers, merchants and thieves alike.',
            'His temple is the trader’s choice. In the Agora, when you take back the batches you put up for sale, you recover 97.5% of them instead of 80%. Your treasure benefits too: until level 6 it can store 50% more drachmas, and from level 6 its fees are reduced by 20%.',
          ],
        },
        {
          heading: 'Apollo, the oracle’s voice',
          paragraphs: [
            'God of light, music and archery, Apollo spoke to mortals through the Pythia, his priestess at Delphi. Kings and cities consulted the oracle before going to war or founding a colony.',
            'In Ellas War his temple plays the same role: its oracle lets you spy on your enemies, and that spying is free and safe. Apollo also makes your units 10% more efficient when they attack sanctuaries, the places guarded by creatures of myth.',
          ],
        },
        {
          heading: 'Demeter, goddess of the harvest',
          paragraphs: [
            'Demeter makes the wheat grow. When Hades carried off her daughter Persephone, her grief left the earth barren until a compromise was found, and the Greeks explained the seasons that way.',
            'Her temple raises the base production of your farms and wine farms: +30% food and +30% grapes. She has a darker side as well. From her temple you obtain furies, which can destroy the farms and wine farms of an opponent along with their reserves of food and grapes.',
          ],
        },
        {
          heading: 'Ares, god of war',
          paragraphs: [
            'Ares embodies war at its most brutal, the din and the bloodshed. Not much loved by the other Olympians, he was honoured in Sparta, the most military city of Greece.',
            'Fittingly, his temple gives +15% offensive power to your army and lets you engage <strong>Spartans</strong>. With four temples you unlock the Revenge of Ares, which allows a second attack on the same enemy. It works even in wartime, although that second attack does not count toward the war score.',
          ],
        },
        {
          heading: 'Athena, the strategist',
          paragraphs: [
            'Born fully armed from the head of Zeus, Athena is the goddess of wisdom and of war fought with the mind. She gave Athens its olive tree and watched over heroes such as Odysseus.',
            'Her temple is the defender’s answer to Ares: +15% defensive power for your troops and defensive buildings, and 20% off both the cost and the consumption of your infantry. With four temples, the Protective goddess power temporarily raises the defense of the units in your city by 25%.',
          ],
        },
        {
          heading: 'Artemis, mistress of the wild',
          paragraphs: [
            'Twin sister of Apollo, Artemis roams forests and mountains with her bow. The Amazons, the warrior women of legend, were said to worship her.',
            'In the game she helps your loggers, with +30% base wood production, and lends you her ferocious <strong>Amazons</strong> for battle. With four temples come two powers: the Hunt of Artemis increases looting by 5 to 15% for 2 hours, and Forest Help covers your city with an immense forest so that it cannot be attacked for 30 minutes.',
          ],
        },
        {
          heading: 'Dionysus, god of wine',
          paragraphs: [
            'God of the vine, of feasting and of theatre, Dionysus travels with a noisy retinue of satyrs and maenads. Wherever he goes, order loosens a little.',
            'His temple improves your pressing workshops with +30% base wine production, wine your troops need to drink. The <strong>Centaurs</strong>, seeing that you have his support, join your army. With four temples, the Wine festival increases grape production by 60% for 6 hours, and the Wine appeal sends you 500 satyrs.',
          ],
        },
        {
          heading: 'Hephaestus, the divine blacksmith',
          paragraphs: [
            'Lame and thrown from Olympus, Hephaestus became the craftsman of the gods. In his forge, which the Greeks placed under volcanoes, he made the weapons of heroes and even living servants of metal.',
            'Those are the <strong>Automatons</strong> that defend the gates of your city in Ellas War. His temple also adds +30% to your base production of drachmas. With four temples, the Blacksmith power improves the defensive power of your Automatons by 200% for 2 hours, and the Volcano pours lava on an enemy, who cannot construct buildings for 30 minutes.',
          ],
        },
        {
          heading: 'Zeus, king of the gods',
          paragraphs: [
            'Master of the sky and ruler of Olympus, Zeus holds the thunderbolt. Legend says he turned a colony of ants into men to repopulate the island of Aegina: the Myrmidons, later led to Troy by Achilles.',
            'With his temple you can send the lightning of Zeus to destroy the buildings of your enemies, and engage <strong>Myrmidons</strong>. His powers are among the most spectacular: you can receive 1,000 units at random, cover an enemy city with heavy black clouds so that it can no longer engage units, or give your infantry 25% more attack power for 1 hour.',
          ],
        },
        {
          heading: 'Hades, lord of the underworld',
          paragraphs: [
            'Brother of Zeus, Hades reigns over the dead. The Greeks also called him Plouton, the wealthy one, because everything precious comes from under the ground. His helmet makes its wearer invisible.',
            'His temple feeds on that wealth: +30% base production of gold, iron, marble and stone. It unlocks the <strong>Tormented souls</strong>, and Hades returns 5 to 10% of your human and temple units killed in battle as souls. He can lend you his helmet of invisibility to visit other cities, grant you marble and stone, or launch an epidemic that immediately kills 5 to 15% of an enemy army.',
          ],
        },
        {
          heading: 'Poseidon, the earth-shaker',
          paragraphs: [
            'God of the sea, Poseidon also shakes the earth with his trident and is credited with creating the horse. He built the walls of Troy, and the Cyclops Polyphemus was his son.',
            'All of this is in his temple. Your cavalry costs 50% less, consumes 50% less and gains +15% defensive power, and your wells produce 30% more water. You can hire <strong>Cyclopes</strong> and build Poseidon’s wall, whose defense grows with your land. His powers rebuild that wall, strengthen it by 20% for 4 hours, call 200 Cyclopes to resist an invader, or shake the earth to block an enemy’s resource production for 2 hours.',
          ],
        },
        {
          heading: 'Which units do the Greek gods unlock?',
          paragraphs: [
            'Several gods let you engage units you cannot get any other way. Here they are at a glance; the <a href="/guides/greek-army-units">army units guide</a> compares their stats, and the <a href="/discoverthegame/recruitment">recruitment page</a> shows where you engage them.',
          ],
          facts: [
            { label: 'Demeter', value: 'Furies, sent against enemy farms' },
            { label: 'Ares', value: 'Spartans' },
            { label: 'Artemis', value: 'Amazons' },
            {
              label: 'Dionysus',
              value: 'Centaurs, and 500 satyrs with the Wine appeal',
            },
            { label: 'Hephaestus', value: 'Automatons' },
            { label: 'Zeus', value: 'Myrmidons' },
            { label: 'Hades', value: 'Tormented souls' },
            { label: 'Poseidon', value: 'Cyclopes' },
          ],
        },
        {
          heading: 'Which temples should you choose?',
          paragraphs: [
            'There is no best set of temples, only sets that suit a way of playing. A few questions help:',
          ],
          items: [
            '<strong>Do you trade or do you raid?</strong> Hermes rewards players who live in the Agora, Apollo those who want to know everything about a target, Demeter those who would rather starve it.',
            '<strong>Attack or defense?</strong> The second temple is the clearest choice of all: Ares for offensive power and Spartans, Athena for solid walls and cheaper infantry.',
            '<strong>Which resource do you lack?</strong> Artemis gives wood, Dionysus wine, Hephaestus drachmas, and each comes with its own unit.',
            '<strong>What does your army look like?</strong> Poseidon is made for cavalry, Zeus supports infantry and destroys buildings, Hades keeps your mines and quarries busy and brings your dead back to fight.',
            '<strong>Check the powers too.</strong> Several temples only show their full value once your four temples are built.',
          ],
        },
        {
          heading: 'Build your first temple',
          paragraphs: [
            'Your first temple arrives early, at level 2, so you will meet the gods quickly. If you are new, the <a href="/guides/beginners-guide">beginner’s guide</a> walks you through the first steps, and the <a href="/discoverthegame">Discover the game</a> pages show the rest of your city.',
            'Ellas War is a free browser strategy game, online since 2007, with no subscription. <a href="/register">Create your city</a> and decide which Greek gods will watch over it.',
          ],
        },
      ],
    },
    fr: {
      slug: 'dieux-grecs-temples',
      title: 'Les dieux grecs et leurs temples dans Ellàs War : le guide',
      description:
        'Vous cherchez un jeu sur les dieux grecs ? Dans Ellàs War, 11 dieux proposent un temple et votre cité en bâtit 4 : bonus, unités, pouvoirs divins.',
      heading: 'Les dieux grecs et leurs temples dans Ellàs War',
      summary:
        'Onze dieux grecs, quatre temples par cité. Qui est chaque dieu dans la mythologie grecque, ce que son temple apporte en jeu et comment faire votre choix.',
      intro: [
        'Ellàs War est un <a href="/guides/jeu-strategie-grece-antique">jeu de stratégie en Grèce antique</a>, gratuit, et c’est pleinement un jeu sur les dieux grecs : ils ne font pas partie du décor. Onze d’entre eux peuvent avoir un temple dans votre cité, et chaque temple donne un avantage qui lui est unique : un bonus de production, une unité impossible à engager autrement ou un pouvoir divin à lâcher sur un rival.',
        'Seulement voilà : vous ne pourrez construire que <strong>quatre temples sur onze</strong>. Ce guide présente chaque dieu, d’abord tel que les Grecs le racontaient, puis tel que vous le croiserez en jeu, pour vous aider à retenir les quatre qui servent <a href="/strategy-game">votre stratégie</a>.',
      ],
      sections: [
        {
          heading: 'Comment fonctionnent les temples dans Ellàs War ?',
          paragraphs: [
            'Quatre fois au cours de votre progression, le jeu vous propose un nouveau temple, et la liste des dieux change à chaque fois. Le premier choix arrive au niveau 2, le deuxième au niveau 6, le troisième au niveau 8 et le dernier au niveau 10. À chaque étape, vous retenez un dieu parmi ceux proposés et vous renoncez aux autres.',
            'Certains temples renferment aussi des pouvoirs divins qui ne s’éveillent qu’une fois vos quatre temples construits. Pour utiliser un pouvoir, il suffit de vous rendre dans le temple concerné. La <a href="/discoverthegame/temples">page des temples</a> vous montre l’écran en images.',
          ],
          facts: [
            {
              label: 'Premier temple (niveau 2)',
              value: 'Hermès, Apollon ou Déméter',
            },
            { label: 'Deuxième temple (niveau 6)', value: 'Arès ou Athéna' },
            {
              label: 'Troisième temple (niveau 8)',
              value: 'Artémis, Dionysos ou Héphaïstos',
            },
            {
              label: 'Quatrième temple (niveau 10)',
              value: 'Zeus, Hadès ou Poséidon',
            },
          ],
        },
        {
          heading: 'Peut-on changer de temple ?',
          paragraphs: [
            'Un choix n’est pas tout à fait définitif. À partir du niveau 10, vous pouvez remplacer un temple grâce au <a href="/free-game">système de faveurs</a>, mais le jeu vous prévient : cela coûte très cher, et il faut attendre 60 jours avant de modifier à nouveau un temple du même palier. Mieux vaut bien choisir du premier coup.',
          ],
        },
        {
          heading: 'Hermès, dieu des marchands et des voyageurs',
          paragraphs: [
            'Fils de Zeus et de la nymphe Maïa, Hermès vole les bœufs d’Apollon le jour même de sa naissance, puis se fait pardonner en inventant la lyre. Messager des dieux aux sandales ailées, il protège aussi bien les voyageurs et les marchands que les voleurs.',
            'Son temple est celui des commerçants. Dans l’agora, lorsque vous rachetez les lots que vous aviez mis en vente, vous en récupérez 97,5 % au lieu de 80 %. Votre trésor en profite également : jusqu’au niveau 6, il peut contenir 50 % de drachmes en plus, et à partir du niveau 6 ses taxes sont réduites de 20 %.',
          ],
        },
        {
          heading: 'Apollon, la voix de l’oracle',
          paragraphs: [
            'Dieu de la lumière, de la musique et du tir à l’arc, Apollon parlait aux mortels par la bouche de la Pythie, sa prêtresse de Delphes. Rois et cités consultaient l’oracle avant de partir en guerre ou de fonder une colonie.',
            'Dans Ellàs War, son temple tient le même rôle : son oracle vous permet d’espionner vos ennemis, gratuitement et sans risque. Apollon rend aussi vos unités 10 % plus efficaces lors des attaques de sanctuaires, ces lieux gardés par des créatures de la mythologie.',
          ],
        },
        {
          heading: 'Déméter, déesse des moissons',
          paragraphs: [
            'C’est Déméter qui fait pousser le blé. Quand Hadès enlève sa fille Perséphone, son chagrin rend la terre stérile jusqu’à ce qu’un compromis soit trouvé : les Grecs expliquaient ainsi le retour des saisons.',
            'Son temple augmente la production de base de vos fermes et de vos fermes vinicoles : +30 % de nourriture et +30 % de raisin. La déesse a aussi un visage plus sombre. Son temple vous fournit des furies, capables de détruire les fermes et les fermes vinicoles d’un adversaire ainsi que ses réserves de nourriture et de raisin.',
          ],
        },
        {
          heading: 'Arès, dieu de la guerre',
          paragraphs: [
            'Arès incarne la guerre dans ce qu’elle a de plus brutal, le fracas et le sang. Peu aimé des autres Olympiens, il était honoré à Sparte, la plus militaire des cités grecques.',
            'Logiquement, son temple apporte +15 % de puissance offensive à votre armée et vous permet d’engager des <strong>Spartiates</strong>. Avec quatre temples, vous débloquez la Vengeance d’Arès, qui autorise une seconde attaque contre le même ennemi. Elle fonctionne même en temps de guerre, mais cette seconde attaque ne compte pas dans le score de la guerre.',
          ],
        },
        {
          heading: 'Athéna, la stratège',
          paragraphs: [
            'Sortie tout armée du crâne de Zeus, Athéna est la déesse de la sagesse et de la guerre menée avec la tête. Elle a offert l’olivier à Athènes et veillé sur des héros comme Ulysse.',
            'Son temple est la réponse défensive à celui d’Arès : +15 % de puissance défensive pour vos troupes et vos bâtiments défensifs, et 20 % de réduction sur le coût d’enrôlement comme sur la consommation de votre infanterie. Avec quatre temples, le pouvoir Déesse protectrice augmente temporairement de 25 % la défense des unités présentes dans votre cité.',
          ],
        },
        {
          heading: 'Artémis, maîtresse des terres sauvages',
          paragraphs: [
            'Sœur jumelle d’Apollon, Artémis parcourt forêts et montagnes, l’arc à la main. Les Amazones, ces guerrières de légende, passaient pour lui vouer un culte.',
            'En jeu, elle arpente les bois et aide vos bûcherons, avec +30 % de production de base de bois, et vous prête ses féroces <strong>Amazones</strong> pour aller au combat. Avec quatre temples viennent deux pouvoirs : la Chasse d’Artémis augmente le pillage de 5 à 15 % pendant 2 heures, et l’Aide de la forêt recouvre votre cité d’une immense forêt qui la rend inattaquable pendant 30 minutes.',
          ],
        },
        {
          heading: 'Dionysos, dieu du vin',
          paragraphs: [
            'Dieu de la vigne, de la fête et du théâtre, Dionysos se déplace avec un cortège bruyant de satyres et de ménades. Partout où il passe, l’ordre établi se relâche un peu.',
            'Son temple améliore le rendement de vos ateliers de pressage, avec +30 % de production de base de vin, de quoi abreuver vos troupes. Les <strong>Centaures</strong>, voyant que vous avez son soutien, rejoignent votre armée. Avec quatre temples, la Fête du vin augmente la production de raisin de 60 % pendant 6 heures, et l’Appel du vin vous envoie 500 satyres.',
          ],
        },
        {
          heading: 'Héphaïstos, le forgeron des dieux',
          paragraphs: [
            'Boiteux, précipité du haut de l’Olympe, Héphaïstos est devenu l’artisan des dieux. Dans sa forge, que les Grecs situaient sous les volcans, il fabrique les armes des héros et jusqu’à des serviteurs de métal doués de vie.',
            'Ce sont ces <strong>Automates</strong> qui défendent les portes de votre cité dans Ellàs War. Son temple ajoute aussi +30 % à votre production de base de drachmes. Avec quatre temples, le pouvoir Forgeron améliore de 200 % la puissance défensive de vos Automates pendant 2 heures, et le Volcan déverse sa lave sur un ennemi, qui ne peut plus construire de bâtiments pendant 30 minutes.',
          ],
        },
        {
          heading: 'Zeus, roi des dieux',
          paragraphs: [
            'Maître du ciel et souverain de l’Olympe, Zeus tient la foudre. La légende veut qu’il ait changé une colonie de fourmis en hommes pour repeupler l’île d’Égine : ce sont les Myrmidons, qu’Achille mènera plus tard à Troie.',
            'Avec son temple, vous pouvez faire tomber la foudre de Zeus sur les bâtiments de vos ennemis et engager des <strong>Myrmidons</strong>. Ses pouvoirs comptent parmi les plus spectaculaires : recevoir 1 000 unités au hasard, couvrir une cité ennemie de lourds nuages noirs qui l’empêchent d’engager des unités, ou donner à votre infanterie 25 % de puissance d’attaque en plus pendant 1 heure.',
          ],
        },
        {
          heading: 'Hadès, maître des Enfers',
          paragraphs: [
            'Frère de Zeus, Hadès règne sur les morts. Les Grecs l’appelaient aussi Ploutôn, « le riche », car tout ce qui est précieux vient du sous-sol. Son casque rend invisible celui qui le porte.',
            'Son temple puise dans ces richesses : +30 % de production de base d’or, de fer, de marbre et de pierre. Il débloque les <strong>Âmes tourmentées</strong>, et Hadès renvoie 5 à 10 % de vos unités humaines ou de temples mortes au combat sous forme d’âmes. Il peut encore vous prêter son casque d’invisibilité pour visiter d’autres cités, vous accorder du marbre et de la pierre, ou lancer une épidémie qui tue sur-le-champ 5 à 15 % d’une armée ennemie.',
          ],
        },
        {
          heading: 'Poséidon, l’ébranleur du sol',
          paragraphs: [
            'Dieu de la mer, Poséidon fait aussi trembler la terre d’un coup de trident, et on lui attribue la création du cheval. Il a bâti les murailles de Troie, et le Cyclope Polyphème était son fils.',
            'Tout cela se retrouve dans son temple. Votre cavalerie coûte 50 % moins cher, consomme 50 % de ressources en moins et gagne +15 % de puissance défensive, tandis que vos puits produisent 30 % d’eau en plus. Vous pouvez engager des <strong>Cyclopes</strong> et construire le mur de Poséidon, dont la défense augmente avec votre terrain. Ses pouvoirs rebâtissent ce mur, le renforcent de 20 % pendant 4 heures, appellent 200 Cyclopes pour résister à l’envahisseur ou font trembler la terre pour bloquer pendant 2 heures la production de ressources d’un ennemi.',
          ],
        },
        {
          heading: 'Quelles unités les dieux grecs débloquent-ils ?',
          paragraphs: [
            'Plusieurs dieux vous permettent d’engager des unités impossibles à obtenir autrement. Les voici d’un coup d’œil ; la <a href="/discoverthegame/recruitment">page Recrutement</a> montre où les engager.',
          ],
          facts: [
            {
              label: 'Déméter',
              value: 'Furies, lancées contre les fermes ennemies',
            },
            { label: 'Arès', value: 'Spartiates' },
            { label: 'Artémis', value: 'Amazones' },
            {
              label: 'Dionysos',
              value: 'Centaures, et 500 satyres avec l’Appel du vin',
            },
            { label: 'Héphaïstos', value: 'Automates' },
            { label: 'Zeus', value: 'Myrmidons' },
            { label: 'Hadès', value: 'Âmes tourmentées' },
            { label: 'Poséidon', value: 'Cyclopes' },
          ],
        },
        {
          heading: 'Quels temples choisir ?',
          paragraphs: [
            'Il n’existe pas de meilleure combinaison, seulement des combinaisons adaptées à une façon de jouer. Quelques questions pour vous décider :',
          ],
          items: [
            '<strong>Commerçant ou pillard ?</strong> Hermès récompense ceux qui vivent dans l’agora, Apollon ceux qui veulent tout savoir d’une cible, Déméter ceux qui préfèrent l’affamer.',
            '<strong>Attaque ou défense ?</strong> Le deuxième temple est le choix le plus net : Arès pour la puissance offensive et les Spartiates, Athéna pour une défense solide et une infanterie moins coûteuse.',
            '<strong>Quelle ressource vous manque ?</strong> Artémis donne du bois, Dionysos du vin, Héphaïstos des drachmes, et chacun vient avec sa propre unité.',
            '<strong>À quoi ressemble votre armée ?</strong> Poséidon est taillé pour la cavalerie, Zeus soutient l’infanterie et détruit les bâtiments, Hadès fait tourner mines et carrières et ramène vos morts au combat.',
            '<strong>Regardez aussi les pouvoirs.</strong> Plusieurs temples ne donnent leur pleine mesure qu’une fois vos quatre temples construits.',
          ],
        },
        {
          heading: 'Construisez votre premier temple',
          paragraphs: [
            'Le premier temple arrive tôt, dès le niveau 2 : vous ferez vite connaissance avec les dieux. Si vous débutez, le <a href="/guides/guide-du-debutant">guide du débutant</a> vous accompagne dans vos premiers pas, et les pages <a href="/discoverthegame">Découvrir le jeu</a> vous montrent le reste de votre cité.',
            'Ellàs War est un jeu de stratégie gratuit sur navigateur, en ligne depuis 2007 et sans abonnement. <a href="/register">Créez votre cité</a> et décidez quels dieux grecs veilleront sur elle.',
          ],
        },
      ],
    },
  },
};
