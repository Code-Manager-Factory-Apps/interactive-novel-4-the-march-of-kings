(function () {
  'use strict';

  window.MarchOfKings.registerScenes({
    ch5_start: {
      id: 'ch5_start',
      chapter: 5,
      chapterTitle: 'Chapter V: The Last Harvest',
      title: 'The Final Tithe',
      paragraphs: [
        'Sleet rattles against the leaded panes of the Great Hall, and the wind off Redwater Fork carries the sharp, unmistakable tang of woodsmoke from the northern ridges. Outriders from the watchtowers have already spotted pale banners moving along the upper ledges of Rimepass, where the scree narrows between black pine and wind-scoured granite. Within a fortnight, the frost will lock the mud tracks hard enough to bear High Prince Torven’s sledges, iron-rimmed siege wagons, and spear-bands.',
        'Before the snow closes the Thornmark, one last harvest of silver hearth-pence, salt-fish, and threshed oats sits in the river villages. Captain Branwen stands beside the dais with her thumb hooked into her sword-belt, watching the clerks tally the autumn rolls by tallow-light. Every bushel you draw into Keep Dunhald now is one less crust for the Pale Reach to plunder—yet every cart you strip from the hamlets leaves a tenant family colder and hungrier through midwinter, with nothing but turnip-tops and melted snow to see them to spring.',
        'Herald Ser Edric warms his gloved hands by the hearth, his ash-grey cloak still damp from the Valenhold road and his boots crusted with grey river-clay. "The Ash Throne’s factors are already sealing the southern granaries," he remarks quietly, glancing toward the shuttered slit windows. "Take what you must before the ice sets, my lord, for no wagon will cross the fork once the drifts pile waist-deep, and Valenhold will not feed a march that cannot feed itself."'
      ],
      choices: [
        {
          id: 'ch5_tax_full',
          label: 'Levy the full winter war-tax in silver and grain.',
          hint: 'Fills Treasure and stocks the granary; strains Vassals.',
          effects: {
            stats: { treasure: 10, vassals: -6, patronage: 2 },
            flags: { keep_granary: 'full' }
          },
          next: 'ch5_fortifications'
        },
        {
          id: 'ch5_tax_charter',
          label: 'Invoke Valenhold’s border-exemption writ to draw Crown stores.',
          hint: 'Requires Patronage 55+. Trades Patronage for Treasure and full granaries.',
          require: { stat: 'patronage', min: 55 },
          effects: {
            stats: { patronage: -7, treasure: 8, renown: 4 },
            flags: { keep_granary: 'full' }
          },
          next: 'ch5_fortifications'
        },
        {
          id: 'ch5_tax_spare',
          label: 'Take only the Crown’s fixed due and leave the seed-corn in the villages.',
          hint: 'Costs Treasure; earns strong loyalty from your Vassals and Renown.',
          effects: {
            stats: { treasure: -4, vassals: 8, renown: 4 }
          },
          next: 'ch5_fortifications'
        }
      ]
    },

    ch5_fortifications: {
      id: 'ch5_fortifications',
      chapter: 5,
      chapterTitle: 'Chapter V: The Last Harvest',
      title: 'Iron and Lime',
      paragraphs: [
        'In the outer ward, Mason Tovin has lit lime-kilns under heavy canvas awnings to keep the mortar from freezing before it sets. Braziers hiss in the sleet as masons and garrison labourers haul dressed ashlar and green oak beams toward the north-west salient, where the old curtain wall looks out across the mist-choked gorge toward Rimepass. The air tastes of wet chalk, coal-smoke, and sweating horses.',
        {
          text: 'Thanks to your earlier spending, the north curtain already stands freshly pointed and braced, leaving Tovin free to deepen the outer ditch, drive sharpened stakes into the berm, and fit iron-shod shutters to the battlements.',
          when: { any: [{ flag: 'keep_walls', eq: 'fortified' }, { flag: 'keep_walls', eq: 'reinforced' }, { flag: 'keep_walls', eq: 'sound' }] }
        },
        {
          text: 'The north curtain still shows ragged seams of crumbling lime and frost-split stone, and Tovin shakes his head grimly as he taps the postern arch with his maul. "If Torven brings iron-capped rams up the switchback, this face will groan on the first blow and spill rubble into the bailey."',
          when: { flag: 'keep_walls', eq: 'crumbling' }
        },
        'Captain Branwen joins you at the parapet, her breath pluming white in the dusk as she points toward the dark pine folds below. "Stone buys time, my lord, yet blind walls are half-broken already. Give me coin for timber hoarding and boiling-oil cauldrons, or let me put paid watchers along every pine track between here and the pass so no vanguard takes us unawares in the fog."'
      ],
      choices: [
        {
          id: 'ch5_fort_reinforce',
          label: 'Spend heavily to reinforce the north salient and flood the outer ditch.',
          hint: 'Requires Treasure 40+. Reinforces Keep Dunhald’s walls.',
          require: { stat: 'treasure', min: 40 },
          effects: {
            stats: { treasure: -12, renown: 5, vassals: 4 },
            flags: { keep_walls: 'reinforced' }
          },
          next: 'ch5_oswin_treason'
        },
        {
          id: 'ch5_fort_sound',
          label: 'Brace the gatehouse and postern with oak hoarding and iron bars.',
          hint: 'Moderate Treasure cost; leaves the walls sound.',
          effects: {
            stats: { treasure: -6, renown: 2 },
            flags: { keep_walls: 'sound' }
          },
          next: 'ch5_oswin_treason'
        },
        {
          id: 'ch5_fort_spies',
          label: 'Fund Branwen’s winter scouts and counter-watch along the Rimepass trails.',
          hint: 'Moderate Treasure cost; establishes a spy network.',
          effects: {
            stats: { treasure: -6, renown: 4, patronage: 2 },
            flags: { keep_spies: true }
          },
          next: 'ch5_oswin_treason'
        },
        {
          id: 'ch5_fort_hold_coin',
          label: 'Keep the silver in the strongbox for war-wages and winter bribes.',
          hint: 'Saves Treasure; leaves defences as they stand.',
          effects: {
            stats: { treasure: 4, vassals: -3 }
          },
          next: 'ch5_oswin_treason'
        }
      ]
    },

    ch5_oswin_treason: {
      id: 'ch5_oswin_treason',
      chapter: 5,
      chapterTitle: 'Chapter V: The Last Harvest',
      title: 'The Ledger of Ash',
      paragraphs: [
        'Three bells after sunset, a sharp rap at your solar door breaks the quiet of the keep. Captain Branwen steps inside with two scarred sergeants and a soaked leather satchel that drips dark water onto the rushes. Behind them, pale-faced and shivering in his fur-lined gown, stands Steward Oswin, his ink-stained fingers twitching against his belt.',
        {
          text: 'Your paid watchers caught Oswin’s clerk at the Redford ford before dusk, carrying a rolled parchment sealed in pale-blue wax—the crest of High Prince Torven. Inside lies a clean sketch of Dunhald’s postern bars, the exact count of your arrows and salt-beef casks, and a written promise to unbolt the water-gate on the third night of the siege.',
          when: { flag: 'keep_spies', eq: true }
        },
        {
          text: 'Branwen’s sergeants intercepted a river-barge runner beneath the postern wall, carrying a ciphered tally-sheet in Oswin’s own neat hand. The figures list every gap in your granary and every weak seam in the north curtain, addressed to High Prince Torven’s quartermaster at Rimepass.',
          when: { flag: 'keep_spies', eq: false }
        },
        'Oswin does not kneel. Instead, his eyes dart toward the hearth, calculating distances between the sergeants’ halberds and the spiral stair. "You inherited a ruin, my lord," he hisses, his velvet tone stripped bare to cold contempt. "Torven offered to spare the Thornmark’s silver if the gate opened cleanly. Your sister Brella was too proud to deal with the Pale Reach, and look where pride laid her—under cold flagstones while the crows pick her fields."'
      ],
      choices: [
        {
          id: 'ch5_oswin_execute',
          label: 'Read the Pale Reach cipher aloud to the garrison and execute Oswin at dawn.',
          hint: 'Requires active scouts/spies. Strong gain to Renown and Vassals; recovers stolen silver.',
          require: { flag: 'keep_spies', eq: true },
          effects: {
            stats: { renown: 8, vassals: 6, treasure: 5 },
            flags: { oswin_fate: 'executed' }
          },
          next: 'ch5_end'
        },
        {
          id: 'ch5_oswin_imprison',
          label: 'Strip Oswin’s chain of office before the hall and throw him into the undercroft.',
          hint: 'Requires Renown 50+. Gains Renown and Vassals.',
          require: { stat: 'renown', min: 50 },
          effects: {
            stats: { renown: 5, vassals: 5, patronage: 2 },
            flags: { oswin_fate: 'imprisoned' }
          },
          next: 'ch5_end'
        },
        {
          id: 'ch5_oswin_exile',
          label: 'Seize his private strongbox and drive him out into the sleet without a horse.',
          hint: 'Recovers Treasure; costs a measure of Renown.',
          effects: {
            stats: { treasure: 8, renown: -3, vassals: -2 },
            flags: { oswin_fate: 'fled' }
          },
          next: 'ch5_end'
        },
        {
          id: 'ch5_oswin_quiet',
          label: 'Lock him in the tower quietly and burn the cipher so panic does not spread.',
          hint: 'Protects Patronage at court; leaves the garrison uneasy.',
          effects: {
            stats: { patronage: 4, vassals: -3 },
            flags: { oswin_fate: 'imprisoned' }
          },
          next: 'ch5_end'
        }
      ]
    },

    ch5_end: {
      id: 'ch5_end',
      chapter: 5,
      chapterTitle: 'Chapter V: The Last Harvest',
      title: 'The Horn on the Ridge',
      paragraphs: [
        'At first light, the storm-clouds tear open over Redwater Fork, spilling a pale, wintry sun across the frost-rimed battlements. Captain Branwen orders the great brass war-horn—bound in cracked ox-hide and engraved with the old Thornmark runes—carried to the gatehouse roof. When the horn-blower sets his lips to the mouthpiece, a deep, iron-throated note rolls down the valley, echoing off the pine cliffs until the crows burst screaming from the eaves.',
        {
          text: 'Word of Oswin’s execution has already stiffened the watch; men who muttered over thin porridge yesterday now test their bowstrings and whet their billhooks with grim, quiet pride.',
          when: { flag: 'oswin_fate', eq: 'executed' }
        },
        {
          text: 'With Oswin chained beneath the chapel flagstones, the counting house passes to Branwen’s loyal clerks, though a few old retainers still glance nervously at the tower stair whenever footsteps echo.',
          when: { flag: 'oswin_fate', eq: 'imprisoned' }
        },
        {
          text: 'Oswin’s empty chair sits beside the hearth, and more than one watchman mutters into his collar, wondering how much the vanished steward has already whispered to Torven’s scouts.',
          when: { flag: 'oswin_fate', eq: 'fled' }
        },
        'By midday, dark specks begin to move along the frozen switchbacks from the south and east, banners snapping against the grey sky. Your horn has sounded across the Thornmark; now you will see who answers the blood of Brella and the banner of Keep Dunhald.'
      ],
      choices: [
        {
          id: 'ch5_to_ch6',
          label: 'Descend to the Great Hall to receive the winter muster.',
          hint: 'Convene the Council of the War-Horn.',
          next: 'ch6_start'
        }
      ]
    },

    ch6_start: {
      id: 'ch6_start',
      chapter: 6,
      chapterTitle: 'Chapter VI: Council of the War-Horn',
      title: 'Banners in the Sleet',
      paragraphs: [
        'Torches hiss in iron sconces along the Great Hall, fighting back the biting drafts that sweep under the oak doors. The long trestles have been cleared of plates and tallies; in their place lies Captain Branwen’s oiled vellum map of the Thornmark, weighted at each corner with iron daggers and marked with charcoal lines along Redwater Fork and Rimepass.',
        'Outside in the bailey, grooms shout over the stamp of shod hooves, the jingle of mail, and the clatter of spear-butts on frost-slick cobbles. Herald Ser Edric stands near the hearth in his ash-grey tabard, his face unreadable as the heavy doors swing wide to admit the lords, captains, and envoys who have ridden through the sleet to answer your horn.',
        'You take your place at the head of the high table, where Marchioness Brella’s scarred shield hangs above the blackened stone mantel. Every eye in the crowded hall turns toward you as Branwen breaks the seal on the muster parchment and calls for silence.'
      ],
      choices: [
        {
          id: 'ch6_call_roll',
          label: 'Call the muster roll and count the spears of the Thornmark.',
          hint: 'Inspect your assembled allies and choose your war strategy.',
          next: 'ch6_muster'
        }
      ]
    },

    ch6_muster: {
      id: 'ch6_muster',
      chapter: 6,
      chapterTitle: 'Chapter VI: Council of the War-Horn',
      title: 'The Council of the War-Horn',
      showMusterRoll: true,
      paragraphs: [
        'Branwen’s voice rings clearly over the crackle of the hearth as she reads the names of the Thornmark houses and the tallies chalked at the gatehouse.',
        {
          text: 'Baron Halric of Greymoor stamps the snow from his fur cloak and slams his gauntlets onto the table. Behind him, a hundred and twenty Greymoor riders and border levy fill the courtyard with lances and steam. "Greymoor remembers who kept faith when the wolves came down," Halric growls. "Point me at Torven’s vanguard."',
          when: { flag: 'vassal_halric', eq: true }
        },
        {
          text: 'Greymoor’s seat at the high table stands conspicuously empty. A lone courier arrived at dawn with a sealed excuse from Baron Halric—claiming flood-ice on the western road—leaving a hundred and twenty lances conspicuously absent from your yard.',
          when: { flag: 'vassal_halric', eq: false }
        },
        {
          text: 'Castellan Yvette of Redford steps forward in oiled brigandine, her helm tucked beneath one arm. Ninety-five Redford crossbowmen are already stringing windlasses along your curtain wall. "Redford’s bridge is barred against the north, my lord," she says crisply. "Tell us where to loose."',
          when: { flag: 'vassal_yvette', eq: true }
        },
        {
          text: 'No Redford standard hangs in the rafters. Castellan Yvette sent word that her bridge-garrison must guard her own river-tolls first, withholding nearly a hundred seasoned crossbows when Dunhald needs them most.',
          when: { flag: 'vassal_yvette', eq: false }
        },
        {
          text: 'Reeve Dorn of the Black Pines slips in quietly smelling of wet cedar, his bow-case slung across his back. Seventy-five Pineward scouts and foresters have already fanned out along the ridge-trails. "No Pale Reach column will cross a ravine without our arrows counting them," Dorn promises.',
          when: { flag: 'vassal_dorn', eq: true }
        },
        {
          text: 'The Black Pines have sent no horn-answer. Without Reeve Dorn’s foresters to watch the narrow timber-tracks, the high ridges above Redwater Fork lie open to Torven’s outriders.',
          when: { flag: 'vassal_dorn', eq: false }
        },
        {
          text: 'Beside your chair stands Lady Seraphina of House Veren, her crimson-and-gold surcoat bright against the dark stone. Her household men-at-arms—sixty disciplined spears—form a tight ring beneath the dais, and Veren silver has already bought fresh bowstrings for the watch.',
          when: { flag: 'spouse', eq: 'seraphina' }
        },
        {
          text: 'Lord Kaelen of Ironcrag rests both hands on the pommel of his greatsword at your right hand. Sixty crag-born halberdiers wearing Ironcrag’s black iron badge stand shoulder to shoulder by the screens, eager to test Pale Reach shields.',
          when: { flag: 'spouse', eq: 'kaelen' }
        },
        {
          text: 'Magister Maren of Solspire lays brass dividers and a flask of green wildfire oil beside Branwen’s map. Sixty Solspire artificers and signal-men are already rigging mirrors and fire-pots along the gatehouse roof.',
          when: { flag: 'spouse', eq: 'maren' }
        },
        {
          text: 'The carved oak chair beside your own remains empty, draped only in Brella’s mourning cloth. Without a marriage alliance, no lowland or crag-born contingent marches beneath a shared crest.',
          when: { any: [{ flag: 'spouse', eq: 'unwed' }, { not: { any: [{ flag: 'spouse', eq: 'seraphina' }, { flag: 'spouse', eq: 'kaelen' }, { flag: 'spouse', eq: 'maren' }] } }] }
        },
        {
          text: 'Herald Ser Edric breaks a fresh royal seal and steps into the torchlight. "King Odran IV’s Ash Throne relief column—one hundred and fifty heavy lances and supply wagons—is already crossing the lower ford from Valenhold," he announces, drawing a fierce cheer from the hall.',
          when: { flag: 'royal_relief', eq: true }
        },
        {
          text: 'Herald Ser Edric lowers his eyes as he folds the Crown’s parchment. "The Ash Throne’s armies are pinned along the southern marches," he admits quietly. "Valenhold sends its blessing, my lord, but no royal spears will climb the Thornmark road this winter."',
          when: { flag: 'royal_relief', eq: false }
        },
        {
          text: 'Across the courtyard, the granary doors stand bolted over full winter bins, and Tovin’s masons have finished shoring the north salient—giving the garrison heart to outlast a hard freeze.',
          when: { all: [{ any: [{ flag: 'keep_granary', eq: 'full' }, { flag: 'keep_granary', eq: 'stocked' }] }, { any: [{ flag: 'keep_walls', eq: 'reinforced' }, { flag: 'keep_walls', eq: 'fortified' }, { flag: 'keep_walls', eq: 'sound' }] }] }
        },
        'Branwen taps the iron dagger pinned at Rimepass, her eyes sweeping the assembled banners. "High Prince Torven’s vanguard will reach the Redwater approaches within two days, and his sledges carry scaling-ladders and iron rams. We can ride out to shatter his column before it forms, seal the gates and bleed him against our stone, send Edric under truce to bargain for terms, or yield the keep to spare the blood of the Thornmark. Give the council your command, my lord—how shall Keep Dunhald meet the Pale Reach?"'
      ],
      choices: [
        {
          id: 'ch6_strat_conquer',
          label: 'Ride out to meet Torven’s vanguard in the field and break his host.',
          hint: 'Requires Muster Strength 220+. Bold offensive strategy.',
          require: { musterMin: 220 },
          effects: {
            stats: { renown: 5 },
            flags: { strategy: 'conquer' }
          },
          next: 'ch7_start'
        },
        {
          id: 'ch6_strat_hold',
          label: 'Seal the gates, man the curtain walls, and bleed Torven through the winter.',
          hint: 'Steadfast siege defence behind Keep Dunhald’s walls.',
          effects: {
            stats: { vassals: 3 },
            flags: { strategy: 'hold' }
          },
          next: 'ch7_start'
        },
        {
          id: 'ch6_strat_bargain',
          label: 'Send Herald Edric under truce to parley for a winter compact and border tribute.',
          hint: 'Diplomatic gamble relying on Patronage and Renown.',
          effects: {
            stats: { patronage: 3, renown: -2 },
            flags: { strategy: 'bargain' }
          },
          next: 'ch7_start'
        },
        {
          id: 'ch6_strat_surrender',
          label: 'Open the gates under safe-conduct and yield Keep Dunhald to save the garrison.',
          hint: 'Capitulate to High Prince Torven without a siege.',
          effects: {
            stats: { renown: -10, vassals: -8 },
            flags: { strategy: 'surrender' }
          },
          next: 'ch7_start'
        }
      ]
    }
  });
})();
