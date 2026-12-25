import { soundKey, splitWords, type WordResult } from "./compare.ts";

/** `said` is the part of the verse that holds the name, since names are joined together when recited. */
export type Name = { word: string; said: string; hi: string; en: string };

const list = (rows: [word: string, said: string, hi: string, en: string][]): Name[] =>
  rows.map(([word, said, hi, en]) => ({ word, said, hi, en }));

// Meanings are in our own words and follow the commonly given sense. Pratyush approved these on 25 Dec 2026.
export const names: Record<string, Name[]> = {
  "vishnu-sahasranamam-1": list([
    ["विश्वम्", "विश्वं", "जो स्वयं यह सारा जगत हैं", "the one who is the whole universe"],
    ["विष्णुः", "विष्णुर्", "जो हर जगह व्याप्त हैं", "the one who is present everywhere"],
    ["वषट्कारः", "वषट्कारो", "जिनके लिए यज्ञ में ‘वषट्’ कहकर आहुति दी जाती है", "the one to whom offerings are made with the word “vashat”"],
    ["भूतभव्यभवत्प्रभुः", "भूतभव्यभवत्प्रभुः", "भूत, भविष्य और वर्तमान के स्वामी", "lord of the past, the future and the present"],
    ["भूतकृत्", "भूतकृद्", "सब प्राणियों को रचने वाले", "the maker of all beings"],
    ["भूतभृत्", "भूतभृद्", "सब प्राणियों का पालन करने वाले", "the one who sustains all beings"],
    ["भावः", "भावो", "जो हर वस्तु के रूप में विद्यमान हैं", "the one who exists as everything there is"],
    ["भूतात्मा", "भूतात्मा", "सब प्राणियों की आत्मा", "the self within all beings"],
    ["भूतभावनः", "भूतभावनः", "प्राणियों को जन्म देने और बढ़ाने वाले", "the one who brings beings to life and helps them grow"],
  ]),
  "vishnu-sahasranamam-2": list([
    ["पूतात्मा", "पूतात्मा", "जिनका स्वरूप पवित्र है", "the one whose nature is pure"],
    ["परमात्मा", "परमात्मा", "सबसे श्रेष्ठ आत्मा", "the highest self"],
    ["मुक्तानां परमा गतिः", "मुक्तानां परमा गतिः", "मुक्त आत्माओं की परम मंज़िल", "the highest goal of those who are free"],
    ["अव्ययः", "अव्ययः", "जो कभी घटते या नष्ट नहीं होते", "the one who never fades or perishes"],
    ["पुरुषः", "पुरुषः", "शरीर रूपी नगर में रहने वाले", "the one who dwells in the body as in a city"],
    ["साक्षी", "साक्षी", "सब कुछ देखने वाले साक्षी", "the witness of everything"],
    ["क्षेत्रज्ञः", "क्षेत्रज्ञो", "शरीर रूपी क्षेत्र को जानने वाले", "the one who knows the body, called the field"],
    ["अक्षरः", "ऽक्षर", "जिनका कभी नाश नहीं होता", "the imperishable one"],
  ]),
  "vishnu-sahasranamam-3": list([
    ["योगः", "योगो", "जिन्हें योग से पाया जाता है", "the one who is reached through yoga"],
    ["योगविदां नेता", "योगविदां नेता", "योग जानने वालों के मार्गदर्शक", "the guide of those who know yoga"],
    ["प्रधानपुरुषेश्वरः", "प्रधानपुरुषेश्वरः", "प्रकृति और जीवों के स्वामी", "lord of nature and of all souls"],
    ["नारसिंहवपुः", "नारसिंहवपुः", "मनुष्य और सिंह का मिला हुआ रूप धारण करने वाले", "the one who took the form of a man and a lion"],
    ["श्रीमान्", "श्रीमान्", "जिनके साथ लक्ष्मी जी सदा रहती हैं", "the one with whom Lakshmi always dwells"],
    ["केशवः", "केशवः", "सुंदर केशों वाले; केशी असुर का वध करने वाले", "the one with beautiful hair; also, the slayer of the demon Keshi"],
    ["पुरुषोत्तमः", "पुरुषोत्तमः", "सब पुरुषों में श्रेष्ठ", "the highest of all persons"],
  ]),
  "vishnu-sahasranamam-4": list([
    ["सर्वः", "सर्वः", "जो सब कुछ हैं", "the one who is everything"],
    ["शर्वः", "शर्वः", "प्रलय के समय सबको समेट लेने वाले", "the one who draws everything in when the world ends"],
    ["शिवः", "शिवः", "सदा शुद्ध और मंगलमय", "the ever pure and auspicious one"],
    ["स्थाणुः", "स्थाणुर्", "स्थिर और अचल", "the steady, unmoving one"],
    ["भूतादिः", "भूतादिर्", "सब प्राणियों के मूल कारण", "the first cause of all beings"],
    ["निधिरव्ययः", "निधिरव्ययः", "कभी समाप्त न होने वाला ख़ज़ाना", "the treasure that never runs out"],
    ["सम्भवः", "संभवो", "अपनी इच्छा से प्रकट होने वाले", "the one who appears by his own will"],
    ["भावनः", "भावनो", "सबको उनके कर्मों का फल देने वाले", "the one who gives everyone the results of their actions"],
    ["भर्ता", "भर्ता", "जगत को सँभालने वाले", "the one who supports the world"],
    ["प्रभवः", "प्रभवः", "जिनसे सब उत्पन्न होता है", "the one from whom everything arises"],
    ["प्रभुः", "प्रभु", "जो सब कुछ करने में समर्थ हैं", "the all-powerful lord"],
    ["ईश्वरः", "रीश्वरः", "सब पर शासन करने वाले", "the ruler of all"],
  ]),
  "vishnu-sahasranamam-5": list([
    ["स्वयम्भूः", "स्वयंभूः", "जो स्वयं प्रकट हुए", "the one who came to be by himself"],
    ["शम्भुः", "शम्भु", "भक्तों को सुख देने वाले", "the one who brings happiness"],
    ["आदित्यः", "रादित्यः", "सूर्य में बसने वाले; अदिति के पुत्र", "the one who shines in the sun; also, the son of Aditi"],
    ["पुष्कराक्षः", "पुष्कराक्षो", "कमल जैसे नेत्रों वाले", "the lotus-eyed one"],
    ["महास्वनः", "महास्वनः", "जिनका नाद महान है", "the one whose sound is mighty"],
    ["अनादिनिधनः", "अनादिनिधनो", "जिनका न आदि है, न अंत", "the one without beginning or end"],
    ["धाता", "धाता", "विश्व को धारण करने वाले", "the one who holds up the universe"],
    ["विधाता", "विधाता", "कर्म और उनके फल तय करने वाले", "the one who ordains actions and their results"],
    ["धातुरुत्तमः", "धातुरुत्तमः", "सबको धारण करने वाला सबसे श्रेष्ठ तत्त्व", "the highest element, which supports all the others"],
  ]),
  "vishnu-sahasranamam-6": list([
    ["अप्रमेयः", "अप्रमेयो", "जिन्हें मापा या पूरी तरह जाना नहीं जा सकता", "the one who cannot be measured or fully known"],
    ["हृषीकेशः", "हृषीकेशः", "इंद्रियों के स्वामी", "lord of the senses"],
    ["पद्मनाभः", "पद्मनाभो", "जिनकी नाभि से कमल निकला है", "the one from whose navel the lotus grows"],
    ["अमरप्रभुः", "ऽमरप्रभुः", "देवताओं के स्वामी", "lord of the gods"],
    ["विश्वकर्मा", "विश्वकर्मा", "विश्व को रचने वाले", "the one whose work is the universe"],
    ["मनुः", "मनुस्", "मनन करने वाले", "the one who thinks"],
    ["त्वष्टा", "त्वष्टा", "प्रलय के समय सबको सूक्ष्म कर देने वाले", "the one who makes all things subtle when the world ends"],
    ["स्थविष्ठः", "स्थविष्ठः", "अत्यंत विशाल", "the most vast one"],
    ["स्थविरो ध्रुवः", "स्थविरो ध्रुवः", "जो सबसे प्राचीन और स्थिर हैं", "the ancient and steady one"],
  ]),
  "vishnu-sahasranamam-7": list([
    ["अग्राह्यः", "अग्राह्यः", "जो इंद्रियों और मन की पकड़ में नहीं आते", "the one whom the senses and mind cannot grasp"],
    ["शाश्वतः", "शाश्वतः", "जो सदा रहते हैं", "the eternal one"],
    ["कृष्णः", "कृष्णो", "साँवले रंग वाले; सदा आनंद स्वरूप", "the dark one; also, the one who is existence and joy"],
    ["लोहिताक्षः", "लोहिताक्षः", "लाल नेत्रों वाले", "the red-eyed one"],
    ["प्रतर्दनः", "प्रतर्दनः", "प्रलय के समय सबका संहार करने वाले", "the one who destroys everything when the world ends"],
    ["प्रभूतः", "प्रभूतस्", "ज्ञान और ऐश्वर्य से भरपूर", "the one who is rich in wisdom and power"],
    ["त्रिककुब्धाम", "त्रिककुब्धाम", "ऊपर, नीचे और बीच, तीनों दिशाओं के आधार", "the support of the three regions: above, below and between"],
    ["पवित्रम्", "पवित्रं", "जो सबको पवित्र करते हैं", "the one who purifies"],
    ["मङ्गलं परम्", "मङ्गलं परम्", "सबसे बड़ा मंगल", "the highest good fortune"],
  ]),
  "vishnu-sahasranamam-8": list([
    ["ईशानः", "ईशानः", "सब प्राणियों को नियम में रखने वाले", "the one who governs all beings"],
    ["प्राणदः", "प्राणदः", "प्राण देने वाले", "the giver of life"],
    ["प्राणः", "प्राणो", "जो स्वयं प्राण हैं", "the one who is life itself"],
    ["ज्येष्ठः", "ज्येष्ठः", "सबसे पुराने", "the eldest of all"],
    ["श्रेष्ठः", "श्रेष्ठः", "सबसे उत्तम", "the best of all"],
    ["प्रजापतिः", "प्रजापतिः", "सारी प्रजा के स्वामी", "lord of all creatures"],
    ["हिरण्यगर्भः", "हिरण्यगर्भो", "सोने के अंडे से प्रकट हुए ब्रह्मा की आत्मा", "the self of Brahma, who was born from the golden egg"],
    ["भूगर्भः", "भूगर्भो", "जिनके भीतर पृथ्वी समाई है", "the one who holds the earth within himself"],
    ["माधवः", "माधवो", "लक्ष्मी जी के पति", "the husband of Lakshmi"],
    ["मधुसूदनः", "मधुसूदनः", "मधु असुर का वध करने वाले", "the slayer of the demon Madhu"],
  ]),
  "vishnu-sahasranamam-9": list([
    ["ईश्वरः", "ईश्वरो", "सर्वशक्तिमान", "the almighty one"],
    ["विक्रमी", "विक्रमी", "शूरवीर", "the brave one"],
    ["धन्वी", "धन्वी", "धनुष धारण करने वाले", "the one who carries a bow"],
    ["मेधावी", "मेधावी", "महान बुद्धि वाले", "the one of great intelligence"],
    ["विक्रमः", "विक्रमः", "जिन्होंने तीन पगों में जगत नाप लिया", "the one who crossed the world in three strides"],
    ["क्रमः", "क्रमः", "जगत की गति और क्रम के आधार", "the one behind the world’s movement and order"],
    ["अनुत्तमः", "अनुत्तमो", "जिनसे उत्तम कोई नहीं", "the one with none better"],
    ["दुराधर्षः", "दुराधर्षः", "जिन्हें कोई हरा या दबा नहीं सकता", "the one no one can overpower"],
    ["कृतज्ञः", "कृतज्ञः", "सबके कर्मों को जानने वाले", "the one who knows what everyone has done"],
    ["कृतिः", "कृति", "जो सब कर्मों के आधार हैं", "the one who is behind all action"],
    ["आत्मवान्", "रात्मवान्", "अपनी ही महिमा में स्थित", "the one who rests in his own greatness"],
  ]),
  "vishnu-sahasranamam-10": list([
    ["सुरेशः", "सुरेशः", "देवताओं के ईश्वर", "ruler of the gods"],
    ["शरणम्", "शरणं", "दुखियों के लिए शरण", "the refuge of those who suffer"],
    ["शर्म", "शर्म", "परम आनंद स्वरूप", "the one who is supreme joy"],
    ["विश्वरेताः", "विश्वरेताः", "विश्व के बीज", "the seed of the universe"],
    ["प्रजाभवः", "प्रजाभवः", "जिनसे सारी प्रजा उत्पन्न होती है", "the one from whom all creatures are born"],
    ["अहः", "अहः", "दिन की तरह प्रकाशमान", "the one who is bright as day"],
    ["संवत्सरः", "संवत्सरो", "वर्ष, यानी काल के रूप में स्थित", "the one who exists as the year, as time itself"],
    ["व्यालः", "व्यालः", "सर्प की तरह पकड़ में न आने वाले", "the one who, like a serpent, cannot be caught"],
    ["प्रत्ययः", "प्रत्ययः", "ज्ञान स्वरूप", "the one who is knowledge itself"],
    ["सर्वदर्शनः", "सर्वदर्शनः", "सब कुछ देखने वाले", "the one who sees everything"],
  ]),
};

