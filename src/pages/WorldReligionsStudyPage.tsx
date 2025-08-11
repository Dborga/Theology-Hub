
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
      agreePoints: [
        "Even if the Bible is corrupted, that opens the door for the Quran to be corrupted too. If the transmission of divine scripture can be corrupted by humans, as Muslims argue occurred with the Torah and Gospel, then it logically follows that the Quran could face the same fate. This claim undermines trust in divine preservation in general unless objective mechanisms of preservation can be demonstrated and historically validated — which the Quran does not uniquely possess.",
        "The method of preservation for the Quran, like memorization and manuscript copying, could have been used before — why wasn't it applied to the Torah or Gospel? The Torah was commanded to be written down and read publicly (Deut. 31:9–13), but oral transmission and scribal errors still occurred. Memorization existed in Jewish tradition (e.g., Pharisaic oral law), yet errors crept in due to human fallibility, not lack of technique. If God wanted perfect preservation, He could have ensured it earlier too — the fact that He didn't contradicts the Quran's claim that Allah alone protects His word (Quran 15:9).",
        "Preservation does not prove divine origin. The Book of Mormon is preserved, so is the Vedas — are they from the God of Israel? The Rig Veda dates back to at least 1500 BC and has been preserved through oral chanting with extreme precision. The Book of Mormon, compiled in 1830 by Joseph Smith, remains textually unchanged but is considered heretical by both Christians and Muslims. Hence, longevity or accuracy of transmission proves nothing about truth — it only proves care in copying."
      ],
      disagreePoints: [
        "Muhammad didn't even write the Quran — it was compiled years after his death based on oral recollection. Muhammad died in 632 AD. The first major collection of the Quran began under Abu Bakr (Caliph 632–634 AD) due to mass deaths of reciters in the Battle of Yamama. Zayd ibn Thabit was appointed to gather verses 'from palm leaves, stones, and the hearts of men' (Sahih al-Bukhari 6.61.509–510). The standardized version was later compiled under Uthman (Caliph 644–656 AD) — approximately 18–24 years after Muhammad's death. Multiple versions existed at the time, and Uthman ordered all differing manuscripts to be burned (Sahih al-Bukhari 6.61.510). While some fragments were written during Muhammad's life (on bones, leather, etc.), there was no official codex, and the majority was retained orally.",
        "If he was illiterate, how do you know he didn't misread what the angel showed him? No witnesses. No scholarly cross-check. The Quran claims Muhammad was 'ummi' (unlettered, Quran 7:157). Every encounter with the angel Gabriel (Jibril) was private; there were no scribes or scholars present during the initial recitation. This makes the Quran's reliability dependent solely on Muhammad's personal accuracy and honesty. There is no external verification mechanism. In contrast, biblical prophets were judged and cross-checked by other prophets (Deut. 18:20–22, 1 Cor. 14:29).",
        "The Satanic Verses incident proves Muhammad could be deceived. According to Ibn Ishaq and al-Tabari, Muhammad recited verses (Quran 53:19–20) that endorsed the goddesses Al-Lat, Al-Uzza, and Manat as intercessors. He later claimed that Satan tricked him into uttering those verses and that Gabriel came to correct him. This admission introduces theological vulnerability — if Satan could manipulate revelation once, why not again? Orthodox Islamic scholars later rejected this event as fabricated, but early sources accepted it.",
        "Why entrust an illiterate man with correcting corrupted scripture, instead of giving him a written book? If Allah's concern was avoiding textual corruption, the obvious solution would be to hand Muhammad a finished codex. Instead, a 23-year oral drip of verses, with context-dependent 'abrogation' (Quran 2:106), created confusion and controversy. Written scriptures were already the norm — the Torah, Psalms, and Gospel were textual. A final written revelation would have avoided misinterpretation."
      ]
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
                          
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Agree Section */}
                            <Card className="bg-green-50 border-green-200">
                              <CardHeader className="pb-3">
                                <CardTitle className="text-base text-green-800 flex items-center gap-2">
                                  <Eye className="w-4 h-4" />
                                  I Agree
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                {question.agreePoints.map((point, i) => (
                                  <div key={i} className="p-3 bg-white/60 rounded border border-green-100">
                                    <p className="text-sm text-green-800 leading-relaxed">{point}</p>
                                  </div>
                                ))}
                              </CardContent>
                            </Card>

                            {/* Disagree Section */}
                            <Card className="bg-red-50 border-red-200">
                              <CardHeader className="pb-3">
                                <CardTitle className="text-base text-red-800 flex items-center gap-2">
                                  <AlertTriangle className="w-4 h-4" />
                                  I Disagree
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                {question.disagreePoints.map((point, i) => (
                                  <div key={i} className="p-3 bg-white/60 rounded border border-red-100">
                                    <p className="text-sm text-red-800 leading-relaxed">{point}</p>
                                  </div>
                                ))}
                              </CardContent>
                            </Card>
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
                  
                  <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-primary text-center">
                    <p className="text-sm text-muted-foreground italic">
                      This analysis represents the first of 10 critical questions. Additional questions and detailed responses will be added to provide a comprehensive examination of Islamic apologetic arguments.
                    </p>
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
