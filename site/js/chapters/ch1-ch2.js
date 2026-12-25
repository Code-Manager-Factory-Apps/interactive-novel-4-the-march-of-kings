(function () {
  'use strict';

  window.MarchOfKings.registerScenes({
    ch1_start: {
      id: 'ch1_start',
      chapter: 1,
      chapterTitle: 'Chapter I: The Cold Inheritance',
      title: 'Ashes on the Hearth',
      paragraphs: [
        'The wind off the Rimepass smells of wet iron and pine smoke. You rein in beneath the iron-studded gatehouse of Keep Dunhald, your cloak stiff with road-mud, and look up at the banner of the Thornmark snapping in the grey light. Three weeks ago your sister, Marchioness Brella, still held this ridge above Redwater Fork. Now her body lies under fresh flagstones in the chapel, and the leech who bled her has already ridden south before the first snows could trap him in the hills.',
        'Inside the Great Hall, the hearth barely pushes back the chill. Tapestries frayed at the hem stir in the draughts, and the long oak trestles stand scrubbed bare of everything save tallow-grease and old knife-scars. Captain Branwen stands by the dais with her hand on her sword-belt, grey-templed and watchful, her mail oiled despite the damp.',
        'Beside her hovers Steward Oswin, his fur-lined gown immaculate, a bundle of wax-sealed tallies tucked under one arm. "My lord," Oswin says, bowing just deep enough to hide his eyes. "The strongbox is lighter than the Crown believes, and the northern villages are already whispering that Dunhald has no master. Where will you set your hand first?"'
      ],
      choices: [
        {
          id: 'ch1_start_battlements',
          label: 'Walk the battlements with Captain Branwen before nightfall.',
          hint: 'Inspect the garrison and the northern approaches.',
          effects: { stats: { renown: 3, vassals: 2 } },
          next: 'ch1_battlements'
        },
        {
          id: 'ch1_start_counting',
          label: 'Shut yourself in the counting house with Steward Oswin.',
          hint: 'Examine Brella’s debts and the state of the treasury.',
          effects: { stats: { treasure: 3, patronage: 2 } },
          next: 'ch1_counting_house'
        }
      ]
    },

    ch1_battlements: {
      id: 'ch1_battlements',
      chapter: 1,
      chapterTitle: 'Chapter I: The Cold Inheritance',
      title: 'Frost on the Merlons',
      paragraphs: [
        'Branwen leads you up the worn spiral stair to the north curtain wall, where sleet patters against the slate roofs of the inner ward. From here the Thornmark drops away in dark ridges toward Redwater Fork, while far to the north-west the white notch of Rimepass gleams like a broken tooth against the clouds. High Prince Torven of the Pale Reach has been gathering sledges and spear-bands beyond that pass since the first frost, waiting for the mud roads to freeze hard enough for his heavy wagons.',
        'Along the parapet, Mason Tovin has marked every cracked merlon in red chalk. Mortar crumbles between your fingers when you test it, spilling pale grit onto your boots. "Brella meant to re-point the whole north face this autumn," Branwen says quietly, resting a gloved hand on the wet stone. "Then the fever took her, and half the day-labourers drifted back to their farms. The watch is thin, my lord, and their boots are splitting."',
        'She glances down at the bailey, where three watchmen huddle around a smoking brazier, blowing on raw knuckles. "Most of them are border-born and stubborn, but loyalty thins fast on an empty belly. Give them something to chew on besides cold porridge, and they will stand the wall twice as long."'
      ],
      choices: [
        {
          id: 'ch1_bat_rations',
          label: 'Order double rations and woollen cloaks issued to the garrison.',
          hint: 'Costs Treasure; raises Vassals and Renown.',
          effects: { stats: { treasure: -5, vassals: 6, renown: 3 } },
          next: 'ch1_herald'
        },
        {
          id: 'ch1_bat_charter',
          label: 'Invoke King Odran IV’s border charter to requisition royal timber.',
          hint: 'Requires Patronage 45+. Trades Patronage for Treasure and Renown.',
          require: { stat: 'patronage', min: 45 },
          effects: { stats: { patronage: -4, treasure: 4, renown: 5 } },
          next: 'ch1_herald'
        },
        {
          id: 'ch1_bat_wait',
          label: 'Tell Tovin to shore up only the gatehouse and hold the coin.',
          hint: 'Saves Treasure; disappoints the garrison.',
          effects: { stats: { treasure: 3, vassals: -2 } },
          next: 'ch1_herald'
        }
      ]
    },

    ch1_counting_house: {
      id: 'ch1_counting_house',
      chapter: 1,
      chapterTitle: 'Chapter I: The Cold Inheritance',
      title: 'The Ink-Stained Ledger',
      paragraphs: [
        'The counting house smells of tallow, old iron, and damp parchment. Oswin lights a second rush-lamp and spreads three thick ledgers across the oak table, his long fingers gliding over columns of silver marks, salt-dues, and unpaid scutage. Brella spent heavily on scouts along the Rimepass, he explains in a level tone, and left small debts scattered across half a dozen Thornmark merchants who now press for coin before the roads close.',
        '"There is an easier remedy," Oswin murmurs, sliding a separate sheet beneath your lamp. "Northern factors from the river towns will buy the winter wool-toll in advance. Ready silver, no haggling with stubborn barons, and no need to trouble Valenhold with our arithmetic." His voice is silk, yet you notice the ink on his cuff is fresher than the dates in Brella’s book, and the margins bear neat little crosses written in a hand not quite like his own.',
        'Before you can press him on the figures, a horn blows from the gatehouse—a single sharp note announcing a rider approaching up the steep switchback with royal colours.'
      ],
      choices: [
        {
          id: 'ch1_count_audit',
          label: 'Reject the factors and audit every tally stick yourself.',
          hint: 'Gains Treasure and Renown; cools Oswin’s friends at court.',
          effects: { stats: { treasure: 6, patronage: -2, renown: 3 } },
          next: 'ch1_herald'
        },
        {
          id: 'ch1_count_debts',
          label: 'Pay off Brella’s merchant debts quietly from the strongbox.',
          hint: 'Requires Treasure 55+. Costs Treasure; builds Vassals and Patronage.',
          require: { stat: 'treasure', min: 55 },
          effects: { stats: { treasure: -7, vassals: 5, patronage: 4 } },
          next: 'ch1_herald'
        },
        {
          id: 'ch1_count_arrear',
          label: 'Authorize Oswin to collect overdue taxes by whatever means work.',
          hint: 'Fills the strongbox quickly at the cost of local goodwill.',
          effects: { stats: { treasure: 8, vassals: -7 } },
          next: 'ch1_herald'
        }
      ]
    },

    ch1_herald: {
      id: 'ch1_herald',
      chapter: 1,
      chapterTitle: 'Chapter I: The Cold Inheritance',
      title: 'The Red Seal of Valenhold',
      paragraphs: [
        'Herald Ser Edric dismounts in a spray of sleet, his ash-grey tabard embroidered with the crowned cinder of King Odran IV. Two outriders in oiled mail flank him at the hall steps, their horses steaming in the courtyard chill. Edric accepts watered wine in the Great Hall without taking off his gloves, warms his knuckles briefly by the embers, and then breaks the heavy red seal on a rolled parchment.',
        '"The Ash Throne confirms your succession to Keep Dunhald and the Thornmark," Edric reads aloud, his voice carrying clearly to every rafter-beam and watching servant. "Provided the customary inheritance relief is rendered to Valenhold before the midwinter thaw, and your spears stand ready at the King’s call should war break in the north or south."',
        'When the servants step back into the screens, Edric lowers his voice to a dry murmur. "Valenhold has its own troubles along the southern marches, and the treasury clerks are sharp-teethed this season. Pay the relief cleanly, and the King’s councillors will remember your name when reliefs and marriage writs are drawn. Plead poverty, and you are just another frontier petitioner shouting into the wind."'
      ],
      choices: [
        {
          id: 'ch1_herald_pay',
          label: 'Count out the full inheritance relief in silver.',
          hint: 'Heavy cost to Treasure; strong gain to Patronage.',
          effects: { stats: { treasure: -10, patronage: 10, renown: 2 } },
          next: 'ch2_start'
        },
        {
          id: 'ch1_herald_haggle',
          label: 'Haggle with Edric, citing Brella’s funeral and the Pale Reach threat.',
          hint: 'Modest cost to Treasure and Renown; modest Patronage.',
          effects: { stats: { treasure: -4, patronage: 3, renown: -3 } },
          next: 'ch2_start'
        },
        {
          id: 'ch1_herald_refuse',
          label: 'Refuse the silver and remind Edric that Dunhald bleeds for Valenhold.',
          hint: 'Angers the Ash Throne; wins Renown and Vassals.',
          effects: { stats: { patronage: -8, renown: 8, vassals: 5 } },
          next: 'ch2_start'
        }
      ]
    },

    ch2_start: {
      id: 'ch2_start',
      chapter: 2,
      chapterTitle: "Chapter II: The Steward's Ledger",
      title: 'Two Banners in the Yard',
      paragraphs: [
        'By the second week of your rule, word has reached the outer valleys that Keep Dunhald has a living lord again—and that the Ash Throne has not yet sent a single royal lance to stiffen the border. Before noon, two riders’ companies clatter across the drawbridge, their cloaks crusted with rime and their horses lathered from the steep climb.',
        'Baron Halric of Greymoor comes first through the archway—broad-shouldered, grey-bearded, wearing ring-mail scarred from a dozen border skirmishes beside Brella. Close behind rides Castellan Yvette of Redford, trim in dark wool and wolfskin, her outriders bearing the crossed-bridge badge of Redwater Fork and keeping their hands close to their crossbow cases.',
        'Steward Oswin leans near your chair as the yard fills with stamping hooves and shouted orders. "Halric will beg for coin he means to spend on sour ale," he whispers, "and Yvette spies for whichever side pays best. Keep them waiting an hour, my lord, and remind them who holds the keep."'
      ],
      choices: [
        {
          id: 'ch2_start_halric',
          label: 'Meet Baron Halric first in the armoury.',
          hint: 'Show respect to Brella’s old comrade-in-arms.',
          effects: { stats: { vassals: 2 } },
          next: 'ch2_halric'
        },
        {
          id: 'ch2_start_both',
          label: 'Receive both bannermen together in the Great Hall.',
          hint: 'Project authority; avoid playing favourites.',
          effects: { stats: { renown: 4 } },
          next: 'ch2_halric'
        }
      ]
    },

    ch2_halric: {
      id: 'ch2_halric',
      chapter: 2,
      chapterTitle: "Chapter II: The Steward's Ledger",
      title: 'The Greymoor Grievances',
      paragraphs: [
        'Halric does not waste breath on courtly bows. He drops a notched Pale Reach spearhead onto the oak table, where its rusted barbs score the wood. "My shepherds pulled this out of a burned fold three miles south of the pass," he says, his voice thick with anger. "Torven’s outriders are probing every track across the moor, testing where the watch is thin and which steads have no stone towers."',
        '"Brella promised me silver for twenty mounted scouts before the snows," Halric continues, setting his knuckles flat on the table. "Greymoor’s fields cannot feed extra horses without help from Dunhald, and my neighbours to the east are already driving their herds south. If my folk must fight in rags, they will remember who left them bare."'
      ],
      choices: [
        {
          id: 'ch2_halric_silver',
          label: 'Grant Halric silver from the strongbox to raise his outriders.',
          hint: 'Costs Treasure; secures Halric’s loyalty.',
          effects: { stats: { treasure: -8, vassals: 8, renown: 2 }, flags: { vassal_halric: true } },
          next: 'ch2_yvette'
        },
        {
          id: 'ch2_halric_pasture',
          label: 'Confirm his ancestral claim to the contested border pastures.',
          hint: 'Costs Patronage; secures Halric’s loyalty without silver.',
          effects: { stats: { patronage: -5, vassals: 6 }, flags: { vassal_halric: true } },
          next: 'ch2_yvette'
        },
        {
          id: 'ch2_halric_oath',
          label: 'Invoke his oath to Brella and ask him to hold Greymoor on honour.',
          hint: 'Requires Vassals 55+. Secures Halric’s loyalty through standing.',
          require: { stat: 'vassals', min: 55 },
          effects: { stats: { renown: 5, vassals: 2 }, flags: { vassal_halric: true } },
          next: 'ch2_yvette'
        },
        {
          id: 'ch2_halric_refuse',
          label: 'Tell Halric the strongbox is dry; Greymoor must guard its own.',
          hint: 'Preserves Treasure; loses Halric’s support.',
          effects: { stats: { treasure: 2, vassals: -8, renown: -3 }, flags: { vassal_halric: false } },
          next: 'ch2_yvette'
        }
      ]
    },

    ch2_yvette: {
      id: 'ch2_yvette',
      chapter: 2,
      chapterTitle: "Chapter II: The Steward's Ledger",
      title: 'The Redford Tolls',
      paragraphs: [
        {
          text: 'Halric takes his leave with a firm clasp of your forearm, promising that Greymoor’s spears will answer when the horns blow across the valley.',
          when: { flag: 'vassal_halric', eq: true }
        },
        {
          text: 'Halric stalks out without looking back, his boots ringing hard on the flagstones as he mutters to his sergeant.',
          when: { flag: 'vassal_halric', eq: false }
        },
        'Castellan Yvette enters alone, shutting the solar door behind her with quiet precision. She lays a folded charcoal sketch of Rimepass beside your inkpot, weighted down with a silver river-penny. "High Prince Torven is not merely raiding sheepfolds," she says evenly. "My watchers at the ford saw timber sledges hauled up the northern scree—enough seasoned pine for mantlets and battering rams."',
        '"Redford holds the only stone bridge across Redwater Fork," Yvette adds, her dark eyes steady on yours. "Keep my riders paid, or confirm my right to levy wartime river tolls, and every barge or scout crossing that water answers to you. Otherwise, I must pull my men back behind my own walls and leave the crossing to chance."'
      ],
      choices: [
        {
          id: 'ch2_yvette_retainer',
          label: 'Pay Yvette’s retainer in gold and bind her scouts to Dunhald.',
          hint: 'Costs Treasure; secures Yvette’s loyalty.',
          effects: { stats: { treasure: -8, vassals: 7, patronage: 3 }, flags: { vassal_yvette: true } },
          next: 'ch2_walls'
        },
        {
          id: 'ch2_yvette_tolls',
          label: 'Confirm her wartime river tolls at Redwater Fork.',
          hint: 'Costs Patronage; secures Yvette’s loyalty and a share of dues.',
          effects: { stats: { patronage: -6, vassals: 6, treasure: 3 }, flags: { vassal_yvette: true } },
          next: 'ch2_walls'
        },
        {
          id: 'ch2_yvette_council',
          label: 'Offer Yvette a seat on your war council in place of coin.',
          hint: 'Requires Renown 45+. Secures Yvette’s loyalty.',
          require: { stat: 'renown', min: 45 },
          effects: { stats: { renown: 4, vassals: 5 }, flags: { vassal_yvette: true } },
          next: 'ch2_walls'
        },
        {
          id: 'ch2_yvette_strip',
          label: 'Refuse both coin and tolls; demand her levies under feudal duty.',
          hint: 'Pleases Valenhold’s taxmen; alienates Yvette.',
          effects: { stats: { patronage: 4, vassals: -9 }, flags: { vassal_yvette: false } },
          next: 'ch2_walls'
        }
      ]
    },

    ch2_walls: {
      id: 'ch2_walls',
      chapter: 2,
      chapterTitle: "Chapter II: The Steward's Ledger",
      title: 'Mortar Before Frost',
      paragraphs: [
        'With the bannermen departed, the true arithmetic of Keep Dunhald settles onto your shoulders like wet iron. Mason Tovin meets you in the outer ward, tapping the north curtain wall with an iron maul until flakes of grey lime drift down into the weeds. Where autumn rain has seeped behind the facing stones, night frost has already begun to prise the ashlar apart.',
        '"Give me quarrymen, lime-burners, and a fortnight before the hard freeze," Tovin says, squinting up at the sagging postern arch, "and I will make this wall fit to turn a ram. Give me half that, and I can at least brace the worst breaches with oak hoarding and rammed earth."',
        'Steward Oswin clears his throat behind you, rubbing his chilled palms together. "A wise lord keeps silver in reserve, my lord. Stone walls do not buy allies at court, and Valenhold looks kindly on a full purse."'
      ],
      choices: [
        {
          id: 'ch2_walls_fortify',
          label: 'Fund the full stone rebuild of the north curtain wall.',
          hint: 'Major Treasure cost; fortifies Keep Dunhald’s walls.',
          effects: { stats: { treasure: -12, renown: 5, vassals: 3 }, flags: { keep_walls: 'fortified' } },
          next: 'ch2_granary'
        },
        {
          id: 'ch2_walls_patch',
          label: 'Pay for timber hoarding and earthworks on the worst breaches.',
          hint: 'Moderate Treasure cost; patches the walls.',
          effects: { stats: { treasure: -5, renown: 1 }, flags: { keep_walls: 'patched' } },
          next: 'ch2_granary'
        },
        {
          id: 'ch2_walls_leave',
          label: 'Leave the walls untouched and keep your silver.',
          hint: 'Saves Treasure; leaves the walls crumbling.',
          effects: { stats: { treasure: 2, vassals: -4 }, flags: { keep_walls: 'crumbling' } },
          next: 'ch2_granary'
        }
      ]
    },

    ch2_granary: {
      id: 'ch2_granary',
      chapter: 2,
      chapterTitle: "Chapter II: The Steward's Ledger",
      title: 'The Winter Bins',
      paragraphs: [
        'Captain Branwen carries a horn lantern down into the vaulted cellars beneath the keep, where the air tastes of salt and damp straw. Half the salt-pork casks stand with their staves loose, and the rye bins have sunk well below the winter tide-mark. If Torven marches down from Rimepass and bottles you inside Dunhald, hunger will cut deeper than northern steel.',
        'At the river landing below Redford, grain barges from the southern shires are unloading their final cargoes before ice locks the fork. Their factors know winter is coming—and their prices reflect every league of frozen river. Alternatively, you could levy a grain tithe from your own villages, though the Thornmark peasantry are already scraping their seed-corn.',
        'As you climb back toward the courtyard, a horn sounds from the south road: new envoys are riding up from the lowland houses, bearing marriage proposals, gilded promises, and eyes sharp enough to count every barrel in your yard.'
      ],
      choices: [
        {
          id: 'ch2_granary_outbid',
          label: 'Outbid the northern factors for the entire Redwater barge convoy.',
          hint: 'Requires Treasure 60+. Fully stocks the granary and boosts standing.',
          require: { stat: 'treasure', min: 60 },
          effects: { stats: { treasure: -15, vassals: 8, renown: 4 }, flags: { keep_granary: 'stocked' } },
          next: 'ch3_start'
        },
        {
          id: 'ch2_granary_buy',
          label: 'Buy enough southern grain and salt-meat to fill the winter vaults.',
          hint: 'Heavy Treasure cost; stocks the granary.',
          effects: { stats: { treasure: -12, vassals: 5, patronage: 2 }, flags: { keep_granary: 'stocked' } },
          next: 'ch3_start'
        },
        {
          id: 'ch2_granary_tithe',
          label: 'Levy a modest oat and mutton tithe from the Thornmark.',
          hint: 'Low Treasure cost; adequate stores, but grates on your vassals.',
          effects: { stats: { treasure: -4, vassals: -4, renown: -2 }, flags: { keep_granary: 'adequate' } },
          next: 'ch3_start'
        },
        {
          id: 'ch2_granary_lean',
          label: 'Keep the granary lean and trust to winter hunting parties.',
          hint: 'Saves Treasure; leaves the keep poorly provisioned.',
          effects: { stats: { vassals: -3 }, flags: { keep_granary: 'lean' } },
          next: 'ch3_start'
        }
      ]
    }
  });
})();
