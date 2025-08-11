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
                  This concludes Parts 1-2 of our examination of world religions. Parts 3-4 will explore other major 
                  faith traditions through a similar biblical lens.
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