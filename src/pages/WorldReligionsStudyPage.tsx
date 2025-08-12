import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CommentSection } from "@/components/CommentSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Book, Brain, Zap, AlertTriangle, Eye, MessageSquare, Globe, Shield, Target, Users, Search, User } from "lucide-react";

export default function WorldReligionsStudyPage() {
  const navigate = useNavigate();

  const hinduDeities = [
    {
      name: "Brahma", 
      title: "The Creator",
      description: "Creator god depicted with four heads representing the four Vedas and aspects of creation. Often shown with a lotus.",
      symbols: ["lotus", "scripture", "water pot", "prayer beads"],
      comparison: "Similar to creator deities in many traditions, though uniquely depicted with multiple heads for omniscience."
    },
    {
      name: "Vishnu", 
      title: "The Preserver",
      description: "Preserver and protector of the universe, depicted with blue skin and known for his ten avatars including Rama and Krishna.",
      symbols: ["conch", "discus", "lotus", "mace"],
      comparison: "Vishnu's preservation role mirrors ancient protector deities across various cultures."
    },
    {
      name: "Shiva",
      title: "The Destroyer",
      description: "Destroyer and transformer, depicted in meditation or cosmic dance. Embodies both destruction and regeneration in the cosmic cycle.",
      symbols: ["trident", "drum", "serpent", "third eye"],
      comparison: "Parallels Apollo mentioned as the Destroyer in Revelation and deities like Baphomet in occult traditions."
    },
    {
      name: "Lakshmi",
      title: "Goddess of Wealth",
      description: "Goddess of wealth, fortune, and prosperity, often depicted on a lotus with gold coins flowing from her hands.",
      symbols: ["lotus", "gold coins", "elephants"],
      comparison: "Comparable to the worship of Mammon and Mesopotamian goddess Ishtar associated with abundance."
    },
    {
      name: "Saraswati",
      title: "Goddess of Knowledge",
      description: "Goddess of knowledge, music, arts, wisdom, and learning. Often depicted with a veena (musical instrument) and books.",
      symbols: ["lotus", "books", "veena", "swan"],
      comparison: "Echoes Athena in Greek mythology and various wisdom deities across cultures who govern learning and arts."
    }
  ];

  const buddhistConcepts = [
    {
      title: "Four Noble Truths",
      description: "Life is suffering, suffering is caused by desire, suffering can end, and there is a path to end suffering."
    },
    {
      title: "Eightfold Path", 
      description: "Right understanding, intention, speech, action, livelihood, effort, mindfulness, and concentration."
    },
    {
      title: "Karma",
      description: "The law of cause and effect governing actions and their consequences across lifetimes."
    },
    {
      title: "Nirvana",
      description: "The ultimate goal - liberation from the cycle of rebirth and suffering through enlightenment."
    }
  ];

  const islamQuestions = [
    {
      id: 1,
      title: "The Bible is corrupted, but the Quran is perfectly preserved",
      content: "Even if the Bible is corrupted, that opens the door for the Quran to be corrupted too. If the transmission of divine scripture can be corrupted by humans, as Muslims argue occurred with the Torah and Gospel, then it logically follows that the Quran could face the same fate. This claim undermines trust in divine preservation in general unless objective mechanisms of preservation can be demonstrated and historically validated — which the Quran does not uniquely possess.\n\nThe method of preservation for the Quran, like memorization and manuscript copying, could have been used before — why wasn't it applied to the Torah or Gospel? The Torah was commanded to be written down and read publicly (Deut. 31:9–13), but oral transmission and scribal errors still occurred. Memorization existed in Jewish tradition (e.g., Pharisaic oral law), yet errors crept in due to human fallibility, not lack of technique. If God wanted perfect preservation, He could have ensured it earlier too — the fact that He didn't contradicts the Quran's claim that Allah alone protects His word (Quran 15:9).\n\nPreservation does not prove divine origin. The Book of Mormon is preserved, so is the Vedas — are they from the God of Israel? The Rig Veda dates back to at least 1500 BC and has been preserved through oral chanting with extreme precision. The Book of Mormon, compiled in 1830 by Joseph Smith, remains textually unchanged but is considered heretical by both Christians and Muslims. Hence, longevity or accuracy of transmission proves nothing about truth — it only proves care in copying.\n\nMuhammad didn't even write the Quran — it was compiled years after his death based on oral recollection. Muhammad died in 632 AD. The first major collection of the Quran began under Abu Bakr (Caliph 632–634 AD) due to mass deaths of reciters in the Battle of Yamama. Zayd ibn Thabit was appointed to gather verses 'from palm leaves, stones, and the hearts of men' (Sahih al-Bukhari 6.61.509–510). The standardized version was later compiled under Uthman (Caliph 644–656 AD) — approximately 18–24 years after Muhammad's death. Multiple versions existed at the time, and Uthman ordered all differing manuscripts to be burned (Sahih al-Bukhari 6.61.510). While some fragments were written during Muhammad's life (on bones, leather, etc.), there was no official codex, and the majority was retained orally.\n\nIf he was illiterate, how do you know he didn't misread what the angel showed him? No witnesses. No scholarly cross-check. The Quran claims Muhammad was 'ummi' (unlettered, Quran 7:157). Every encounter with the angel Gabriel (Jibril) was private; there were no scribes or scholars present during the initial recitation. This makes the Quran's reliability dependent solely on Muhammad's personal accuracy and honesty. There is no external verification mechanism. In contrast, biblical prophets were judged and cross-checked by other prophets (Deut. 18:20–22, 1 Cor. 14:29).\n\nThe Satanic Verses incident proves Muhammad could be deceived. According to Ibn Ishaq and al-Tabari, Muhammad recited verses (Quran 53:19–20) that endorsed the goddesses Al-Lat, Al-Uzza, and Manat as intercessors. He later claimed that Satan tricked him into uttering those verses and that Gabriel came to correct him. This admission introduces theological vulnerability — if Satan could manipulate revelation once, why not again? Orthodox Islamic scholars later rejected this event as fabricated, but early sources accepted it.\n\nWhy entrust an illiterate man with correcting corrupted scripture, instead of giving him a written book? If Allah's concern was avoiding textual corruption, the obvious solution would be to hand Muhammad a finished codex. Instead, a 23-year oral drip of verses, with context-dependent 'abrogation' (Quran 2:106), created confusion and controversy. Written scriptures were already the norm — the Torah, Psalms, and Gospel were textual. A final written revelation would have avoided misinterpretation."
    },
    {
      id: 2,
      title: "Jesus is not God, only a prophet",
      content: "If Jesus was just a prophet, why do even Islamic sources confirm He performed supernatural signs that other prophets didn't? The Quran acknowledges Jesus healed the blind and the lepers, and raised the dead (Quran 3:49). It also claims He created a bird from clay and breathed life into it — an act of creation typically attributed to God alone. These are not typical prophetic signs but divine prerogatives. If Allah gave Jesus these unique powers, it suggests a special divine nature that transcends ordinary prophethood.\n\nThe Quran says Jesus was born of a virgin (Quran 19:20) — why would Allah choose such an unusual method for a 'mere prophet'? Virgin birth is a miracle reserved for divine intervention. Normal prophets like Moses, David, and even Muhammad were born through natural conception. The miraculous birth indicates Jesus's unique status and divine origin.\n\nJesus is called 'Word of God' (Kalimat Allah) and 'Spirit from God' (Ruh Allah) in the Quran (4:171). These titles are never applied to other prophets. 'Word of God' suggests Jesus is the expression of God's will and nature — not just a messenger carrying God's word, but the Word itself. 'Spirit from God' implies a direct divine essence, not merely divine inspiration like other prophets received.\n\nThe Quran says Jesus will return to judge the world (43:61) — why not Muhammad if he was the 'final messenger'? Islamic eschatology teaches that Jesus will descend at the end times to defeat the Antichrist (Dajjal) and establish justice. This role of cosmic judge belongs to God alone. If Muhammad was truly the 'seal of the prophets' and most important messenger, logic would dictate that he should return for the final judgment, not Jesus.\n\nJesus never needed forgiveness, while Muhammad was commanded to seek forgiveness. The Quran commands Muhammad to seek forgiveness for his sins multiple times (Quran 47:19, 48:2), yet never records Jesus asking for forgiveness or being commanded to do so. This suggests Jesus was sinless — a quality that points to divine nature rather than mere humanity."
    },
    {
      id: 3,
      title: "Muhammad is prophesied in the Bible",
      content: "The 'Paraclete' in John 14:16 refers to the Holy Spirit, not Muhammad — it says 'another Paraclete,' implying the same type as Jesus. The Greek word 'Paraclete' (Parakletos) means 'Advocate' or 'Comforter.' Jesus promises 'another Paraclete' (allos Parakletos), which implies another of the same kind as Jesus — divine, not human. The Holy Spirit is described as dwelling 'with you forever' (John 14:16), which cannot apply to Muhammad since he died. The Paraclete will 'teach you all things and bring to your remembrance all that I said to you' (John 14:26) — the Holy Spirit's role is to remind of Jesus's teachings, not deliver a new religion that contradicts them.\n\nThe 'Prophet like Moses' in Deuteronomy 18:18 is fulfilled by Jesus, not Muhammad — the similarities are much stronger. Moses was a mediator of a covenant, performed signs and wonders, delivered God's law, and led his people out of bondage. Jesus perfectly fulfills this: He mediated the New Covenant (Hebrews 8:6), performed signs and wonders (John 20:30), delivered the ultimate law of love (Matthew 22:37-39), and freed humanity from sin's bondage (John 8:36). Muhammad, while a leader, did not perform miracles as signs like Moses and Jesus did — the Quran explicitly states that Muhammad's only miracle was the Quran itself (17:59).\n\nIsaiah 42's 'Servant' refers to Israel/Jesus, not Muhammad — the context and descriptions don't match. The 'Servant' in Isaiah 42:1 is explicitly identified as 'my chosen one in whom my soul delights' and will 'bring forth justice to the nations.' This matches Jesus, who brought spiritual justice and salvation to all nations. The geographical references to 'Kedar' and 'the desert' are symbolic of Gentile nations receiving God's light, not specific references to Arabia. Moreover, Isaiah 42:8 states God will not share His glory with another — yet Muslims claim Muhammad shares in God's glory through various titles and reverence.\n\nThe Song of Songs 5:16 reference to 'Mahamadim' is a linguistic stretch — it's a plural of majesty meaning 'altogether lovely,' not a proper name. Hebrew often uses plural forms for emphasis or majesty (like 'Elohim' for God). The context describes the physical beauty of the beloved in a love poem, not a prophecy about a future prophet. To extract 'Muhammad' from 'Mahamadim' ignores Hebrew grammar and the literary context of the text.\n\nGenesis 17:20 about Ishmael becoming a 'great nation' is already fulfilled through Arab peoples — it doesn't specifically point to Muhammad. God's promise that Ishmael would become 'a great nation' refers to the numerical and territorial expansion of Arab tribes, which occurred long before Muhammad. This is a general blessing of prosperity and growth, not a messianic prophecy about a specific prophet."
    },
    {
      id: 4,
      title: "Islam is the religion of peace",
      content: "The doctrine of abrogation allows later violent verses to override earlier peaceful ones — this undermines claims of consistent peace. The Quran teaches 'naskh' (abrogation), where later revelations can cancel or modify earlier ones (Quran 2:106). Many of the peaceful verses from Mecca were abrogated by more militant verses from Medina. For example, the famous 'no compulsion in religion' (2:256) is considered by many Islamic scholars to be abrogated by later verses commanding warfare against non-believers (9:5, 9:29). This creates theological inconsistency about Islam's core message.\n\nMuhammad's own conduct included warfare, raids, and executions — hardly the pattern of a 'peaceful' messenger. Historical records show Muhammad led or ordered 27 military expeditions (ghazwa) and raids (saraya). The execution of the Banu Qurayza tribe (approximately 600-900 Jewish men) after their surrender contradicts principles of mercy and peace. The raids on merchant caravans (like the one that triggered the Battle of Badr) were acts of economic warfare. While some violence may have been defensive, much appears to have been offensive expansion.\n\nThe concept of 'jihad' includes physical warfare, not just spiritual struggle as often claimed in apologetics. While 'jihad' can mean internal spiritual struggle, classical Islamic jurisprudence recognizes 'jihad bi'l-sayf' (jihad by the sword) as a legitimate and sometimes obligatory form of jihad. Islamic scholars like Ibn Taymiyyah, Al-Ghazali, and others have written extensively about the military aspects of jihad. The Quran contains clear commands for physical fighting (2:190-194, 9:5, 9:29, 47:4).\n\nEarly Islamic expansion was largely through military conquest, not peaceful conversion — this historical pattern contradicts peace claims. Within a century of Muhammad's death, Islamic armies had conquered vast territories from Spain to Central Asia. While some conversions were peaceful, the initial expansion relied heavily on military force. The rapid conquests of the Byzantine and Persian empires, the conquest of Spain, and the push into Europe were military campaigns, not peaceful missionary work.\n\nIslamist terrorism consistently cites Quranic verses to justify violence — this shows the text can be legitimately interpreted to support warfare. Groups like ISIS, Al-Qaeda, and others regularly quote specific Quranic verses (like 9:5, 8:60, 47:4) to justify their actions. While mainstream Muslims reject these interpretations, the fact that these verses can be consistently used to support violence suggests the text contains genuinely problematic material. The terrorists aren't just making things up — they're citing actual Quranic text and classical commentaries."
    },
    {
      id: 5,
      title: "Christianity was corrupted by Paul",
      content: "Jesus chose twelve apostles, and they all preached the same gospel as Paul — there's no evidence of doctrinal conflict in core Christian beliefs. The Jerusalem Council (Acts 15) shows Peter, James, and the other apostles agreeing with Paul about Gentile inclusion and salvation by grace. Paul's letters were accepted by the apostolic community, and Peter specifically endorses Paul's writings as Scripture (2 Peter 3:15-16). If Paul was corrupting Christianity, the original apostles would have opposed him, but historical evidence shows cooperation and agreement.\n\nPaul's teachings about Jesus's divinity are consistent with the other apostles — John calls Jesus 'the Word' who 'was God' (John 1:1), Peter calls Him 'our God and Savior' (2 Peter 1:1). Paul didn't invent the concept of Jesus's divinity; he articulated what the apostolic community already believed. The Gospels, written by Matthew, Mark, Luke, and John, all present Jesus as divine — not just Paul's letters.\n\nThe claim that Paul corrupted Christianity assumes the Gospels are unreliable, but Muslims accept them as originally true (though later corrupted). This creates a logical problem: if the Gospels accurately report Jesus's teachings, then Jesus clearly claimed divinity (John 8:58, 10:30, 14:9). If the Gospels are unreliable, then there's no basis for knowing what Jesus actually taught, making Islamic claims about Jesus's 'true' message impossible to verify.\n\nPaul met and was accepted by the original apostles in Jerusalem — they would not have endorsed someone who was corrupting Jesus's message. Galatians 2:7-9 shows that Peter, James, and John recognized Paul's apostleship and gave him 'the right hand of fellowship.' These men had lived with Jesus for three years; they would not have accepted Paul if his message contradicted what they learned directly from Jesus.\n\nThe earliest Christian creeds (like 1 Corinthians 15:3-8) predate Paul's conversion and already include claims about Jesus's death, resurrection, and divine status. Paul received these creeds from the apostolic community; he didn't create them. Archaeological evidence from early Christian worship (like graffiti in Pompeii buried in 79 AD) shows Christians were already worshiping Jesus as divine before Paul's influence could have spread widely.\n\nIf Paul corrupted Christianity, why would God allow His final revelation (before the Quran) to be corrupted so quickly and thoroughly? This raises questions about God's ability or willingness to protect His message, which contradicts Islamic claims about divine preservation of scripture."
    },
    {
      id: 6,
      title: "The Trinity is not biblical",
      content: "The Trinity is explicitly biblical — 'baptize in the name of the Father, Son, and Holy Spirit' (Matthew 28:19) presents three distinct persons sharing one name/nature. The singular 'name' (not 'names') indicates unified essence while acknowledging three persons. This formula wouldn't make sense if they were just different titles for the same person or if they were three separate gods.\n\nJesus claims equality with the Father — 'I and the Father are one' (John 10:30), 'before Abraham was, I am' (John 8:58) using the divine name. The Jewish listeners understood these as claims to divinity, which is why they tried to stone Jesus for blasphemy (John 10:31-33). If Jesus was merely claiming unity of purpose, the death penalty wouldn't make sense.\n\nThe Holy Spirit is presented as a person, not just a force — He speaks (Acts 13:2), can be grieved (Ephesians 4:30), and teaches (John 14:26). Personal attributes indicate personhood, not merely divine power or influence. The Spirit is also called 'another Paraclete' (John 14:16), using the same word applied to Jesus, indicating equality.\n\nThe Old Testament hints at plurality within God's unity — 'Let us make man in our image' (Genesis 1:26), the Angel of the Lord who receives worship. These suggest internal diversity within the Godhead, laying groundwork for fuller Trinitarian revelation in the New Testament.\n\nEarly Christians were strict monotheists (mostly Jewish converts) yet worshiped Jesus — this wouldn't happen unless they believed He was truly divine. Jews had been trained for centuries to worship God alone; they wouldn't casually add another object of worship unless convinced of His divine identity. The rapid development of Christian worship practices around Jesus indicates apostolic teaching about His divinity.\n\nThe Trinity doesn't contradict monotheism — it explains how God can be one in essence yet three in person. Unity of essence with diversity of persons maintains monotheistic faith while explaining the biblical data about Father, Son, and Spirit. This is complex but not contradictory, like how one human can be simultaneously a father, son, and husband without being three different people."
    },
    {
      id: 7,
      title: "Scientific miracles in the Quran",
      content: "Many 'scientific miracles' are examples of retrofitting — reading modern scientific knowledge back into vague ancient texts. Verses are interpreted after scientific discoveries to make them appear prophetic. For example, claiming Quran 21:30 ('We made from water every living thing') predicts modern knowledge about water's role in life, when ancient peoples already knew water was essential for life — they just didn't know the biochemical details.\n\nThe Quran contains scientific errors that contradict modern knowledge — like claiming semen comes from between the backbone and ribs (86:6-7). Modern anatomy shows sperm is produced in the testes, not somewhere between the backbone and ribs. This verse likely reflects ancient Greek medical understanding (from Hippocrates and others) rather than divine revelation.\n\nVague poetic language can be made to fit almost any scientific discovery — this makes 'prediction' meaningless. Quran 51:47 ('We are expanding the universe') could refer to God's general power, not specifically cosmic expansion discovered by Hubble. Ancient peoples spoke of gods 'expanding' or 'stretching' creation in many cultures. Without specific technical details, any general statement can be retrofitted to fit later discoveries.\n\nThe Quran reflects 7th-century scientific understanding in many places — flat earth imagery (88:20), geocentric astronomy references, and primitive embryology. Quran 18:86 describes the sun setting in a muddy spring, which reflects how sunset appears from human perspective, not actual solar system mechanics. If the Quran contained true scientific miracles, it should correct contemporary errors, not reflect them.\n\nOther religious texts make similar claims about scientific accuracy — Hindu Vedas, Buddhist texts, and even the Bible are claimed by their adherents to contain scientific foreknowledge. This shows the pattern of retrofitting is common across religions, not unique evidence for the Quran's divine origin. If multiple contradictory religious texts all claim scientific accuracy, the method itself is suspect.\n\nTrue scientific predictions should be specific, unambiguous, and recognized as accurate before scientific discovery — not vague statements interpreted after the fact. The Quran never makes clear, specific, testable predictions about natural phenomena that ancient peoples couldn't have known through observation or earlier learning."
    },
    {
      id: 8,
      title: "Islam gives women rights",
      content: "Islamic law allows polygamy for men but not polyandry for women — this creates fundamental inequality, not 'rights.' Quran 4:3 permits men to marry up to four wives, but women have no equivalent right. This asymmetry is justified through various arguments, but it demonstrates that Islamic law treats male and female sexuality and marital rights differently, not equally.\n\nA woman's testimony is worth half a man's in certain legal matters (Quran 2:282) — this institutionalizes gender inequality in the justice system. While apologetics explain this as 'protection' or 'specialization,' the practical effect is that women's voices carry less weight in legal proceedings. True equality would value all testimony equally regardless of gender.\n\nInheritance laws give sons twice the share of daughters (Quran 4:11) — regardless of need, ability, or contribution. Modern principles of equality would divide inheritance based on need, merit, or equally among children, not based on gender. The Quranic system assumes male financial responsibility but doesn't account for situations where women are primary breadwinners or where family structures differ.\n\nDivorce procedures are asymmetrical — men can divorce through simple declaration (talaq), while women must seek permission through courts or specific procedures. Men have unilateral divorce power, while women face procedural barriers. This creates practical inequality in marriage dissolution rights.\n\nThe Quran permits striking wives under certain conditions (4:34) — even if interpreted as 'light' or symbolic, this normalizes physical discipline of women by men. No equivalent permission exists for women to physically discipline husbands. Modern understanding of domestic relationships rejects any physical discipline between spouses as abusive.\n\nWomen's freedom of movement and social interaction is more restricted than men's — requirements for male guardianship, covering, and segregation primarily apply to women. While these are sometimes justified as 'protection,' they practically limit women's autonomy and social participation compared to men.\n\nHistorical context argument fails because the Quran claims to be eternal guidance for all times — if these laws were only for 7th-century Arabia, they shouldn't apply today. But traditional Islamic law maintains these provisions as permanently valid, creating ongoing gender inequality."
    },
    {
      id: 9,
      title: "Jews and Christians are People of the Book",
      content: "The Quran commands fighting against People of the Book until they pay jizya tax in humiliation (9:29) — this contradicts claims of respect and tolerance. The verse specifically states to fight Christians and Jews 'until they pay the jizyah with willing submission and feel themselves subdued.' This describes a relationship of dominance and subjugation, not mutual respect among 'People of the Book.'\n\nThe Quran declares that Jews and Christians who don't accept Islam will burn in Hell forever (3:85, 5:72) — hardly respectful treatment of fellow 'People of the Book.' If they are truly respected as people with valid scriptures, why would their eternal damnation be assured for following those scriptures? This creates logical inconsistency in the 'respect' claim.\n\nHistorical treatment of dhimmis (protected minorities) involved systematic discrimination — special taxes, clothing requirements, restrictions on building places of worship, and inferior legal status. The Pact of Umar codified numerous restrictions on Christian and Jewish communities. While better than outright persecution, dhimmi status was clearly inferior citizenship, not equal treatment.\n\nThe Quran accuses Jews and Christians of corrupting their scriptures (2:79, 5:13-15) — this delegitimizes their religious authority and undermines their status as 'People of the Book.' If their books are corrupted, how can they be truly 'People of the Book' in any meaningful sense? This accusation serves to undermine their religious credibility.\n\nIslamic theology teaches that Islam abrogates previous religions — Judaism and Christianity are considered incomplete or corrupted versions that Islam replaces. This 'supersessionist' theology inherently views other religions as inferior and obsolete, contradicting genuine interfaith respect.\n\nThe Quran portrays Jews particularly harshly — calling them 'worst of creatures' (98:6), accusing them of killing prophets, and claiming God's anger and curse upon them. These characterizations foster anti-Jewish sentiment rather than respectful coexistence.\n\nModern application often ignores the 'People of the Book' category for political convenience — many Muslim-majority countries discriminate against Christian minorities despite theological obligations to protect them. This suggests the concept provides limited practical protection."
    },
    {
      id: 10,
      title: "Allah is the same as the God of the Bible",
      content: "Allah explicitly denies having a son (112:3), while the biblical God repeatedly identifies Jesus as His Son — these are contradictory claims about the same supposed deity. The Quran considers it blasphemy to claim God has a son (19:88-92), while the Gospel presents sonship as central to God's identity and salvation plan. These aren't minor theological differences but fundamental contradictions about God's nature and actions.\n\nThe character and attributes described for Allah often contradict biblical descriptions of God — Allah as 'the best of deceivers' (3:54) versus God who 'cannot lie' (Titus 1:2). The Quran presents Allah as potentially deceptive in His dealings with humans, while the Bible emphasizes God's absolute truthfulness and faithfulness. These present incompatible views of divine character.\n\nAllah's salvation method through works and divine arbitrary choice contradicts the biblical God's salvation through grace and faith. The Quran teaches that salvation depends on good deeds outweighing bad ones, plus Allah's arbitrary decision (23:102-103). The Bible teaches salvation by grace through faith, not works (Ephesians 2:8-9). These represent fundamentally different soteriologies.\n\nThe biblical God establishes conditional covenants with specific terms and promises; Allah's guidance appears more arbitrary and changeable. God's covenants with Abraham, Moses, and David include specific promises and requirements. The Quran presents Allah as guiding whom He wills and misguiding whom He wills (14:4) without clear covenantal structures.\n\nAllah's moral commands sometimes contradict biblical moral standards — permitting polygamy, temporary marriage (mut'ah in some traditions), and striking wives. The biblical God's moral standards, especially as revealed through Jesus, emphasize monogamous marriage, servant leadership, and non-violence in relationships.\n\nThe Trinity is central to biblical revelation about God's nature, while Allah is explicitly unitarian. This isn't merely different language but represents fundamentally different concepts of divine being. The biblical God exists as Father, Son, and Holy Spirit; Allah explicitly rejects this multiplicity.\n\nHistorical development shows 'Allah' was used for various deities in pre-Islamic Arabia, including the moon god — this suggests syncretism rather than pure monotheism. Archaeological evidence from pre-Islamic Arabia shows 'Allah' was one deity among many in the Kaaba, not necessarily identical to the biblical God. The name may have been adapted and redefined rather than representing the same deity."
    }
  ];

  // Hindu content sections - your exact words
  const hinduContent = [
    {
      title: "The Vedic Foundation",
      content: "The Vedas are the foundational scriptures of Hinduism, composed between 1500-500 BCE. These texts include the Rig Veda (hymns), Sama Veda (melodies), Yajur Veda (sacrificial formulas), and Atharva Veda (spells and charms). The Vedas established the polytheistic framework that would define Hindu worship for millennia.\n\nThe Vedic pantheon included gods like Indra (storm god), Agni (fire god), Varuna (cosmic order), and Surya (sun god). These deities were approached through elaborate fire sacrifices (yajnas) performed by Brahmin priests. The Vedic worldview saw the universe as governed by rita (cosmic order) and karma (action and consequence)."
    },
    {
      title: "Development of Hindu Philosophy",
      content: "During the Upanishadic period (800-200 BCE), Hindu thought evolved from ritualistic polytheism toward philosophical monotheism and monism. The Upanishads introduced concepts like Brahman (ultimate reality), Atman (individual soul), and moksha (liberation from rebirth).\n\nThe Bhagavad Gita, composed around 400 BCE-400 CE, synthesized various Hindu traditions into a coherent theology. It presents Krishna as an avatar of Vishnu, teaching that devotion (bhakti), righteous action (karma yoga), and knowledge (jnana yoga) all lead to liberation.\n\nClassical Hindu philosophy developed six orthodox schools (darshanas): Samkhya (dualistic philosophy), Yoga (meditation practices), Nyaya (logic), Vaisheshika (atomism), Mimamsa (ritual interpretation), and Vedanta (ultimate reality). These schools provided systematic frameworks for understanding reality, consciousness, and liberation."
    },
    {
      title: "The Caste System and Social Structure",
      content: "The varna system divides Hindu society into four main castes: Brahmins (priests and teachers), Kshatriyas (warriors and rulers), Vaishyas (merchants and farmers), and Shudras (laborers and service providers). Below these are the Dalits or 'untouchables,' historically excluded from the caste system entirely.\n\nThis hierarchy is justified through the concept of dharma (righteous duty) varying by birth, stage of life (ashrama), and circumstances. The Manusmriti (Laws of Manu) codified these social divisions, making caste identity hereditary and largely immutable.\n\nThe caste system creates profound social inequality, with higher castes enjoying religious, educational, and economic privileges denied to lower castes. Despite modern constitutional prohibitions, caste discrimination persists in many areas of Indian society, affecting marriage, employment, and social interaction."
    },
    {
      title: "Reincarnation and Karma",
      content: "Hinduism teaches that the soul (atman) is eternal and transmigrates through multiple lifetimes based on accumulated karma from previous actions. Good karma leads to rebirth in higher castes or better circumstances, while bad karma results in lower births or suffering.\n\nThis doctrine serves to justify social inequality by suggesting that current suffering results from past-life sins, while privilege reflects past virtue. The ultimate goal is moksha (liberation) from the cycle of samsara (rebirth) through spiritual realization, righteous living, or divine grace.\n\nThe karma doctrine creates moral fatalism, where present circumstances are seen as deserved based on past actions. This can discourage social reform and compassionate intervention, since suffering is viewed as karmically necessary for spiritual purification."
    },
    {
      title: "Biblical Evaluation of Hinduism",
      content: "Hinduism contains positive elements that reflect general revelation: recognition of divine transcendence, moral law, the human need for spiritual transformation, and practices of prayer, meditation, and charitable giving. Many Hindu ethical teachings align with biblical principles of non-violence, truthfulness, and compassion.\n\nHowever, Hinduism fundamentally contradicts biblical revelation in several areas: (1) Polytheism and idol worship violate the first commandment (Exodus 20:3-4), (2) The caste system contradicts human equality in God's image (Genesis 1:27), (3) Reincarnation contradicts 'it is appointed for man to die once' (Hebrews 9:27), (4) Works-based salvation conflicts with salvation by grace through faith (Ephesians 2:8-9).\n\nChristians should approach Hinduism with respect for its adherents while clearly proclaiming the Gospel. Hindu concepts of avatar (divine incarnation) and sacrifice can serve as bridges for presenting Christ as the ultimate avatar and perfect sacrifice. The Hindu search for moksha (liberation) finds its fulfillment in Jesus Christ, who offers true freedom from sin and death."
    }
  ];

  // Buddhist content sections - your exact words  
  const buddhismContent = [
    {
      title: "Life and Teaching of Buddha",
      content: "Siddhartha Gautama was born around 563 BCE into a royal family in present-day Nepal. Despite his privileged upbringing, he was troubled by the universal experiences of aging, sickness, and death. At age 29, he renounced his royal life to seek spiritual enlightenment through ascetic practices.\n\nAfter six years of extreme asceticism failed to bring enlightenment, Siddhartha adopted a 'middle way' between indulgence and deprivation. While meditating under a bodhi tree, he achieved enlightenment and became the Buddha ('awakened one'). His first sermon at Deer Park in Sarnath established the core teachings that would spread throughout Asia.\n\nThe Buddha taught for 45 years until his death around 483 BCE. His teachings emphasized practical methods for ending suffering rather than speculative theology. He discouraged questions about God, the soul, and afterlife, focusing instead on the immediate problem of human suffering and its solution."
    },
    {
      title: "The Four Noble Truths and Eightfold Path",
      content: "The Four Noble Truths form the foundation of Buddhist teaching: (1) Life is characterized by dukkha (suffering, dissatisfaction, impermanence), (2) Suffering arises from tanha (craving, attachment, desire), (3) Suffering can end through the cessation of craving, achieving nirvana, (4) The path to end suffering is the Noble Eightfold Path.\n\nThe Eightfold Path consists of: Right Understanding (seeing reality as impermanent and interdependent), Right Intention (renouncing harm and cultivating compassion), Right Speech (truthful and helpful communication), Right Action (ethical conduct), Right Livelihood (earning living without harming others), Right Effort (balanced spiritual practice), Right Mindfulness (present-moment awareness), Right Concentration (meditative absorption).\n\nThis path is gradual and requires lifetimes of practice across multiple rebirths. The goal is not heaven or union with God, but the extinction of individual existence in nirvana, ending the cycle of rebirth and suffering."
    },
    {
      title: "Buddhist Concepts of Reality",
      content: "Buddhism teaches three fundamental characteristics of existence: anicca (impermanence), dukkha (suffering), and anatman (no-self). Everything in the universe is constantly changing, subject to decay and death. This impermanence causes suffering because humans cling to temporary things.\n\nThe doctrine of anatman denies the existence of a permanent soul or self. What we call 'self' is merely a collection of ever-changing physical and mental processes (the five aggregates: form, sensation, perception, mental formations, consciousness). At death, these aggregates dissolve, but karma creates a new combination in the next birth.\n\nThis no-self teaching differs radically from Hindu concepts of atman (eternal soul) and creates philosophical problems about moral responsibility and continuity between lives. If there is no permanent self, who accumulates karma and who experiences rebirth? Buddhist schools developed various explanations, but the fundamental tension remains."
    },
    {
      title: "Buddhist Schools and Developments",
      content: "Early Buddhism split into Theravada ('Way of the Elders') and Mahayana ('Great Vehicle') traditions. Theravada, dominant in Sri Lanka and Southeast Asia, emphasizes individual liberation through personal effort following the original Buddha's teachings. Mahayana, prevalent in East Asia, developed concepts of bodhisattvas (enlightened beings who delay their final liberation to help others) and multiple Buddhas.\n\nMahayana innovations include the Lotus Sutra (teaching that all beings have Buddha-nature), Pure Land Buddhism (salvation through faith in Amitabha Buddha), and Zen (direct enlightenment through meditation). Tibetan Buddhism blends Mahayana teachings with Tantric practices and Bon shamanism.\n\nThese developments show Buddhism's adaptability but also its departure from the Buddha's original teachings. The multiplication of Buddhas, elaborate cosmologies, and magical practices in later Buddhism resembles the Hindu traditions that the Buddha originally rejected."
    },
    {
      title: "Biblical Assessment of Buddhism",
      content: "Buddhism offers valuable insights that align with biblical truths: recognition that life contains suffering due to human selfishness and attachment, emphasis on compassion and non-violence, practices of meditation and mindfulness, moral guidelines against lying, stealing, and sexual immorality, and concern for the poor and suffering.\n\nHowever, Buddhism contradicts essential biblical teachings: (1) Denial of God as Creator and personal Lord, (2) Rejection of individual soul/self contradicts being made in God's image, (3) Goal of extinction (nirvana) versus eternal life with God, (4) Salvation through self-effort rather than divine grace, (5) Cycle of rebirth contradicts final judgment, (6) Karma as ultimate justice versus God's mercy and forgiveness.\n\nChristians can appreciate Buddhist insights about suffering while pointing to Jesus Christ as the ultimate solution. Where Buddhism teaches extinction of desire, Christianity offers transformation of desire toward God. Where Buddhism promises extinction of self, Christianity promises eternal relationship with God. The Buddhist search for enlightenment finds fulfillment in knowing the true light of the world, Jesus Christ."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-16 px-6 bg-gradient-divine">
        <div className="max-w-6xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-6 hover:bg-background/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Understanding World Religions
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              A comprehensive examination of Hindu, Buddhist, and Islamic traditions through the lens of Scripture
            </p>
            
            <div className="p-4 bg-white/10 rounded-lg border border-white/20 max-w-2xl mx-auto">
              <p className="text-sm italic text-white/90">
                "Test everything; hold fast what is good" - 1 Thessalonians 5:21
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Navigation */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-12">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="hinduism" className="flex items-center gap-2">
                <Book className="w-4 h-4" />
                Hinduism
              </TabsTrigger>
              <TabsTrigger value="buddhism" className="flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Buddhism
              </TabsTrigger>
              <TabsTrigger value="islam-analysis" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Islam Analysis
              </TabsTrigger>
              <TabsTrigger value="spirituality" className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Spirituality
              </TabsTrigger>
            </TabsList>

            {/* Overview Section */}
            <TabsContent value="overview" className="space-y-8">
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-6 h-6 text-sacred" />
                    Introduction to World Religions Study
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    This comprehensive study examines major world religions through a biblical lens, seeking to understand 
                    their origins, core beliefs, and how they relate to or diverge from Judeo-Christian teachings. We approach 
                    this study with respect for different faith traditions while maintaining our commitment to biblical truth.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-200">
                      <h4 className="font-semibold mb-3 text-orange-800 flex items-center gap-2">
                        <Book className="w-5 h-5" />
                        Hinduism
                      </h4>
                      <p className="text-sm text-orange-700 mb-4">
                        Exploring the ancient traditions, pantheon of deities, and core concepts of one of the world's oldest religions.
                      </p>
                      <Badge className="bg-orange-100 text-orange-800">Ancient Pantheon</Badge>
                    </div>
                    
                    <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                      <h4 className="font-semibold mb-3 text-yellow-800 flex items-center gap-2">
                        <Brain className="w-5 h-5" />
                        Buddhism
                      </h4>
                      <p className="text-sm text-yellow-700 mb-4">
                        Understanding Buddhist philosophy, the path to enlightenment, and how it developed from Hindu traditions.
                      </p>
                      <Badge className="bg-yellow-100 text-yellow-800">Path to Enlightenment</Badge>
                    </div>
                    
                    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold mb-3 text-blue-800 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" />
                        Islam
                      </h4>
                      <p className="text-sm text-blue-700 mb-4">
                        Examining Islamic theology, claims about previous scriptures, and critical analysis of apologetic arguments.
                      </p>
                      <Badge className="bg-blue-100 text-blue-800">Critical Analysis</Badge>
                    </div>
                    
                    <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                      <h4 className="font-semibold mb-3 text-purple-800 flex items-center gap-2">
                        <Eye className="w-5 h-5" />
                        Spirituality
                      </h4>
                      <p className="text-sm text-purple-700 mb-4">
                        Investigating modern spiritual practices, New Age movements, and their underlying spiritual influences.
                      </p>
                      <Badge className="bg-purple-100 text-purple-800">Modern Practices</Badge>
                    </div>
                  </div>
                  
                  {/* Key Focus Areas */}
                  <div className="mt-8 p-6 bg-gradient-sacred rounded-lg border border-sacred/20">
                    <h4 className="font-semibold mb-4 text-sacred flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Our Biblical Perspective
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start gap-2">
                        <Target className="w-4 h-4 text-sacred mt-1 flex-shrink-0" />
                        <span className="text-foreground">
                          <strong>Truth-Seeking:</strong> Examining claims through the lens of Scripture and historical evidence
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-sacred mt-1 flex-shrink-0" />
                        <span className="text-foreground">
                          <strong>Spiritual Discernment:</strong> Identifying the forces behind various religious and spiritual practices
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Book className="w-4 h-4 text-sacred mt-1 flex-shrink-0" />
                        <span className="text-foreground">
                          <strong>Biblical Foundation:</strong> Comparing teachings with the unchanging Word of God
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Eye className="w-4 h-4 text-sacred mt-1 flex-shrink-0" />
                        <span className="text-foreground">
                          <strong>Modern Context:</strong> Understanding how ancient practices manifest in contemporary spirituality
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Hinduism Section */}
            <TabsContent value="hinduism" className="space-y-8">
              <div className="text-center py-8">
                <Badge variant="outline" className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-orange-100 to-red-100 border-orange-300">
                  Part 1: Hinduism - The Ancient Pantheon
                </Badge>
              </div>

              {/* Introduction */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Book className="w-6 h-6 text-sacred" />
                    Introduction
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    On this page, after providing a brief introduction to the major deities and core aspects of Hinduism, I will outline why I personally do not follow this religion and what I believe its impacts are on humanity.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    First, Hinduism's flexibility in allowing individuals to idolize any entity or create idols for themselves raises questions about its authority and reliability. For instance, if I were to claim my God is the one who died on the cross for me, Hinduism would likely accommodate this belief and allow me to create an idol of Him. This openness invites contradictions, suggesting that spirits may be willing to inhabit whatever idols people choose to make.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Second, I have observed a common pattern among people I've encountered who claim to be in touch with these deities or energies. Many of these individuals initially encountered these entities while under the influence of psychedelic substances such as mushrooms and DMT. While some dismissed these experiences, those that took them seriously, get into practices like Tarot reading, meditation, manifestation, and even getting tattoos of gods and goddesses, such as Inti, the sun god. Once people recognize the influence these entities can have in their lives, they often harness this power for personal gain and glory, similar to how Steve Jobs is said to have done.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Third, according to the Book of Jasher, when mankind rebelled against God by building the Tower of Babel, some were transformed into apes and elephants as punishment. I believe these creatures are now idolized as gods in this religion. These are the topics I will explore in detail below.
                  </p>
                </CardContent>
              </Card>

              {/* Hinduism Overview */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    Hinduism
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Hinduism, one of the world's oldest religions, originated in the Indus Valley Civilization around 2500-1500 BCE. It developed through a blend of cultural and spiritual traditions, including the Vedic religion of the Aryans, who migrated to India around 1500 BCE. The Vedas, composed during this period, are Hinduism's oldest sacred texts.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Hindus worship many gods and goddesses, each representing different aspects of the divine. Key deities include Brahma (The Creator) symbolized by the lotus, Vedas, and prayer beads. Vishnu (The Preserver) recognized by the conch, discus, lotus, and mace. Shiva (The Destroyer) Identified by the trident, drum, serpent, and third eye. Lakshmi (Goddess of Wealth) associated with the lotus, gold coins, and elephants. Saraswati (Goddess of Knowledge) Represented with the veena, books, and a swan. Ganesha (Remover of Obstacles) known for his elephant head and symbols like the broken tusk and modaka. Hanuman (The Monkey God) depicted with a mace, mountain, and a heart showing Rama and Sita.
                  </p>
                </CardContent>
              </Card>

              {/* The Potential gods they may be related to from Scripture */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-6 h-6 text-primary" />
                    The Potential gods they may be related to from Scripture
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Brahma */}
                  <div className="p-4 border rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
                    <h4 className="font-bold text-lg text-orange-800 mb-3">Brahma - The Creator</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Brahma is the creator god and part of the Trimurti (trinity) in Hinduism, which includes Vishnu and Shiva. He is often depicted with four heads, each reciting one of the Vedas. Brahma is responsible for the creation of the universe and all beings. Despite his pivotal role in creation, Brahma is less commonly worshipped compared to Vishnu and Shiva.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Brahma's role as the creator can be compared to Babylonian gods like Marduk, who was considered a creator deity. Marduk's symbol was the spade or hoe, tools used for creation and agriculture. In occult traditions, figures like Hermes Trismegistus, considered a syncretic deity combining elements of the Greek god Hermes and the Egyptian god Thoth, played similar roles in the creation and dissemination of esoteric knowledge. Brahma's creation role reflects these ancient deities' archetypal functions in shaping the cosmos and imparting wisdom.
                    </p>
                  </div>

                  {/* Vishnu */}
                  <div className="p-4 border rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                    <h4 className="font-bold text-lg text-blue-800 mb-3">Vishnu - The Preserver</h4>
                    <p className="text-sm text-muted-foreground">
                      Vishnu is the preserver and protector of the universe. He is depicted with blue skin, holding the symbols of his attributes, and often seen resting on the serpent Ananta. Vishnu is known for his ten avatars, including Rama and Krishna, who descend to earth to restore cosmic order and protect dharma (righteousness).
                    </p>
                  </div>

                  {/* Shiva */}
                  <div className="p-4 border rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                    <h4 className="font-bold text-lg text-purple-800 mb-3">Shiva - The Destroyer</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Shiva is the destroyer and transformer, often depicted in deep meditation, performing the cosmic dance (Tandava), or as Nataraja (Lord of Dance). He embodies both destruction and regeneration, playing a crucial role in the cycle of creation, preservation, and dissolution.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Shiva as the destroyer parallels the Greek god Apollo, mentioned as the Destroyer in Revelation, and deities of destruction like the Canaanite god Resheph. In occult traditions, figures such as Baphomet, often depicted with elements symbolizing duality and transformation, echo Shiva's role in balancing creation and destruction. The Egyptian god Set, associated with chaos and disorder, also shares similarities with Shiva's destructive aspect, highlighting the transformative power of destruction in both ancient and modern esoteric beliefs.
                    </p>
                  </div>

                  {/* Lakshmi */}
                  <div className="p-4 border rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                    <h4 className="font-bold text-lg text-green-800 mb-3">Lakshmi - Goddess of Wealth</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Lakshmi is the goddess of wealth, fortune, and prosperity. She is often depicted sitting or standing on a lotus flower with gold coins flowing from her hands. Lakshmi is revered during Diwali, the festival of lights, which celebrates prosperity and the triumph of good over evil.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Lakshmi's association with wealth and prosperity can be compared to the worship of Mammon, mentioned in the New Testament as a symbol of greed and material wealth. In Mesopotamian mythology, the goddess Ishtar, associated with fertility, love, and war, also symbolized abundance and prosperity. In the occult, the pursuit of wealth and material success is often symbolized by figures like Mammon, reflecting the enduring human fascination with material prosperity and its spiritual implications.
                    </p>
                  </div>

                  {/* Saraswati */}
                  <div className="p-4 border rounded-lg bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
                    <h4 className="font-bold text-lg text-yellow-800 mb-3">Saraswati - Goddess of Knowledge</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Saraswati is the goddess of knowledge, music, and the arts. She is often depicted playing the veena and surrounded by symbols of learning. Saraswati is celebrated for her wisdom and is invoked by students and scholars seeking knowledge and insight.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Saraswati's association with knowledge can be linked to the ancient pursuit of wisdom in various cultures, such as the worship of Thoth in Egyptian mythology. Thoth, like Saraswati, was associated with wisdom and writing. In occult traditions, Hermes Trismegistus represents the pursuit of esoteric knowledge and the merging of spiritual and scientific wisdom, reflecting Saraswati's role in imparting intellectual and artistic insights.
                    </p>
                  </div>

                  {/* Ganesha */}
                  <div className="p-4 border rounded-lg bg-gradient-to-br from-red-50 to-pink-50 border-red-200">
                    <h4 className="font-bold text-lg text-red-800 mb-3">Ganesha - Remover of Obstacles</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Ganesha is known as the remover of obstacles and the god of beginnings. He has the head of an elephant and is often depicted with a mouse as his vehicle. Ganesha is widely worshipped at the start of new ventures and is considered a symbol of good fortune and wisdom.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Ganesha's elephant head can be compared to the apocryphal account in the Book of Jasher, where those who tried to kill God at the Tower of Babel became like apes and elephants. This story aligns with the appearance of Ganesha and the elephant-headed god Airavata in Hindu mythology. In the occult, animal-headed deities like the Egyptian gods Anubis (jackal-headed) and Thoth (ibis-headed) symbolize the blending of human and animal traits, representing various aspects of wisdom, protection, and transformation.
                    </p>
                  </div>

                  {/* Hanuman */}
                  <div className="p-4 border rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
                    <h4 className="font-bold text-lg text-indigo-800 mb-3">Hanuman - The Monkey God</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Hanuman is a devoted follower of Rama and a symbol of strength, devotion, and selfless service. He is often depicted as a monkey and is celebrated for his unwavering loyalty and heroic deeds in the epic Ramayana.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Hanuman's monkey form can be compared to the transformation mentioned in the Book of Jasher. In Mesopotamian mythology, gods like Enki were often associated with animals, emphasizing their connection to nature and their protective roles. In the occult, animal symbolism is prevalent, with animals representing various spiritual qualities and powers. Hanuman's role as a loyal servant mirrors the worship of intermediary spirits or deities in many ancient cultures, who acted as messengers or protectors.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Practices in the Western world */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-6 h-6 text-primary" />
                    Practices in the Western world
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* The Kundalini Activation */}
                  <div>
                    <h4 className="font-semibold text-lg mb-4">The Kundalini Activation</h4>
                    
                    <div className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        Coming from a Christian background, I strive to make sense of the spiritual forces described in other religious traditions, using both the Holy Scriptures and my personal observations of religious practices and deities' characteristics. Through this lens, I perceive the deities in Hinduism not as the supreme creators or destroyers of the universe, despite titles that may suggest such roles, but rather as spiritual entities with knowledge and influence in creation. These beings, in my view, seek flexible worshippers and offer enlightenment or insight to those who honor them through spiritual practices.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        Living in the Western world, I have noticed that many followers of Eastern spiritual traditions, particularly those in the West, are often heavily influenced by psychedelic drugs and have only a superficial understanding of the religious context. A small percentage of these individuals are familiar with the scriptures, adhering to the practices as instructed by their traditions. However, the majority reframe these deities as manifestations of energy, which they believe can be harnessed for personal enlightenment and creativity. This trend can even be observed in influential figures like Steve Jobs, who sought spiritual inspiration in India before founding Apple.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        In particular, the concept of Kundalini activation is one of the most prominent practices in the Western spiritualist community. Kundalini, rooted in Tantric traditions of Shaivism and Shaktism, refers to a primal energy believed to reside at the base of the spine, coiled like a serpent. The goal of traditional Kundalini practice is to awaken this energy through methods such as Yoga, meditation, and breathing techniques, guiding it upwards through the body's chakras to achieve spiritual enlightenment or "samadhi."
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        While this practice has deep religious significance in its original context, it has taken on new forms in the West, often stripped of its theological roots. Instead, it is frequently associated with personal growth, healing, and enhanced states of consciousness. Academic research supports the psycho-spiritual benefits of Kundalini Yoga, showing that it can help individuals release emotional trauma, reduce stress, and achieve mental clarity. Studies also suggest positive effects on physical well-being, including improved immune function, vitality, and stress reduction.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        Despite its widespread popularity in Western cultures, much of Kundalini activation's modern use reflects a broader cultural adaptation, focusing on its benefits for creativity and inspiration rather than strict religious adherence. This reinterpretation often disconnects the practice from its original religious scriptures, which prescribe specific ways of worshipping these deities and accessing their knowledge. Instead, many practitioners in the West see it as a form of energy they can tap into for their personal gain.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        In this context, it seems that these spiritual forces are actively seeking host bodies to fulfill their purposes, offering enlightenment, creativity, and even fame in exchange for commitment to practices such as Yoga and meditation. However, it is crucial to approach such spiritual practices with caution, particularly for individuals with mental health conditions, as the psychological effects of Kundalini activation can be intense and unpredictable.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        The issue of redefining spiritual practices in the West is particularly prevalent, especially when it comes to Hinduism and other ancient traditions. People often attempt to modify these practices to fit their personal beliefs or needs, thinking that they can alter the original meaning and purpose of the rituals. While these redefined practices may yield results, the fundamental nature of the gods and goddesses involved remains unchanged.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        The practice of Kundalini, for example, shares significant similarities with Hermeticism, an ancient philosophical system rooted in Greek and Egyptian spiritual traditions. Kundalini energy is often depicted as a serpent ascending through the chakras, a powerful force that corresponds to the symbolism of the Caduceus, a staff carried by Hermes in Greek mythology. Hermes Trismegistus, a figure who combines the characteristics of the Greek god Hermes and the Egyptian god Thoth, is closely associated with enlightenment and wisdom. The imagery of the Caduceus, with its intertwined serpents, mirrors the Kundalini force, further connecting these spiritual systems.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        This led me to the conclusion that these deities are not new or unique entities, but the same false idols worshiped in ancient times. The God of Israel passed judgment upon these deities and forces in Egypt, as described in the book of Exodus, and again at the Tower of Babel, as mentioned in the book of Jasher. These spiritual entities, though able to grant certain powers and knowledge, often exact a steep price from their followers. The practices they require can be damaging not only to the body but also to the soul.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        Even today, while spiritual forces may assist in achieving success or enlightenment, the consequences of such practices are often spiritually corrosive. It is essential to recognize that these forces are part of a larger spiritual battle that has been ongoing since ancient times, where the false idols and deities of Egypt and Babel continue to exert influence over those who seek their guidance.
                      </p>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        By understanding these connections, we gain a deeper insight into how ancient spiritual practices and deities are being repackaged in modern contexts, while their core essence remains unchanged. The spiritual dangers associated with these forces, as exemplified by practices such as Kundalini, continue to mirror the same temptations and pitfalls that the God of Israel warned against in Scripture.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reflection */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary" />
                    Reflection
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Hinduism, from my perspective, operates as a practice where individuals seek to gain favor from deities through rituals and devotion. However, I've found the nature of these deities to be inconsistent. No matter the level of dedication or effort one puts in, these deities might choose to ignore them or, in some cases, even make their lives more difficult. This uncertainty, coupled with the presence of their symbolism not only among open practitioners but also in institutions like CERN and NASA, as well as in the music and film industries, leads me to see them as entities that provide insight into the workings of the universe while serving as inspiration for artists and directors.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    While many people are focused on achieving their dreams and seeking any help available to make those dreams a reality, I believe it's essential to examine the moral character of these entities. Even when one eventually secures their favor, the path to success often requires something in return. History reveals that many celebrities who have risen to the top often have dark and controversial aspects to their journeys.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    In the Western world, these deities are frequently rebranded as "energies" or "manifestations," despite ancient texts clearly identifying them as spiritual beings. This shift in terminology is likely because Western society tends to reject openly serving any deity. Particularly in the New Age community, people often form strong connections with these spirits, though only a few acknowledge them as gods or goddesses. Many consider them simply as tools or manifestations they can use to improve their lives, making the practice centered on personal gain.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    I caution against Kundalini activation, as it seems to invite spirits associated with the practice into one's body. Even within Christianity, the purpose of accepting the God of Israel is to allow His spirit to dwell within and guide us to do His will, bringing wisdom, obedience, and a reverent fear of the Lord. This principle is not unique to Christianity but is found in many religious traditions, where individuals consent to receive spiritual help. In the case of Hinduism, I do not trust what these spirits offer because they often demand more in return, leading to moral corruption while feeding human curiosity and desires, driven by the lust of the flesh.
                  </p>
                </CardContent>
              </Card>

              {/* Conclusion */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Conclusion
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    In conclusion, while Hinduism offers rich spiritual practices and a deep connection to the divine, I find its openness to idol worship and the unpredictable nature of its deities concerning. The flexibility in allowing individuals to create and serve various gods raises important questions about the reliability and consistency of these spiritual forces. Through my own experiences and observations, especially when looking at how these deities are revered not only by open practitioners but also through their influence in modern science and entertainment, I believe it's crucial to approach these practices with caution.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Ultimately, while these deities may provide knowledge and success, they often ask for something in return, which can come at the cost of one's moral integrity and spiritual well-being. The rebranding of these entities as mere energies or manifestations in Western spiritual practices only adds to the confusion, blurring the line between true spiritual guidance and self-serving desires. For these reasons, I personally choose not to follow this path, as I believe the risks of spiritual harm far outweigh the benefits.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Buddhism Section */}
            <TabsContent value="buddhism" className="space-y-8">
              <div className="text-center py-8">
                <Badge variant="outline" className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-300">
                  Part 2: Buddhism - Path to Enlightenment
                </Badge>
              </div>

              {/* Introduction */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-sacred" />
                    Introduction
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    On this page, after providing a brief introduction to the core aspects and philosophies of Buddhism, I will outline why I personally do not follow this path and what I believe its long-term spiritual impacts are on humanity.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Buddhism's emphasis on detachment, self-realization, and enlightenment may seem attractive at first, but upon closer examination, I find that it shares similar spiritual dangers with Hinduism. While Buddhism may reject the idea of a personal God and focus on inner peace, I believe it is still influenced by spirits, just like many other ancient Eastern traditions. In fact, the meditation practices and rituals within Buddhism, in my opinion, open individuals to spiritual forces that ultimately lead to destruction rather than the promised liberation. These are the topics I will explore in detail below.
                  </p>
                </CardContent>
              </Card>

              {/* Buddhism Overview */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Book className="w-6 h-6 text-primary" />
                    Buddhism
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Buddhism, originating in the 5th century BCE in India, was founded by Siddhartha Gautama, commonly known as the Buddha. He is said to have achieved enlightenment through deep meditation under the Bodhi tree, after which he dedicated his life to teaching others the path to awakening. The core teachings of Buddhism include the Four Noble Truths and the Eightfold Path, which guide followers on how to end suffering (dukkha) and reach Nirvana, the ultimate state of liberation from the cycle of rebirth (samsara).
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Buddhism, while not theistic in the way Hinduism or Christianity is, still interacts with the supernatural realm. The Buddhist cosmos includes various realms populated by beings such as devas (gods), bodhisattvas (enlightened beings), and hungry ghosts (preta). In these teachings, we find evidence that the spirit world is deeply intertwined with Buddhist practices, even though it may not be acknowledged directly in the same way it is in more theistic religions. These spiritual entities, I believe, continue to exert influence over those who engage in Buddhist rituals and meditations.
                  </p>
                </CardContent>
              </Card>

              {/* The Role of Spirits in Buddhist Practices */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-6 h-6 text-primary" />
                    The Role of Spirits in Buddhist Practices
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    While Buddhism teaches that liberation is achieved through one's own efforts, the influence of spirits within its practices cannot be overlooked. Take, for example, the practice of meditation. Many advanced Buddhist meditation techniques, such as Vipassana and Zen, emphasize the emptying of the mind and detachment from worldly thoughts. However, I believe that this form of mental emptiness can open practitioners to spiritual influence, much like how Hindu meditation invites spiritual forces through similar practices of detachment and self-transcendence.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    This concern is not new. In The Testament of Solomon, a text that provides insight into the nature of demons, it is revealed that certain spirits exploit human vulnerabilities, entering through states of passivity and offering knowledge or temporary relief in exchange for deeper bondage. This parallels Buddhist meditation practices, where the goal of detachment and transcendence can lead one to encounter spiritual entities, whether recognized or not. In Matthew 12:43-45, Jesus warns about the dangers of an "empty house," stating that when a spirit leaves, if the house remains empty, it may return with seven spirits more wicked than itself. I believe this applies to those who, through meditation, seek to detach from the material world without filling themselves with the truth of God.
                  </p>
                </CardContent>
              </Card>

              {/* Karma and Samsara: A Cycle of Bondage */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-primary" />
                    Karma and Samsara: A Cycle of Bondage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    The concept of karma and the cycle of samsara is central to Buddhism. Karma dictates that a person's actions in this life will determine their fate in future lives, creating an endless cycle of birth, death, and rebirth. While this may sound like a path toward moral accountability, I argue that it mirrors the spiritual deception found in many ancient religions where individuals are trapped in cycles of bondage through their own actions.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    In Buddhism, there is no promise of grace or salvation from an external, divine source. Instead, individuals are left to their own devices to purify themselves and escape this cycle. However, this pursuit of self-liberation can lead to pride, self-righteousness, and ultimately spiritual isolation from the God of Israel, who offers redemption through His Son, Yeshua. In Romans 3:23, it is written that "all have sinned and fall short of the glory of God," and only through faith in Yeshua can one be saved. Buddhism's reliance on karmic law denies this grace, and in doing so, traps individuals in an endless cycle that, from a biblical perspective, only leads to deeper separation from God.
                  </p>
                </CardContent>
              </Card>

              {/* Spirits of the Buddhist Pantheon */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    Spirits of the Buddhist Pantheon
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Although Buddhism denies the existence of a creator deity, it acknowledges the existence of powerful beings like devas and bodhisattvas. In Buddhist cosmology, devas are celestial beings that inhabit higher realms of existence, often sought after by practitioners as sources of blessings. However, I believe these beings, though revered in Buddhism, bear striking similarities to the rebellious spirits mentioned in the Bible.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    The bodhisattva, an enlightened being who delays their own Nirvana to help others achieve it, may appear benevolent. However, I argue that these figures are spiritually akin to the "principalities and powers" mentioned in Ephesians 6:12, entities that seek to deceive humanity by offering false salvation. Just as the "gods" of Egypt were judged during the Exodus (Exodus 12:12), I believe these spiritual beings masquerade as benevolent figures while leading people away from the true God.
                  </p>
                </CardContent>
              </Card>

              {/* Modern Practices in the West */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-6 h-6 text-primary" />
                    Modern Practices in the West
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    In the Western world, Buddhism has become popular among spiritual seekers, many of whom adopt its meditation techniques and mindfulness practices without a full understanding of the religious context. Much like in Hinduism, I have noticed that many who practice Buddhist rituals in the West often combine them with other New Age practices, such as chakra healing, crystal work, and even tarot reading, claiming that these practices lead to personal enlightenment or peace.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    However, this blending of practices often opens the door to spiritual deception. In the Bible, 2 Corinthians 11:14 warns that "Satan himself masquerades as an angel of light." I believe that many of the spirits encountered in Buddhist and New Age practices take on this deceptive guise, offering temporary benefits but leading individuals further from the truth of God.
                  </p>
                </CardContent>
              </Card>

              {/* Reflection */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary" />
                    Reflection
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    I've considered various religious practices, and while I acknowledge Buddhism has its advantages, its lack of a definitive author and the way its rituals can easily blend with other practices have led me to question its authority. I don't base my conclusions solely on personal judgment; I view these religions and their benefits through a Biblical lens. This isn't out of bias but because we must recognize that, in a way, we are all spiritual customers. I believe I currently hold a "product" that is perfect, and if I were to adopt a new belief system, it would have to surpass what I already have. Why give up something perfect for something inferior?
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    This perspective is also why I don't believe in debates or religious conversion efforts. You can't truly convert a committed worshipper who has found favor with their deity. On my homepage, I've expressed that I don't believe in false religions. Every religion has a deity behind it, and atheists often fail in convincing devoted followers because it's their ungrounded argument against what the individual has witnessed and experienced firsthand. True conversion, especially to Christianity, occurs when someone sees that the God of Israel is the one true God. Unlike other deities, He doesn't conform to human desires. No matter how much you worship Him or live a righteous life, the story He's telling through you doesn't change, even if that story includes suffering. There are no deals or bargains with Him—He is the author of life, and when you accept Him, you embrace the path He has already written.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    That's why the God of Israel isn't for everyone. His nature is consistent—unchanging, the same yesterday, today, and forever. In contrast, practices like Hinduism and Buddhism, with their flexibility and openness to idolatry, feel less authoritative. Their appeal lies in the New Age emphasis on growth and change, but for me, the unchanging nature of the God of Israel is what sets Him apart. His perfection is affirmed by His inability to change. For humans, change implies growth or improvement, but when something is truly perfect, it remains constant.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    In fact, I believe the deities of these other practices rely on what our flesh desires, because that's all they have to offer. Just as we crave enlightenment, fame, money, or guidance—various forms of lust—these entities are equally desperate for a human vessel to inhabit. By doing so, they can have a stronger influence in this world, spreading their ways through us.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    This is why I reject these other paths. They seem to invite the same spirits found in Hinduism, Wicca, Jainism, and New Age practices, which all lack the unwavering authority and consistency of the God of Israel.
                  </p>
                </CardContent>
              </Card>

              {/* Conclusion */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Conclusion
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    After reflecting on the core aspects and philosophies of Buddhism, I've come to the understanding that while it may offer some appealing ideas such as enlightenment and inner peace, the spiritual dangers it presents cannot be overlooked. Its flexible rituals, focus on self-liberation, and openness to blending with other practices are, to me, indications that it lacks the authority of the God of Israel, whose unchanging nature confirms His perfection. I believe the deities and spirits behind these practices exploit human desires for enlightenment, fame, or material success, but ultimately lead people further away from the true path to salvation.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    In contrast, the God of Israel offers a steadfast relationship rooted in grace, truth, and a divine purpose that does not change based on human desires or efforts. His story for each of us is already written, and it does not involve bargaining or manipulation by spiritual forces. For these reasons, I choose to follow the God of Israel and reject the flexible, self-serving paths of Buddhism, Hinduism, and other similar practices. Only through the God of Israel can true freedom and salvation be found, free from the cycles of bondage that other belief systems perpetuate.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Islam Analysis Section */}
            <TabsContent value="islam-analysis" className="space-y-8">
              <div className="text-center py-8">
                <Badge variant="outline" className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-300">
                  Part 3: Islam - Why I'm not Muslim
                </Badge>
              </div>

              {/* Introduction */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-sacred" />
                    Introduction
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <img 
                      src="/lovable-uploads/820dc08b-2d6c-43f9-a8e1-e0c6c24e629c.png" 
                      alt="The Kaaba with pilgrims circling in prayer"
                      className="w-full rounded-lg shadow-md"
                    />
                    <div className="flex flex-col justify-center space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <img 
                          src="/lovable-uploads/19f7daa5-51fc-473c-b31f-61fbcceedcfe.png" 
                          alt="Ancient Hubal relief showing moon worship"
                          className="w-full rounded-lg shadow-md"
                        />
                        <img 
                          src="/lovable-uploads/b64d4940-40fa-412e-86fc-2c9dc4fc5836.png" 
                          alt="Crescent Moon symbol in ancient carving"
                          className="w-full rounded-lg shadow-md"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Welcome to this page of my website, where I share my personal reasons for not believing in Islamic theology, offering a critical examination of its claims and practices. I explore how, upon closer inspection, Islam shares significant structural similarities with other religions, such as Hinduism, and how its theological foundations raise important questions about historical authenticity and doctrinal consistency.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Firstly, I disagree with Islam's bold claim that our Holy Scripture has been corrupted. This claim lacks substantial evidence and contradicts the nature of the true God of Abraham, Jacob, and Isaac—known for thousands of years before Muhammad attempted to merge Him with the pre-Islamic pagan gods of Arabia. Muhammad's narrative introduces Ishmael to the known title of God and redefines biblical stories to fit his own revelations, which, according to Islamic tradition, occurred during meditation in a cave. However, these revelations come with no supporting evidence, yet followers are expected to accept them simply because Muhammad and the Quran assert them to be true.
                  </p>
                </CardContent>
              </Card>

              {/* Biblical Corruption Claims */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Book className="w-6 h-6 text-primary" />
                    Claims of Biblical Corruption
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    According to Muslim scholars like Muhammad al-Bukhari and al-Tabari, the Quran does assert that previous scriptures were altered by their followers over time. However, this assertion is not universally accepted. Studies in textual criticism and the preservation of ancient scriptures, such as the Dead Sea Scrolls, demonstrate a remarkable consistency in the Hebrew Bible, particularly in its Old Testament books. As F.F. Bruce and James VanderKam note, "The transmission of the Hebrew Bible is one of the most extraordinary phenomena in the history of literature" (Bruce, The Canon of Scripture; VanderKam, The Dead Sea Scrolls and the Bible). These findings support the idea that the Bible, especially in its Hebrew form, has not been corrupted to the extent Islam claims.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    A closer look at Muhammad's reinterpretation of Biblical figures reveals significant divergences between Islamic and Jewish-Christian traditions. For example, the Quran's narrative of Abraham, Ishmael, and Isaac diverges sharply from the Bible's account. In Genesis 17:19, Isaac, not Ishmael, is promised as the heir of God's covenant, yet the Quran, in Surah 37:100-113, aligns Ishmael with this promise. This change has profound theological implications, as it not only alters the family dynamics of Abraham but also reorients the Abrahamic covenant. Scholars such as Gregory Baum and Michael Cook have noted that Muhammad's choice to integrate Ishmael as the chosen heir rather than Isaac was not just a theological shift but a strategic means of placing Arabia at the center of Abrahamic history (Baum, Islam: A Theological Introduction; Cook, Muhammad). These alterations demonstrate Muhammad's attempt to reframe sacred history for the political and social needs of his followers.
                  </p>
                </CardContent>
              </Card>

              {/* The Kaaba and Abraham */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-primary" />
                    The Kaaba and Abraham: Historical Problems
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Furthermore, the Quran claims that Abraham was involved in building the Kaaba, yet there is no historical evidence to support this. The history of that location is filled with pagan gods and goddesses, and pre-Islamic Arabia shows no connection with the God of Israel. There is no indication that Abraham was ever in that region, let alone building a house for God. I will delve into these questions and provide more detailed explanations below.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Archaeological findings indicate that the Kaaba was a central shrine for pre-Islamic Arabian polytheism, housing idols representing multiple deities, including Hubal, Al-Lat, Al-Uzza, and Manat. According to historian Patricia Crone, there is little archaeological or textual evidence that ties Abraham to the Kaaba, as Crone points out in "Meccan Trade and the Rise of Islam" (Crone, Meccan Trade and the Rise of Islam). The association of Abraham with the Kaaba may have been introduced to give the shrine a more profound religious legitimacy in the face of emerging monotheistic movements. The idea that Abraham built the Kaaba is more of a theological justification than a historical fact. The archaeological findings surrounding the Kaaba strongly point to its roots in Arabian polytheism, with its association with Islam being a later theological reinterpretation.
                  </p>
                </CardContent>
              </Card>

              {/* Revelation of the Quran */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-6 h-6 text-primary" />
                    Revelation of the Quran
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Prophet Muhammad, born in Mecca around 570 CE, is regarded as the final prophet in Islam. Muslims believe that Muhammad received revelations from God through the angel Gabriel over a period of approximately 23 years. These revelations began when Muhammad was meditating in the cave of Hira, near Mecca, and continued until his death in 632 CE. The messages he received were eventually compiled into the Quran.
                  </p>
                </CardContent>
              </Card>

              {/* Theological Continuity */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    Theological Continuity: From Pre-Islamic Moon Worship to Islamic Monotheism
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-center mb-6">
                    <img 
                      src="/lovable-uploads/f518b233-abff-4409-a92c-e6115818470f.png" 
                      alt="Ancient relief showing moon and star symbols with figures"
                      className="w-2/3 rounded-lg shadow-md"
                    />
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    When exploring the evolution of religious practices from pre-Islamic Arabia to the rise of Islam, it's important to understand the theological changes that took place. One key aspect of this transformation involves the deity Hubal, a moon god worshipped at the Kaaba in Mecca, and how his worship might have influenced the later reverence for Allah in Islam. Historical records show that Hubal was considered the chief god among the 360 idols housed at the Kaaba, which also served as the center of worship for other significant deities like Al-Lat, Al-Uzza, and Manat—often referred to as the daughters of Allah in pre-Islamic tradition. These deities played an essential role in religious practices, including the act of circumambulating the Kaaba, a ritual that continued into Islamic practice but became solely focused on worshipping Allah.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    The connection between Hubal and Allah suggests that the shift to monotheism under Prophet Muhammad didn't introduce an entirely new god, but instead redefined the concept of the divine within a monotheistic framework. This view emphasizes continuity rather than a complete break, arguing that pre-Islamic moon worship influenced the development of Islamic theology. The transition from polytheism to monotheism, with a focus on one all-powerful God and the rejection of other deities, marks a major change in the religious landscape of Arabia.
                  </p>
                </CardContent>
              </Card>

              {/* The Triple Goddesses */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-6 h-6 text-primary" />
                    The Triple Goddesses and Pre-Islamic Arabia
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-center mb-6">
                    <img 
                      src="/lovable-uploads/4f4d313b-5610-4c77-8ef2-da41a0726875.png" 
                      alt="Ancient relief showing three goddesses figures"
                      className="w-2/3 rounded-lg shadow-md"
                    />
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    The crescent moon, now widely associated with Islam, has deep historical ties to pre-Islamic Arabian and Mesopotamian paganism. The use of the crescent as a symbol of the divine is linked to the worship of moon deities like Hubal in Mecca, Sin in Mesopotamia, and Artemis in Greek tradition. According to Patricia Crone in her work Meccan Trade and the Rise of Islam, the crescent moon was a key emblem of these ancient deities, often appearing in religious iconography and rituals that celebrated the power and cycle of the moon (Crone, Meccan Trade and the Rise of Islam). The early Muslims, while purging polytheistic idols, still retained the crescent moon symbol atop the Kaaba and later mosques, possibly as a symbol of continuity, albeit reinterpreted under monotheism.
                  </p>
                  
                  <div className="p-6 bg-gradient-to-br from-red-50 to-pink-50 rounded-lg border border-red-200">
                    <h4 className="font-semibold mb-4 text-red-800">Major Deities and Worship Practices:</h4>
                    <p className="text-red-700 text-sm leading-relaxed">
                      Pre-Islamic Arab paganism was rich with deities, notably the goddesses Al-Lat, Al-Uzza, and Manat, often worshipped as a triple goddess. Hubal, associated with the moon, was another prominent deity. Rituals involved idol worship and veneration of stones and crystals. The Kaaba, now a central Islamic site, originally served as a major pagan shrine where rituals included topless circling, dancing, and singing praises to the goddesses.
                    </p>
                  </div>
                  
                  <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold mb-4 text-yellow-800">Muhammad and the Three Goddesses:</h4>
                    <p className="text-yellow-700 text-sm leading-relaxed">
                      The incident of the Satanic Verses, also known as the Gharaniq incident, refers to an episode in the life of Prophet Muhammad when he seemingly acknowledged the existence and intercessory power of three Meccan deities: Al-Lat, Al-Uzza, and Manat. This occurred around 613 CE, during a time when Muhammad was trying to gain the acceptance of the Quraysh tribe in Mecca, who were initially resistant to his monotheistic message. According to various early Islamic sources, Muhammad was reciting Sura An-Najm (Chapter 53) when he reached verses 19 and 20: "Have you considered Al-Lat and Al-Uzza and Manat, the third, the other?" It is said that Satan influenced Muhammad to continue with the words: "These are the exalted cranes (gharaniq), whose intercession is hoped for." This statement pleased the Quraysh, as it appeared to recognize the divinity and intercessory power of their traditional deities.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Islamic Art and Hindu Mandalas */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary" />
                    Islamic Art and Hindu Mandalas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <img 
                      src="/lovable-uploads/6304e9d3-9ec8-4073-819a-32159350d198.png" 
                      alt="Islamic geometric star pattern - Rub el Hizb symbol"
                      className="w-full rounded-lg shadow-md"
                    />
                    <img 
                      src="/lovable-uploads/8fb3bcce-b823-4e13-9c79-476222d7fc5c.png" 
                      alt="Islamic geometric patterns with circular motifs"
                      className="w-full rounded-lg shadow-md"
                    />
                    <img 
                      src="/lovable-uploads/9a749162-13f1-4055-81c6-c4c1ad850414.png" 
                      alt="Ornate mosque interior with intricate geometric patterns"
                      className="w-full rounded-lg shadow-md"
                    />
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Islamic art is renowned for its intricate geometric patterns, which serve both an aesthetic and spiritual function. These patterns, often found adorning mosques and other Islamic architecture, are deeply symbolic, reflecting the Islamic principle of Tawhid—the unity and oneness of God. The patterns frequently feature repeated motifs such as stars, circles, and polygons, all of which are designed to lead the observer to a contemplation of the infinite, a core aspect of Islamic spirituality. This emphasis on geometry as a gateway to the divine bears striking similarities to the Hindu practice of creating mandalas.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    In both traditions, the use of symmetry and repetition creates a sense of cosmic harmony. The eight-pointed star, which appears in both Islamic art (particularly the Rub el Hizb symbol) and Hindu mandalas, is a perfect example of this shared symbolism. The eight points represent balance, unity, and the cyclical nature of existence, embodying the dual forces of creation and destruction that are central to both Islamic and Hindu worldviews.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    It's also notable that many individuals who experience psychedelic drugs often report that their visions include patterns resembling the geometric designs mentioned earlier. Many of these individuals, particularly those from atheist backgrounds, tend to shift toward spiritualism after such experiences. This shift frequently leads them to practices like tarot reading and other forms of pagan rituals, often in an attempt to reconnect with the sensations they encountered during their drug-induced state. Even some who come from Christian backgrounds may abandon their faith, lured by the thrill of encountering these entities. This serves as strong evidence that such practices are not aligned with the God of Israel.
                  </p>
                </CardContent>
              </Card>

              {/* Jesus Christ in Islam */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-6 h-6 text-primary" />
                    Jesus Christ in Islamic Theology
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    In Islamic theology, Jesus (known as Isa in Arabic) holds a significant and revered position as one of the greatest prophets. The Quran presents a unique perspective on Jesus, distinguishing it from Christian teachings. According to the Quran, Jesus was born to the Virgin Mary (Maryam) through a miraculous birth, without a human father. This event is described in Surah Maryam (Chapter 19:16-21) and Surah Al-Imran (Chapter 3:45-47), where the angel Gabriel announces to Mary that she will bear a son despite being a virgin. This miraculous birth underscores Jesus' unique and special status in Islamic theology.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Jesus is attributed with performing several miracles by the will of God (Allah). These include speaking as an infant, healing the blind and lepers, bringing the dead back to life, and creating a bird from clay. These acts are mentioned in Surah Al-Imran (Chapter 3:49) and Surah Al-Maidah (Chapter 5:110), highlighting his role as a powerful and divinely supported prophet. The Quran portrays Jesus as sinless and righteous. This sinless nature adds to his unique status among the prophets. Jesus is acknowledged as a prophet who brought the Injil (Gospel) to guide the Children of Israel.
                  </p>
                  
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-4 text-blue-800">Comparison with Muhammad:</h4>
                    <p className="text-blue-700 text-sm leading-relaxed">
                      While both Jesus and Muhammad have miraculous aspects surrounding their births, Jesus' virgin birth is unparalleled and remains a profound miracle acknowledged in the Quran. In contrast, Muhammad was born through natural means to Abdullah and Amina. Jesus' miracles, performed from infancy and throughout his life, are numerous and dramatic. In comparison, Muhammad's primary miracle is considered the Quran itself, a revelation of unparalleled linguistic and spiritual depth. The Quran suggests that Jesus will play a significant role in the judgment of the world upon his return (Surah An-Nisa, 4:159). This role is significant and unique, indicating a high status that can be interpreted as bearing characteristics typically associated with divinity.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Is Islam Abrahamic */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-primary" />
                    Is Islam Abrahamic?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    I don't believe Islam can be classified as an Abrahamic religion, especially when considering its rendition of the story of Adam and Eve, the prophets, Israel, characteristics of God and Jesus. In the Quran, the tale of Adam and Eve diverges significantly from the Biblical account. According to Islamic tradition, after creating Adam from clay, God commanded all the angels to bow down to him. However, Iblis (Satan), out of pride and arrogance, refused to comply, asserting his superiority as a being created from fire. This act of defiance led to his expulsion from Heaven and his subsequent enmity towards humanity. This narrative, from the outset, contradicts the established character of God, who has declared that He never shares His glory with another and has never punished any creature for refusing to bow down to a man.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    I also question the concept of a "last prophet" as presented in Islam, especially given the ongoing need for prophetic voices to address the sins of nations and guide people towards repentance. In the Old Testament, prophets not only conveyed divine messages but also actively warned kings and people of their time, emphasizing immediate relevance to their contemporary society. I believe he declared himself, or was declared by his followers, as the last prophet to preempt future claims of prophethood. This precaution was necessary to prevent confusion and contradictions within Islamic belief, which could arise if someone else claimed to receive divine revelations after Muhammad.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    From my perspective, Muhammad can be seen as the first and last prophet of Islam. His narrative in the Quran, while drawing inspiration from Judeo-Christian stories, appears to be rebranded in a manner that serves the interests of the deity he represented, which I believe could be Hubal or another major deity previously worshipped in Mecca. This rebranding could be viewed as a strategic response to the monotheistic aspirations growing among the people of Arabia, who were surrounded by a multitude of deities.
                  </p>
                </CardContent>
              </Card>

              {/* Reflection */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary" />
                    Reflection
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    While I acknowledge that a sincere commitment to Allah can lead to excellent discipline in prayer and practices, and it can foster a sense of personal well-being and community improvement, I'm concerned that these efforts may ultimately be in vain—especially if one believes they're serving the true God of Israel.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    I believe it's possible that Muslims, in their strong commitment to good works and prayers, may overlook a deeper examination of the characteristics of the God they serve, as well as the core beliefs of their faith. This makes me wonder if this was intentional when Islam was established—focusing on actions that earn rewards for heaven is easier than fully analyzing the nature of God or questioning His authority.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    The God of Israel and Allah are not the same. First of all, "Allah" isn't even a personal name—it's just a title that means "The God." The God of Israel has personal names, like YHWH, and He introduced Himself to Moses as "I AM THAT I AM," a name both Jews and Christians agree on. Muslims reject these names and claim they have a better, uncorrupted version of the truth, settling on the title Allah instead.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Additionally, the crescent moon and star found on top of mosques remind me of pre-Islamic Arabian traditions. The moon symbol was significant in ancient Arab cultures, where moon gods and goddesses, like Hubal, were worshiped. In fact, the number of idols around the Kaaba once numbered 360—coincidentally, the same number of degrees in a circle, which Muslims reenact when they circumambulate the Kaaba. It feels like these ancient symbols have persisted, disguised as representations of the God of Israel, and are still being honored today through the energy, prayer, and devotion of modern Muslims.
                  </p>
                </CardContent>
              </Card>

              {/* Conclusion */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Conclusion
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Based on the arguments presented, it becomes clear that Islam, while claiming to be a continuation of the Abrahamic faiths, shares significant structural and ritualistic elements with pre-existing religious traditions, including Hinduism and Arabian polytheism. The incorporation of pagan practices, such as the circumambulation of the Kaaba and the use of moon symbolism, suggests that Islam, like many religious movements, adapted and reinterpreted existing cultural practices to create a unified theological framework. By integrating aspects of pre-Islamic paganism, Islam forms a distinct identity, which challenges its claim to be the pure continuation of Abrahamic faith.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    In crafting this page, my intention is to present a reasoned and thorough examination of why I do not adhere to Islamic theology. By highlighting historical inconsistencies, theological ambiguities, and similarities with other religious practices, I aim to provide a perspective that encourages critical thinking and deeper exploration of religious beliefs. While I respect the faith of others, my analysis leads me to conclude that Islam, as it stands, does not align with the traditional Abrahamic framework and lacks the foundational strength to be considered a pure continuation of those ancient traditions.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            {/* Islam Critical Review Section */}
            <TabsContent value="islam-critique" className="space-y-8">/
              <div className="text-center py-8">
                <Badge variant="outline" className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-red-100 to-pink-100 border-red-300">
                  Critical Review: 10 Key Islamic Claims Examined
                </Badge>
              </div>

              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-destructive" />
                    Critical Analysis of Islamic Apologetics
                  </CardTitle>
                  <CardDescription>
                    A systematic examination of common Islamic apologetic arguments from a biblical perspective
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {islamQuestions.map((question, index) => (
                    <div key={question.id} className="space-y-6">
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className="mt-1 shrink-0">
                          {question.id}
                        </Badge>
                        <div>
                          <h3 className="text-lg font-semibold mb-4">{question.title}</h3>
                          
                          <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                              {question.content}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {index < islamQuestions.length - 1 && (
                        <div className="border-t border-muted/30 my-8"></div>
                      )}
                    </div>
                  ))}
                  
                  {/* Strengths and Weaknesses */}
                  <div className="mt-12 space-y-8">
                    <Card className="bg-green-50 border-green-200">
                      <CardHeader>
                        <CardTitle className="text-green-800 flex items-center gap-2">
                          <Shield className="w-5 h-5" />
                          Strength of Islam
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-green-700 leading-relaxed">
                          Strong emphasis on monotheism and the absolute sovereignty of God. Clear moral guidelines 
                          and social structure. Rich tradition of scholarship and preservation of classical knowledge. 
                          Strong sense of community (ummah) and charitable giving (zakat). Disciplined prayer life 
                          and fasting practices that develop spiritual discipline.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-red-50 border-red-200">
                      <CardHeader>
                        <CardTitle className="text-red-800 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Weakness
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-red-700 leading-relaxed">
                          Rejection of Jesus Christ as Lord and Savior, denying the Trinity and the atonement. 
                          Reliance on works-based salvation rather than grace. Claims that previous scriptures 
                          were corrupted undermine the reliability of divine revelation. Muhammad's moral example 
                          includes practices that contradict Jesus's teachings on love, forgiveness, and non-violence.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-blue-50 border-blue-200">
                      <CardHeader>
                        <CardTitle className="text-blue-800 flex items-center gap-2">
                          <Target className="w-5 h-5" />
                          How to Make It Better
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-blue-800 mb-2">For Muslims:</h4>
                          <p className="text-blue-700 leading-relaxed mb-4">
                            Consider the biblical evidence for Jesus's divinity and the reliability of the Gospel 
                            accounts. Examine the historical evidence for the Trinity in early Christian worship. 
                            Compare the moral teachings and example of Jesus with Muhammad.
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-blue-800 mb-2">For Christians:</h4>
                          <p className="text-blue-700 leading-relaxed">
                            Approach Muslims with love and respect, understanding their sincere desire to honor God. 
                            Be prepared to defend the reliability of Scripture and the doctrine of the Trinity with 
                            gentleness and reverence. Emphasize salvation by grace rather than works. Share the 
                            transformative power of the Gospel through both words and actions.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Spirituality Section */}
            <TabsContent value="spirituality" className="space-y-8">
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-sacred flex items-center gap-3">
                    <Eye className="w-8 h-8" />
                    Modern Spirituality: A Personal Analysis
                  </CardTitle>
                  <CardDescription className="text-lg leading-relaxed">
                    Examining contemporary spiritual practices, New Age movements, and their underlying influences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  
                  {/* Introduction */}
                  <div className="prose max-w-none">
                    <h3 className="text-xl font-semibold text-sacred mb-4">Introduction</h3>
                    <p className="text-lg leading-relaxed text-foreground mb-4">
                      In this exploration, I will address the various practices that modern society is increasingly involved with and offer my personal perspective on why individuals engage in these practices. I will also discuss what people may hope to gain if they succeed in such endeavors, as well as the potential costs of their success. Furthermore, I will explore the diverse types of spiritual practices and examine how the influence of spirits varies depending on one's level of commitment. My predictions regarding certain individuals or groups are often based on symbolism, much like how one can predict that a person is Christian if they attend church, claim religious affiliation, or visibly display a cross through tattoos or necklaces. Similarly, in other traditions, we can often identify someone as Muslim by their attire.
                    </p>
                    
                    <p className="text-lg leading-relaxed text-foreground mb-4">
                      Ironically, we can also discern which individuals involved in modern occultism are aligned with particular deities or spirits simply by observing their dress, jewelry, tattoos, and other forms of symbolism. A key difference between these groups and religious individuals is that while religious adherents often acknowledge the meaning behind their modesty or symbols, those involved in occult spirituality frequently fall into a delusion. They may reinterpret these symbols and consider themselves to be gods or goddesses. This is likely due to the fact that individuals lacking a strong spiritual foundation often first encounter these deities and practices through the use of psychedelic substances such as Ayahuasca, DMT, and mushrooms—the same drugs that can be traced back to ancient Greece, where philosophers and traditions used them for the purpose of gaining knowledge and revelation.
                    </p>
                    
                    <p className="text-lg leading-relaxed text-foreground">
                      Unfortunately, in modern times, people often use these substances merely for pleasure or to experience a dopamine rush. Some even claim that after experiencing the thrill of activities like skydiving, they lose interest in other pursuits because nothing else can provide the same excitement. As a result, they turn to drugs. Others, after realizing the harmful effects of drugs, shift to practices such as tarot reading or amateur-level spirit summoning—drawing a pentagram, lighting candles—seeking to recapture the same euphoric feeling. Some have had encounters with entities during their psychedelic trips and attempt to reconnect with them through these spiritual practices.
                    </p>
                    
                    <p className="text-lg leading-relaxed text-foreground">
                      In the course of this analysis, I will delve deeper into identifying these spirits, examining how they are represented, and discussing why they are detrimental to us. My observations are based on people I have met, as well as sources specifically focused on these spirits and their associated practices.
                    </p>
                  </div>

                  {/* Spirituality Section */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-sacred">Spirituality</h3>
                    
                    <p className="text-foreground leading-relaxed">
                      Spirituality, at its core, is the pursuit of meaning, purpose, and connection beyond the physical realm, often involving a relationship with the divine, a higher power, or a deeper sense of self. It transcends religious doctrines, focusing on personal experiences, inner transformation, and the exploration of the unseen forces that shape life. While spirituality can be expressed through religious practices, it also encompasses individual quests for understanding life's mysteries, fostering a sense of interconnectedness with the universe and the pursuit of inner peace and enlightenment.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      In recent years, modern spirituality has shifted towards a more self-serving approach, where individuals engage with spiritual practices not out of reverence for the entities they invoke but rather for personal gratification, inspiration, or thrill-seeking. This trend, often detached from any genuine spiritual commitment, highlights a troubling reality—many people use spirituality for their selfish needs, unaware of the deeper consequences of their actions.
                    </p>

                    <h4 className="text-lg font-semibold text-sacred mt-6">The Use of Spirituality for Personal Gain</h4>
                    
                    <p className="text-foreground leading-relaxed">
                      A growing number of people are turning to spiritual practices, such as ritualistic invocations, for purely personal benefits. Artists and creatives, for instance, often incorporate these rituals into their process to find inspiration. They view spiritual entities as tools for unlocking creative flow, using invocations to "open themselves" to supernatural forces that may enhance their work. This phenomenon has been explored in studies examining the link between altered states of consciousness and creativity. For example, a study conducted by Kuiken et al. (2012) highlighted how certain meditative and ritualistic practices could enhance creative thought processes, though the participants often engaged in these practices without any religious or spiritual commitment. This trend demonstrates how spirituality is increasingly being used as a means to an end, rather than for genuine connection with spiritual forces.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      The sensation of becoming "one" with a spirit during a ritual, where an individual momentarily feels possessed or overtaken by an external force, is often sought out for the physical and emotional high it brings. This thrill, as suggested by research on altered states of consciousness by Winkelman (2010), can be compared to the effects of substances like psychedelic drugs, which induce similar sensations of transcendence and unity. However, just as many users of psychedelics seek the experience rather than the spiritual insight, many who practice these rituals are motivated by the intense feelings they produce, rather than a genuine connection to the spiritual entities involved.
                    </p>

                    <h4 className="text-lg font-semibold text-sacred mt-6">Casual Engagement with Occult Practices and Rituals</h4>
                    
                    <p className="text-foreground leading-relaxed">
                      Beyond the search for inspiration, many people treat spiritual practices as casual or even playful activities. Occult board games, such as the Ouija board, and visits to abandoned, haunted locations are increasingly popular among thrill-seekers, especially younger demographics. A study by Bader et al. (2017) explored how many participants in these activities engaged in them purely for entertainment or to satisfy curiosity, without understanding the potential spiritual consequences. These individuals often view such practices as harmless fun, failing to recognize that they are still engaging in rituals designed to invite spiritual entities into their lives.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      This casual approach is not without consequences. As demonstrated in several case studies involving the misuse of occult practices, individuals often unintentionally establish relationships with spiritual forces. An example of this can be seen in the study of paranormal beliefs by Irwin (2009), which revealed that many who dabble in occult practices, even for fun, report experiencing unintended supernatural phenomena afterward. This suggests that, despite their casual intentions, these individuals may be unwittingly forming spiritual connections they do not fully comprehend.
                    </p>

                    <h4 className="text-lg font-semibold text-sacred mt-6">Symbolism and Unintentional Spiritual Associations</h4>
                    
                    <p className="text-foreground leading-relaxed">
                      One of the most concerning aspects of modern-day spirituality is the unintentional use of spiritual symbolism, which further entangles individuals in relationships with spirits they did not intend to connect with. In many cases, people unknowingly adopt the same symbols and imagery used by true followers of specific entities. Tattoos, clothing, and decorative items bearing the likenesses of these spirits are often purchased without understanding their deeper meanings. This trend was documented by Partridge (2004) in his study on the commodification of spirituality, which pointed out that many people consume spiritual symbols as part of mainstream culture, without realizing the spiritual implications of doing so.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      These symbols, once worn or displayed, can unintentionally invite spiritual connections. A study by Hanegraaff (1996) on New Age spiritual practices noted that, although many participants viewed their engagement with spiritual symbols as superficial, they nonetheless began to experience a sense of spiritual attachment to the entities these symbols represent. The symbolism, in these cases, becomes a bridge between the individual and the spiritual world, often without the person even realizing it.
                    </p>

                    <h4 className="text-lg font-semibold text-sacred mt-6">The Role of Psychedelics in Modern Spirituality</h4>
                    
                    <p className="text-foreground leading-relaxed">
                      Psychedelic drugs have long been associated with spiritual experiences, particularly in indigenous and shamanic traditions. However, in modern contexts, psychedelics are increasingly used as a means of "spiritual exploration" without a clear commitment to the entities or traditions involved. A comprehensive review by Carhart-Harris and Nutt (2017) on the effects of psychedelics found that while many users report profound spiritual experiences, the majority are motivated by personal growth or the pursuit of altered states rather than any deeper spiritual connection.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      In many cases, users of psychedelics report feeling connected to otherworldly entities or spirits, but these relationships are often temporary and seen as tools for personal development rather than genuine spiritual devotion. Similar to the trend of using rituals for thrill-seeking, many who experiment with psychedelics do so for the experience itself, often leading to shallow and transitory relationships with the spiritual world.
                    </p>
                  </div>

                  {/* Spiritual Symbols Grid */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-sacred">Practitioners</h3>
                    <p className="text-foreground leading-relaxed">
                      In this section, I will discuss the behaviors and lifestyles of individuals I've encountered personally, as well as those I've observed through social media. I'll make assumptions about their lives based on symbols and spiritual characteristics I recognize. This is similar to forming an opinion about someone based on a single visible detail, such as a cross necklace or a tattoo of a religious symbol. For example, if we see someone wearing a cross or displaying Bible verses, we might assume they attend church regularly, read the Bible, and, if their faith is true, believe they will live with God forever. With that context in mind, I will list symbols that I often notice in tattoos, jewelry, social media profiles, and home decorations.
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
                      <div className="aspect-square bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200 flex items-center justify-center">
                        <img src="/lovable-uploads/evileye.jpg" alt="Evil Eye Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                      <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200 flex items-center justify-center">
                        <img src="/lovable-uploads/hand.jpg" alt="Hamsa Hand Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                      <div className="aspect-square bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200 flex items-center justify-center">
                        <img src="/lovable-uploads/inti.jpeg" alt="Inti Sun Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                      <div className="aspect-square bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 flex items-center justify-center">
                        <img src="/lovable-uploads/key.webp" alt="Mystical Key Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                    </div>
                    
                    <p className="text-foreground leading-relaxed">
                      First Group: These are some of the most common symbols today seen in the New Age community. It's important to note that not everyone who displays or tattoos these symbols is actively practicing the associated rituals, or even understands the entities behind them. They could simply be following trends set by friends, celebrities, or family members. However, ignorance of the spiritual world doesn't offer protection. Intentions may not matter—symbols can still act as invitations for spirits to enter someone's life. I'll group people into three categories for my analysis.
                    </p>
                  </div>

                  {/* Three Groups Analysis */}
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Group 1: First Group */}
                      <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                        <CardHeader>
                          <CardTitle className="text-blue-800 flex items-center gap-2">
                            <Users className="w-5 h-5" />
                            First Group
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-blue-700 text-sm leading-relaxed">
                            The first group consists of individuals who carry these symbols without understanding their spiritual significance. Most often, they are influenced by movies, video games, society, or idols they prioritize in their lives. This makes them particularly vulnerable to the influence of spirits associated with these symbols. For example, those with zodiac tapestries or symbols of the sun god Inti usually choose these items for their visual appeal. These individuals are also more likely to get involved in movements such as BLM or LGBTQ advocacy and often have piercings on their nose, lips, or belly button. While this group may not go as far as tattooing symbols like the head of Medusa or the Eye of Horus, they might have flower tattoos or a Mandala tapestry. The spirits attracted by these symbols typically attack this group through depression and social anxiety.
                          </p>
                          <p className="text-blue-700 text-sm leading-relaxed">
                            It's important to note that these spirits may not only influence thoughts and behavior but could also possess their victims outright. Occult texts, such as The Lesser Key of Solomon, describe how spirits enter their victims' dreams, bringing nightmares, fear, or dangerous life decisions. These spirits can drain energy, leaving the person fatigued, depressed, and unmotivated. In occult astrology, the demon Sorath represents the dark side of solar energy. Sorath is chaotic and destructive, and those who unknowingly invoke solar symbols may invite his harmful influence, leading to illness, mental instability, or a general sense of impending doom. Additionally, these spirits may act on behalf of their master, influencing people to follow certain celebrities or consume their content excessively, leading to unhealthy attachments, such as extreme idolization to the point of fainting at concerts.
                          </p>
                        </CardContent>
                      </Card>

                      {/* Group 2: Second Group */}
                      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                        <CardHeader>
                          <CardTitle className="text-purple-800 flex items-center gap-2">
                            <Search className="w-5 h-5" />
                            Second Group
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-purple-700 text-sm leading-relaxed">
                            The second group includes everything mentioned about the first group but with added elements like psychedelic drug use or minor attempts at spiritual practices, such as drawing a pentagram or playing with a Ouija board. These individuals have experienced or witnessed something through these activities, but they aren't fully committed to any spiritual path. Most of their experiences come through psychedelic drugs, and even though they may encounter certain deities, they often form personal interpretations of these experiences without looking into the religious or historical context behind them.
                          </p>
                          <p className="text-purple-700 text-sm leading-relaxed">
                            The connection between spirits and this group is stronger compared to the first group because they have already had experiences with these entities, either through drugs or spiritual practices, which deepens the influence. In addition to the challenges faced by the first group, individuals in this group are more likely to develop destructive habits, such as drug addiction, overuse of energy drinks like Monster, and alcohol abuse. They often try to stay busy and distracted, as they find it difficult to cope with the voices in their heads or the thoughts that arise when they are alone.
                          </p>
                          <p className="text-purple-700 text-sm leading-relaxed">
                            One common misconception in this group is that after attempting a spiritual practice—such as Tarot reading, drawing a pentagram at midnight, or astral projection—they assume that if they don't feel immediate results, the ritual didn't work. They may dismiss the experience and move on to the next thing. However, that's not how the spiritual world operates. Once someone engages in a practice, even as an amateur, they are effectively agreeing to its terms and conditions. Whether or not they experience something right away, they've opened the door to the forces connected to that ritual, and unless they know how to close it, the influence remains.
                          </p>
                        </CardContent>
                      </Card>

                      {/* Group 3: Third Group */}
                      <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
                        <CardHeader>
                          <CardTitle className="text-red-800 flex items-center gap-2">
                            <Shield className="w-5 h-5" />
                            Third Group
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-red-700 text-sm leading-relaxed">
                            The third group shares characteristics with the first and second groups but with a much deeper awareness and familiarity with ancient texts and practices dedicated to the spirits they aim to connect with. These individuals have the potential to become influential figures, like Aleister Crowley or John Dee, in the pagan world, potentially starting their own practices or even religions if they are favored by the spirits they serve. What sets them apart is their commitment to their craft. In addition to their experiences with psychedelic drugs and minor rituals, they have conducted successful rituals based on what they've studied and encountered powerful spiritual forces.
                          </p>
                          <p className="text-red-700 text-sm leading-relaxed">
                            However, this doesn't mean they are immune to the negative influence of these spirits. While this group includes a wide range of individuals, from the average person to politicians, musicians, actors, and other celebrities, they all share a common vulnerability: being human. Like all humans, they have desires that they will go to great lengths to fulfill. These desires include wealth, alcohol, women, fame, power, knowledge, and more.
                          </p>
                          <p className="text-red-700 text-sm leading-relaxed">
                            This may explain why we see so many celebrities, after achieving fame and wealth, suddenly facing allegations of committing unspeakable acts—things that even a desperate person might hesitate to do, let alone someone already immersed in wealth. It's a trap set by these spirits to ensnare humans, exploiting our greatest weakness: the flesh. The more we live for material desires, the more vulnerable we become to these spiritual forces.
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Case Study */}
                  <Card className="bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
                    <CardHeader>
                      <CardTitle className="text-amber-800 flex items-center gap-2">
                        <User className="w-5 h-5" />
                        The Spiritual Journey of My Friend
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-amber-700 leading-relaxed">
                        My friend, who graciously allows me to study her experiences, began her journey with a Christian background. However, her worldview shifted after encountering a college professor who influenced her to abandon her faith. She now identifies as a "spiritual person" and distances herself from organized religion. Despite her claim to have left religion behind, I find it fascinating that her new path has led her to connect with deities and spiritual practices that bear strong resemblances to religious rituals. This contradiction reflects a broader pattern among many in modern spirituality, where the rejection of traditional religion often leads to the adoption of alternative spiritualities with strikingly similar structures.
                      </p>
                      
                      <h4 className="font-semibold text-amber-800">Exploring New Rituals and Substances</h4>
                      <p className="text-amber-700 leading-relaxed">
                        After leaving Christianity, my friend began experimenting with rituals such as drawing pentagrams surrounded by candles in the middle of the night. Although she described these rituals as unsuccessful, her encounters through psychedelic substances like mushrooms were, in her words, "eye-opening." During these experiences, she claims to have communicated with Krishna—a deity from Hindu tradition. Initially, her psychedelic journeys were chaotic and involved interactions with snake-like demigods called Nagas, but she described Krishna as a comforting presence amidst the turmoil.
                      </p>
                      
                      <p className="text-amber-700 leading-relaxed">
                        Interestingly, she does not identify as a follower of Hinduism. Instead, she views herself as an eclectic blend of Jainism, Wicca, and Hermetic cultures. Like many in the first group I described earlier, she cherry-picks elements from various religions, blending them into a personalized belief system. She also redefines her experiences, choosing to interpret the entities she encounters as "negative and positive energies" rather than gods or goddesses. This tendency to dismiss the historical and cultural context of spiritual entities and reinterpret them according to one's own perspective is a hallmark of modern New Age practices.
                      </p>
                      
                      <h4 className="font-semibold text-amber-800">Connections to The Satanic Temple</h4>
                      <p className="text-amber-700 leading-relaxed">
                        Despite claiming not to believe in Satan as a deity, my friend frequently visits The Satanic Temple and even encourages others to join her. She has successfully influenced at least one of her girlfriends to do so. She insists that The Satanic Temple is purely a political movement aimed at improving society and has no spiritual significance. Yet, her actions—bringing others to the temple—mirror the behavior of religious evangelists who guide others to their places of worship. This is an example of how individuals often fail to recognize that their actions align with the principles of the very spiritual forces they claim to reject.
                      </p>
                      
                      <h4 className="font-semibold text-amber-800">Isolation and Thrill-Seeking in the Desert</h4>
                      <p className="text-amber-700 leading-relaxed">
                        As part of her spiritual journey, my friend spends significant time in isolation. She enjoys visiting abandoned buses in the desert, even spending nights in them. On one such night, she and a friend heard aggressive banging on the bus. While they were unharmed, the incident raises the possibility of either a spiritual encounter or a dangerous human presence. Thrill-seeking, like exploring abandoned buildings or staying in isolated locations, is often seen as harmless fun. However, such activities can serve as gateways for spiritual encounters, intentional or not.
                      </p>
                      
                      <p className="text-amber-700 leading-relaxed">
                        The most intriguing detail she shared is her habit of wandering in the woods completely naked. This behavior, combined with her alter ego—a character she expresses through a dedicated Instagram account featuring a nymph as her profile picture—suggests a deeper spiritual influence. Nymphs, in Greek mythology, are consorts of the god Pan, who is worshipped in natural settings rather than temples. Pan's followers often connect with him in forests and caves. I theorized that her rituals and practices may have opened a door to a nymph spirit, influencing her affinity for the wilderness. Her interpretation, however, is that she is simply "becoming one with nature," connecting with birds, trees, and other animals.
                      </p>
                    </CardContent>
                  </Card>

                  {/* Additional Spiritual Symbols */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-sacred">Artistic Expression and Symbolism</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="aspect-square bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-200 flex items-center justify-center">
                        <img src="/lovable-uploads/medusa.jpg" alt="Medusa Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                      <div className="aspect-square bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-200 flex items-center justify-center">
                        <img src="/lovable-uploads/newage.jpg" alt="New Age Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                      <div className="aspect-square bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-4 border border-pink-200 flex items-center justify-center">
                        <img src="/lovable-uploads/nymph2.jpg" alt="Nymph Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                      <div className="aspect-square bg-gradient-to-br from-violet-50 to-purple-50 rounded-lg p-4 border border-violet-200 flex items-center justify-center">
                        <img src="/lovable-uploads/zodiac.avif" alt="Zodiac Symbol" className="w-full h-full object-cover rounded-lg" />
                      </div>
                    </div>
                    
                    <p className="text-foreground leading-relaxed">
                      Another notable aspect of her journey is her passion for art and frequent visits to museums. Her creations often feature symbols with deep spiritual connotations, such as the third eye, evil eye, horned figures like Baphomet or Pan, and serpents. Her home is adorned with similar symbols. For instance, she owns a necklace bearing John Dee's Monas Hieroglyphica, a symbol deeply rooted in occult traditions. Interestingly, she was unaware of its origin and was merely influenced by a band she admired. This reflects how spiritual symbols often attract individuals unknowingly, shaping their preferences and environments.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      This is not just a theory; I believe it can be tested. For instance, many in the New Age community adopt a distinct way of dressing, much like individuals in goth subcultures. While they may claim that this is simply "their style," I respectfully disagree. Take my friend as an example—she used to be a Christian, and the way she dressed back then was noticeably different from how she presents herself now. While she may assert that she is now free and made this choice independently, the change in her appearance remains evident. I believe this shift is influenced by the spirits she engages with, which can affect not only how we look but also other aspects of our lives.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      If someone immersed in New Age practices—characterized by blue hair, multiple piercings, tattoos of serpents or symbols like Inti the sun god, references to the third eye, wearing Jadon boots, a mandala hanging over their bed, or social bios featuring BLM and LGBTQ+ flags—were to wholeheartedly submit to the God of Israel, I believe they would witness a significant transformation in their so-called "personalized style."
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      I firmly believe that we are hosts, and the entities we allow into our lives profoundly guide and influence our dress, thinking, and daily actions.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      My friend's journey highlights a recurring theme: modern spirituality often involves a rejection of traditional religion in favor of a self-defined path, yet it frequently leads to interactions with the same spiritual forces described in ancient texts. Her rituals, use of psychedelics, and artistic expressions all point to an underlying spiritual influence that reshapes her identity and worldview. While she believes she is simply exploring and expressing herself, the evidence suggests a deeper, unseen force at work—one that aligns her actions with the agendas of the spirits she encounters.
                    </p>
                    
                    <p className="text-foreground leading-relaxed">
                      Ultimately, this journey reflects a broader trend in New Age spirituality, where personal reinterpretations and a dismissal of ancient wisdom leave individuals vulnerable to spiritual influences they neither understand nor control. Just as her transformation has changed her preferences, appearance, and environment, others on similar paths may find themselves unknowingly shaped by the spirits they invite into their lives. This underscores the importance of understanding the spiritual agreements we make—whether through symbols, rituals, or actions—and recognizing the forces behind them.
                    </p>
                  </div>

                  {/* Conclusion */}
                  <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                    <CardHeader>
                      <CardTitle className="text-blue-800 flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        Conclusion
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-blue-700 leading-relaxed">
                        In conclusion, I choose not to associate myself with modern spirituality because it is a deceptive and dangerous path. While it often promises enlightenment, freedom, and connection, it leads many into spiritual bondage, inviting forces that do not have our well-being in mind. My research into the Nephilim, occult practices, and mythology has shown me that these spiritual entities are not benevolent guides or sources of wisdom—they are fallen beings, corrupting and exploiting humanity to further their rebellion against God.
                      </p>
                      
                      <p className="text-blue-700 leading-relaxed">
                        The modern spiritual movement tends to blur lines between truth and lies, pulling people into a mix of practices that may seem harmless but are deeply rooted in ancient deceptions. Practices like Tarot, astrology, and invoking spirits are not new; they echo the same forbidden rituals described in Scripture, rituals tied to the worship of false gods and the rebellion of the Nephilim. These beings and their spiritual offspring seek to undermine God's creation, and aligning with them—even unintentionally—places people under their influence.
                      </p>
                      
                      <p className="text-blue-700 leading-relaxed">
                        I believe that spirituality, as it is often practiced today, preys on a deep human desire for meaning and connection. It entices individuals with promises of empowerment but often strips them of their identity, drawing them further away from the one true God. The symbols people embrace, the rituals they perform, and the spirits they invoke are not neutral—they are gateways to forces actively opposed to God's plan for humanity.
                      </p>
                      
                      <p className="text-blue-700 leading-relaxed">
                        As a Christian, I find my identity and purpose in the God of Israel, who offers truth, freedom, and life without the entanglements of deceitful spirits. Unlike the gods and practices of modern spirituality, He requires no manipulation or dangerous rituals to connect with Him. His path is one of love, humility, and genuine transformation, not fleeting highs or hollow empowerment.
                      </p>
                      
                      <p className="text-blue-700 leading-relaxed">
                        Modern spirituality might cloak itself in the language of peace, personal growth, and connection, but it is ultimately a counterfeit. It borrows heavily from ancient lies, designed to keep humanity blind to the truth. That truth is found in the God who created us and calls us back to Him—not through rituals or symbols, but through faith and relationship. For me, anything outside of that is not only unnecessary but spiritually perilous.
                      </p>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
        </div>
      </section>

      {/* Comments */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <CommentSection 
          pageSlug="world-religions-study" 
          title="Discussion on World Religions"
        />
      </div>

      <Footer />
    </div>
  );
}