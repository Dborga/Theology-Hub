import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Book, Lightbulb, Shield, Users, Sparkles, Sword, MapPin, HeartHandshake, Cross, Crown, Eye, Zap, Home, Music, RefreshCw, ArrowLeft, Star } from "lucide-react";
import { PrayerVerseService, PrayerVerse } from "@/services/PrayerVerseService";
import { toast } from "sonner";

interface PrayerCategory {
  id: string;
  title: string;
  description: string;
  icon: any;
}

const prayerCategories: PrayerCategory[] = [
  {
    id: "adoration",
    title: "Adoration/Praise",
    description: "Declaring who God is",
    icon: Crown
  },
  {
    id: "thanksgiving",
    title: "Thanksgiving",
    description: "Gratitude for God's works",
    icon: Heart
  },
  {
    id: "confession",
    title: "Confession/Repentance",
    description: "Owning sin, seeking mercy",
    icon: Cross
  },
  {
    id: "petition",
    title: "Petition/Supplication",
    description: "Asking for needs",
    icon: Book
  },
  {
    id: "intercession",
    title: "Intercession",
    description: "Praying for others",
    icon: Users
  },
  {
    id: "lament",
    title: "Lament",
    description: "Honest sorrow, protest, plea",
    icon: Eye
  },
  {
    id: "imprecatory",
    title: "Imprecatory",
    description: "Appeals for justice against evil",
    icon: Sword
  },
  {
    id: "guidance",
    title: "Guidance/Wisdom",
    description: "Direction in decisions",
    icon: Lightbulb
  },
  {
    id: "deliverance",
    title: "Deliverance/Protection",
    description: "Rescue from danger/evil",
    icon: Shield
  },
  {
    id: "healing",
    title: "Healing",
    description: "Physical/spiritual restoration",
    icon: HeartHandshake
  },
  {
    id: "dedication",
    title: "Dedication/Consecration",
    description: "Yielding one's life/service",
    icon: Sparkles
  },
  {
    id: "vow",
    title: "Vow",
    description: "Solemn promises before God",
    icon: Star
  },
  {
    id: "blessing",
    title: "Blessing/Benediction",
    description: "Asking God's favor over people",
    icon: Sparkles
  },
  {
    id: "doxology",
    title: "Doxology",
    description: "Pure praise/to God be glory",
    icon: Crown
  },
  {
    id: "worship-song",
    title: "Worship-in-Song",
    description: "Prayer as sung praise",
    icon: Music
  },
  {
    id: "watching",
    title: "Watching/Listening",
    description: "Waiting quietly before God",
    icon: Eye
  },
  {
    id: "spiritual-warfare",
    title: "Spiritual Warfare/Resistance",
    description: "Standing firm in prayer",
    icon: Sword
  },
  {
    id: "fasting",
    title: "Fasting + Prayer",
    description: "Intensifying dependence",
    icon: Zap
  },
  {
    id: "corporate",
    title: "Corporate/Liturgical",
    description: "Shared, set forms",
    icon: Users
  },
  {
    id: "household",
    title: "Household/Family",
    description: "Regular prayers in the home",
    icon: Home
  }
];

const PrayerJournalPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [verses, setVerses] = useState<PrayerVerse[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const selectedCategoryData = selectedCategory 
    ? prayerCategories.find(cat => cat.id === selectedCategory)
    : null;

  // Hardcoded verses as fallback while API is being fixed
  const getHardcodedVerses = (categoryId: string): PrayerVerse[] => {
    const versesByCategory: Record<string, PrayerVerse[]> = {
      'adoration': [
        {
          reference: "Psalm 145:3",
          text: "Great is the Lord and most worthy of praise; his greatness no one can fathom.",
          explanation: "This verse declares God's infinite greatness and worthiness of our praise and adoration."
        },
        {
          reference: "Revelation 4:11",
          text: "You are worthy, our Lord and God, to receive glory and honor and power, for you created all things, and by your will they were created and have their being.",
          explanation: "This verse proclaims God's worthiness to receive all glory as the Creator of everything."
        },
        {
          reference: "Psalm 96:4",
          text: "For great is the Lord and most worthy of praise; he is to be feared above all gods.",
          explanation: "This verse emphasizes God's supremacy and His deserving of our reverent worship."
        }
      ],
      'thanksgiving': [
        {
          reference: "1 Thessalonians 5:18",
          text: "Give thanks in all circumstances; for this is God's will for you in Christ Jesus.",
          explanation: "This verse teaches us to maintain a heart of gratitude in every situation."
        },
        {
          reference: "Psalm 136:1",
          text: "Give thanks to the Lord, for he is good. His love endures forever.",
          explanation: "This verse reminds us of God's goodness and eternal love as reasons for thanksgiving."
        }
      ],
      'confession': [
        {
          reference: "1 John 1:9",
          text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
          explanation: "This verse assures us of God's faithful forgiveness when we confess our sins."
        },
        {
          reference: "Psalm 51:10",
          text: "Create in me a pure heart, O God, and renew a steadfast spirit within me.",
          explanation: "David's prayer for spiritual cleansing and renewal after confession."
        }
      ],
      'petition': [
        {
          reference: "Philippians 4:6",
          text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
          explanation: "This verse teaches us how to bring our needs and requests to God in prayer."
        },
        {
          reference: "Matthew 7:7",
          text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.",
          explanation: "Jesus encourages us to persistently ask God for what we need."
        }
      ]
    };

    return versesByCategory[categoryId] || [
      {
        reference: "Psalm 145:3",
        text: "Great is the Lord and most worthy of praise; his greatness no one can fathom.",
        explanation: `This verse relates to ${categoryId} prayer by guiding us in our spiritual communication with God.`
      }
    ];
  };

  const loadVerses = async (categoryId: string, isRefresh = false) => {
    setIsLoading(true);
    try {
      // Try API first, fallback to hardcoded verses
      let newVerses: PrayerVerse[] = [];
      
      try {
        newVerses = await PrayerVerseService.generateVerses(categoryId, []);
        console.log('API verses loaded:', newVerses.length);
      } catch (error) {
        console.log('API failed, using hardcoded verses');
        newVerses = getHardcodedVerses(categoryId);
      }
      
      if (newVerses.length > 0) {
        setVerses(newVerses);
        toast.success('Verses loaded successfully!');
      } else {
        setVerses(getHardcodedVerses(categoryId));
        toast.info('Showing example verses while API is being fixed.');
      }
    } catch (error) {
      console.error('Error loading verses:', error);
      setVerses(getHardcodedVerses(categoryId));
      toast.info('Showing example verses while API is being fixed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategorySelect = async (categoryId: string) => {
    setSelectedCategory(categoryId);
    setVerses([]);
    await loadVerses(categoryId, true);
  };

  const handleLoadMore = () => {
    if (selectedCategory) {
      // Add more hardcoded verses or refresh current ones
      const moreVerses = getHardcodedVerses(selectedCategory);
      setVerses(prev => [...prev, ...moreVerses]);
      toast.success('More verses added!');
    }
  };

  const handleRefresh = () => {
    if (selectedCategory) {
      loadVerses(selectedCategory, true);
    }
  };

  const handleReturnHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Button 
              variant="outline" 
              onClick={handleReturnHome}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Return Home
            </Button>
          </div>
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
                onClick={() => handleCategorySelect(category.id)}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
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
                    AI Generated Verses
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
                className="mb-4 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Categories
              </Button>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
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
              <div className="flex gap-2 mb-4">
                <Button 
                  onClick={handleRefresh}
                  variant="outline"
                  disabled={isLoading}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  New Selection
                </Button>
                <Button 
                  onClick={handleLoadMore}
                  disabled={isLoading}
                  className="flex items-center gap-2"
                >
                  {isLoading ? 'Loading...' : 'Load More Verses'}
                </Button>
              </div>

              <div className="space-y-4">
                {verses.map((verse, index) => (
                  <Card key={index} className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-lg text-primary">
                          {verse.reference}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed italic">
                          "{verse.text}"
                        </p>
                        <p className="text-sm text-muted-foreground/80">
                          {verse.explanation}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
              {verses.length === 0 && !isLoading && (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">
                      Click "New Selection" to load verses for this prayer category.
                    </p>
                  </CardContent>
                </Card>
              )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default PrayerJournalPage;