(function () {
  'use strict';

  const scenes = {
    ch7_start: {
      id: 'ch7_start', chapter: 7, chapterTitle: 'The Winter Siege of Dunhald',
      title: 'The Rimepass Banners', showMusterRoll: true,
      paragraphs: [
        'The first snow comes sideways. It combs the Thornmark white and fills the ruts of the road from Rimepass before the last cart has reached Dunhald.',
        'Captain Branwen places the muster at your elbow. Each name carries a weight: a hundred and twenty riders from Greymoor if Baron Halric answers; Yvette’s Redford crossbows; Dorn’s foresters, who can move where a column cannot.',
        'Steward Oswin stands beside the plan of the keep. If you left his channel open, he is still watched and the watchers have reported movement by the north culvert.',
        'Torven sends a herald under a white pennon. The prince offers safe conduct for your household and a lesser title under the Pale Reach, in exchange for Dunhald’s gates and a winter levy.'
      ],
      choices: [
        { id: 'wall_reinforce', label: 'Put the masons and treasure into the western wall', hint: 'A deep purse lets Tovin brace the failing curtain and prepare a reserve gate.', require: { stat: 'treasure', min: 30 }, effects: { stats: { treasure: -8, renown: 2 }, flags: { keep_walls: 'reinforced' } }, next: 'ch7_breach' },
        { id: 'wall_men', label: 'Call every household to the wall and save the coin', hint: 'The wall gains a sound repair, though your people lose a day of work.', effects: { stats: { patronage: -3, vassals: 2 }, flags: { keep_walls: 'sound' } }, next: 'ch7_breach' },
        { id: 'wall_hold', label: 'Leave the old stone as it is and keep the reserve intact', hint: 'Preserve resources for the siege; the western face remains vulnerable.', effects: { stats: { treasure: 2, renown: -1 }, flags: { keep_walls: 'crumbling' } }, next: 'ch7_breach' }
      ]
    },

    ch7_breach: {
      id: 'ch7_breach', chapter: 7, chapterTitle: 'The Winter Siege of Dunhald', title: 'Flour and Footsteps',
      paragraphs: [
        'The second day begins with the drumbeat of a ram against the outer ward. Torven’s men have built a mantlet from green pine and pushed it through sleet, while archers keep your parapet low.',
        'Below the hall, the granary smells of damp straw. Your steward’s tally says the bins are lean, but the count changes depending on which book you trust.',
        'You walk the loft with the miller. Barley dust hangs in the lantern light like a second snowfall.',
        'At the postern, Branwen’s scouts bring back a pale thread caught on a thorn. If you kept watchers on Oswin’s channel, they saw his former courier signal from the culvert and then ride toward the enemy’s camp.'
      ],
      choices: [
        { id: 'granary_buy', label: 'Buy grain from the river villages and ration it fairly', hint: 'Requires Treasure 34; fill the granary and strengthen public trust.', require: { stat: 'treasure', min: 34 }, effects: { stats: { treasure: -7, patronage: 4 }, flags: { keep_granary: 'full' } }, next: 'ch7_council' },
        { id: 'granary_ration', label: 'Set equal measures for garrison and household', hint: 'A hard, legible ration protects the stores and earns the watch’s respect.', effects: { stats: { patronage: 2, vassals: 2 }, flags: { keep_granary: 'lean' } }, next: 'ch7_council' },
        { id: 'granary_officers', label: 'Keep the officers fed so the defense stays organized', hint: 'The command chain remains steady while resentment rises below stairs.', effects: { stats: { renown: 1, patronage: -4 }, flags: { keep_granary: 'lean' } }, next: 'ch7_council' },
        { id: 'culvert_trap', label: 'Feed the courier a false gate schedule and set a quiet trap', hint: 'Requires the spy channel to be open; expose Torven’s source without a public purge.', require: { flag: 'keep_spies', eq: true }, effects: { stats: { renown: 4, vassals: 1 }, flags: { oswin_fate: 'pardoned' } }, next: 'ch7_council' },
        { id: 'culvert_sweep', label: 'Sweep the culvert and close the postern route', hint: 'Safer tonight, but the search pulls defenders away from the curtain.', effects: { stats: { vassals: 1, patronage: -1 }, flags: { keep_spies: false } }, next: 'ch7_council' }
      ]
    },

    ch7_council: {
      id: 'ch7_council', chapter: 7, chapterTitle: 'The Winter Siege of Dunhald', title: 'The Council Before Dawn', showMusterRoll: true,
      paragraphs: [
        'On the fifth night, the ram stops. The silence wakes you more completely than the blows did. At the council table, snow melts from cloaks in small dark pools.',
        'Ser Edric has received a second offer from Torven. The prince will recognize you as keeper of Dunhald if you swear fealty, provide winter tolls, and lend your heir to his court.',
        'Mason Tovin sketches the wall in charcoal. A reinforced curtain can take another engine, but not a breach and a fire at once. A sound wall buys one assault.',
        'Your spouse, if you have one, offers a view that belongs to another household and therefore sees what your own council has normalized.'
      ],
      choices: [
        { id: 'strategy_counter', label: 'Break the siege with a coordinated sortie', hint: 'A strong muster and a respected command can seize the initiative.', require: { musterMin: 300 }, effects: { stats: { renown: 5, treasure: -3 }, flags: { strategy: 'conquer' } }, endingBias: 'conquer', next: '@resolveEnding' },
        { id: 'strategy_hold', label: 'Hold the walls and make Torven pay for each yard', hint: 'A workable muster and loyal vassals can keep Dunhald independent.', require: { musterMin: 180 }, effects: { stats: { vassals: 3, renown: 2 }, flags: { strategy: 'hold' } }, endingBias: 'hold', next: '@resolveEnding' },
        { id: 'strategy_terms', label: 'Negotiate a charter that protects the town and its customs', hint: 'Patronage or renown can make a binding bargain possible.', require: { any: [{ stat: 'patronage', min: 45 }, { stat: 'renown', min: 50 }] }, effects: { stats: { patronage: 3, treasure: 2 }, flags: { strategy: 'bargain' } }, endingBias: 'bargain', next: '@resolveEnding' },
        { id: 'strategy_yield', label: 'Lay down arms and secure safe passage for the household', hint: 'The keep is lost, but your choice may carry people beyond the siege.', effects: { stats: { vassals: -3, renown: -2 }, flags: { strategy: 'surrender' } }, endingBias: 'surrender', next: '@resolveEnding' }
      ]
    },

    end_sovereign: {
      id: 'end_sovereign', chapter: 7, chapterTitle: 'The Winter Siege of Dunhald', title: 'A Crown of the Thornmark',
      isEnding: true, endingId: 'sovereign', endingTitle: 'The Thornmark Crown', endingSubtitle: 'Dunhald survives, and its lordship becomes a power in its own right.',
      paragraphs: [
        'You wait until Torven commits his reserve to the false gate. The signal travels from tower to tower: one lantern shuttered, two shown.',
        'He chooses the pass. His banners vanish into the white cut of Rimepass, leaving wagons, arms, and a field of broken stakes. You do not pursue beyond the Thornmark.',
        'Word reaches Valenhold before spring. King Odran IV offers recognition in exchange for the old frontier tax.',
        { when: { flag: 'spouse', eq: 'seraphina' }, text: 'Seraphina directs the first seed allotments and makes the household publish every measure.' },
        { when: { flag: 'spouse', eq: 'kaelen' }, text: 'Kaelen gives captured arms to the wall companies and refuses ceremonial command.' },
        { when: { flag: 'spouse', eq: 'maren' }, text: 'Maren makes the captured wagons collateral for a credit compact that rebuilds the villages.' },
        { when: { flag: 'spouse', eq: 'unwed' }, text: 'You leave the marriage question unanswered; envoys now negotiate with Dunhald as a whole.' },
        { when: { flag: 'vassal_halric', eq: true }, text: 'Halric returns with fewer horses and asks only for honest accounting.' },
        { when: { flag: 'vassal_yvette', eq: true }, text: 'Yvette claims the tower where her crossbows broke the first Pale Reach ladder.' },
        { when: { flag: 'vassal_dorn', eq: true }, text: 'Dorn brings his scouts down and leaves the forest roads open to your messengers.' },
        'When you return to Brella’s chair, you understand why its silver branch was never replaced. She inherited a border and kept it long enough for you to inherit a people. You set the new charter beside the branch.'
      ], choices: []
    },

    end_warden: {
      id: 'end_warden', chapter: 7, chapterTitle: 'The Winter Siege of Dunhald', title: 'Keeper of the March',
      isEnding: true, endingId: 'warden', endingTitle: 'The March Holds', endingSubtitle: 'Dunhald remains free, though the border keeps its old, hard bargain.',
      paragraphs: [
        'Torven’s assault reaches the western yard before Branwen’s counterstroke drives it back. The wall holds where Tovin’s braces bite into the stone; elsewhere, the defenders fight from doorways and rooflines. You make no grand charge.',
        'The siege ends by negotiation, not rout. Torven accepts an exchange of prisoners and withdraws beyond the Thornmark, but he leaves a claim on the winter toll road. The charter you secure is narrow and exact.',
        'At Valenhold, Odran IV confirms your office as keeper of the march. The Ash Throne prefers a frontier lord who knows the price of defiance and the cost of neglect.',
        { when: { flag: 'spouse', eq: 'seraphina' }, text: 'Seraphina makes the winter ration household law and measures peace by lives preserved.' },
        { when: { flag: 'spouse', eq: 'kaelen' }, text: 'Kaelen repairs the towers and drills every company together before spring.' },
        { when: { flag: 'spouse', eq: 'maren' }, text: 'Maren records the tolls with a sunset clause, a modest shield against permanent debt.' },
        { when: { flag: 'spouse', eq: 'unwed' }, text: 'You refuse a match that would bind the settlement to another court’s ambitions.' },
        { when: { flag: 'vassal_halric', eq: true }, text: 'Halric stands down after you confirm Greymoor’s grazing rights in the charter.' },
        { when: { flag: 'vassal_yvette', eq: true }, text: 'Yvette leaves crossbows in Dunhald until Tovin certifies the repaired wall.' },
        { when: { flag: 'vassal_dorn', eq: true }, text: 'Dorn restores the road markers and promises warning, though not another army.' },
        'The next winter will come whether you are ready or not. You set the first repair schedule before the snow has melted from the parapet. The people have roofs. The pass is watched.'
      ], choices: []
    },

    end_vassal: {
      id: 'end_vassal', chapter: 7, chapterTitle: 'The Winter Siege of Dunhald', title: 'A Lord Beneath the Ash Throne',
      isEnding: true, endingId: 'vassal', endingTitle: 'The Charter of Submission', endingSubtitle: 'The siege ends with Dunhald intact and its independence narrowed by oath.',
      paragraphs: [
        'You send Ser Edric beneath the white pennon with terms of your own. The gates remain closed while the herald speaks. Torven demands a public oath, a winter levy, and the right to garrison the road.',
        'The prince accepts. His army withdraws in ordered columns, leaving its wounded under truce and its dead on the frozen ground. You walk out to meet the town’s elders before you enter the hall. Some call you prudent.',
        'At Valenhold, the king’s clerks file you as a loyal frontier lord. Odran IV gains a buffer and Torven gains a public submission. Dunhald keeps its own courts, its mills, and the right to choose its watch.',
        { when: { flag: 'spouse', eq: 'seraphina' }, text: 'Seraphina makes the wealthy stores pay first and reserves seed for the villages.' },
        { when: { flag: 'spouse', eq: 'kaelen' }, text: 'Kaelen accepts the oath as a reprieve and makes the garrison harder to surprise.' },
        { when: { flag: 'spouse', eq: 'maren' }, text: 'Maren catches a clause that would double the levy after a poor harvest.' },
        { when: { flag: 'spouse', eq: 'unwed' }, text: 'No marriage house can claim the bargain, though exile leaves you without another court’s help.' },
        { when: { flag: 'vassal_halric', eq: true }, text: 'Halric signs after his riders escort the last wagons home, wary of the oath’s limits.' },
        { when: { flag: 'vassal_yvette', eq: true }, text: 'Yvette keeps Redford’s crossbows with you and demands the garrison terms in writing.' },
        { when: { flag: 'vassal_dorn', eq: true }, text: 'Dorn watches the Pale Reach leave, then vanishes toward the forest without a salute.' },
        'Brella’s chair stays empty at the ratification supper. You place the charter on its seat until the ink is dry, then take it back to the council table.'
      ], choices: []
    },

    end_exile: {
      id: 'end_exile', chapter: 7, chapterTitle: 'The Winter Siege of Dunhald', title: 'Beyond the Rimepass',
      isEnding: true, endingId: 'exile', endingTitle: 'The Road into Winter', endingSubtitle: 'Dunhald falls, and you carry its name away from the walls.',
      paragraphs: [
        'The gates open before dawn. You have secured passage for the household, the wounded, and as many town families as the road can carry. Behind you, Torven’s soldiers enter under their pale banners.',
        'The column moves slowly through the Thornmark. Branwen keeps the rear guard; Ser Edric carries the charter that might yet protect the townspeople who stayed.',
        'At the first safe hall beyond the pass, you send word to King Odran IV. The Ash Throne does not answer at once.',
        { when: { flag: 'spouse', eq: 'seraphina' }, text: 'Seraphina finds shelter among Veren tenants for families separated on the road.' },
        { when: { flag: 'spouse', eq: 'kaelen' }, text: 'Kaelen guards the rear and reminds the company that retreat need not mean abandonment.' },
        { when: { flag: 'spouse', eq: 'maren' }, text: 'Maren turns the remaining household credit into shelter and medicines, writing down every debt so no.' },
        { when: { flag: 'spouse', eq: 'unwed' }, text: 'You have no spouse’s house to receive you, but no marriage contract dictates your road.' },
        { when: { flag: 'vassal_halric', eq: true }, text: 'Halric’s riders escort the families to the southern road, then turn back to seek their own.' },
        { when: { flag: 'vassal_yvette', eq: true }, text: 'Yvette leads Redford’s crossbows in retreat and gives you her roll of the living.' },
        { when: { flag: 'vassal_dorn', eq: true }, text: 'Dorn’s foresters guide the carts through the pines, beyond Torven’s scouts.' },
        'You take no throne, and no song makes the loss brief. Yet when the children are counted at the roadside fire, every one who left with you is present. The Thornmark lies behind the pass tonight.'
      ], choices: []
    }
  };

  window.MarchOfKings.registerScenes(scenes);
})();
