import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Globe, Users, Book, Heart } from "lucide-react";

interface Religion {
  name: string;
  percentage: number;
  color: string;
  description: string;
  keyBeliefs: string[];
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </div>
    </section>
  );
};