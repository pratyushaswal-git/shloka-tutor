// Written in our own words. A person must check each one before it is published.
export type Meaning = { hi: string; en: string; words: [word: string, hi: string, en: string][] };

export const meanings: Record<string, Meaning> = {
  "hanuman-chalisa-doha-1": {
    hi: "श्री गुरु के चरण-कमलों की धूल से अपने मन रूपी दर्पण को साफ़ करके मैं श्री राम के निर्मल यश का वर्णन करता हूँ, जो चारों फल देने वाला है।",
    en: "Having cleaned the mirror of my mind with the dust of my Guru’s lotus feet, I tell of Shri Ram’s pure glory, which gives the four fruits of life.",
    words: [["सरोज", "कमल", "lotus"], ["रज", "धूल", "dust"], ["मुकुरु", "दर्पण", "mirror"], ["बरनउँ", "वर्णन करता हूँ", "I describe"], ["बिमल जसु", "निर्मल यश", "pure glory"], ["फल चारि", "धर्म, अर्थ, काम और मोक्ष", "the four fruits: right living, prosperity, desire fulfilled, liberation"]],
  },
  "hanuman-chalisa-doha-2": {
    hi: "अपने को बुद्धिहीन जानकर मैं पवनपुत्र हनुमान को याद करता हूँ। मुझे बल, बुद्धि और विद्या दीजिए, और मेरे दुख और दोष दूर कीजिए।",
    en: "Knowing that I lack wisdom, I remember Hanuman, son of the Wind. Give me strength, wisdom and knowledge, and take away my sorrows and faults.",
    words: [["तनु", "शरीर, अपने को", "body, myself"], ["सुमिरौं", "याद करता हूँ", "I remember"], ["पवन-कुमार", "पवन के पुत्र", "son of the Wind"], ["हरहु", "दूर कीजिए", "take away"], ["कलेस बिकार", "दुख और दोष", "sorrows and faults"]],
  },
  "hanuman-chalisa-1": {
    hi: "ज्ञान और गुणों के सागर हनुमान जी की जय हो। वानरों के स्वामी की जय हो, जिनका यश तीनों लोकों में फैला है।",
    en: "Victory to Hanuman, ocean of wisdom and virtue. Victory to the lord of the monkeys, whose glory is known in all three worlds.",
    words: [["गुन", "अच्छे गुण", "virtues"], ["सागर", "समुद्र", "ocean"], ["कपीस", "वानरों के स्वामी", "lord of the monkeys"], ["तिहुँ लोक", "तीनों लोक", "the three worlds"], ["उजागर", "प्रसिद्ध, प्रकाशित", "renowned, shining"]],
  },
  "hanuman-chalisa-2": {
    hi: "आप श्री राम के दूत और अतुलनीय बल के धाम हैं। आप अंजनी के पुत्र हैं और पवनसुत नाम से जाने जाते हैं।",
    en: "You are Ram’s messenger and the home of matchless strength. You are Anjani’s son, known as the son of the Wind.",
    words: [["दूत", "संदेश ले जाने वाला", "messenger"], ["अतुलित", "जिसकी तुलना न हो", "matchless"], ["धामा", "घर, स्थान", "home"], ["पवनसुत", "पवन के पुत्र", "son of the Wind"]],
  },
  "hanuman-chalisa-3": {
    hi: "हे महावीर, आप पराक्रमी हैं और आपके अंग वज्र जैसे मज़बूत हैं। आप बुरी सोच को दूर करते हैं और अच्छी सोच वालों के साथी हैं।",
    en: "Great hero, you are valiant, with limbs as strong as a thunderbolt. You drive away bad thoughts and are a friend to those with good ones.",
    words: [["बिक्रम", "पराक्रमी", "valiant"], ["बजरङ्गी", "वज्र जैसे अंगों वाले", "with limbs like a thunderbolt"], ["कुमति", "बुरी सोच", "bad thoughts"], ["निवार", "दूर करने वाले", "one who removes"], ["सुमति", "अच्छी सोच", "good thoughts"]],
  },
  "hanuman-chalisa-4": {
    hi: "आपका रंग सोने जैसा है और आप सुंदर वस्त्रों में शोभा देते हैं। आपके कानों में कुंडल हैं और बाल घुँघराले हैं।",
    en: "Your skin shines like gold and you are finely dressed. You wear earrings, and your hair is curly.",
    words: [["कञ्चन बरन", "सोने जैसा रंग", "golden colour"], ["सुबेसा", "सुंदर वस्त्र", "fine clothes"], ["कानन", "कानों में", "in the ears"], ["कुञ्चित केसा", "घुँघराले बाल", "curly hair"]],
  },
  "hanuman-chalisa-5": {
    hi: "आपके हाथों में वज्र और ध्वजा शोभा देते हैं, और कंधे पर मूँज का जनेऊ सजा है।",
    en: "A thunderbolt and a banner shine in your hands, and a sacred thread of munja grass adorns your shoulder.",
    words: [["बज्र", "वज्र", "thunderbolt"], ["ध्वजा", "झंडा", "banner"], ["काँधे", "कंधे पर", "on the shoulder"], ["मूँज", "एक प्रकार की घास", "munja, a kind of grass"], ["जनेउ", "जनेऊ", "sacred thread"]],
  },
  "hanuman-chalisa-6": {
    hi: "आप शंकर के पुत्र और केसरी के नंदन हैं। आपके तेज और प्रताप की सारा जगत वंदना करता है।",
    en: "You are the son of Shankar and the joy of Kesari. The whole world bows to your radiance and might.",
    words: [["सुवन", "पुत्र", "son"], ["केसरीनन्दन", "केसरी के पुत्र", "son of Kesari"], ["तेज", "चमक, ओज", "radiance"], ["प्रताप", "पराक्रम का प्रभाव", "might"], ["जग बन्दन", "जिनकी जगत वंदना करे", "honoured by the world"]],
  },
  "hanuman-chalisa-7": {
    hi: "आप विद्वान, गुणी और बहुत चतुर हैं। आप श्री राम के काम करने के लिए सदा उत्सुक रहते हैं।",
    en: "You are learned, virtuous and very clever, and always eager to do Ram’s work.",
    words: [["बिद्यावान", "विद्वान", "learned"], ["गुनी", "गुणों वाले", "virtuous"], ["चातुर", "चतुर", "clever"], ["करिबे को", "करने के लिए", "to do"], ["आतुर", "उत्सुक", "eager"]],
  },
  "hanuman-chalisa-8": {
    hi: "आपको प्रभु की कथा सुनने में आनंद आता है। राम, लक्ष्मण और सीता आपके मन में बसते हैं।",
    en: "You delight in hearing the Lord’s story. Ram, Lakshman and Sita live in your heart.",
    words: [["चरित्र", "जीवन-कथा", "life story"], ["सुनिबे को", "सुनने के", "in hearing"], ["रसिया", "आनंद लेने वाले", "one who delights"], ["लखन", "लक्ष्मण", "Lakshman"], ["बसिया", "बसते हैं", "live"]],
  },
  "hanuman-chalisa-9": {
    hi: "आपने छोटा रूप धरकर सीता जी को दर्शन दिए, और भयंकर रूप धरकर लंका जला दी।",
    en: "Taking a tiny form, you appeared before Sita. Taking a fearsome form, you burned Lanka.",
    words: [["सूक्ष्म", "बहुत छोटा", "tiny"], ["धरि", "धारण करके", "taking on"], ["सियहिं", "सीता जी को", "to Sita"], ["बिकट", "भयंकर", "fearsome"], ["जरावा", "जलाया", "burned"]],
  },
  "hanuman-chalisa-10": {
    hi: "आपने विशाल रूप धरकर असुरों का नाश किया और श्री रामचंद्र के काम पूरे किए।",
    en: "Taking a mighty form, you destroyed the demons and accomplished Ramchandra’s tasks.",
    words: [["भीम", "विशाल, भयानक", "huge, terrifying"], ["असुर", "राक्षस", "demons"], ["सँहारे", "नाश किया", "destroyed"], ["काज", "काम", "tasks"], ["सँवारे", "पूरे किए", "accomplished"]],
  },
  "hanuman-chalisa-11": {
    hi: "आप संजीवनी लाए और लक्ष्मण को जीवित किया। श्री राम ने प्रसन्न होकर आपको हृदय से लगा लिया।",
    en: "You brought the Sanjeevani herb and revived Lakshman. Full of joy, Shri Ram held you to his heart.",
    words: [["सञ्जीवन", "संजीवनी बूटी", "the life-giving herb"], ["जियाये", "जीवित किया", "revived"], ["श्रीरघुबीर", "श्री राम", "Shri Ram"], ["हरषि", "प्रसन्न होकर", "with joy"], ["उर", "हृदय", "heart, chest"]],
  },
  "hanuman-chalisa-12": {
    hi: "श्री राम ने आपकी बहुत प्रशंसा की और कहा, “तुम मुझे भाई भरत के समान प्रिय हो।”",
    en: "Ram praised you greatly and said, “You are as dear to me as my brother Bharat.”",
    words: [["रघुपति", "श्री राम", "Shri Ram"], ["कीन्ही", "की", "did, gave"], ["बड़ाई", "प्रशंसा", "praise"], ["मम", "मेरे", "my"], ["सम", "समान", "like, equal to"]],
  },
  "hanuman-chalisa-13": {
    hi: "“हज़ार मुखों वाले शेषनाग भी तुम्हारा यश गाएँ”, ऐसा कहकर श्री राम ने आपको गले लगाया।",
    en: "“May the thousand-mouthed serpent Shesha sing your glory.” Saying this, Shri Ram embraced you.",
    words: [["सहस बदन", "हज़ार मुखों वाले शेषनाग", "the thousand-mouthed Shesha"], ["जस", "यश", "glory"], ["अस कहि", "ऐसा कहकर", "saying this"], ["श्रीपति", "श्री राम", "Shri Ram"], ["कण्ठ लगावैं", "गले लगाते हैं", "embraces"]],
  },
  "hanuman-chalisa-14": {
    hi: "सनक आदि ऋषि, ब्रह्मा आदि देवता, बड़े-बड़े मुनि, नारद, सरस्वती और शेषनाग,",
    en: "Sanaka and the other sages, Brahma and the other gods, great saints, Narad, Saraswati and the serpent king Shesha,",
    words: [["सनकादिक", "सनक आदि ऋषि", "Sanaka and the other sages"], ["ब्रह्मादि", "ब्रह्मा आदि देवता", "Brahma and the other gods"], ["मुनीसा", "श्रेष्ठ मुनि", "great saints"], ["सारद", "सरस्वती", "Saraswati"], ["अहीसा", "शेषनाग", "Shesha, king of serpents"]],
  },
  "hanuman-chalisa-15": {
    hi: "यम, कुबेर, दिशाओं के रक्षक, कवि और विद्वान, कोई भी आपके यश का पूरा वर्णन नहीं कर सकता।",
    en: "Yama, Kubera, the guardians of the directions, poets and scholars: none of them can fully describe your glory.",
    words: [["जम", "यमराज", "Yama"], ["दिगपाल", "दिशाओं के रक्षक", "guardians of the directions"], ["कबि", "कवि", "poets"], ["कोबिद", "विद्वान", "scholars"], ["कहि सके कहाँ ते", "कैसे कह सकते हैं", "how could they tell"]],
  },
  "hanuman-chalisa-16": {
    hi: "आपने सुग्रीव पर उपकार किया। उन्हें श्री राम से मिलाकर राजपद दिलाया।",
    en: "You did Sugriv a great kindness: you brought him to Ram, and he was given the throne.",
    words: [["उपकार", "भलाई", "kindness"], ["सुग्रीवहिं", "सुग्रीव पर", "to Sugriv"], ["कीन्हा", "किया", "did"], ["मिलाय", "मिलाकर", "bringing together"], ["राज पद", "राजा का पद", "the throne"]],
  },
  "hanuman-chalisa-17": {
    hi: "विभीषण ने आपकी सलाह मानी और लंका के राजा बने, यह सारा जगत जानता है।",
    en: "Vibhishan followed your advice and became king of Lanka, as the whole world knows.",
    words: [["मन्त्र", "सलाह", "advice"], ["बिभीषन", "विभीषण", "Vibhishan"], ["माना", "मानी", "followed"], ["लङ्केस्वर", "लंका के राजा", "king of Lanka"], ["भए", "बने", "became"]],
  },
  "hanuman-chalisa-18": {
    hi: "सूर्य हज़ारों योजन दूर है। आपने उसे मीठा फल समझकर निगल लिया।",
    en: "The sun is thousands of yojanas away. You swallowed it, thinking it was a sweet fruit.",
    words: [["जुग सहस्र जोजन", "हज़ारों योजन (दूरी की पुरानी माप)", "thousands of yojanas, an old measure of distance"], ["भानु", "सूर्य", "the sun"], ["लील्यो", "निगल लिया", "swallowed"], ["ताहि", "उसे", "it"], ["मधुर", "मीठा", "sweet"]],
  },
  "hanuman-chalisa-19": {
    hi: "प्रभु की अँगूठी मुँह में रखकर आपने समुद्र लाँघ लिया। इसमें कोई आश्चर्य नहीं।",
    en: "Holding the Lord’s ring in your mouth, you leapt across the ocean. It is no surprise.",
    words: [["मुद्रिका", "अँगूठी", "ring"], ["मेलि", "रखकर", "placing"], ["जलधि", "समुद्र", "ocean"], ["लाँघि गये", "पार कर गए", "leapt across"], ["अचरज", "आश्चर्य", "surprise"]],
  },
  "hanuman-chalisa-20": {
    hi: "संसार के जितने भी कठिन काम हैं, वे आपकी कृपा से सरल हो जाते हैं।",
    en: "However many hard tasks there are in the world, they become easy by your grace.",
    words: [["दुर्गम", "कठिन", "hard"], ["जेते", "जितने", "however many"], ["सुगम", "सरल", "easy"], ["अनुग्रह", "कृपा", "grace"], ["तेते", "उतने", "all of those"]],
  },
  "hanuman-chalisa-21": {
    hi: "आप श्री राम के द्वार के रखवाले हैं। आपकी आज्ञा के बिना कोई भीतर नहीं जा सकता।",
    en: "You guard Ram’s door. No one enters without your permission.",
    words: [["दुआरे", "द्वार पर", "at the door"], ["रखवारे", "रखवाले", "guard"], ["आज्ञा", "अनुमति", "permission"], ["बिनु", "बिना", "without"], ["पैसारे", "प्रवेश", "entry"]],
  },
  "hanuman-chalisa-22": {
    hi: "आपकी शरण में सब सुख मिलते हैं। जब आप रक्षक हैं, तो किसी का डर नहीं।",
    en: "All happiness is found in your refuge. When you are the protector, there is no one to fear.",
    words: [["लहै", "पाता है", "finds"], ["सरना", "शरण", "refuge"], ["रच्छक", "रक्षक", "protector"], ["काहू को", "किसी का", "of anyone"]],
  },
  "hanuman-chalisa-23": {
    hi: "अपने तेज को केवल आप ही सँभाल सकते हैं। आपकी हुंकार से तीनों लोक काँपते हैं।",
    en: "Only you can hold your own power. The three worlds tremble at your roar.",
    words: [["आपन", "अपना", "your own"], ["सम्हारो", "सँभालो", "hold, control"], ["आपै", "आप ही", "you alone"], ["हाँक तें", "हुंकार से", "at your roar"], ["काँपै", "काँपते हैं", "tremble"]],
  },
  "hanuman-chalisa-24": {
    hi: "जब कोई महावीर का नाम लेता है, तो भूत-पिशाच पास नहीं आते।",
    en: "When someone says Mahavir’s name, ghosts and evil spirits do not come near.",
    words: [["पिसाच", "बुरी आत्माएँ", "evil spirits"], ["निकट", "पास", "near"], ["महाबीर", "हनुमान जी", "Hanuman, the great hero"], ["सुनावै", "सुनाए, बोले", "says aloud"]],
  },
  "hanuman-chalisa-25": {
    hi: "वीर हनुमान का लगातार जप करने से रोग नष्ट होते हैं और सब पीड़ा दूर होती है।",
    en: "Constantly repeating brave Hanuman’s name destroys illness and takes away all pain.",
    words: [["नासै", "नष्ट होते हैं", "destroys"], ["हरै", "दूर करता है", "takes away"], ["पीरा", "पीड़ा", "pain"], ["निरन्तर", "लगातार", "constantly"], ["बीरा", "वीर", "brave"]],
  },
  "hanuman-chalisa-26": {
    hi: "जो मन, कर्म और वचन से हनुमान जी का ध्यान करता है, उसे वे संकट से छुड़ाते हैं।",
    en: "Hanuman frees from trouble those who keep him in mind, in thought, deed and word.",
    words: [["सङ्कट तें", "संकट से", "from trouble"], ["छुड़ावै", "छुड़ाते हैं", "frees"], ["क्रम", "कर्म", "deed"], ["बचन", "वचन", "word"], ["ध्यान लावै", "ध्यान लगाए", "fixes the mind on"]],
  },
  "hanuman-chalisa-27": {
    hi: "तपस्वी राजा श्री राम सबसे ऊपर हैं। उनके सब काम आपने पूरे किए।",
    en: "Ram, the ascetic king, is above all. You carried out all his tasks.",
    words: [["सब पर", "सबसे ऊपर", "above all"], ["तपस्वी", "तप करने वाले", "ascetic"], ["तिन के", "उनके", "his"], ["सकल", "सब", "all"], ["साजा", "पूरे किए", "carried out"]],
  },
  "hanuman-chalisa-28": {
    hi: "और जो कोई भी मन की इच्छा लेकर आता है, वह जीवन का असीम फल पाता है।",
    en: "And whoever comes with a wish in the heart receives the boundless fruit of life.",
    words: [["मनोरथ", "मन की इच्छा", "wish"], ["लावै", "लाए", "brings"], ["सोई", "वही", "that person"], ["अमित", "असीम", "boundless"], ["पावै", "पाता है", "receives"]],
  },
  "hanuman-chalisa-29": {
    hi: "चारों युगों में आपका प्रताप है। आपकी प्रसिद्धि से जगत में उजाला है।",
    en: "Your glory lasts through all four ages. Your fame lights up the world.",
    words: [["जुग", "युग", "ages"], ["परताप", "प्रताप", "glory"], ["परसिद्ध", "प्रसिद्ध", "famous"], ["उजियारा", "उजाला", "light"]],
  },
  "hanuman-chalisa-30": {
    hi: "आप साधुओं और संतों के रक्षक हैं, असुरों का नाश करने वाले हैं और श्री राम के दुलारे हैं।",
    en: "You protect the good and the saintly, destroy demons, and are dearly loved by Ram.",
    words: [["रखवारे", "रक्षक", "protector"], ["असुर", "राक्षस", "demons"], ["निकन्दन", "नाश करने वाले", "destroyer"], ["दुलारे", "प्यारे", "dearly loved"]],
  },
  "hanuman-chalisa-31": {
    hi: "आप आठ सिद्धियाँ और नौ निधियाँ दे सकते हैं। माता जानकी ने आपको ऐसा वरदान दिया है।",
    en: "You can grant the eight powers and the nine treasures. Mother Janaki gave you this boon.",
    words: [["अष्टसिद्धि", "आठ सिद्धियाँ", "the eight powers"], ["नौ निधि", "नौ निधियाँ", "the nine treasures"], ["दाता", "देने वाले", "giver"], ["बर", "वरदान", "boon"], ["जानकी", "सीता जी", "Sita"]],
  },
  "hanuman-chalisa-32": {
    hi: "आपके पास राम नाम का रसायन है। आप सदा श्री राम के सेवक बने रहें।",
    en: "You hold the elixir of Ram’s name. May you always remain Ram’s servant.",
    words: [["रसायन", "अमृत जैसी औषधि", "elixir"], ["पासा", "पास", "with you"], ["सदा", "हमेशा", "always"], ["दासा", "सेवक", "servant"]],
  },
  "hanuman-chalisa-33": {
    hi: "आपका भजन करने से श्री राम मिलते हैं, और जन्म-जन्म के दुख भूल जाते हैं।",
    en: "By singing your praise one reaches Ram and leaves behind the sorrows of many births.",
    words: [["भजन", "भक्ति से गाना", "devotional singing"], ["पावै", "पाता है", "reaches"], ["जनम जनम", "अनेक जन्म", "birth after birth"], ["बिसरावै", "भुला देता है", "leaves behind"]],
  },
  "hanuman-chalisa-34": {
    hi: "अंत समय में वह श्री राम के धाम जाता है, और जहाँ भी जन्म ले, हरि का भक्त कहलाता है।",
    en: "At the end of life that person goes to Ram’s abode, and wherever they are born, is called a devotee of Hari.",
    words: [["अन्त काल", "अंत समय", "at the end of life"], ["रघुबर पुर", "श्री राम का धाम", "Ram’s abode"], ["जाई", "जाता है", "goes"], ["हरिभक्त", "हरि का भक्त", "devotee of Hari"], ["कहाई", "कहलाता है", "is called"]],
  },
  "hanuman-chalisa-35": {
    hi: "और किसी देवता को मन में न रखने पर भी, हनुमान जी की सेवा से सब सुख मिलते हैं।",
    en: "Even without holding any other deity in mind, serving Hanuman brings every happiness.",
    words: [["चित्त", "मन", "mind"], ["धरई", "धारण करे", "holds"], ["सेइ", "सेवा करके", "by serving"], ["सर्ब", "सब", "every"], ["करई", "करता है", "brings"]],
  },
  "hanuman-chalisa-36": {
    hi: "जो बलवान वीर हनुमान को याद करता है, उसके संकट कट जाते हैं और सब पीड़ा मिट जाती है।",
    en: "For whoever remembers the mighty hero Hanuman, troubles are cut away and all pain is wiped out.",
    words: [["कटै", "कट जाते हैं", "are cut away"], ["मिटै", "मिट जाती है", "is wiped out"], ["सुमिरै", "याद करे", "remembers"], ["बलबीरा", "बलवान वीर", "mighty hero"]],
  },
  "hanuman-chalisa-37": {
    hi: "हे स्वामी हनुमान, आपकी जय हो, जय हो, जय हो। गुरुदेव की तरह मुझ पर कृपा कीजिए।",
    en: "Victory, victory, victory to you, Lord Hanuman. Be gracious to me, as a Guru is.",
    words: [["गोसाईं", "स्वामी", "lord"], ["कृपा", "दया", "grace"], ["करहु", "कीजिए", "please give"], ["की नाईं", "की तरह", "like"]],
  },
  "hanuman-chalisa-38": {
    hi: "जो कोई इसका सौ बार पाठ करता है, वह बंधन से छूट जाता है और उसे बड़ा सुख मिलता है।",
    en: "Whoever recites this a hundred times is freed from bondage and finds great happiness.",
    words: [["सत", "सौ", "hundred"], ["पाठ", "पढ़ना, जपना", "recitation"], ["छूटहि", "छूट जाता है", "is freed"], ["बन्दि", "बंधन", "bondage"], ["होई", "होता है", "comes to be"]],
  },
  "hanuman-chalisa-39": {
    hi: "जो यह हनुमान चालीसा पढ़ता है, उसे सिद्धि मिलती है। इसके साक्षी स्वयं शिव जी हैं।",
    en: "Whoever reads this Hanuman Chalisa finds success. Shiva himself is the witness.",
    words: [["पढ़ै", "पढ़े", "reads"], ["सिद्धि", "सफलता", "success"], ["साखी", "साक्षी", "witness"], ["गौरीसा", "गौरी के स्वामी, शिव", "Gauri’s lord, Shiva"]],
  },
  "hanuman-chalisa-40": {
    hi: "तुलसीदास सदा हरि के सेवक हैं। वे कहते हैं, “हे नाथ, मेरे हृदय में निवास कीजिए।”",
    en: "Tulsidas is forever Hari’s servant. He says, “O Lord, make your home in my heart.”",
    words: [["चेरा", "सेवक", "servant"], ["कीजै", "कीजिए", "please make"], ["नाथ", "स्वामी", "Lord"], ["महँ", "में", "in"], ["डेरा", "निवास", "home"]],
  },
  "hanuman-chalisa-doha-3": {
    hi: "हे पवनपुत्र, आप संकट दूर करने वाले और मंगल के स्वरूप हैं। हे देवताओं के राजा, राम, लक्ष्मण और सीता सहित मेरे हृदय में बसिए।",
    en: "Son of the Wind, you remove troubles and are the very form of blessing. King among the gods, live in my heart with Ram, Lakshman and Sita.",
    words: [["पवनतनय", "पवन के पुत्र", "son of the Wind"], ["सङ्कट हरन", "संकट दूर करने वाले", "remover of troubles"], ["मङ्गल मूरति", "मंगल का रूप", "form of blessing"], ["बसहु", "बसिए", "live, dwell"], ["सुर भूप", "देवताओं के राजा", "king among the gods"]],
  },
  "gita-2-23": {
    hi: "इस आत्मा को शस्त्र काट नहीं सकते और आग जला नहीं सकती। पानी इसे गीला नहीं कर सकता और हवा सुखा नहीं सकती।",
    en: "Weapons cannot cut the self, and fire cannot burn it. Water cannot wet it, and wind cannot dry it.",
    words: [["छिन्दन्ति", "काटते हैं", "they cut"], ["शस्त्राणि", "शस्त्र", "weapons"], ["दहति", "जलाती है", "burns"], ["पावकः", "आग", "fire"], ["आपः", "पानी", "water"], ["क्लेदयन्ति", "गीला करते हैं", "they make wet"], ["शोषयति", "सुखाती है", "dries"], ["मारुतः", "हवा", "wind"]],
  },
  "gita-2-48": {
    hi: "हे धनंजय, योग में स्थित होकर और लगाव छोड़कर अपने कर्म करो। सफलता और असफलता में एक समान रहो। मन की यही समता योग कहलाती है।",
    en: "Dhananjaya, do your work steady in yoga, letting go of attachment. Stay the same in success and failure. This evenness of mind is called yoga.",
    words: [["योगस्थः", "योग में स्थित", "steady in yoga"], ["सङ्गम्", "लगाव", "attachment"], ["त्यक्त्वा", "छोड़कर", "having let go"], ["धनंजय", "अर्जुन का एक नाम", "a name of Arjuna"], ["सिद्ध्यसिद्ध्योः", "सफलता और असफलता में", "in success and failure"], ["समत्वम्", "समता", "evenness of mind"]],
  },
  "gita-2-62": {
    hi: "विषयों के बारे में सोचते रहने से मनुष्य का उनसे लगाव हो जाता है। लगाव से इच्छा जन्म लेती है, और इच्छा से क्रोध।",
    en: "When a person keeps thinking about the objects of the senses, attachment to them grows. From attachment comes desire, and from desire comes anger.",
    words: [["ध्यायतः", "सोचते रहने वाले का", "of one who keeps thinking"], ["विषयान्", "इंद्रियों के विषय", "objects of the senses"], ["सङ्गः", "लगाव", "attachment"], ["कामः", "इच्छा", "desire"], ["क्रोधः", "गुस्सा", "anger"]],
  },
  "gita-2-63": {
    hi: "क्रोध से मोह पैदा होता है, और मोह से स्मृति भटक जाती है। स्मृति बिगड़ने से बुद्धि नष्ट होती है, और बुद्धि नष्ट होने से मनुष्य का पतन हो जाता है।",
    en: "Anger leads to confusion, and confusion clouds the memory. When memory fails, judgement is lost, and when judgement is lost, the person is ruined.",
    words: [["सम्मोहः", "मोह, सही-गलत न समझ पाना", "confusion"], ["स्मृतिविभ्रमः", "स्मृति का भटकना", "clouding of memory"], ["बुद्धिनाशः", "बुद्धि का नष्ट होना", "loss of judgement"], ["प्रणश्यति", "नष्ट हो जाता है", "is ruined"]],
  },
  "gita-3-21": {
    hi: "श्रेष्ठ व्यक्ति जैसा आचरण करता है, दूसरे लोग भी वैसा ही करते हैं। वह जो आदर्श रखता है, संसार उसी के पीछे चलता है।",
    en: "Whatever a great person does, others do too. The world follows the standard that person sets.",
    words: [["आचरति", "आचरण करता है", "does, practises"], ["श्रेष्ठः", "श्रेष्ठ व्यक्ति", "a great person"], ["इतरः जनः", "दूसरे लोग", "other people"], ["प्रमाणम्", "आदर्श", "standard"], ["अनुवर्तते", "पीछे चलता है", "follows"]],
  },
  "gita-4-7": {
    hi: "हे भारत, जब-जब धर्म की हानि होती है और अधर्म बढ़ता है, तब-तब मैं स्वयं प्रकट होता हूँ।",
    en: "Bharata, whenever dharma declines and adharma rises, I bring myself into the world.",
    words: [["ग्लानिः", "हानि, गिरावट", "decline"], ["भारत", "अर्जुन का एक नाम", "a name of Arjuna"], ["अभ्युत्थानम्", "बढ़ना", "rise"], ["अधर्मस्य", "अधर्म का", "of adharma"], ["सृजामि", "प्रकट करता हूँ", "I bring forth"]],
  },
  "gita-4-8": {
    hi: "सज्जनों की रक्षा करने, दुष्टों का नाश करने और धर्म को फिर से स्थापित करने के लिए मैं हर युग में प्रकट होता हूँ।",
    en: "To protect the good, to destroy those who do evil, and to set dharma firmly in place, I appear in age after age.",
    words: [["परित्राणाय", "रक्षा के लिए", "to protect"], ["साधूनाम्", "सज्जनों की", "of the good"], ["दुष्कृताम्", "बुरे कर्म करने वालों का", "of those who do evil"], ["संस्थापनार्थाय", "स्थापित करने के लिए", "to establish"], ["युगे युगे", "हर युग में", "in age after age"]],
  },
  "gita-6-5": {
    hi: "मनुष्य अपने आप को स्वयं ऊपर उठाए और अपने आप को गिरने न दे। वह स्वयं ही अपना मित्र है और स्वयं ही अपना शत्रु।",
    en: "Raise yourself by your own effort, and do not let yourself sink. You are your own friend, and you are your own enemy.",
    words: [["उद्धरेत्", "ऊपर उठाए", "should raise"], ["आत्मना", "अपने द्वारा", "by oneself"], ["न अवसादयेत्", "गिरने न दे", "should not let sink"], ["बन्धुः", "मित्र", "friend"], ["रिपुः", "शत्रु", "enemy"]],
  },
  "gita-9-22": {
    hi: "जो लोग किसी और का विचार किए बिना मेरा चिंतन और मेरी उपासना करते हैं, और सदा मुझसे जुड़े रहते हैं, उनकी ज़रूरतें मैं पूरी करता हूँ और उनके पास जो है उसकी रक्षा करता हूँ।",
    en: "Some people think of me alone, worship me and stay always devoted. I bring them what they need and protect what they have.",
    words: [["अनन्याः", "किसी और का विचार न करने वाले", "thinking of no other"], ["चिन्तयन्तः", "चिंतन करते हुए", "thinking of"], ["पर्युपासते", "उपासना करते हैं", "they worship"], ["योगक्षेमम्", "जो नहीं है उसे देना और जो है उसकी रक्षा", "giving what is lacking and protecting what one has"], ["वहामि", "मैं उठाता हूँ", "I carry"]],
  },
  "gita-9-26": {
    hi: "जो कोई मुझे भक्ति से पत्ता, फूल, फल या जल चढ़ाता है, उस शुद्ध मन वाले की भक्ति से दी हुई भेंट मैं स्वीकार करता हूँ।",
    en: "If someone offers me a leaf, a flower, a fruit or water with devotion, I accept that loving gift from a pure heart.",
    words: [["पत्रम्", "पत्ता", "leaf"], ["पुष्पम्", "फूल", "flower"], ["तोयम्", "जल", "water"], ["प्रयच्छति", "चढ़ाता है", "offers"], ["अश्नामि", "ग्रहण करता हूँ", "I accept, I eat"], ["प्रयतात्मनः", "शुद्ध मन वाले का", "of the pure-hearted"]],
  },
  "gita-18-66": {
    hi: "सब धर्मों को छोड़कर केवल मेरी शरण में आओ। मैं तुम्हें सब पापों से मुक्त कर दूँगा। शोक मत करो।",
    en: "Let go of all dharmas and take refuge in me alone. I will free you from all sins. Do not grieve.",
    words: [["परित्यज्य", "छोड़कर", "having let go"], ["शरणम्", "शरण", "refuge"], ["व्रज", "जाओ, आओ", "go, come"], ["पापेभ्यः", "पापों से", "from sins"], ["मोक्षयिष्यामि", "मुक्त करूँगा", "I will free"], ["मा शुचः", "शोक मत करो", "do not grieve"]],
  },
  "gita-2-47": {
    hi: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फल में कभी नहीं। फल पाने के लिए कर्म मत करो, और कर्म न करने में भी तुम्हारा लगाव न हो।",
    en: "You have a right only to do your duty, never to its results. Do not act for the sake of results, and do not become attached to doing nothing.",
    words: [["कर्मणि", "कर्म करने में", "in action"], ["अधिकारः", "अधिकार", "right"], ["फलेषु", "फलों में", "in the results"], ["कदाचन", "कभी भी", "ever"], ["सङ्गः", "लगाव", "attachment"], ["अकर्मणि", "कर्म न करने में", "in not acting"]],
  },
};
