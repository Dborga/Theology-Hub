import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Book, Lightbulb, Shield, Users, Sparkles, Sword, MapPin, HeartHandshake, Cross, Crown, Eye, Zap, Home, Music } from "lucide-react";

interface PrayerCategory {
  id: string;
  title: string;
  description: string;
  icon: any;
  verses: Array<{
    reference: string;
    text: string;
  }>;
}

const prayerCategories: PrayerCategory[] = [
  {
    id: "adoration",
    title: "Adoration/Praise",
    description: "Declaring who God is",
    icon: Crown,
    verses: [
      {
        reference: "Psalm 145:3",
        text: "Great is the Lord, and greatly to be praised; and his greatness is unsearchable."
      },
      {
        reference: "Revelation 4:11",
        text: "Thou art worthy, O Lord, to receive glory and honour and power: for thou hast created all things, and for thy pleasure they are and were created."
      },
      {
        reference: "Psalm 96:4",
        text: "For the Lord is great, and greatly to be praised: he is to be feared above all gods."
      }
    ]
  },
  {
    id: "thanksgiving",
    title: "Thanksgiving",
    description: "Gratitude for God's works",
    icon: Heart,
    verses: [
      {
        reference: "Psalm 136:1",
        text: "O give thanks unto the Lord; for he is good: for his mercy endureth for ever."
      },
      {
        reference: "1 Thessalonians 5:18",
        text: "In every thing give thanks: for this is the will of God in Christ Jesus concerning you."
      },
      {
        reference: "Psalm 107:1",
        text: "O give thanks unto the Lord, for he is good: for his mercy endureth for ever."
      }
    ]
  },
  {
    id: "confession",
    title: "Confession/Repentance",
    description: "Owning sin, seeking mercy",
    icon: Cross,
    verses: [
      {
        reference: "Psalm 51:10",
        text: "Create in me a clean heart, O God; and renew a right spirit within me."
      },
      {
        reference: "1 John 1:9",
        text: "If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness."
      },
      {
        reference: "Psalm 32:5",
        text: "I acknowledged my sin unto thee, and mine iniquity have I not hid. I said, I will confess my transgressions unto the Lord; and thou forgavest the iniquity of my sin."
      }
    ]
  },
  {
    id: "petition",
    title: "Petition/Supplication",
    description: "Asking for needs",
    icon: Book,
    verses: [
      {
        reference: "Philippians 4:6",
        text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God."
      },
      {
        reference: "Matthew 7:7",
        text: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you."
      },
      {
        reference: "Psalm 37:4",
        text: "Delight thyself also in the Lord: and he shall give thee the desires of thine heart."
      }
    ]
  },
  {
    id: "intercession",
    title: "Intercession",
    description: "Praying for others",
    icon: Users,
    verses: [
      {
        reference: "1 Timothy 2:1",
        text: "I exhort therefore, that, first of all, supplications, prayers, intercessions, and giving of thanks, be made for all men."
      },
      {
        reference: "Exodus 32:11",
        text: "And Moses besought the Lord his God, and said, Lord, why doth thy wrath wax hot against thy people, which thou hast brought forth out of the land of Egypt with great power, and with a mighty hand?"
      },
      {
        reference: "James 5:16",
        text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much."
      }
    ]
  },
  {
    id: "lament",
    title: "Lament",
    description: "Honest sorrow, protest, plea",
    icon: Eye,
    verses: [
      {
        reference: "Psalm 13:1-2",
        text: "How long wilt thou forget me, O Lord? for ever? how long wilt thou hide thy face from me? How long shall I take counsel in my soul, having sorrow in my heart daily?"
      },
      {
        reference: "Psalm 22:1",
        text: "My God, my God, why hast thou forsaken me? why art thou so far from helping me, and from the words of my roaring?"
      },
      {
        reference: "Lamentations 3:22-23",
        text: "It is of the Lord's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness."
      }
    ]
  },
  {
    id: "imprecatory",
    title: "Imprecatory",
    description: "Appeals for justice against evil",
    icon: Sword,
    verses: [
      {
        reference: "Psalm 69:24",
        text: "Pour out thine indignation upon them, and let thy wrathful anger take hold of them."
      },
      {
        reference: "Psalm 109:8",
        text: "Let his days be few; and let another take his office."
      },
      {
        reference: "Psalm 35:1",
        text: "Plead my cause, O Lord, with them that strive with me: fight against them that fight against me."
      }
    ]
  },
  {
    id: "guidance",
    title: "Guidance/Wisdom",
    description: "Direction in decisions",
    icon: Lightbulb,
    verses: [
      {
        reference: "Psalm 25:4-5",
        text: "Shew me thy ways, O Lord; teach me thy paths. Lead me in thy truth, and teach me: for thou art the God of my salvation; on thee do I wait all the day."
      },
      {
        reference: "James 1:5",
        text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him."
      },
      {
        reference: "Proverbs 3:5-6",
        text: "Trust in the Lord with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths."
      }
    ]
  },
  {
    id: "deliverance",
    title: "Deliverance/Protection",
    description: "Rescue from danger/evil",
    icon: Shield,
    verses: [
      {
        reference: "Psalm 91:1-2",
        text: "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty. I will say of the Lord, He is my refuge and my fortress: my God; in him will I trust."
      },
      {
        reference: "Matthew 6:13",
        text: "And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen."
      },
      {
        reference: "Psalm 34:17",
        text: "The righteous cry, and the Lord heareth, and delivereth them out of all their troubles."
      }
    ]
  },
  {
    id: "healing",
    title: "Healing",
    description: "Physical/spiritual restoration",
    icon: HeartHandshake,
    verses: [
      {
        reference: "James 5:14-15",
        text: "Is any sick among you? let him call for the elders of the church; and let them pray over him, anointing him with oil in the name of the Lord: And the prayer of faith shall save the sick, and the Lord shall raise him up."
      },
      {
        reference: "Psalm 103:2-3",
        text: "Bless the Lord, O my soul, and forget not all his benefits: Who forgiveth all thine iniquities; who healeth all thy diseases."
      },
      {
        reference: "Jeremiah 17:14",
        text: "Heal me, O Lord, and I shall be healed; save me, and I shall be saved: for thou art my praise."
      }
    ]
  },
  {
    id: "dedication",
    title: "Dedication/Consecration",
    description: "Yielding one's life/service",
    icon: Sparkles,
    verses: [
      {
        reference: "Romans 12:1",
        text: "I beseech you therefore, brethren, by the mercies of God, that ye present your bodies a living sacrifice, holy, acceptable unto God, which is your reasonable service."
      },
      {
        reference: "Joshua 24:15",
        text: "And if it seem evil unto you to serve the Lord, choose you this day whom ye will serve; but as for me and my house, we will serve the Lord."
      },
      {
        reference: "Psalm 119:38",
        text: "Stablish thy word unto thy servant, who is devoted to thy fear."
      }
    ]
  },
  {
    id: "blessing",
    title: "Blessing/Benediction",
    description: "Asking God's favor over people",
    icon: Sparkles,
    verses: [
      {
        reference: "Numbers 6:24-26",
        text: "The Lord bless thee, and keep thee. The Lord make his face shine upon thee, and be gracious unto thee. The Lord lift up his countenance upon thee, and give thee peace."
      },
      {
        reference: "Ephesians 3:20-21",
        text: "Now unto him that is able to do exceeding abundantly above all that we ask or think, according to the power that worketh in us, Unto him be glory in the church by Christ Jesus throughout all ages, world without end. Amen."
      },
      {
        reference: "2 Corinthians 13:14",
        text: "The grace of the Lord Jesus Christ, and the love of God, and the communion of the Holy Ghost, be with you all. Amen."
      }
    ]
  },
  {
    id: "worship",
    title: "Worship-in-Song",
    description: "Prayer as sung praise",
    icon: Music,
    verses: [
      {
        reference: "Psalm 150:6",
        text: "Let every thing that hath breath praise the Lord. Praise ye the Lord."
      },
      {
        reference: "Ephesians 5:19",
        text: "Speaking to yourselves in psalms and hymns and spiritual songs, singing and making melody in your heart to the Lord."
      },
      {
        reference: "Psalm 95:1",
        text: "O come, let us sing unto the Lord: let us make a joyful noise to the rock of our salvation."
      }
    ]
  },
  {
    id: "watching",
    title: "Watching/Listening",
    description: "Waiting quietly before God",
    icon: Eye,
    verses: [
      {
        reference: "Habakkuk 2:1",
        text: "I will stand upon my watch, and set me upon the tower, and will watch to see what he will say unto me, and what I shall answer when I am reproved."
      },
      {
        reference: "Psalm 46:10",
        text: "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth."
      },
      {
        reference: "Psalm 130:5-6",
        text: "I wait for the Lord, my soul doth wait, and in his word do I hope. My soul waiteth for the Lord more than they that watch for the morning."
      }
    ]
  },
  {
    id: "warfare",
    title: "Spiritual Warfare",
    description: "Standing firm in prayer",
    icon: Sword,
    verses: [
      {
        reference: "Ephesians 6:18",
        text: "Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints."
      },
      {
        reference: "2 Corinthians 10:4",
        text: "For the weapons of our warfare are not carnal, but mighty through God to the pulling down of strong holds."
      },
      {
        reference: "Daniel 10:12",
        text: "Then said he unto me, Fear not, Daniel: for from the first day that thou didst set thine heart to understand, and to chasten thyself before thy God, thy words were heard, and I am come for thy words."
      }
    ]
  },
  {
    id: "fasting",
    title: "Fasting + Prayer",
    description: "Intensifying dependence",
    icon: Zap,
    verses: [
      {
        reference: "Ezra 8:23",
        text: "So we fasted and besought our God for this: and he was intreated of us."
      },
      {
        reference: "Acts 13:2-3",
        text: "As they ministered to the Lord, and fasted, the Holy Ghost said, Separate me Barnabas and Saul for the work whereunto I have called them. And when they had fasted and prayed, and laid their hands on them, they sent them away."
      },
      {
        reference: "Joel 2:12",
        text: "Therefore also now, saith the Lord, turn ye even to me with all your heart, and with fasting, and with weeping, and with mourning."
      }
    ]
  },
  {
    id: "corporate",
    title: "Corporate/Liturgical",
    description: "Shared, set forms",
    icon: Users,
    verses: [
      {
        reference: "Acts 2:42",
        text: "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers."
      },
      {
        reference: "Luke 11:2-4",
        text: "And he said unto them, When ye pray, say, Our Father which art in heaven, Hallowed be thy name. Thy kingdom come. Thy will be done, as in heaven, so in earth."
      },
      {
        reference: "Matthew 18:20",
        text: "For where two or three are gathered together in my name, there am I in the midst of them."
      }
    ]
  },
  {
    id: "family",
    title: "Household/Family",
    description: "Regular prayers in the home",
    icon: Home,
    verses: [
      {
        reference: "Deuteronomy 6:6-7",
        text: "And these words, which I command thee this day, shall be in thine heart: And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up."
      },
      {
        reference: "Acts 10:2",
        text: "A devout man, and one that feared God with all his house, which gave much alms to the people, and prayed to God alway."
      },
      {
        reference: "Psalm 78:4",
        text: "We will not hide them from their children, shewing to the generation to come the praises of the Lord, and his strength, and his wonderful works that he hath done."
      }
    ]
  }
];

