import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CommentSection } from "@/components/CommentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Eye, Brain, Zap, AlertTriangle, Book } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HinduDeity {
  name: string;
  title: string;
  description: string;
  symbols: string[];
  comparison: string;
}

export const WorldReligionsStudyPage = () => {
  const navigate = useNavigate();

  const hinduDeities: HinduDeity[] = [
    {
      name: "Brahma",
      title: "The Creator",
      description: "Creator god and part of the Trimurti, depicted with four heads reciting the Vedas. Responsible for the creation of the universe and all beings.",
      symbols: ["lotus", "Vedas", "prayer beads"],
      comparison: "Brahma's role as creator can be compared to Babylonian gods like Marduk and occult figures like Hermes Trismegistus."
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
      description: "Goddess of knowledge, music, and arts, depicted playing the veena and surrounded by symbols of learning.",
      symbols: ["veena", "books", "swan"],
      comparison: "Links to Thoth in Egyptian mythology and Hermes Trismegistus in occult traditions representing wisdom."
    },
    {
      name: "Ganesha",
      title: "Remover of Obstacles",
      description: "Elephant-headed god of beginnings and remover of obstacles, widely worshipped at the start of new ventures.",
      symbols: ["elephant head", "broken tusk", "modaka"],
      comparison: "Elephant head relates to the Book of Jasher's account of Tower of Babel transformations into elephants."
    },
    {
      name: "Hanuman",
      title: "The Monkey God",
      description: "Devoted follower of Rama, symbol of strength and selfless service, depicted as a monkey in the Ramayana epic.",
      symbols: ["mace", "mountain", "heart showing Rama and Sita"],
      comparison: "Monkey form connects to Jasher's transformation account and ancient animal-deity symbolism."
    }
  ];

  return (
    <div className="min-h-screen">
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
              Parts 1-3 of 4: An examination of Hindu, Buddhist, and Islamic traditions through the lens of Scripture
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
        <div className="max-w-6xl mx-auto space-y-12">
          
          {/* Introduction */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-6 h-6 text-primary" />
                Introduction: A Personal Perspective
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                On this page, after providing a brief introduction to the major deities and core aspects of Hinduism, 
                I will outline why I personally do not follow this religion and what I believe its impacts are on humanity.
              </p>
              
              <div className="space-y-4">
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                  <p className="text-sm font-medium mb-2">Concern 1: Flexibility in Idolatry</p>
                  <p className="text-sm text-muted-foreground">
                    Hinduism's flexibility in allowing individuals to idolize any entity or create idols for themselves 
                    raises questions about its authority and reliability. This openness invites contradictions, suggesting 
                    that spirits may be willing to inhabit whatever idols people choose to make.
                  </p>
                </div>

                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                  <p className="text-sm font-medium mb-2">Concern 2: Psychedelic Origins</p>
                  <p className="text-sm text-muted-foreground">
                    Many Western practitioners initially encountered these entities while under the influence of 
                    psychedelic substances. Those who took these experiences seriously often progress to practices 
                    like Tarot reading, meditation, and manifestation.
                  </p>
                </div>

                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                  <p className="text-sm font-medium mb-2">Concern 3: Book of Jasher Connection</p>
                  <p className="text-sm text-muted-foreground">
                    According to the Book of Jasher, when mankind rebelled against God by building the Tower of Babel, 
                    some were transformed into apes and elephants as punishment. I believe these creatures are now 
                    idolized as gods in this religion.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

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
                Hindus worship many gods and goddesses, each representing different aspects of the divine. 
                These deities have complex relationships and varying levels of influence in the cosmic order.
              </p>
            </CardContent>
          </Card>

          {/* Hindu Deities */}
          <div className="space-y-8">
            <h3 className="text-2xl font-serif font-bold text-foreground text-center">
              The Principal Hindu Deities
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hinduDeities.map((deity, index) => (
                <Card key={deity.name} className="divine-card">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <CardTitle className="text-lg">{deity.name}</CardTitle>
                      <Badge variant="outline" className="text-xs">{deity.title}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {deity.description}
                    </p>
                    
                    <div>
                      <p className="font-medium text-sm mb-2">Sacred Symbols:</p>
                      <div className="flex flex-wrap gap-1">
                        {deity.symbols.map((symbol) => (
                          <Badge key={symbol} variant="secondary" className="text-xs">
                            {symbol}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-muted/50 rounded-md border-l-2 border-primary">
                      <p className="text-xs font-medium mb-1">Biblical/Historical Comparison:</p>
                      <p className="text-xs text-muted-foreground italic">
                        {deity.comparison}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Western Practices */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                Practices in the Western World
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-primary-soft rounded-lg">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  The Kundalini Activation
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Living in the Western world, I have noticed that many followers of Eastern spiritual traditions 
                  are often heavily influenced by psychedelic drugs and have only a superficial understanding of 
                  the religious context. The majority reframe these deities as manifestations of energy, which 
                  they believe can be harnessed for personal enlightenment and creativity.
                </p>
                
                <div className="space-y-4">
                  <div className="p-3 bg-background/80 rounded-md">
                    <p className="text-xs font-medium mb-1">Traditional Definition:</p>
                    <p className="text-xs text-muted-foreground">
                      Kundalini refers to a primal energy believed to reside at the base of the spine, coiled like 
                      a serpent. Traditional practice aims to awaken this energy through Yoga, meditation, and 
                      breathing techniques.
                    </p>
                  </div>

                  <div className="p-3 bg-background/80 rounded-md">
                    <p className="text-xs font-medium mb-1">Western Adaptation:</p>
                    <p className="text-xs text-muted-foreground">
                      In the West, it's often stripped of theological roots and associated with personal growth, 
                      healing, and enhanced consciousness. Many practitioners see it as energy they can tap into 
                      for personal gain.
                    </p>
                  </div>

                  <div className="p-3 bg-destructive-soft rounded-md border border-destructive/20">
                    <p className="text-xs font-medium mb-1 text-destructive">Spiritual Warning:</p>
                    <p className="text-xs text-muted-foreground">
                      The practice shares similarities with Hermeticism and the Caduceus symbol. I believe these 
                      are the same false idols judged by God in Egypt and at Babel, now repackaged in modern contexts.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reflection & Conclusion */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                Personal Reflection & Conclusion
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Why I Don't Follow This Path</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Inconsistent nature of deities - they may ignore or harm devotees
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Presence of their symbolism in institutions like CERN and NASA
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Success often requires moral compromises
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Western rebranding as "energies" masks spiritual realities
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Spiritual Concerns</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Kundalini activation invites spirits into one's body
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Practices centered on personal gain rather than divine will
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Entities demand more in return, leading to moral corruption
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Feeds human curiosity and desires driven by lust of the flesh
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                <p className="text-sm italic font-medium mb-2">Final Thoughts:</p>
                <p className="text-sm text-muted-foreground">
                  "While Hinduism offers rich spiritual practices and a deep connection to the divine, I find its 
                  openness to idol worship and the unpredictable nature of its deities concerning. The risks of 
                  spiritual harm far outweigh the benefits, as these entities often ask for something in return 
                  that can cost one's moral integrity and spiritual well-being."
                </p>
              </div>

              <div className="text-center p-4 bg-primary-soft rounded-lg">
                <p className="text-sm font-medium text-primary">
                  This concludes Part 1 of our examination of world religions.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Buddhism Section - Part 2 */}
          <Card className="divine-card mt-16">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-6 h-6 text-primary" />
                Part 2: Buddhism - Introduction & Personal Perspective
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                On this page, after providing a brief introduction to the core aspects and philosophies of Buddhism, 
                I will outline why I personally do not follow this path and what I believe its long-term spiritual 
                impacts are on humanity.
              </p>
              
              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                <p className="text-sm text-muted-foreground">
                  Buddhism's emphasis on detachment, self-realization, and enlightenment may seem attractive at first, 
                  but upon closer examination, I find that it shares similar spiritual dangers with Hinduism. While 
                  Buddhism may reject the idea of a personal God and focus on inner peace, I believe it is still 
                  influenced by spirits, just like many other ancient Eastern traditions. The meditation practices 
                  and rituals within Buddhism open individuals to spiritual forces that ultimately lead to destruction 
                  rather than the promised liberation.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Buddhism Origins */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-6 h-6 text-sacred" />
                Origins of Buddhism
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Buddhism, originating in the 5th century BCE in India, was founded by Siddhartha Gautama, commonly 
                known as the Buddha. He is said to have achieved enlightenment through deep meditation under the 
                Bodhi tree, after which he dedicated his life to teaching others the path to awakening.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The core teachings of Buddhism include the Four Noble Truths and the Eightfold Path, which guide 
                followers on how to end suffering (dukkha) and reach Nirvana, the ultimate state of liberation from 
                the cycle of rebirth (samsara).
              </p>
              <p className="text-muted-foreground leading-relaxed">
                While not theistic like Hinduism or Christianity, Buddhism still interacts with the supernatural realm. 
                The Buddhist cosmos includes various realms populated by beings such as devas (gods), bodhisattvas 
                (enlightened beings), and hungry ghosts (preta). These spiritual entities, I believe, continue to 
                exert influence over those who engage in Buddhist rituals and meditations.
              </p>
            </CardContent>
          </Card>

          {/* Role of Spirits */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                The Role of Spirits in Buddhist Practices
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                While Buddhism teaches that liberation is achieved through one's own efforts, the influence of spirits 
                within its practices cannot be overlooked. Advanced Buddhist meditation techniques, such as Vipassana 
                and Zen, emphasize the emptying of the mind and detachment from worldly thoughts. However, I believe 
                that this form of mental emptiness can open practitioners to spiritual influence.
              </p>
              
              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Biblical Warning: The Empty House</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  In Matthew 12:43-45, Jesus warns about the dangers of an "empty house," stating that when a spirit 
                  leaves, if the house remains empty, it may return with seven spirits more wicked than itself. 
                  I believe this applies to those who, through meditation, seek to detach from the material world 
                  without filling themselves with the truth of God.
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-semibold mb-3">The Testament of Solomon Connection</h4>
                <p className="text-sm text-muted-foreground">
                  The Testament of Solomon reveals that certain spirits exploit human vulnerabilities, entering through 
                  states of passivity and offering knowledge or temporary relief in exchange for deeper bondage. This 
                  parallels Buddhist meditation practices, where detachment and transcendence can lead one to encounter 
                  spiritual entities.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Karma and Samsara */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                Karma and Samsara: A Cycle of Bondage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                The concept of karma and the cycle of samsara is central to Buddhism. Karma dictates that a person's 
                actions in this life will determine their fate in future lives, creating an endless cycle of birth, 
                death, and rebirth. While this may sound like a path toward moral accountability, I argue that it 
                mirrors the spiritual deception found in many ancient religions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 text-destructive">The Problem with Self-Liberation</h4>
                  <p className="text-sm text-muted-foreground">
                    In Buddhism, there is no promise of grace or salvation from an external, divine source. 
                    Individuals are left to their own devices to purify themselves and escape this cycle.
                  </p>
                </div>
                
                <div className="p-4 bg-primary-soft rounded-lg">
                  <h4 className="font-semibold mb-2 text-primary">Biblical Alternative</h4>
                  <p className="text-sm text-muted-foreground">
                    Romans 3:23 states that "all have sinned and fall short of the glory of God," and only 
                    through faith in Yeshua can one be saved. Buddhism's reliance on karmic law denies this grace.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <p className="text-sm text-muted-foreground">
                  This pursuit of self-liberation can lead to pride, self-righteousness, and ultimately spiritual 
                  isolation from the God of Israel. Buddhism's system traps individuals in an endless cycle that 
                  only leads to deeper separation from God.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Buddhist Spiritual Beings */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                Spirits of the Buddhist Pantheon
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Although Buddhism denies the existence of a creator deity, it acknowledges the existence of powerful 
                beings like devas and bodhisattvas. In Buddhist cosmology, devas are celestial beings that inhabit 
                higher realms of existence, often sought after by practitioners as sources of blessings.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-orange-500">
                  <h4 className="font-semibold mb-2">Devas (Celestial Beings)</h4>
                  <p className="text-sm text-muted-foreground">
                    Revered as sources of blessings, but I believe these beings bear striking similarities 
                    to the rebellious spirits mentioned in the Bible.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold mb-2">Bodhisattvas</h4>
                  <p className="text-sm text-muted-foreground">
                    Enlightened beings who delay their own Nirvana to help others. Though appearing benevolent, 
                    they may be akin to the "principalities and powers" in Ephesians 6:12.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Biblical Parallel</h4>
                <p className="text-sm text-muted-foreground">
                  Just as the "gods" of Egypt were judged during the Exodus (Exodus 12:12), I believe these 
                  spiritual beings masquerade as benevolent figures while leading people away from the true God. 
                  As 2 Corinthians 11:14 warns, "Satan himself masquerades as an angel of light."
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Modern Western Practices */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                Modern Practices in the West
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                In the Western world, Buddhism has become popular among spiritual seekers, many of whom adopt its 
                meditation techniques and mindfulness practices without a full understanding of the religious context. 
                Much like in Hinduism, many Western practitioners combine Buddhist rituals with other New Age practices.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 bg-muted/30 rounded-lg text-center">
                  <h4 className="font-semibold mb-2 text-sm">Chakra Healing</h4>
                  <p className="text-xs text-muted-foreground">Energy work combined with Buddhist meditation</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg text-center">
                  <h4 className="font-semibold mb-2 text-sm">Crystal Work</h4>
                  <p className="text-xs text-muted-foreground">Crystal meditation with Buddhist mindfulness</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg text-center">
                  <h4 className="font-semibold mb-2 text-sm">Tarot Reading</h4>
                  <p className="text-xs text-muted-foreground">Divination mixed with Buddhist philosophy</p>
                </div>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Spiritual Deception Warning</h4>
                <p className="text-sm text-muted-foreground">
                  This blending of practices often opens the door to spiritual deception. Many of the spirits 
                  encountered in Buddhist and New Age practices take on a deceptive guise, offering temporary 
                  benefits but leading individuals further from the truth of God.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Reflection */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-6 h-6 text-primary" />
                Personal Reflection on Buddhism
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I've considered various religious practices, and while I acknowledge Buddhism has its advantages, 
                its lack of a definitive author and the way its rituals can easily blend with other practices have 
                led me to question its authority. I don't base my conclusions solely on personal judgment; I view 
                these religions through a Biblical lens.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">The "Perfect Product" Principle</h4>
                  <p className="text-sm text-muted-foreground">
                    We are all spiritual customers. I believe I currently hold a "product" that is perfect, 
                    and if I were to adopt a new belief system, it would have to surpass what I already have. 
                    Why give up something perfect for something inferior?
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">The Unchanging Nature of God</h4>
                  <p className="text-sm text-muted-foreground">
                    The God of Israel is unchanging—the same yesterday, today, and forever. In contrast, 
                    practices like Buddhism with their flexibility feel less authoritative. His perfection 
                    is affirmed by His inability to change.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                <h4 className="font-semibold mb-3">Why True Conversion is Rare</h4>
                <p className="text-sm text-muted-foreground">
                  You can't truly convert a committed worshipper who has found favor with their deity. True 
                  conversion, especially to Christianity, occurs when someone sees that the God of Israel is 
                  the one true God. Unlike other deities, He doesn't conform to human desires. No matter how 
                  much you worship Him, the story He's telling through you doesn't change.
                </p>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">The Flesh vs. The Spirit</h4>
                <p className="text-sm text-muted-foreground">
                  I believe the deities of these practices rely on what our flesh desires—enlightenment, fame, 
                  money, guidance—because that's all they have to offer. These entities are equally desperate 
                  for a human vessel to inhabit, so they can have stronger influence in this world.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Buddhism Conclusion */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                Conclusion on Buddhism
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                After reflecting on the core aspects and philosophies of Buddhism, I've come to the understanding 
                that while it may offer some appealing ideas such as enlightenment and inner peace, the spiritual 
                dangers it presents cannot be overlooked.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-destructive">Concerning Aspects</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Flexible rituals lacking divine authority
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Focus on self-liberation without grace
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Openness to blending with other practices
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Spirits exploit human desires for enlightenment
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">The Alternative</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Steadfast relationship rooted in grace
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Divine purpose that doesn't change
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      No bargaining with spiritual forces
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Freedom from cycles of bondage
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg border-l-4 border-primary">
                <p className="text-sm font-medium text-primary mb-2">Final Decision:</p>
                <p className="text-sm text-muted-foreground">
                  For these reasons, I choose to follow the God of Israel and reject the flexible, self-serving 
                  paths of Buddhism, Hinduism, and other similar practices. Only through the God of Israel can 
                  true freedom and salvation be found, free from the cycles of bondage that other belief systems 
                  perpetuate.
                </p>
              </div>

              <div className="text-center p-4 bg-primary-soft rounded-lg">
                <p className="text-sm font-medium text-primary">
                  This concludes Part 2 of our examination. Part 3 (Islam) continues below.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Islam Section - Part 3 */}
          <Card className="divine-card mt-16">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-6 h-6 text-primary" />
                Part 3: Islam - Why I'm Not Muslim
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to this page of my website, where I share my personal reasons for not believing in Islamic 
                theology, offering a critical examination of its claims and practices. I explore how, upon closer 
                inspection, Islam shares significant structural similarities with other religions, such as Hinduism, 
                and how its theological foundations raise important questions about historical authenticity and 
                doctrinal consistency.
              </p>
              
              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                <p className="text-sm text-muted-foreground">
                  I disagree with Islam's bold claim that our Holy Scripture has been corrupted. This claim lacks 
                  substantial evidence and contradicts the nature of the true God of Abraham, Jacob, and Isaac—known 
                  for thousands of years before Muhammad attempted to merge Him with the pre-Islamic pagan gods of Arabia.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Muhammad's Reinterpretation */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-6 h-6 text-sacred" />
                Muhammad's Reinterpretation of Biblical Figures
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Muhammad's narrative introduces Ishmael to the known title of God and redefines biblical stories to 
                fit his own revelations, which, according to Islamic tradition, occurred during meditation in a cave. 
                However, these revelations come with no supporting evidence, yet followers are expected to accept them 
                simply because Muhammad and the Quran assert them to be true.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-orange-500">
                  <h4 className="font-semibold mb-2">Biblical Account</h4>
                  <p className="text-sm text-muted-foreground">
                    In Genesis 17:19, Isaac, not Ishmael, is promised as the heir of God's covenant with Abraham.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold mb-2">Quranic Version</h4>
                  <p className="text-sm text-muted-foreground">
                    The Quran, in Surah 37:100-113, aligns Ishmael with this promise, altering the family dynamics 
                    and reorienting the Abrahamic covenant.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Strategic Reframing</h4>
                <p className="text-sm text-muted-foreground">
                  Muhammad's choice to integrate Ishmael as the chosen heir rather than Isaac was not just a theological 
                  shift but a strategic means of placing Arabia at the center of Abrahamic history. These alterations 
                  demonstrate Muhammad's attempt to reframe sacred history for the political and social needs of his followers.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Bible Corruption Claims */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                Claims of Biblical Corruption
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                One common argument used to support the claim of corruption is the existence of different translations 
                of the Bible. However, it's not hard to believe that the God who intentionally confused human language 
                would allow His word to be translated so that all nations could receive the message and come to repentance.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-primary-soft rounded-lg">
                  <h4 className="font-semibold mb-2 text-primary">Archaeological Evidence</h4>
                  <p className="text-sm text-muted-foreground">
                    Studies in textual criticism and the preservation of ancient scriptures, such as the Dead Sea 
                    Scrolls, demonstrate a remarkable consistency in the Hebrew Bible. The transmission of the Hebrew 
                    Bible is one of the most extraordinary phenomena in the history of literature.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2">Translation Purpose</h4>
                  <p className="text-sm text-muted-foreground">
                    The variety of translations exists mainly to bridge linguistic and cultural gaps across generations. 
                    For example, I understand the NIV better than the KJV, and I understand the Ethiopian Coptic Bible 
                    better than both, simply because of the time and place I was born.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Contradictory Logic</h4>
                <p className="text-sm text-muted-foreground">
                  Interestingly, many Muslims attempt to find prophecies about Muhammad in the Bible, despite their 
                  belief that it is corrupted. If they were to find one, it would be intriguing to see how they would 
                  justify the authenticity of that specific passage while dismissing the rest of the Bible.
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-semibold mb-3">Unanswered Questions</h4>
                <p className="text-sm text-muted-foreground">
                  Another reason I question Islamic theology is its failure to clarify the extent of the Bible's 
                  supposed corruption, why God would allow this, and what plan exists to protect the Quran from 
                  similar corruption. These are questions I have never seen adequately answered.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* The Kaaba and Abraham */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                The Kaaba and Pre-Islamic Arabia
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Furthermore, the Quran claims that Abraham was involved in building the Kaaba, yet there is no 
                historical evidence to support this. The history of that location is filled with pagan gods and 
                goddesses, and pre-Islamic Arabia shows no connection with the God of Israel. There is no indication 
                that Abraham was ever in that region, let alone building a house for God.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-orange-500">
                  <h4 className="font-semibold mb-2">Archaeological Reality</h4>
                  <p className="text-sm text-muted-foreground">
                    Archaeological findings indicate that the Kaaba was a central shrine for pre-Islamic Arabian 
                    polytheism, housing idols representing multiple deities, including Hubal, Al-Lat, Al-Uzza, and Manat.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold mb-2">Historical Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    There is little archaeological or textual evidence that ties Abraham to the Kaaba. The association 
                    may have been introduced to give the shrine more profound religious legitimacy in the face of 
                    emerging monotheistic movements.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Theological vs. Historical</h4>
                <p className="text-sm text-muted-foreground">
                  The idea that Abraham built the Kaaba is more of a theological justification than a historical fact. 
                  The archaeological findings surrounding the Kaaba strongly point to its roots in Arabian polytheism, 
                  with its association with Islam being a later theological reinterpretation.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Allah and Pre-Islamic Deities */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                Allah and Pre-Islamic Moon Worship
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                When exploring the evolution of religious practices from pre-Islamic Arabia to the rise of Islam, 
                it's important to understand the theological changes that took place. One key aspect involves the 
                deity Hubal, a moon god worshipped at the Kaaba in Mecca, and how his worship might have influenced 
                the later reverence for Allah in Islam.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-3 bg-muted/30 rounded-lg text-center border-l-4 border-orange-500">
                  <h4 className="font-semibold mb-2 text-sm">Hubal</h4>
                  <p className="text-xs text-muted-foreground">Chief moon god among 360 idols at the Kaaba</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg text-center border-l-4 border-pink-500">
                  <h4 className="font-semibold mb-2 text-sm">Al-Lat, Al-Uzza, Manat</h4>
                  <p className="text-xs text-muted-foreground">The "daughters of Allah" in pre-Islamic tradition</p>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg text-center border-l-4 border-blue-500">
                  <h4 className="font-semibold mb-2 text-sm">Circumambulation</h4>
                  <p className="text-xs text-muted-foreground">Ritual continued from pagan times into Islamic practice</p>
                </div>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">Theological Continuity</h4>
                <p className="text-sm text-muted-foreground">
                  The connection between Hubal and Allah suggests that the shift to monotheism under Prophet Muhammad 
                  didn't introduce an entirely new god, but instead redefined the concept of the divine within a 
                  monotheistic framework. This view emphasizes continuity rather than a complete break, arguing that 
                  pre-Islamic moon worship influenced the development of Islamic theology.
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-semibold mb-3">The Crescent Moon Symbol</h4>
                <p className="text-sm text-muted-foreground">
                  The crescent moon, now widely associated with Islam, has deep historical ties to pre-Islamic Arabian 
                  and Mesopotamian paganism. The use of the crescent as a symbol of the divine is linked to the worship 
                  of moon deities like Hubal in Mecca, Sin in Mesopotamia, and Artemis in Greek tradition. The early 
                  Muslims retained the crescent moon symbol atop the Kaaba and later mosques.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* The Satanic Verses */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                The Satanic Verses Incident
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                The incident of the Satanic Verses, also known as the Gharaniq incident, refers to an episode in the 
                life of Prophet Muhammad when he seemingly acknowledged the existence and intercessory power of three 
                Meccan deities: Al-Lat, Al-Uzza, and Manat. This occurred around 613 CE, during a time when Muhammad 
                was trying to gain the acceptance of the Quraysh tribe in Mecca.
              </p>
              
              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-orange-500 mb-4">
                <h4 className="font-semibold mb-2">The Incident</h4>
                <p className="text-sm text-muted-foreground">
                  According to various early Islamic sources, Muhammad was reciting Sura An-Najm (Chapter 53) when he 
                  reached verses 19 and 20: "Have you considered Al-Lat and Al-Uzza and Manat, the third, the other?" 
                  It is said that Satan influenced Muhammad to continue with the words: "These are the exalted cranes 
                  (gharaniq), whose intercession is hoped for."
                </p>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg mb-4">
                <h4 className="font-semibold mb-2 text-primary">Immediate Reaction</h4>
                <p className="text-sm text-muted-foreground">
                  This statement pleased the Quraysh, as it appeared to recognize the divinity and intercessory power 
                  of their traditional deities. The Quraysh, who had been hostile to Muhammad's teachings, were reportedly 
                  pleased and accepted the proclamation. This led to a momentary reconciliation between Muhammad and the 
                  Quraysh, with reports stating that both Muslims and pagans prostrated together.
                </p>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Theological Implications</h4>
                <p className="text-sm text-muted-foreground">
                  This same individual nearly corrupted the supposedly uncorrupted word of God and later blamed Satan 
                  for deceiving him into writing a verse about the daughters of Allah. The incident has been widely 
                  documented by early Islamic historians and biographers, including Ibn Ishaq, Ibn Hisham, and Al-Tabari.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Jesus in Islamic vs Christian Theology */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-6 h-6 text-sacred" />
                Jesus Christ in Islamic Theology
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                The theological inconsistencies between Islam and the Judeo-Christian traditions become even clearer 
                when comparing their views on Jesus. Islamic theology portrays Jesus (Isa) as a prophet, but denies 
                his divinity and crucifixion—central tenets of Christianity.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Islamic View of Jesus</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Born to Virgin Mary through miraculous birth
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Performed miracles: healing blind, raising dead, creating birds from clay
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Sinless and righteous prophet
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Will return for judgment of the world
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-destructive">Key Differences</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Denies divinity of Jesus
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Rejects crucifixion as historical fact
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      No salvation through Jesus' sacrifice
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Muhammad positioned as final, most significant prophet
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Theological Contradiction</h4>
                <p className="text-sm text-muted-foreground">
                  Muslims often defend Jesus' virgin birth by comparing it to Adam's creation, arguing that just as 
                  Adam was created without parents, Jesus was born without a father. However, this comparison has 
                  limitations. If Jesus is considered to have a divine aspect due to his virgin birth, it contradicts 
                  the characteristics of a normal prophet, positioning Jesus as a demigod, which challenges the strict 
                  monotheism of Islam.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Is Islam Abrahamic? */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                Is Islam Truly Abrahamic?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I don't believe Islam can be classified as an Abrahamic religion, especially when considering its 
                rendition of the story of Adam and Eve, the prophets, Israel, characteristics of God and Jesus. 
                In the Quran, the tale of Adam and Eve diverges significantly from the Biblical account.
              </p>
              
              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-orange-500 mb-4">
                <h4 className="font-semibold mb-2">The Adam and Iblis Narrative</h4>
                <p className="text-sm text-muted-foreground">
                  According to Islamic tradition, after creating Adam from clay, God commanded all the angels to bow 
                  down to him. However, Iblis (Satan), out of pride and arrogance, refused to comply, asserting his 
                  superiority as a being created from fire. This act of defiance led to his expulsion from Heaven 
                  and his subsequent enmity towards humanity.
                </p>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20 mb-4">
                <h4 className="font-semibold mb-3 text-destructive">Contradictory Character of God</h4>
                <p className="text-sm text-muted-foreground">
                  This narrative, from the outset, contradicts the established character of God, who has declared that 
                  He never shares His glory with another and has never punished any creature for refusing to bow down 
                  to a man. The distinct elements in this narrative highlight theological differences that set Islam 
                  apart from its supposed Abrahamic counterparts.
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-semibold mb-3">The "Last Prophet" Concept</h4>
                <p className="text-sm text-muted-foreground">
                  I also question the concept of a "last prophet" as presented in Islam, especially given the ongoing 
                  need for prophetic voices to address the sins of nations and guide people towards repentance. I believe 
                  he declared himself, or was declared by his followers, as the last prophet to preempt future claims 
                  of prophethood. This precaution was necessary to prevent confusion and contradictions within Islamic belief.
                </p>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">Alternative Perspective</h4>
                <p className="text-sm text-muted-foreground">
                  From my perspective, Muhammad can be seen as the first and last prophet of Islam. His narrative in 
                  the Quran, while drawing inspiration from Judeo-Christian stories, appears to be rebranded in a manner 
                  that serves the interests of the deity he represented, which I believe could be Hubal or another major 
                  deity previously worshipped in Mecca.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Islamic Art and Hindu Mandalas */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                Islamic Art and Hindu Mandalas: Shared Symbolism
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Islamic art is renowned for its intricate geometric patterns, which serve both an aesthetic and spiritual 
                function. These patterns, often found adorning mosques and other Islamic architecture, are deeply symbolic, 
                reflecting the Islamic principle of Tawhid—the unity and oneness of God. This emphasis on geometry as a 
                gateway to the divine bears striking similarities to the Hindu practice of creating mandalas.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-green-500">
                  <h4 className="font-semibold mb-2">Islamic Geometric Patterns</h4>
                  <p className="text-sm text-muted-foreground">
                    Abstract patterns featuring stars, circles, and polygons designed to lead the observer to 
                    contemplation of the infinite. The eight-pointed star (Rub el Hizb) represents balance and unity.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-purple-500">
                  <h4 className="font-semibold mb-2">Hindu Mandalas</h4>
                  <p className="text-sm text-muted-foreground">
                    Geometric symbols representing cosmic unity and the spiritual journey towards enlightenment. 
                    The eight points also appear, representing balance and the cyclical nature of existence.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg mb-4">
                <h4 className="font-semibold mb-3">Shared Practices</h4>
                <p className="text-sm text-muted-foreground">
                  One of the shared rituals that highlight the connection between these traditions is the circumambulation 
                  of sacred structures. In Islam, circumambulation around the Kaaba in Mecca is a central ritual, symbolizing 
                  the unity of believers in worship of the one God. In Hinduism, similar practices are observed around 
                  temples or sacred fires, symbolizing devotion and the cyclical nature of life.
                </p>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Psychedelic Connection</h4>
                <p className="text-sm text-muted-foreground">
                  It's notable that many individuals who experience psychedelic drugs often report that their visions 
                  include patterns resembling these geometric designs. Many of these individuals, particularly those from 
                  atheist backgrounds, tend to shift toward spiritualism after such experiences. This shift frequently 
                  leads them to practices like tarot reading and other forms of pagan rituals, often in an attempt to 
                  reconnect with the sensations they encountered during their drug-induced state.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Personal Reflection on Islam */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-6 h-6 text-primary" />
                Personal Reflection on Islam
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                While I acknowledge that a sincere commitment to Allah can lead to excellent discipline in prayer and 
                practices, and it can foster a sense of personal well-being and community improvement, I'm concerned 
                that these efforts may ultimately be in vain—especially if one believes they're serving the true God of Israel.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">The Knowledge Problem</h4>
                  <p className="text-sm text-muted-foreground">
                    I believe it's possible that Muslims, in their strong commitment to good works and prayers, may 
                    overlook a deeper examination of the characteristics of the God they serve. This makes me wonder 
                    if this was intentional when Islam was established—focusing on actions that earn rewards for heaven 
                    is easier than fully analyzing the nature of God.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Historical Examination</h4>
                  <p className="text-sm text-muted-foreground">
                    Islam itself claims to be part of a tradition that predates the religion, but how can one be sure 
                    of this if they have no knowledge of the God worshiped before Islam? It is crucial for Muslims to 
                    examine the scriptures that predate Islam—the Hebrew Bible and the Christian New Testament—and 
                    compare them with the Quran.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg mb-4">
                <h4 className="font-semibold mb-3 text-primary">The Name Issue</h4>
                <p className="text-sm text-muted-foreground">
                  The God of Israel and Allah are not the same. First of all, "Allah" isn't even a personal name—it's 
                  just a title that means "The God." The God of Israel has personal names, like YHWH, and He introduced 
                  Himself to Moses as "I AM THAT I AM," a name both Jews and Christians agree on. Muslims reject these 
                  names and claim they have a better, uncorrupted version of the truth, settling on the title Allah instead.
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg mb-4">
                <h4 className="font-semibold mb-3">Character Differences</h4>
                <p className="text-sm text-muted-foreground">
                  The God of Israel is portrayed as a loving Father who desires a personal relationship with His people. 
                  In contrast, Allah is more distant, hidden behind veils, and imposes strict demands on his followers. 
                  The God of Israel knows that no one can live a perfect life to earn salvation, which is why salvation 
                  is a gift. He came to earth in the form of Jesus, living a perfect life for humanity.
                </p>
              </div>

              <div className="p-4 bg-destructive-soft rounded-lg border border-destructive/20">
                <h4 className="font-semibold mb-3 text-destructive">Symbolic Concerns</h4>
                <p className="text-sm text-muted-foreground">
                  Additionally, the crescent moon and star found on top of mosques remind me of pre-Islamic Arabian 
                  traditions. The moon symbol was significant in ancient Arab cultures, where moon gods and goddesses, 
                  like Hubal, were worshiped. The number of idols around the Kaaba once numbered 360—coincidentally, 
                  the same number of degrees in a circle, which Muslims reenact when they circumambulate the Kaaba.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Conclusion on Islam */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                Conclusion on Islam
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Based on the arguments presented, it becomes clear that Islam, while claiming to be a continuation of 
                the Abrahamic faiths, shares significant structural and ritualistic elements with pre-existing religious 
                traditions, including Hinduism and Arabian polytheism.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-destructive">Concerning Elements</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Incorporation of pagan practices (Kaaba circumambulation)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Use of pre-Islamic moon and star symbolism
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Rewriting of biblical narratives without evidence
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Claims of biblical corruption without proof
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Historical Analysis</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Adaptation of existing cultural practices
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Strategic reinterpretation of Abrahamic figures
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Theological divergence from Judeo-Christian understanding
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Lack of archaeological support for key claims
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg border-l-4 border-primary">
                <p className="text-sm font-medium text-primary mb-2">Final Assessment:</p>
                <p className="text-sm text-muted-foreground">
                  The incorporation of pagan practices, such as the circumambulation of the Kaaba and the use of moon 
                  symbolism, suggests that Islam, like many religious movements, adapted and reinterpreted existing 
                  cultural practices to create a unified theological framework. By integrating aspects of pre-Islamic 
                  paganism, Islam forms a distinct identity, which challenges its claim to be the pure continuation of 
                  Abrahamic faith.
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-destructive">
                <p className="text-sm font-medium text-destructive mb-2">Personal Decision:</p>
                <p className="text-sm text-muted-foreground">
                  In crafting this analysis, my intention is to present a reasoned examination of why I do not adhere 
                  to Islamic theology. By highlighting historical inconsistencies, theological ambiguities, and similarities 
                  with other religious practices, I aim to provide a perspective that encourages critical thinking. While 
                  I respect the faith of others, my analysis leads me to conclude that Islam, as it stands, does not align 
                  with the traditional Abrahamic framework and lacks the foundational strength to be considered a pure 
                  continuation of those ancient traditions.
                </p>
              </div>

              <div className="text-center p-4 bg-primary-soft rounded-lg">
                <p className="text-sm font-medium text-primary">
                  Part 3 continues below with an analysis of common Islamic apologetic arguments.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Q&A Section with exact user wording */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-primary" />
                Top 10 Questions Used to Criticize the Judeo-Christian Tradition
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <p className="text-muted-foreground leading-relaxed">
                Top 10 questions used to criticize the Judeo-Christian tradition and support Islam by Muslim Apologetics and how in both worst and best scenarios they don't help Islam theology.
              </p>

              {/* All 10 questions with exact user wording preserved */}
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <div className="whitespace-pre-wrap font-mono text-xs leading-relaxed">
{`🔹 1. Claim: The Bible is corrupted, but the Quran is perfectly preserved
🔸 I Agree
• Even if the Bible is corrupted, that opens the door for the Quran to be corrupted too.
↳ If the transmission of divine scripture can be corrupted by humans, as Muslims argue occurred with the Torah and Gospel, then it logically follows that the Quran could face the same fate.
↳ This claim undermines trust in divine preservation in general unless objective mechanisms of preservation can be demonstrated and historically validated — which the Quran does not uniquely possess.
• The method of preservation for the Quran, like memorization and manuscript copying, could have been used before — why wasn't it applied to the Torah or Gospel?
↳ The Torah was commanded to be written down and read publicly (Deut. 31:9–13), but oral transmission and scribal errors still occurred.
↳ Memorization existed in Jewish tradition (e.g., Pharisaic oral law), yet errors crept in due to human fallibility, not lack of technique.
↳ If God wanted perfect preservation, He could have ensured it earlier too — the fact that He didn't contradicts the Quran's claim that Allah alone protects His word (Quran 15:9).
• Preservation does not prove divine origin. The Book of Mormon is preserved, so is the Vedas — are they from the God of Israel?
↳ The Rig Veda dates back to at least 1500 BC and has been preserved through oral chanting with extreme precision.
↳ The Book of Mormon, compiled in 1830 by Joseph Smith, remains textually unchanged but is considered heretical by both Christians and Muslims.
↳ Hence, longevity or accuracy of transmission proves nothing about truth — it only proves care in copying.

🔸 I Disagree
• Muhammad didn't even write the Quran — it was compiled years after his death based on oral recollection.
↳ Muhammad died in 632 AD.
↳ The first major collection of the Quran began under Abu Bakr (Caliph 632–634 AD) due to mass deaths of reciters in the Battle of Yamama.
↳ Zayd ibn Thabit was appointed to gather verses "from palm leaves, stones, and the hearts of men" (Sahih al-Bukhari 6.61.509–510).
↳ The standardized version was later compiled under Uthman (Caliph 644–656 AD) — approximately 18–24 years after Muhammad's death.
↳ Multiple versions existed at the time, and Uthman ordered all differing manuscripts to be burned (Sahih al-Bukhari 6.61.510).
↳ While some fragments were written during Muhammad's life (on bones, leather, etc.), there was no official codex, and the majority was retained orally.
• If he was illiterate, how do you know he didn't misread what the angel showed him? No witnesses. No scholarly cross-check.
↳ The Quran claims Muhammad was "ummi" (unlettered, Quran 7:157).
↳ Every encounter with the angel Gabriel (Jibril) was private; there were no scribes or scholars present during the initial recitation.
↳ This makes the Quran's reliability dependent solely on Muhammad's personal accuracy and honesty.
↳ There is no external verification mechanism. In contrast, biblical prophets were judged and cross-checked by other prophets (Deut. 18:20–22, 1 Cor. 14:29).
• The Satanic Verses incident proves Muhammad could be deceived.
↳ According to Ibn Ishaq and al-Tabari, Muhammad recited verses (Quran 53:19–20) that endorsed the goddesses Al-Lat, Al-Uzza, and Manat as intercessors.
↳ He later claimed that Satan tricked him into uttering those verses and that Gabriel came to correct him.
↳ This admission introduces theological vulnerability — if Satan could manipulate revelation once, why not again?
↳ Orthodox Islamic scholars later rejected this event as fabricated, but early sources accepted it.
• Why entrust an illiterate man with correcting corrupted scripture, instead of giving him a written book?
↳ If Allah's concern was avoiding textual corruption, the obvious solution would be to hand Muhammad a finished codex.
↳ Instead, a 23-year oral drip of verses, with context-dependent "abrogation" (Quran 2:106), created confusion and controversy.
↳ Written scriptures were already the norm — the Torah, Psalms, and Gospel were textual. A final written revelation would have avoided misinterpretation.

Strength of Islam 
• Preservation 
• Tawhid Absolute Monotheism 

Weakness 
• Originality 
• Internal consistency 
• Theology 
• Lack of prophets 
• Late Compilation and Reliance
• Circular reasoning in Authenticity 

How to make it better:
• Add a history regarding Muhammad where he traveled to Cannan to preach the final revelation and warn Gods people and was rejected and God had to start again in Mecca. This will show the consistency in God's character as always he warns his people first. 
• Change the miraculous birth of Christ and acknowledge Joseph as Jesus's father that way the Quran cant be accused of making Jesus Demi god.
• Change the history of the Quran and make it Muhammad directly received the book from God or at least the book was completed during his time and he fact checked it with the book that was revealed to him.
• This maybe the hardest of all but read every book in the Bible and choose a few to be considered corrupted and make sure the Quran mentions them specifically and explain why. Because this will give you the ability to utilize prophets before Muhammad as your own without contradicting your corruption claim.`}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

          {/* Argument 1: Bible Corruption */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-6 h-6 text-sacred" />
                1. Claim: The Bible is Corrupted, but the Quran is Perfectly Preserved
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">If I Agree (For Argument's Sake)</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Even if the Bible is corrupted, that opens the door for the Quran to be corrupted too
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Preservation methods (memorization, copying) could have been used for Torah/Gospel
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Preservation doesn't prove divine origin (Book of Mormon, Vedas are also preserved)
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-destructive">If I Disagree</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Muhammad didn't write the Quran - compiled years after his death
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      If illiterate, how could he verify what the angel showed him?
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Satanic Verses incident proves Muhammad could be deceived
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-orange-500">
                <h4 className="font-semibold mb-2">Compilation Timeline</h4>
                <p className="text-sm text-muted-foreground">
                  Muhammad died in 632 AD. First collection under Abu Bakr (632-634 AD) after mass deaths 
                  of reciters at Battle of Yamama. Standardized version under Uthman (644-656 AD) - 
                  approximately 18-24 years after Muhammad's death. Multiple versions existed, and Uthman 
                  ordered all differing manuscripts burned.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Argument 2: Jesus Never Claimed Divinity */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-6 h-6 text-sacred" />
                2. Claim: Jesus Never Claimed to Be God
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">If I Agree (For Argument's Sake)</h4>
                  <div className="p-3 bg-primary-soft rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      He didn't need to - he was speaking to people who already knew the traits of God. 
                      The Jews were trained in identifying divine characteristics from the Tanakh.
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Moses struck rock, acted like source of water - punished
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      David numbered Israel, acting like they were his - punished
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Jesus forgave sin, called Israel his sheep, claimed sinless perfection - glorified
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-destructive">If I Disagree</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      John 8:58 - "Before Abraham was, I AM" (direct invocation of Exodus 3:14)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      John 10:30 - "I and the Father are one" (Jews picked up stones for blasphemy)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Worship of Jesus was accepted, never rejected by him
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg">
                <h4 className="font-semibold mb-2 text-primary">The Legal Restoration</h4>
                <p className="text-sm text-muted-foreground">
                  Jesus came to die for Israel, who God had divorced. According to His law, a divorced husband 
                  cannot remarry unless the husband dies - and Jesus died to restore the covenant. This legal 
                  restoration requires divinity - only God is the bridegroom of Israel.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Argument 3: Trinity Not Clearly Taught */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                3. Claim: The Trinity Is Not Clearly Taught by Jesus
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">If I Agree (For Argument's Sake)</h4>
                  <div className="p-3 bg-primary-soft rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      You don't get to reject God's mystery just because you can't comprehend it. If clarity 
                      equals truth, Islam fails too - because more people reject Allah than accept him.
                    </p>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm">Human Analogy</h4>
                    <p className="text-xs text-muted-foreground">
                      Even weak human beings are two-in-one: body and soul. A dead man's body is here - 
                      his soul is in heaven. If humans reflect two-in-one reality, then God being three-in-one 
                      is not only possible, it's fitting since we are made in His image.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-destructive">If I Disagree</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Old Testament already reveals multi-personal God (Genesis 1:26 - "Let us make")
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Angel of the Lord speaks as God, receives worship, performs divine acts
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Trinity wasn't invented at Nicaea - it was defended against heretics
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Arguments 4-6 Combined */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                4-6. Law, Quran Corrections, and Muhammad in Bible
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm">4. Christians Abandoned Law</h4>
                  <p className="text-xs text-muted-foreground">
                    Christians obey out of love for Jesus, not fear of punishment. The law is no longer 
                    about staying alive - it's how we show love for the one who already died for us.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm">5. Quran Corrects Errors</h4>
                  <p className="text-xs text-muted-foreground">
                    Muslims misdiagnosed the error. The issue wasn't nationalism, it was idolatry and 
                    spiritual adultery. Islam didn't correct anything - it invented new problems.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm">6. Muhammad in Bible</h4>
                  <p className="text-xs text-muted-foreground">
                    If the Bible is corrupted, you can't quote it to prove Muhammad. If it isn't 
                    corrupted, the Bible proves Muhammad false. Inconsistent logic.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Arguments 7-10 Combined */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                7-10. Jesus Honor, Linguistic Miracle, Original Religion, Illiteracy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-3 bg-destructive-soft rounded-lg border border-destructive/20">
                    <h4 className="font-semibold mb-2 text-sm">7. Quran Honors Jesus More</h4>
                    <p className="text-xs text-muted-foreground">
                      The Quran removes Jesus's greatest work - his atoning death - and reduces him to a 
                      failed prophet who will come back just to correct others. That's not honor.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm">8. Linguistic Miracle</h4>
                    <p className="text-xs text-muted-foreground">
                      Literary beauty doesn't prove truth. The Quran's challenge is vague and circular: 
                      "Produce a surah like it" - but "like it" is never defined.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm">9. Original Religion</h4>
                    <p className="text-xs text-muted-foreground">
                      Islam's claim is a desire, not historical fact. No pre-Muhammad Arabia shows 
                      evidence of "Islam." The Torah already included foreigners under God's covenant.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm">10. Muhammad's Illiteracy</h4>
                    <p className="text-xs text-muted-foreground">
                      Illiteracy makes him more vulnerable to deception, not more trustworthy. He was 
                      alone when the angel came - no witnesses, no verification.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Islam Assessment */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-6 h-6 text-primary" />
                Overall Assessment of Islam
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Strengths</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Preservation (though not unique)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      Tawhid - Absolute Monotheism
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-destructive">Weaknesses</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Lacks originality (borrows from earlier traditions)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Internal inconsistencies and contradictions
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Theological problems with Jesus's status
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Late compilation and reliance on oral tradition
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0"></span>
                      Circular reasoning in authenticity claims
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Suggestions for Improvement */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                How Islam Could Have Been Made More Consistent
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                From a purely theological consistency perspective, here are changes that could have 
                strengthened Islam's claims:
              </p>
              
              <div className="space-y-4">
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold mb-2">1. Consistent Divine Warning Pattern</h4>
                  <p className="text-sm text-muted-foreground">
                    Add history of Muhammad traveling to Canaan to preach the final revelation and warn 
                    God's people, being rejected, forcing God to start again in Mecca. This would show 
                    consistency in God's character as He always warns His people first.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-green-500">
                  <h4 className="font-semibold mb-2">2. Remove Jesus's Virgin Birth</h4>
                  <p className="text-sm text-muted-foreground">
                    Acknowledge Joseph as Jesus's father to avoid the theological problem of Jesus 
                    appearing as a demi-god, which contradicts strict monotheism.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-purple-500">
                  <h4 className="font-semibold mb-2">3. Direct Divine Revelation</h4>
                  <p className="text-sm text-muted-foreground">
                    Have Muhammad directly receive a completed book from God, or at least have the book 
                    completed during his lifetime with his verification, avoiding the compilation problems.
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-orange-500">
                  <h4 className="font-semibold mb-2">4. Specific Corruption Claims</h4>
                  <p className="text-sm text-muted-foreground">
                    Read every book in the Bible and identify specific books as corrupted, explaining why. 
                    This would allow utilization of pre-Muhammad prophets without contradicting the 
                    corruption claim.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-primary-soft rounded-lg border-l-4 border-primary">
                <p className="text-sm font-medium text-primary mb-2">Note on Analysis:</p>
                <p className="text-sm text-muted-foreground">
                  This analysis is provided from a purely academic perspective to examine theological 
                  consistency. It does not endorse any particular religious viewpoint but rather 
                  demonstrates how religious systems could be more internally coherent if different 
                  choices had been made in their development.
                </p>
              </div>

              <div className="text-center p-4 bg-primary-soft rounded-lg">
                <p className="text-sm font-medium text-primary">
                  This concludes Part 3 of our examination of world religions through a biblical lens.
                </p>
              </div>
            </CardContent>
          </Card>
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
};