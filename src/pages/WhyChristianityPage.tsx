import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContentHighlighter } from "@/components/ContentHighlighter";
import { HighlightTool } from "@/components/HighlightTool";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ArrowRight, Home, Book, Heart, Crown, Star, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const WhyChristianityPage = () => {
  const navigate = useNavigate();

  const patriarchNames = [
    { name: "Adam", meaning: "Man", hebrew: "אדם" },
    { name: "Seth", meaning: "Appointed", hebrew: "שת" },
    { name: "Enosh", meaning: "Mortal", hebrew: "אנוש" },
    { name: "Cainan", meaning: "Sorrow", hebrew: "קינן" },
    { name: "Mahalalel", meaning: "The Blessed God", hebrew: "מהללאל" },
    { name: "Jared", meaning: "Shall come down", hebrew: "ירד" },
    { name: "Enoch", meaning: "Teaching", hebrew: "חנוך" },
    { name: "Methuselah", meaning: "His death shall bring", hebrew: "מתושלח" },
    { name: "Lamech", meaning: "The despairing", hebrew: "למך" },
    { name: "Noah", meaning: "Comfort or Rest", hebrew: "נח" }
  ];

  const trinityAspects = [
    {
      title: "God the Father",
      description: "The eternal essence beyond space and time",
      comparison: "Our Soul",
      icon: Crown,
      color: "text-blue-600"
    },
    {
      title: "God the Son (Yeshua)",
      description: "God in tangible form to redeem creation", 
      comparison: "Our Body",
      icon: Heart,
      color: "text-red-600"
    },
    {
      title: "God the Spirit",
      description: "Lives within and influences those who know God",
      comparison: "Our Memory",
      icon: Star,
      color: "text-purple-600"
    }
  ];

  const yeshuaClaims = [
    { claim: "I am the Light of the World", reference: "John 8:12" },
    { claim: "Before Abraham was, I am", reference: "John 8:58" },
    { claim: "I am the Good Shepherd", reference: "John 10:14-16" },
    { claim: "I am the Truth", reference: "John 14:6" },
    { claim: "I forgive sin", reference: "Mark 2:5-7" },
    { claim: "Come to Me", reference: "Matthew 11:28-30" },
    { claim: "I give eternal life", reference: "John 10:27-28" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-12">
        <HighlightTool sourcePage="Why Christianity?">
          <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="mb-6"
            >
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Button>
            <h1 className="text-4xl font-bold text-foreground mb-4">Why Christianity?</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A personal journey seeking to be part of God's chosen nation, Israel
            </p>
          </div>

          {/* Introduction Section */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-6 w-6" />
                Introduction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to this page of my website, where I share my personal journey as someone of gentile ancestry seeking 
                to be part of God's chosen nation, Israel. Let me clarify from the outset that when I speak of Israel, I do not 
                refer to the modern political state bearing the "Star of David" on its flag. That star, with its pagan origins, 
                does not represent King David nor the God of Israel. The Israel I aspire to join is the spiritual family—the 
                descendants of Jacob, also known as Israel.
              </p>

              {/* Visual Flow Chart */}
              <div className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-semibold mb-4 text-center">The Path to Spiritual Israel</h3>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm">
                  <div className="bg-blue-100 p-3 rounded-lg text-center">
                    <div className="font-semibold">Tower of Babel</div>
                    <div className="text-xs text-muted-foreground">Humanity's Rebellion</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground hidden md:block" />
                  <ArrowDown className="h-4 w-4 text-muted-foreground md:hidden" />
                  <div className="bg-orange-100 p-3 rounded-lg text-center">
                    <div className="font-semibold">70 Nations</div>
                    <div className="text-xs text-muted-foreground">Scattered & Given to Idols</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground hidden md:block" />
                  <ArrowDown className="h-4 w-4 text-muted-foreground md:hidden" />
                  <div className="bg-green-100 p-3 rounded-lg text-center">
                    <div className="font-semibold">Abraham's Line</div>
                    <div className="text-xs text-muted-foreground">God's Chosen People</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground hidden md:block" />
                  <ArrowDown className="h-4 w-4 text-muted-foreground md:hidden" />
                  <div className="bg-purple-100 p-3 rounded-lg text-center">
                    <div className="font-semibold">Through Yeshua</div>
                    <div className="text-xs text-muted-foreground">Adoption into Israel</div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                I believe that humanity's collective rebellion against God at the Tower of Babel, where all shared one 
                language under a single king, led to God scattering the people into 70 different nations, each with its 
                own language. Among these nations, God chose one for Himself, beginning with Abraham, while the others 
                were given over to their idols. If your bloodline does not trace back to Jacob, then you are considered 
                a gentile. However, through acceptance of Yeshua/Jesus as your Lord and Savior, you are adopted into this 
                royal family, becoming a spiritual descendant of Jacob.
              </p>
            </CardContent>
          </Card>

          {/* Patriarchs Names Prophecy */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>The Hidden Message in Genesis</CardTitle>
              <p className="text-muted-foreground">The names of the first ten patriarchs reveal God's plan</p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 mb-6">
                {patriarchNames.map((patriarch, index) => (
                  <div key={patriarch.name} className="text-center">
                    <div className="bg-primary/10 p-4 rounded-lg mb-2">
                      <div className="font-semibold text-lg">{patriarch.name}</div>
                      <div className="text-xs text-muted-foreground">{patriarch.hebrew}</div>
                    </div>
                    <div className="text-sm font-medium text-primary">{patriarch.meaning}</div>
                    {index < patriarchNames.length - 1 && (
                      <ArrowDown className="h-4 w-4 mx-auto mt-2 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg text-center">
                <h3 className="font-semibold mb-3">The Complete Message:</h3>
                <p className="text-lg italic text-primary">
                  "Man appointed mortal, sorrow, but the Blessed God shall come down, teaching, 
                  His death shall bring the despairing comfort or rest."
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Morality of Scripture */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Understanding Scripture's Morality</CardTitle>
              <p className="text-muted-foreground">Context matters when interpreting difficult passages</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-amber-50 border-l-4 border-amber-400 p-4">
                <p className="text-sm text-amber-800">
                  "For we wrestle not against flesh and blood, but against principalities, against powers, 
                  against the rulers of the darkness of this world, against spiritual wickedness in high places." 
                  - Ephesians 6:12
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                To properly understand the Bible's stance on difficult topics such as slavery, it's important to approach 
                the text from its own cultural and historical perspective, rather than through a modern moral lens. 
                Understanding these principalities has helped me comprehend many verses that people often struggle with.
              </p>

              {/* The Watchers Story - Visual Timeline */}
              <div className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-semibold mb-4 text-center">The Fall of The Watchers</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                    <div>
                      <div className="font-semibold">200 Watchers (Angels) Observe Humanity</div>
                      <div className="text-sm text-muted-foreground">Sent to watch over creation</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                    <div>
                      <div className="font-semibold">Lust for Human Women</div>
                      <div className="text-sm text-muted-foreground">Led by Semyaza, they decide to rebel</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                    <div>
                      <div className="font-semibold">Birth of the Nephilim</div>
                      <div className="text-sm text-muted-foreground">Giants and wicked beings from forbidden unions</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">4</div>
                    <div>
                      <div className="font-semibold">Forbidden Knowledge</div>
                      <div className="text-sm text-muted-foreground">Weapons, sorcery, astrology taught to humanity</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center text-white text-sm font-bold">5</div>
                    <div>
                      <div className="font-semibold">The Flood & Spiritual Demons</div>
                      <div className="text-sm text-muted-foreground">Physical destruction, but spirits remain as demons</div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                The Nephilim, though killed physically in a civil war as part of God's judgment, are said in the Book of Enoch 
                to still exist spiritually today. These disembodied spirits of the Nephilim are what we call demons. I believe 
                these are the principalities and spiritual forces of wickedness mentioned in Ephesians that we need to consider 
                when interpreting difficult verses.
              </p>
            </CardContent>
          </Card>

          {/* Is Yeshua God? */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Is Yeshua God?</CardTitle>
              <p className="text-muted-foreground">Examining the claims and evidence</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                <p className="text-sm text-blue-800 font-semibold">
                  "Before Abraham was, I am." - John 8:58
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  Direct reference to God's name "I AM" from Exodus 3:14
                </p>
              </div>

              {/* Yeshua's Claims Grid */}
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {yeshuaClaims.map((claim, index) => (
                  <div key={index} className="bg-gradient-to-br from-primary/10 to-primary/5 p-4 rounded-lg">
                    <div className="font-semibold text-sm mb-1">"{claim.claim}"</div>
                    <Badge variant="outline" className="text-xs">{claim.reference}</Badge>
                  </div>
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                If such subtle claims to God's authority by Moses and David warranted immediate divine correction, 
                consider the claims made by Yeshua, which are far more direct. These statements are significant because 
                they not only assert Yeshua's divine identity but also show that He is fulfilling roles and responsibilities 
                that the Old Testament attributes exclusively to God.
              </p>
            </CardContent>
          </Card>

          {/* Trinity Explanation */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>God Three and One?</CardTitle>
              <p className="text-muted-foreground">Understanding the complexity of God's nature</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                The complexity of God's nature is precisely why He is worshipped and glorified. Human nature often seeks 
                to fully understand and control, but if we had completely figured out God, we might have tried to destroy 
                Him, take His place, or simply moved on to the next big thing that keeps us intrigued.
              </p>

              {/* Trinity Visual Representation */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-lg">
                <h3 className="font-semibold text-center mb-6">Made in His Image: Three in One</h3>
                <div className="grid gap-6 md:grid-cols-3">
                  {trinityAspects.map((aspect, index) => {
                    const IconComponent = aspect.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className={`mx-auto w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center mb-4 ${aspect.color}`}>
                          <IconComponent className="h-8 w-8" />
                        </div>
                        <h4 className="font-semibold mb-2">{aspect.title}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{aspect.description}</p>
                        <div className="bg-white/50 p-2 rounded">
                          <div className="text-xs font-medium">Human Reflection:</div>
                          <div className="text-xs text-muted-foreground">{aspect.comparison}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="text-center mt-6 p-4 bg-white/30 rounded-lg">
                  <p className="text-sm italic">
                    "Just as we are body, soul, and memory yet remain one person, God exists as Father, Son, and Spirit yet remains one God."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Closing Statement */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <Users className="h-12 w-12 mx-auto text-primary" />
                <h3 className="text-xl font-semibold">Join the Journey</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  I want to emphasize that I do not claim to be an expert, nor do I believe anyone can truly be an expert 
                  on the Word of God. If you are sincerely seeking to understand the God of Israel, I encourage you to read 
                  His Word and pray to Him. Our true teacher is the Holy Spirit.
                </p>
                <Button onClick={() => navigate("/")} className="mt-6">
                  <Home className="mr-2 h-4 w-4" />
                  Return to Home
                </Button>
              </div>
            </CardContent>
          </Card>
          </div>
        </HighlightTool>
      </main>

      <Footer />
    </div>
  );
};

export default WhyChristianityPage;