const PrayerJournalPage = () => {
  console.log("PrayerJournalPage component loaded");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const selectedCategoryData = selectedCategory 
    ? prayerCategories.find(cat => cat.id === selectedCategory)
    : null;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Prayer Journal
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore different types of biblical prayer with verses to guide your spiritual journey
          </p>
        </div>

        {!selectedCategory ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prayerCategories.map((category) => (
              <Card 
                key={category.id}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1"
                onClick={() => setSelectedCategory(category.id)}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg bg-primary-soft flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-serif">{category.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {category.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="text-xs">
                    {category.verses.length} verses
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Button 
                variant="ghost" 
                onClick={() => setSelectedCategory(null)}
                className="mb-4"
              >
                ← Back to Categories
              </Button>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-primary-soft flex items-center justify-center">
                  {selectedCategoryData && (
                    <selectedCategoryData.icon className="w-8 h-8 text-primary" />
                  )}
                </div>
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground">
                    {selectedCategoryData?.title}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {selectedCategoryData?.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {selectedCategoryData?.verses.map((verse, index) => (
                <Card key={index} className="p-6">
                  <div className="space-y-4">
                    <Badge variant="outline" className="text-sm font-medium">
                      {verse.reference}
                    </Badge>
                    <blockquote className="text-lg leading-relaxed text-foreground font-medium border-l-4 border-primary pl-6 italic">
                      "{verse.text}"
                    </blockquote>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default PrayerJournalPage;