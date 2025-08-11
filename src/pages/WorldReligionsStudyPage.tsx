
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CommentSection } from "@/components/CommentSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Book, Brain, Zap, AlertTriangle, Eye, MessageSquare, Globe, Shield, Target } from "lucide-react";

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

  const hinduContent = [
    {
      section: "Origins and Development",
      content: "Hinduism originated in the Indus Valley Civilization around 2500-1500 BCE, developing through the Vedic traditions brought by Aryan migrations. The religion evolved through various phases: the Vedic period (1500-500 BCE) with emphasis on fire sacrifices and nature worship, the Upanishadic period (800-200 BCE) introducing philosophical concepts like moksha and dharma, and the classical period where major texts like the Ramayana and Mahabharata were composed."
    },
    {
      section: "Core Beliefs",
      content: "Hinduism encompasses diverse beliefs unified by concepts of dharma (righteous duty), karma (law of cause and effect), samsara (cycle of rebirth), and moksha (liberation from rebirth). The religion includes multiple paths to spiritual realization: bhakti (devotion), karma (righteous action), jnana (knowledge), and raja (meditation). These paths allow for different temperaments and spiritual inclinations."
    }
  ];

  const buddhismContent = [
    {
      section: "Historical Origins", 
      content: "Buddhism was founded by Siddhartha Gautama (the Buddha) in the 5th century BCE in northeastern India. Born a prince, Siddhartha renounced worldly life after encountering old age, sickness, and death. After years of ascetic practice and meditation, he achieved enlightenment under the Bodhi tree, becoming the 'Buddha' (awakened one). His teachings spread throughout Asia, developing into various schools and traditions."
    },
    {
      section: "Buddhist Philosophy",
      content: "Buddhism centers on the Four Noble Truths: life contains suffering (dukkha), suffering arises from attachment and craving (tanha), suffering can end through the cessation of craving (nirvana), and there exists a path to end suffering (the Noble Eightfold Path). Unlike Hinduism, Buddhism rejects the authority of the Vedas and the caste system, emphasizing personal effort in achieving liberation."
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
              <TabsTrigger value="islam-critique" className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Critical Review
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
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

              {/* Hindu Origins */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Book className="w-6 h-6 text-sacred" />
                    Origins of Hinduism
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Hinduism, one of the world's oldest religions, originated in the Indus Valley Civilization around 
                    2500-1500 BCE. It developed through a blend of cultural and spiritual traditions, including the 
                    Vedic religion of the Aryans, who migrated to India around 1500 BCE. The Vedas, composed during 
                    this period, are Hinduism's oldest sacred texts.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Unlike Abrahamic religions, Hinduism has no single founder, central authority, or universally 
                    accepted doctrine. It encompasses a wide range of beliefs and practices, unified by concepts 
                    such as dharma (righteous living), karma (action and consequence), samsara (rebirth cycle), 
                    and moksha (liberation).
                  </p>
                </CardContent>
              </Card>

              {/* Hindu Deities Grid */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    Major Hindu Deities and Their Characteristics
                  </CardTitle>
                  <CardDescription>
                    Understanding the roles and symbolism of primary deities in Hindu tradition
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hinduDeities.map((deity, index) => (
                      <div key={index} className="p-4 border rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
                        <h4 className="font-bold text-lg text-orange-800 mb-2">{deity.name}</h4>
                        <p className="font-medium text-orange-700 mb-3">{deity.title}</p>
                        <p className="text-sm text-muted-foreground mb-3">{deity.description}</p>
                        
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-orange-600 mb-1">Sacred Symbols:</p>
                          <div className="flex flex-wrap gap-1">
                            {deity.symbols.map((symbol, i) => (
                              <Badge key={i} variant="secondary" className="text-xs bg-orange-100 text-orange-700">
                                {symbol}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="p-2 bg-white/60 rounded text-xs text-muted-foreground">
                          <strong>Biblical Comparison:</strong> {deity.comparison}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Core Hindu Concepts */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary" />
                    Core Hindu Concepts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                        <h4 className="font-semibold mb-2 text-purple-800">Dharma</h4>
                        <p className="text-sm text-purple-700">
                          Righteous living according to one's duty and moral law. Varies by caste, stage of life, and circumstances.
                        </p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                        <h4 className="font-semibold mb-2 text-blue-800">Karma</h4>
                        <p className="text-sm text-blue-700">
                          The law of cause and effect governing actions and their consequences across multiple lifetimes.
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                        <h4 className="font-semibold mb-2 text-green-800">Samsara</h4>
                        <p className="text-sm text-green-700">
                          The continuous cycle of birth, death, and rebirth driven by karma and desire.
                        </p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                        <h4 className="font-semibold mb-2 text-yellow-800">Moksha</h4>
                        <p className="text-sm text-yellow-700">
                          Liberation from samsara - the ultimate spiritual goal of union with Brahman (universal consciousness).
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                    <h4 className="font-semibold mb-2 text-destructive">Biblical Perspective</h4>
                    <p className="text-sm text-muted-foreground">
                      While Hinduism emphasizes cyclical existence and gradual purification through multiple lives, 
                      Scripture teaches that "it is appointed for man to die once, and after that comes judgment" 
                      (Hebrews 9:27). Salvation comes not through karma and reincarnation, but through faith in 
                      Christ's atoning sacrifice.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Buddhism Section */}
            <TabsContent value="buddhism" className="space-y-8">
              <div className="text-center py-8">
                <Badge variant="outline" className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-300">
                  Part 2: Buddhism - The Path to Enlightenment
                </Badge>
              </div>

              {/* Buddhist Origins */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Book className="w-6 h-6 text-sacred" />
                    Origins of Buddhism
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Buddhism was founded in the 5th century BCE by Siddhartha Gautama, known as the Buddha ("Enlightened One"). 
                    Born into a wealthy family in Nepal, Siddhartha renounced his privileged life at age 29 to seek answers 
                    to human suffering. After years of meditation and ascetic practices, he claimed to achieve enlightenment 
                    under a bodhi tree.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Buddhism emerged as a reform movement within Hinduism, rejecting the caste system and Vedic rituals 
                    while retaining concepts like karma and rebirth. The Buddha taught that suffering could be overcome 
                    through understanding and following the Middle Path between extreme indulgence and extreme asceticism.
                  </p>
                </CardContent>
              </Card>

              {/* Buddhist Core Concepts */}
              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary" />
                    Core Buddhist Teachings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {buddhistConcepts.map((concept, index) => (
                      <div key={index} className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                        <h4 className="font-semibold text-yellow-800 mb-2">{concept.title}</h4>
                        <p className="text-sm text-yellow-700">{concept.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                    <h4 className="font-semibold mb-2 text-primary">Buddhist Path to Salvation</h4>
                    <p className="text-sm text-muted-foreground">
                      Buddhism teaches self-salvation through personal effort, meditation, and following the Eightfold Path. 
                      There is no reliance on a savior or divine grace. Each individual must work out their own liberation 
                      from suffering through understanding and practice.
                    </p>
                  </div>

                  <div className="mt-4 p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                    <h4 className="font-semibold mb-2 text-destructive">Biblical Perspective</h4>
                    <p className="text-sm text-muted-foreground">
                      While Buddhism recognizes human suffering and the need for liberation, it denies the existence of 
                      a personal God and teaches self-salvation. Scripture reveals that humans cannot save themselves 
                      through good works or enlightenment: "For by grace you have been saved through faith. And this 
                      is not your own doing; it is the gift of God" (Ephesians 2:8).
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Islam Analysis Section */}
            <TabsContent value="islam-analysis" className="space-y-8">
              <div className="text-center py-8">
                <Badge variant="outline" className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-300">
                  Part 3: Islam - Theological Analysis
                </Badge>
              </div>

              {/* Islam Strengths and Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="divine-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-6 h-6 text-green-600" />
                      Strengths of Islam
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold mb-2 text-green-800">Preservation</h4>
                      <p className="text-sm text-green-700">
                        Strong emphasis on textual preservation and memorization traditions.
                      </p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold mb-2 text-green-800">Tawhid Absolute Monotheism</h4>
                      <p className="text-sm text-green-700">
                        Clear emphasis on the absolute unity and oneness of God.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="divine-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                      Weaknesses
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <h5 className="font-medium text-red-800 text-sm">Originality</h5>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <h5 className="font-medium text-red-800 text-sm">Internal consistency</h5>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <h5 className="font-medium text-red-800 text-sm">Theology</h5>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <h5 className="font-medium text-red-800 text-sm">Lack of prophets</h5>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <h5 className="font-medium text-red-800 text-sm">Late Compilation and Reliance</h5>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <h5 className="font-medium text-red-800 text-sm">Circular reasoning in Authenticity</h5>
                    </div>
                  </CardContent>
                </Card>

                <Card className="divine-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-6 h-6 text-blue-600" />
                      How to Make It Better
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-xs text-blue-700">
                        Add a history regarding Muhammad where he traveled to Canaan to preach the final revelation and warn God's people and was rejected and God had to start again in Mecca. This will show the consistency in God's character as always he warns his people first.
                      </p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-xs text-blue-700">
                        Change the miraculous birth of Christ and acknowledge Joseph as Jesus's father that way the Quran can't be accused of making Jesus Demi god.
                      </p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-xs text-blue-700">
                        Change the history of the Quran and make it Muhammad directly received the book from God or at least the book was completed during his time and he fact checked it with the book that was revealed to him.
                      </p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-xs text-blue-700">
                        This maybe the hardest of all but read every book in the Bible and choose a few to be considered corrupted and make sure the Quran mentions them specifically and explain why. Because this will give you the ability to utilize prophets before Muhammad as your own without contradicting your corruption claim.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Islam Critique Section */}
            <TabsContent value="islam-critique" className="space-y-8">
              <div className="text-center py-8">
                <Badge variant="outline" className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-red-100 to-orange-100 border-red-300">
                  Critical Questions in Islamic Apologetics
                </Badge>
              </div>

              <Card className="divine-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-primary" />
                    Top 10 Questions Used to Criticize the Judeo-Christian Tradition
                  </CardTitle>
                  <CardDescription>
                    Top 10 questions used to criticize the Judeo-Christian tradition and support Islam by Muslim Apologetics and how in both worst and best scenarios they don't help Islam theology.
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
                        <div className="border-t border-muted/30 pt-2">
                          <p className="text-xs text-muted-foreground text-center italic">
                            Question {index + 2} of 10 - Additional questions will be added in future updates
                          </p>
                        </div>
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
