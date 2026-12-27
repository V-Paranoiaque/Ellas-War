import { Guide } from '../guide.model';

export const armyUnitsGuide: Guide = {
  id: 'army-units',
  published: '2026-12-27',
  updated: '2026-12-27',
  screenshot: 'recruitment',
  content: {
    en: {
      slug: 'greek-army-units',
      title: 'Greek army units in Ellas War: levels, stats and counters',
      description:
        'The units of Ellas War by level, with base attack and defense: hoplites, archers, cavalry, mythological creatures, and which unit beats which.',
      heading: 'Greek army units in Ellas War: levels, stats and counters',
      summary:
        'Hoplites, archers, cavalry and creatures of Greek mythology: when you unlock each unit, how strong it is and what it is good against.',
      intro: [
        'In Ellas War, a unit is <strong>50% stronger against certain types of units</strong>. A smaller army with the right units can therefore beat a bigger one. This guide lists the units of the game, the level at which you unlock them, and what each type beats.',
        'The attack and defense values below are base values. Your temples, your divine powers and the weather change them, so the army page of your own city always has the last word.',
      ],
      sections: [
        {
          heading: 'How do unit types work?',
          paragraphs: [
            'Each fighting unit answers three questions: is it human or mythological, on foot or mounted, and does it fight in melee or from a distance? That makes eight types. The bonus works in both directions: it counts when you attack and when you defend.',
            'The units of the gods count as mythological, even when they look human. Spartans and Myrmidons are therefore in the same group as Cyclopes, not in the same group as hoplites.',
          ],
        },
        {
          heading: 'Which unit beats which?',
          paragraphs: [
            'Here is what each type is good against. In the game, the same table opens from the help of the army page.',
          ],
          facts: [
            {
              label: 'Human infantry, melee',
              value: 'Good against human melee cavalry',
            },
            {
              label: 'Human cavalry, melee',
              value:
                'Good against human archers and slingers on foot, and against all mythological ranged units',
            },
            {
              label: 'Human infantry, ranged',
              value: 'Good against melee infantry, human or mythological',
            },
            {
              label: 'Human cavalry, ranged',
              value: 'Good against melee infantry, human or mythological',
            },
            {
              label: 'Mythological infantry, melee',
              value:
                'Good against human archers and slingers on foot, and against mounted mythological ranged units',
            },
            {
              label: 'Mythological cavalry, melee',
              value:
                'Good against human infantry, melee or ranged',
            },
            {
              label: 'Mythological infantry, ranged',
              value:
                'Good against human cavalry, melee or ranged, and against mythological melee cavalry',
            },
            {
              label: 'Mythological cavalry, ranged',
              value:
                'Good against melee infantry, human or mythological, and against mythological ranged infantry',
            },
          ],
        },
        {
          heading: 'Human units, level by level',
          paragraphs: [
            'These units form the core of your army. Hoplites were the heavy infantry of the Greek cities, and here they arrive late: you earn them at level 8, after the lighter troops.',
          ],
          facts: [
            {
              label: 'Level 1: Silverman',
              value: 'Melee infantry, attack 5, defense 3',
            },
            {
              label: 'Level 2: Peltast',
              value: 'Melee infantry, attack 11, defense 8',
            },
            {
              label: 'Level 3: Slinger',
              value: 'Ranged infantry, attack 10, defense 4',
            },
            {
              label: 'Level 4: Short bow archer',
              value: 'Ranged infantry, attack 7, defense 11',
            },
            {
              label: 'Level 5: Long bow archer',
              value: 'Ranged infantry, attack 14, defense 13',
            },
            {
              label: 'Level 6: Hippeis',
              value: 'Melee cavalry, attack 21, defense 15',
            },
            {
              label: 'Level 7: Mounted archer',
              value: 'Ranged cavalry, attack 28, defense 22',
            },
            {
              label: 'Level 8: Hoplite',
              value: 'Melee infantry, attack 36, defense 29',
            },
            {
              label: 'Level 9: Mounted hoplite',
              value: 'Melee cavalry, attack 48, defense 48',
            },
            {
              label: 'Level 10: Elite hoplite',
              value: 'Melee infantry, attack 58, defense 58',
            },
          ],
        },
        {
          heading: 'Why upgrade the barracks?',
          paragraphs: [
            'Reaching a level is not always enough. Peltasts and hoplites need a barracks, and most of the other human units need you to upgrade it. The upgrades become available at levels 3, 6 and 9.',
          ],
          items: [
            '<strong>First upgrade (level 3)</strong>: slingers, then short bow and long bow archers.',
            '<strong>Second upgrade (level 6)</strong>: hippeis, then mounted archers.',
            '<strong>Third upgrade (level 9)</strong>: mounted hoplites, then elite hoplites.',
          ],
        },
        {
          heading: 'Units of the Greek gods',
          paragraphs: [
            'Seven temples open the ranks of your army to units you cannot get otherwise, in limited numbers. As your city only holds four temples, you will never have them all. The <a href="/guides/greek-gods-temples">guide to the Greek gods and temples</a> helps you choose.',
          ],
          facts: [
            {
              label: 'Spartans (Ares)',
              value:
                'Melee infantry. Their attack and defense grow with the level of your city',
            },
            {
              label: 'Amazons (Artemis)',
              value: 'Ranged infantry, attack 18, defense 14',
            },
            {
              label: 'Centaurs (Dionysus)',
              value: 'Ranged cavalry, attack 25, defense 15',
            },
            {
              label: 'Automatons (Hephaestus)',
              value:
                'Melee infantry, attack 2, defense 18: keep them for your defense',
            },
            {
              label: 'Myrmidons (Zeus)',
              value: 'Melee infantry, attack 210, defense 150',
            },
            {
              label: 'Tormented souls (Hades)',
              value: 'Melee infantry, attack 24, defense 20',
            },
            {
              label: 'Cyclopes (Poseidon)',
              value: 'Melee infantry, attack 175, defense 240',
            },
          ],
        },
        {
          heading: 'Mythological creatures of level 10',
          paragraphs: [
            'At level 10, the altars unlock five divine units, one step after the other. They live in cursed caves, not in huts.',
          ],
          facts: [
            {
              label: 'Step 1: Harpy',
              value: 'Melee cavalry, attack 210, defense 150',
            },
            {
              label: 'Step 2: Griffin',
              value: 'Melee cavalry, attack 110, defense 285',
            },
            {
              label: 'Step 3: Hecatoncheir',
              value: 'Melee infantry, attack 310, defense 310',
            },
            {
              label: 'Step 4: Manticore',
              value: 'Ranged cavalry, attack 350, defense 360',
            },
            {
              label: 'Step 5: Lampad',
              value: 'Ranged infantry, attack 390, defense 250',
            },
          ],
        },
        {
          heading: 'How do you build a balanced army?',
          items: [
            '<strong>Mix the types.</strong> An army made of one type gives your enemy an easy answer. Melee infantry alone, for example, loses ground to all human archers.',
            '<strong>Spy first.</strong> Look at what the enemy city holds, then send the units that are good against it.',
            '<strong>Think about the order.</strong> You place your units in up to 9 waves for the <a href="/discoverthegame/attack">attack</a> and 9 for the <a href="/discoverthegame/defense">defense</a>.',
            '<strong>Separate the roles.</strong> Slingers attack better than they defend. Short bow archers, Automatons and griffins do the opposite.',
            '<strong>Match your temples.</strong> Athena takes 20% off the cost and the consumption of units on foot, Poseidon 50% off those of mounted units.',
            '<strong>Feed and house everyone.</strong> A unit without housing or supplies does not fight.',
          ],
        },
        {
          heading: 'Recruit your first units',
          paragraphs: [
            'New to the game? The <a href="/guides/beginners-guide">beginner’s guide</a> covers your first week, and the <a href="/discoverthegame/recruitment">recruitment page</a> shows where you engage your troops. Ellas War is a <a href="/guides/ancient-greece-strategy-game">free strategy game set in Ancient Greece</a>: <a href="/register">create your city</a> and raise your first army.',
          ],
        },
      ],
    },
    fr: {
      slug: 'unites-armee-grecque',
      title: 'Unités de l’armée grecque dans Ellàs War : stats et contres',
      description:
        'Les unités d’Ellàs War par niveau, avec attaque et défense de base : hoplites, archers, cavalerie, créatures mythologiques, et qui bat qui.',
      heading:
        'Les unités de l’armée grecque dans Ellàs War : niveaux, stats et contres',
      summary:
        'Hoplites, archers, cavalerie et créatures de la mythologie grecque : quand débloquer chaque unité, ce qu’elle vaut et contre quoi elle est efficace.',
      intro: [
        'Dans Ellàs War, une unité est <strong>50 % plus efficace contre certains types d’unités</strong>. Une petite armée bien composée peut donc en battre une plus grande. Ce guide passe en revue les unités du jeu, le niveau auquel vous les débloquez et ce que chaque type sait contrer.',
        'Les valeurs d’attaque et de défense ci-dessous sont des valeurs de base. Vos temples, vos pouvoirs divins et la météo les modifient : la page Armée de votre cité reste la référence.',
      ],
      sections: [
        {
          heading: 'Comment fonctionnent les types d’unités ?',
          paragraphs: [
            'Chaque unité combattante répond à trois questions : est-elle humaine ou mythologique, à pied ou montée, et se bat-elle au corps à corps ou à distance ? Cela donne huit types. Le bonus joue dans les deux sens : quand vous attaquez et quand vous défendez.',
            'Les unités des dieux comptent comme mythologiques, même quand elles ont l’air humaines. Spartiates et Myrmidons sont donc dans le même groupe que les Cyclopes, pas dans celui des hoplites.',
          ],
        },
        {
          heading: 'Quelle unité est efficace contre laquelle ?',
          paragraphs: [
            'Voici ce que chaque type sait contrer. En jeu, vous retrouvez ce tableau dans l’aide de la page Armée.',
          ],
          facts: [
            {
              label: 'Infanterie humaine au corps à corps',
              value: 'Efficace contre la cavalerie humaine au corps à corps',
            },
            {
              label: 'Cavalerie humaine au corps à corps',
              value:
                'Efficace contre les archers et frondeurs humains à pied, et contre toutes les unités mythologiques à distance',
            },
            {
              label: 'Infanterie humaine à distance',
              value:
                'Efficace contre l’infanterie au corps à corps, humaine ou mythologique',
            },
            {
              label: 'Cavalerie humaine à distance',
              value:
                'Efficace contre l’infanterie au corps à corps, humaine ou mythologique',
            },
            {
              label: 'Infanterie mythologique au corps à corps',
              value:
                'Efficace contre les archers et frondeurs humains à pied, et contre la cavalerie mythologique à distance',
            },
            {
              label: 'Cavalerie mythologique au corps à corps',
              value:
                'Efficace contre l’infanterie humaine, au corps à corps ou à distance',
            },
            {
              label: 'Infanterie mythologique à distance',
              value:
                'Efficace contre toute la cavalerie humaine, et contre la cavalerie mythologique au corps à corps',
            },
            {
              label: 'Cavalerie mythologique à distance',
              value:
                'Efficace contre l’infanterie au corps à corps, humaine ou mythologique, et contre l’infanterie mythologique à distance',
            },
          ],
        },
        {
          heading: 'Les unités humaines, niveau par niveau',
          paragraphs: [
            'Ces unités forment le cœur de votre armée. Les hoplites étaient l’infanterie lourde des cités grecques, et ils se méritent : vous les obtenez au niveau 8, après les troupes plus légères.',
          ],
          facts: [
            {
              label: 'Niveau 1 : Homme d’argent',
              value: 'Infanterie au corps à corps, attaque 5, défense 3',
            },
            {
              label: 'Niveau 2 : Peltaste',
              value: 'Infanterie au corps à corps, attaque 11, défense 8',
            },
            {
              label: 'Niveau 3 : Frondeur',
              value: 'Infanterie à distance, attaque 10, défense 4',
            },
            {
              label: 'Niveau 4 : Archer à arc court',
              value: 'Infanterie à distance, attaque 7, défense 11',
            },
            {
              label: 'Niveau 5 : Archer à arc long',
              value: 'Infanterie à distance, attaque 14, défense 13',
            },
            {
              label: 'Niveau 6 : Hippeis',
              value: 'Cavalerie au corps à corps, attaque 21, défense 15',
            },
            {
              label: 'Niveau 7 : Archer à cheval',
              value: 'Cavalerie à distance, attaque 28, défense 22',
            },
            {
              label: 'Niveau 8 : Hoplite',
              value: 'Infanterie au corps à corps, attaque 36, défense 29',
            },
            {
              label: 'Niveau 9 : Hoplite à cheval',
              value: 'Cavalerie au corps à corps, attaque 48, défense 48',
            },
            {
              label: 'Niveau 10 : Hoplite d’élite',
              value: 'Infanterie au corps à corps, attaque 58, défense 58',
            },
          ],
        },
        {
          heading: 'Pourquoi améliorer la caserne ?',
          paragraphs: [
            'Atteindre un niveau ne suffit pas toujours. Les peltastes et les hoplites demandent une caserne, et la plupart des autres unités humaines demandent de l’améliorer. Les améliorations arrivent aux niveaux 3, 6 et 9.',
          ],
          items: [
            '<strong>Première amélioration (niveau 3)</strong> : les frondeurs, puis les archers à arc court et à arc long.',
            '<strong>Deuxième amélioration (niveau 6)</strong> : les hippeis, puis les archers à cheval.',
            '<strong>Troisième amélioration (niveau 9)</strong> : les hoplites à cheval, puis les hoplites d’élite.',
          ],
        },
        {
          heading: 'Les unités des dieux grecs',
          paragraphs: [
            'Sept temples ouvrent votre armée à des unités impossibles à obtenir autrement, en nombre limité. Votre cité n’accueille que quatre temples : vous ne les aurez donc jamais toutes. Le <a href="/guides/dieux-grecs-temples">guide des dieux grecs et de leurs temples</a> vous aide à choisir.',
          ],
          facts: [
            {
              label: 'Spartiates (Arès)',
              value:
                'Infanterie au corps à corps. Leur attaque et leur défense augmentent avec le niveau de votre cité',
            },
            {
              label: 'Amazones (Artémis)',
              value: 'Infanterie à distance, attaque 18, défense 14',
            },
            {
              label: 'Centaures (Dionysos)',
              value: 'Cavalerie à distance, attaque 25, défense 15',
            },
            {
              label: 'Automates (Héphaïstos)',
              value:
                'Infanterie au corps à corps, attaque 2, défense 18 : gardez-les pour votre défense',
            },
            {
              label: 'Myrmidons (Zeus)',
              value: 'Infanterie au corps à corps, attaque 210, défense 150',
            },
            {
              label: 'Âmes tourmentées (Hadès)',
              value: 'Infanterie au corps à corps, attaque 24, défense 20',
            },
            {
              label: 'Cyclopes (Poséidon)',
              value: 'Infanterie au corps à corps, attaque 175, défense 240',
            },
          ],
        },
        {
          heading: 'Les créatures mythologiques du niveau 10',
          paragraphs: [
            'Au niveau 10, les autels débloquent cinq unités divines, palier après palier. Elles logent dans des grottes maudites, pas dans des huttes.',
          ],
          facts: [
            {
              label: 'Palier 1 : Harpie',
              value: 'Cavalerie au corps à corps, attaque 210, défense 150',
            },
            {
              label: 'Palier 2 : Griffon',
              value: 'Cavalerie au corps à corps, attaque 110, défense 285',
            },
            {
              label: 'Palier 3 : Hécatonchire',
              value: 'Infanterie au corps à corps, attaque 310, défense 310',
            },
            {
              label: 'Palier 4 : Manticore',
              value: 'Cavalerie à distance, attaque 350, défense 360',
            },
            {
              label: 'Palier 5 : Lampade',
              value: 'Infanterie à distance, attaque 390, défense 250',
            },
          ],
        },
        {
          heading: 'Comment composer une armée équilibrée ?',
          items: [
            '<strong>Mélangez les types.</strong> Une armée d’un seul type facilite la tâche de l’adversaire. L’infanterie au corps à corps seule, par exemple, souffre face à tous les archers humains.',
            '<strong>Espionnez d’abord.</strong> Regardez ce que contient la cité ennemie, puis envoyez les unités efficaces contre ses troupes.',
            '<strong>Soignez l’ordre.</strong> Vous placez vos unités dans 9 vagues au maximum pour l’<a href="/discoverthegame/attack">attaque</a> et 9 pour la <a href="/discoverthegame/defense">défense</a>.',
            '<strong>Répartissez les rôles.</strong> Les frondeurs attaquent mieux qu’ils ne défendent. C’est l’inverse pour les archers à arc court, les Automates et les griffons.',
            '<strong>Accordez l’armée à vos temples.</strong> Athéna réduit de 20 % le coût et la consommation des unités à pied, Poséidon de 50 % ceux des unités montées.',
            '<strong>Nourrissez et logez tout le monde.</strong> Une unité sans logement ou sans ressources ne se bat pas.',
          ],
        },
        {
          heading: 'Recrutez vos premières unités',
          paragraphs: [
            'Vous débutez ? Le <a href="/guides/guide-du-debutant">guide du débutant</a> couvre votre première semaine, et la <a href="/discoverthegame/recruitment">page de recrutement</a> montre où engager vos troupes. Ellàs War est un <a href="/guides/jeu-strategie-grece-antique">jeu de stratégie gratuit en Grèce antique</a> : <a href="/register">créez votre cité</a> et levez votre première armée.',
          ],
        },
      ],
    },
  },
};
