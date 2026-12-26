import type { Meaning } from "./meanings.ts";

// The prayers read before a text. Written in our own words, and checked by a person before being published.
// Each word is written exactly as it stands in the verse, so that tapping it finds its meaning.
export const prayerMeanings: Record<string, Meaning> = {
  "ram-stuti-1": {
    hi: "हे मन, कृपालु श्री रामचन्द्र का भजन कर, जो संसार के जन्म-मरण का कठोर भय दूर करते हैं। उनके नेत्र नए खिले कमल जैसे हैं, मुख, हाथ और चरण भी कमल जैसे हैं, और चरण लाल कमल की तरह लाल हैं।",
    en: "O mind, worship the merciful Shri Ramachandra, who takes away the terrible fear of birth and death. His eyes are like fresh lotuses, his face and hands are like lotuses, and his feet are like red lotuses.",
    words: [["कृपालु", "दयालु", "merciful"], ["भजु", "भजन कर", "worship"], ["भवभय", "जन्म-मरण का भय", "fear of birth and death"], ["दारुणम्", "कठोर", "terrible"], ["नवकंज", "नया खिला कमल", "fresh lotus"], ["कंज", "कमल", "lotus"], ["पद", "चरण", "feet"], ["कंजारुणम्", "लाल कमल जैसे", "red as a lotus"]],
  },
  "ram-stuti-2": {
    hi: "उनकी सुंदरता अनगिनत कामदेवों से बढ़कर है और वे नए नीले मेघ जैसे सुंदर हैं। उनका पीला वस्त्र मानो बिजली की पवित्र चमक है। जनक की पुत्री सीता के पति को मैं प्रणाम करता हूँ।",
    en: "His beauty is greater than that of countless gods of love, and he is lovely as a fresh blue rain cloud. His yellow garment shines like pure lightning. I bow to the husband of Sita, Janak’s daughter.",
    words: [["कंदर्प", "कामदेव", "the god of love"], ["अगणित", "अनगिनत", "countless"], ["अमित", "असीम", "boundless"], ["छवि", "सुंदरता", "beauty"], ["नीरद", "मेघ", "rain cloud"], ["पट", "वस्त्र", "garment"], ["पीत", "पीला", "yellow"], ["तड़ित", "बिजली", "lightning"], ["रुचि", "चमक", "shine"], ["शुचि", "पवित्र", "pure"], ["नौमि", "प्रणाम करता हूँ", "I bow to"], ["सुतावरम्", "पुत्री के पति", "the daughter’s husband"]],
  },
  "ram-stuti-3": {
    hi: "हे मन, दीनों के बंधु, सूर्यवंश के सूर्य, दानवों और दैत्यों के वंश का नाश करने वाले राम का भजन कर। वे रघु के वंशज, आनंद के मूल, कोशल के चन्द्रमा और दशरथ के पुत्र हैं।",
    en: "O mind, worship Ram, friend of the humble, sun of the solar line, who destroys the race of demons. He is the joy of Raghu’s family, the root of bliss, the moon of Koshala and the son of Dasharath.",
    words: [["दीनबंधु", "दीनों के बंधु", "friend of the humble"], ["दिनेश", "सूर्य", "the sun"], ["वंश", "कुल", "race, family"], ["निकन्दनम्", "नाश करने वाले", "destroyer"], ["रघुनंद", "रघु के वंश को आनंद देने वाले", "joy of Raghu’s family"], ["आनंदकंद", "आनंद के मूल", "root of bliss"], ["कोशलचन्द", "कोशल के चन्द्रमा", "moon of Koshala"], ["नन्दनम्", "पुत्र", "son"]],
  },
  "ram-stuti-4": {
    hi: "उनके सिर पर मुकुट, कानों में कुंडल, माथे पर सुंदर तिलक और अंगों पर शोभा देने वाले आभूषण हैं। उनकी भुजाएँ घुटनों तक लंबी हैं, वे धनुष-बाण धारण करते हैं और उन्होंने युद्ध में खर और दूषण को जीता है।",
    en: "He wears a crown on his head, earrings, a lovely tilak and fine ornaments on his body. His arms reach his knees, he carries a bow and arrows, and he defeated Khar and Dushan in battle.",
    words: [["शिर", "सिर", "head"], ["चारु", "सुंदर", "lovely"], ["उदारु", "श्रेष्ठ", "fine, noble"], ["विभूषणम्", "आभूषण", "ornament"], ["आजानुभुज", "घुटनों तक लंबी भुजाओं वाले", "with arms reaching the knees"], ["शर", "बाण", "arrow"], ["चाप", "धनुष", "bow"], ["संग्राम", "युद्ध", "battle"], ["खरदूषणम्", "खर और दूषण राक्षस", "the demons Khar and Dushan"]],
  },
  "ram-stuti-5": {
    hi: "तुलसीदास कहते हैं, हे शिव, शेष और मुनियों के मन को आनंद देने वाले, काम आदि दुष्टों के दल का नाश करने वाले राम, मेरे हृदय-कमल में निवास कीजिए।",
    en: "Tulsidas says: you who delight the minds of Shiva, Shesha and the sages, and destroy the wicked army of desire and its kind, live in the lotus of my heart.",
    words: [["इति", "इस प्रकार", "thus"], ["वदति", "कहते हैं", "says"], ["शेष", "शेषनाग", "the serpent Shesha"], ["रंजनम्", "आनंद देने वाले", "who delights"], ["मम", "मेरे", "my"], ["कुरु", "कीजिए", "please make"], ["कामादि", "काम आदि", "desire and the rest"], ["खल", "दुष्ट", "wicked"], ["दल", "सेना", "army"], ["गंजनम्", "नाश करने वाले", "destroyer"]],
  },
  "ram-stuti-6": {
    hi: "गौरी सीता से कहती हैं, जिसमें तुम्हारा मन लग गया है, वही स्वभाव से सुंदर साँवला वर तुम्हें मिलेगा। वह करुणा का भंडार और सब जानने वाला है, और तुम्हारे शील और स्नेह को जानता है।",
    en: "Gauri tells Sita: the naturally handsome, dark one your heart has chosen will be your husband. He is a treasure of compassion and all-knowing, and he knows your goodness and your love.",
    words: [["मनु", "मन", "heart, mind"], ["जाहिं", "जिसमें", "in whom"], ["राचेउ", "लग गया", "has settled"], ["मिलिहि", "मिलेगा", "you will get"], ["बरु", "वर", "husband"], ["सहज", "स्वभाव से", "naturally"], ["साँवरो", "साँवला", "dark"], ["निधान", "भंडार", "treasure"], ["सुजान", "सब जानने वाला", "all-knowing"], ["सीलु", "शील", "goodness"], ["सनेहु", "स्नेह", "love"], ["रावरो", "आपका", "your"]],
  },
  "ram-stuti-7": {
    hi: "गौरी का यह आशीर्वाद सुनकर सीता और उनकी सखियाँ मन में बहुत प्रसन्न हुईं। तुलसीदास कहते हैं, भवानी की बार-बार पूजा करके सीता प्रसन्न मन से महल को चलीं।",
    en: "Hearing this blessing from Gauri, Sita and her friends were glad at heart. Tulsidas says: after worshipping Bhavani again and again, Sita went back to the palace with a happy mind.",
    words: [["एहि", "इस", "this"], ["असीस", "आशीर्वाद", "blessing"], ["सुनि", "सुनकर", "having heard"], ["सिय", "सीता", "Sita"], ["हिय", "हृदय", "heart"], ["हरषीं", "प्रसन्न हुईं", "were glad"], ["अली", "सखियाँ", "friends"], ["भवानिहि", "भवानी को", "to Bhavani"], ["पूजि", "पूजकर", "having worshipped"], ["पुनि", "फिर", "again"], ["मुदित", "प्रसन्न", "happy"], ["मन्दिर", "महल", "palace"]],
  },
  "ram-stuti-8": {
    hi: "गौरी को प्रसन्न जानकर सीता के हृदय में जो आनंद हुआ, वह कहा नहीं जा सकता। सुंदर मंगल की सूचना देने वाले उनके बाएँ अंग फड़कने लगे।",
    en: "Knowing that Gauri was pleased, Sita felt a joy in her heart that cannot be told. Her left side began to quiver, a sign of happy things to come.",
    words: [["जानि", "जानकर", "having known"], ["अनुकूल", "प्रसन्न", "pleased, favourable"], ["हरषु", "आनंद", "joy"], ["न जाइ कहि", "कहा नहीं जा सकता", "cannot be told"], ["मंजुल", "सुंदर", "lovely"], ["मूल", "जड़, कारण", "root, source"], ["बाम", "बायाँ", "left"], ["फरकन", "फड़कने", "to quiver"]],
  },
  "gayatri-mantra": {
    hi: "ॐ। पृथ्वी, अंतरिक्ष और स्वर्ग। हम उस सविता देव के श्रेष्ठ तेज का ध्यान करते हैं। वे हमारी बुद्धि को सही राह पर प्रेरित करें।",
    en: "Om. Earth, sky and heaven. We meditate on the glorious light of the divine Savitr, the Sun. May he guide our minds.",
    words: [["भूर्भुवः", "पृथ्वी और अंतरिक्ष", "earth and sky"], ["स्वः", "स्वर्ग", "heaven"], ["तत्सवितुर्वरेण्यं", "उस सविता का श्रेष्ठ", "of that Sun, the most glorious"], ["भर्गो", "तेज", "light"], ["देवस्य", "देव का", "of the divine one"], ["धीमहि", "हम ध्यान करते हैं", "we meditate on"], ["धियो", "बुद्धियाँ", "minds"], ["यो", "जो", "who"], ["नः", "हमारी", "our"], ["प्रचोदयात्", "प्रेरित करें", "may guide"]],
  },
};
