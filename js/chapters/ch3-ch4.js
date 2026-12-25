(function () {
  'use strict';

  const scenes = {
    ch3_start: {
      id: 'ch3_start',
      chapter: 3,
      chapterTitle: 'The Marriage Envoy',
      title: 'A Table Set for Four',
      paragraphs: [
        'The thaw has not reached Dunhald, though the ravens have begun to argue over the thawing ditch. You find the great hall prepared for a council and dressed instead for courtship: four candles at the high table, four cups of different make, and a silver branch laid across the empty chair that belonged to Marchioness Brella. Someone has polished the old grooves in its arms. You cannot tell whether that is courtesy or a warning.',
        'Herald Ser Edric stands beneath the soot-dark rafters with a packet of letters. “The roads are poor, my lord, but the envoys came anyway.” Their baggage waits beyond the doors. Each house offers more than a name. Each would bring obligations that reach past the walls of your keep, and each will expect you to remember who paid for your first winter. You have inherited a border that cannot be guarded by affection alone, but no levy answers forever to a lord who treats every bond as arithmetic.',
        'Lady Seraphina of House Veren arrives in a red riding cloak, carrying a list of tenant villages that need seed grain. Lord Kaelen of Ironcrag wears a plain iron clasp and asks first about the watch rotations. Magister Maren of Solspire brings a narrow chest of maps, instruments, and costly glass. Their eyes turn to you, then to the chair marked by Brella’s silver branch. The silence is theirs to fill only if you let it be.',
        'You have little time to make a promise. Torven’s riders have been seen near Rimepass, and King Odran IV’s court will measure the alliance as closely as the border lords do. An advantageous marriage can steady a household; it can also make your own hall feel like another court’s antechamber. You may choose a match, or refuse to let winter’s urgency choose for you. Whatever you decide, speak it plainly enough that the servants can carry no other version into the yard.'
      ],
      choices: [
        { id: 'marry_seraphina', label: 'Ask Seraphina to join her house to Dunhald', hint: 'A generous alliance rewards established influence; requires Patronage 45.', require: { stat: 'patronage', min: 45 }, effects: { stats: { patronage: 5, treasure: -4 }, flags: { spouse: 'seraphina' } }, next: 'ch3_bond' },
        { id: 'marry_kaelen', label: 'Offer your hand to Kaelen of Ironcrag', hint: 'A martial match needs the confidence of your vassals; requires Vassals 48.', require: { stat: 'vassals', min: 48 }, effects: { stats: { vassals: 5, renown: 2, treasure: -3 }, flags: { spouse: 'kaelen' } }, next: 'ch3_bond' },
        { id: 'marry_maren', label: 'Take Maren of Solspire as your spouse', hint: 'A learned household can open deep purses, but demands an expensive settlement; requires Treasure 50.', require: { stat: 'treasure', min: 50 }, effects: { stats: { treasure: -8, patronage: 3, renown: 3 }, flags: { spouse: 'maren' } }, next: 'ch3_bond' },
        { id: 'remain_unwed', label: 'Decline all three offers and remain unwed', hint: 'Keep your household independent and avoid a dowry; the suitors will remember the refusal.', effects: { stats: { patronage: -2, renown: 2 }, flags: { spouse: 'unwed' } }, next: 'ch3_bond' }
      ]
    },

    ch3_bond: {
      id: 'ch3_bond',
      chapter: 3,
      chapterTitle: 'The Marriage Envoy',
      title: 'The Vow and Its Price',
      paragraphs: [
        { when: { flag: 'spouse', eq: 'seraphina' }, text: 'Seraphina’s answer is a practical one: she lays her hand over yours and asks that the first public act of your joined houses be a release of seed grain to three villages below the ridge. Her steward winces at the cost, but she does not look away. By dusk the hall has heard the vow, and the Veren colors hang beside Dunhald’s weathered thorn. You gain a partner who sees the people beneath the levy rolls, and inherit the expectation that compassion will be paid for in visible coin.' },
        { when: { flag: 'spouse', eq: 'kaelen' }, text: 'Kaelen accepts without flourish. He asks for the gate keys, then returns them after learning that Branwen still keeps the night watch herself. “A marriage is not a garrison,” he says, “but it should know how to stand one.” His iron clasp is pinned beside your own badge before the court witnesses the vow. The match lends weight to your military counsel and makes Ironcrag’s kin attentive to every order you give.' },
        { when: { flag: 'spouse', eq: 'maren' }, text: 'Maren studies the room before accepting. A marriage contract, they say, should be readable by the people who will pay its costs. They set a sum in writing, insist on separate accounts for the keep’s stores, and sign beneath you. Their maps are already spread over the solar table by nightfall. You have purchased access to knowledge and credit, though the debt of the settlement will be felt whenever the steward counts winter flour.' },
        { when: { flag: 'spouse', eq: 'unwed' }, text: 'You send each envoy away with a courteous answer and no promise. Ser Edric seals the letters; none of the suitors makes a scene. Yet their departure changes the room. You retain the freedom to bargain with every house separately, and must now build trust without the public weight of a vow. The silver branch remains on Brella’s chair through supper.' },
        'In the privacy of the solar, you tell Oswin that the alliance is settled. He has already prepared a second ledger, one that lists provisions promised, gifts received, and names of witnesses. His handwriting is even, but one page has been torn away cleanly. When you ask about it, he says the missing sheet carried an obsolete household tally. He has served this keep longer than you have been alive, and he says it with the patience of a man who knows how often a new lord mistakes memory for evidence.',
        'Captain Branwen brings a different account. A patrol found a fresh cairn above the lower pine road, set with a strip of pale cloth. It is not a challenge, she says; it is a marker, and someone wants the Thornmark to know the Rimepass scouts have crossed this far. Your spouse or suitors have no answer for that. You will need the border’s old loyalties, including the ones that have never been polished for court.',
        'You ask Branwen whether the trail can be followed. She says yes, if the riders leave before the next storm and do not expect a warm bed at the end of it. She has already chosen the two scouts she trusts most, and their names are not in Oswin’s ledger. That small omission comforts you more than a dozen oaths. In Dunhald, loyalty often looks like a person who has made a decision before being asked, then keeps it when the road turns hard.'
      ],
      choices: [
        { id: 'go_to_assize', label: 'Ride to the border assize at Black Pines', hint: 'The road is exposed, but a personal hearing can win a reeve’s trust.', effects: { stats: { renown: 1 } }, next: 'ch4_assize' }
      ]
    },

    ch4_assize: {
      id: 'ch4_assize',
      chapter: 4,
      chapterTitle: 'Shadows in the Pinewood',
      title: 'The Black Pines Assize',
      paragraphs: [
        'You ride east beneath pines so close together their crowns make a roof. The border assize is held at a sawpit cleared for the occasion. Families stand in the snow with petitions tucked inside their coats, and the reeve’s men lean against axes that have seen more work than ceremony. Reeve Dorn of the Black Pines does not bow. He gives you a list of missing traps, a broken footbridge, and two nights of hoofprints leading toward the old charcoal track.',
        'The complaints are small enough to disappear inside a lord’s accounts and large enough to ruin a winter for the people who make the forest useful. Dorn asks for a binding promise: timber and coin for the bridge, in return for keeping his riders in your service. He has never been eager to stand in Dunhald’s hall. His people remember tax carts that left with their last dry boards and patrols that arrived after a raider had gone. You can earn a hard loyalty here, but it will have a price.',
        'A horn sounds from the ridge. It is Branwen’s signal, answered from a second point farther north. The assembly quiets. Among the fresh tracks, one set has been made by a shod horse turned carefully in a circle, as if its rider waited for someone. Dorn recognizes the mark as belonging to a courier who has passed through the woods twice this month. He will not name the man without a reason to believe you intend to act.',
        'A woman steps forward with a child beside her and describes a lantern moving through the timber after midnight. The reeve’s clerk starts to call it hearsay. You ask him to write it down anyway. A signed account will be worth little if the lantern was a trap, but dismissing a witness teaches every household to keep its fear private. Dorn watches you while the clerk writes. The child keeps looking at your sword, as if a weapon might make the dark explain itself.'
      ],
      choices: [
        { id: 'bind_dorn', label: 'Commit timber and coin; bind Dorn’s riders to the march', hint: 'A costly pledge buys dependable forest scouts; requires Treasure 38.', require: { stat: 'treasure', min: 38 }, effects: { stats: { treasure: -6, vassals: 5 }, flags: { vassal_dorn: true } }, next: 'ch4_cipher' },
        { id: 'honor_dorn', label: 'Offer a written bridge charter and ask Dorn to serve', hint: 'A smaller promise preserves coin, though the reeve may remain wary.', effects: { stats: { patronage: 2, treasure: -2, vassals: 2 }, flags: { vassal_dorn: true } }, next: 'ch4_cipher' },
        { id: 'deny_dorn', label: 'Refuse new obligations and take his report back to Dunhald', hint: 'Preserve the stores; the Black Pines will not count themselves your riders.', effects: { stats: { treasure: 3, vassals: -5 }, flags: { vassal_dorn: false } }, next: 'ch4_cipher' }
      ]
    },

    ch4_cipher: {
      id: 'ch4_cipher',
      chapter: 4,
      chapterTitle: 'Shadows in the Pinewood',
      title: 'Oswin’s Missing Page',
      paragraphs: [
        'Dorn gives you the courier’s sign at last: three cuts in a pine root, one turned toward the river. It matches a notation in Oswin’s household books, though the steward has disguised it as a carpenter’s tally. Back in Dunhald, you lay both marks beside the torn ledger page. Oswin watches your hands, not your face. For once, he does not have a calm explanation ready.',
        'The cipher is not elegant. It is a list of names, quantities, and dates written in common household shorthand. The same sacks of barley appear as a “bridge repair,” a “stable repair,” and a payment to a factor whose name is only an initial. Beside two deliveries, Oswin has marked the number of the gate watch. The ledger does not prove that he serves Torven, but it proves that he has sold the shape of your preparations to someone beyond the march.',
        'When challenged, Oswin calls it insurance. He says the keep is always one bad harvest from a hungry garrison, and that a prudent steward keeps friends on every road. “You inherited a house,” he says, “but I have kept it standing through three lords.” Branwen wants him chained before nightfall. Ser Edric warns that a public accusation without a witness could turn a traitor into a martyr. You must decide what sort of knowledge you want next: the quiet kind, or none at all.',
        'The cipher ends with a notation for a meeting at the north culvert after the next snowfall. Someone expects Oswin to report on the number of archers, the state of the granary, and whether the western wall can bear an engine. The date is close. You may leave the channel open and learn who comes to collect his reports, or close it now and trust the evidence you have. Either course changes what the enemy can learn, and what your own people will believe about justice in Dunhald.'
      ],
      choices: [
        { id: 'keep_spies', label: 'Let the cipher channel run; set discreet watchers at the culvert', hint: 'Requires Renown 35 to keep the watchers loyal and the operation quiet.', require: { stat: 'renown', min: 35 }, effects: { stats: { renown: 2, patronage: -2 }, flags: { keep_spies: true, oswin_fate: 'watched' } }, next: 'ch5_start' },
        { id: 'close_channel', label: 'Seize Oswin and close every route named in the cipher', hint: 'Protect the keep at once; a public arrest may cost standing.', effects: { stats: { vassals: 2, renown: -2 }, flags: { keep_spies: false, oswin_fate: 'exposed' } }, next: 'ch5_start' },
        { id: 'question_oswin', label: 'Put Oswin under guard and question him before the council', hint: 'Keep him alive for answers, though the watchers gain no time.', effects: { stats: { patronage: 1, vassals: -1 }, flags: { keep_spies: false, oswin_fate: 'questioned' } }, next: 'ch5_start' }
      ]
    }
  };

  window.MarchOfKings.registerScenes(scenes);
})();