type Part = { text: string; position: number; name: number | null };

/** Cut each word of the verse into the names it holds. Words such as च belong to no name. */
export function partsOf(lines: string[], names: Name[]): Part[][] {
  const queue = names.flatMap((n, name) => splitWords(n.said).map((text) => ({ text, name })));
  let position = 0;
  return lines.map((line) =>
    splitWords(line).flatMap((word) => {
      const at = position++;
      const parts: Part[] = [];
      for (let rest = word; rest && queue.length > 0 && rest.startsWith(queue[0].text); ) {
        const { text, name } = queue.shift()!;
        parts.push({ text, position: at, name });
        rest = rest.slice(text.length);
      }
      return parts.length > 0 ? parts : [{ text: word, position: at, name: null }];
    }),
  );
}

/** How much of each part was heard, from 0 to 1. Works on letters, as names may be joined in any way. */
function shareHeard(parts: string[], transcript: string): number[] {
  const keys = parts.map(soundKey);
  const want = keys.flatMap((key, part) => [...key].map((letter, i) => ({ letter, part, first: i === 0 })));
  const heard = [...splitWords(transcript).map(soundKey).join("")];

  type Move = { cost: number; used: number; took: number; same: boolean };
  // best[i][j] is the cheapest way to line up want[i..] with heard[j..].
  const best: Move[][] = Array.from({ length: want.length + 1 }, () => []);
  for (let i = want.length; i >= 0; i--) {
    for (let j = heard.length; j >= 0; j--) {
      const options: Move[] = [];
      const add = (cost: number, used: number, took: number, same = false) =>
        options.push({ cost: cost + best[i + used][j + took].cost, used, took, same });
      if (i < want.length && j < heard.length) {
        const same = want[i].letter === heard[j];
        add(same ? 0 : 1.5, 1, 1, same);
      }
      if (i < want.length) {
        add(1, 1, 0);
        // A little cheaper, so that skipping one whole name beats losing pieces of two.
        const { length } = keys[want[i].part];
        if (want[i].first) add(length * 0.9, length, 0);
      }
      if (j < heard.length) add(1, 0, 1);
      best[i][j] = options.length > 0
        ? options.reduce((a, b) => (b.cost < a.cost ? b : a))
        : { cost: 0, used: 0, took: 0, same: false };
    }
  }

  const matched = parts.map(() => 0);
  for (let i = 0, j = 0; i < want.length || j < heard.length; ) {
    const { used, took, same } = best[i][j];
    if (same) matched[want[i].part]++;
    i += used;
    j += took;
  }
  return matched.map((n, part) => n / keys[part].length);
}

/**
 * Which names were not said. Only looks in and next to words marked wrong: when प्रभुः is skipped
 * in प्रभवः प्रभुरीश्वरः, the word check may blame its neighbour, which sounds alike.
 */
export function missedNames(lines: string[], names: Name[], results: WordResult[], transcript: string): Name[] {
  const parts = partsOf(lines, names).flat();
  const heard = shareHeard(parts.map((p) => p.text), transcript);
  const doubtful = (position: number) =>
    results.slice(Math.max(0, position - 1), position + 2).some((w) => w.status !== "ok");
  const missed = new Set(parts.flatMap((p, i) => (heard[i] < 0.6 && doubtful(p.position) ? [p.name] : [])));
  return names.filter((_, i) => missed.has(i));
}
