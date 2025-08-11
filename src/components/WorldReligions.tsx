import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Globe, Users, Book, Heart, Eye, Brain, Zap, AlertTriangle } from "lucide-react";

interface Religion {
  name: string;
  percentage: number;
  color: string;
  description: string;
  keyBeliefs: string[];
}

interface HinduDeity {
  name: string;
  title: string;
  description: string;
  symbols: string[];
  comparison: string;
}

export const WorldReligions = () => {
  const religions: Religion[] = [
    {
      name: "Christianity",
      percentage: 31.2,
      color: "bg-blue-500",
      description: "Belief in Jesus Christ as Lord and Savior, salvation by grace through faith",
      keyBeliefs: ["Trinity", "Salvation by Grace", "Biblical Authority", "Eternal Life"]
    },
    {
      name: "Islam",
      percentage: 24.9,
      color: "bg-green-500",
      description: "Submission to Allah, Muhammad as final prophet, Five Pillars of Islam",
      keyBeliefs: ["One God (Allah)", "Muhammad Prophet", "Five Pillars", "Quran"]
    },
    {
      name: "Hinduism",
      percentage: 15.0,
      color: "bg-orange-500",
      description: "Dharma, karma, reincarnation, multiple paths to moksha (liberation)",
      keyBeliefs: ["Dharma", "Karma", "Reincarnation", "Multiple Deities"]
    },
    {
      name: "Buddhism",
      percentage: 6.0,
      color: "bg-yellow-500",
      description: "Four Noble Truths, Eightfold Path, liberation from suffering (nirvana)",
      keyBeliefs: ["Four Noble Truths", "Eightfold Path", "Nirvana", "No-Self"]
    },
    {
      name: "Folk Religions",
      percentage: 5.9,
      color: "bg-purple-500",
      description: "Traditional, cultural religious practices and beliefs",
      keyBeliefs: ["Ancestral Worship", "Nature Spirits", "Cultural Traditions", "Local Customs"]
    },
    {
      name: "Judaism",
      percentage: 0.2,
      color: "bg-indigo-500",
      description: "Covenant with God, Torah observance, Messiah expectation",
      keyBeliefs: ["One God", "Torah", "Covenant", "Messiah Coming"]
    },
    {
      name: "Unaffiliated",
      percentage: 16.0,
      color: "bg-gray-500",
      description: "No religious affiliation, including atheists, agnostics, and secular",
      keyBeliefs: ["Secular Worldview", "Scientific Materialism", "Humanism", "Rationalism"]
    }
  ];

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

  const totalPercentage = religions.reduce((sum, religion) => sum + religion.percentage, 0);

  return (
    <section className="py-16 px-6 bg-gradient-peaceful">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Religions of Our World
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Understanding the global spiritual landscape and the diverse paths humanity follows
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Overview Card */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-primary" />
                Global Religious Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {religions.map((religion) => (
                  <div key={religion.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{religion.name}</span>
                      <Badge variant="outline">{religion.percentage}%</Badge>
                    </div>
                    <Progress 
                      value={(religion.percentage / totalPercentage) * 100} 
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Statistics Card */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-6 h-6 text-sacred" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-primary-soft rounded-lg">
                <Heart className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">The Universal Desire</p>
                  <p className="text-sm text-muted-foreground">
                    All humans share an innate desire to worship something greater
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-sacred-soft rounded-lg">
                <Book className="w-5 h-5 text-sacred" />
                <div>
                  <p className="font-medium">Spiritual Forces</p>
                  <p className="text-sm text-muted-foreground">
                    Every religion has spiritual forces behind its practices
                  </p>
                </div>
              </div>
              
              <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                <p className="text-sm italic">
                  "Whether religious or atheist, we all share an inherent need for worship 
                  that must be satisfied in some manner."
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Religion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {religions.map((religion, index) => (
            <Card 
              key={religion.name}
              className="divine-card hover:shadow-divine transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg">{religion.name}</CardTitle>
                  <div className={`w-4 h-4 rounded-full ${religion.color}`}></div>
                </div>
                <Badge variant="secondary" className="w-fit">
                  {religion.percentage}% of world population
                </Badge>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {religion.description}
                </p>
                
                <div>
                  <p className="font-medium text-sm mb-2">Core Beliefs:</p>
                  <div className="flex flex-wrap gap-1">
                    {religion.keyBeliefs.map((belief) => (
                      <Badge key={belief} variant="outline" className="text-xs">
                        {belief}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator className="my-12" />

        {/* Part 1: Hinduism Deep Dive */}
        <div className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Understanding Hinduism: A Biblical Perspective
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Part 1 of 4: An examination of Hindu deities and practices through the lens of Scripture
            </p>
          </div>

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
                  This concludes Part 1 of our examination of world religions. Parts 2-4 will explore other major 
                  faith traditions through a similar biblical lens.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};