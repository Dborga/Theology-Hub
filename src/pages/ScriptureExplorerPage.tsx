import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, Users, MapPin, Tag, GitBranch, Languages, Clock, Globe, Home } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { SearchResults, SearchResult } from "@/components/SearchResults";
import { ScriptureSearchService } from "@/services/ScriptureSearchService";
import { ContentGate } from "@/components/ContentGate";

const ScriptureExplorerPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const starterQueries = [
    { query: "Sons of God", description: "Gen 6; Job 1; 1 Enoch; Jude 6", theme: "watchers" },
    { query: "Spirit of jealousy", description: "Num 5:14 — word study", theme: "hebrew" },
    { query: "Morning star", description: "Isa 14:12 vs Rev 22:16", theme: "prophecy" },
    { query: "Azazel", description: "Lev 16; 1 Enoch scapegoat", theme: "watchers" },
    { query: "Psalm 82 elohim", description: "usage across Scripture", theme: "divine" },
    { query: "Book of Jasher elephants", description: "Giants turned to animals", theme: "transformation" },
    { query: "Hindu elephant gods", description: "Ganesha connections", theme: "mythology" },
    { query: "Nephilim descendants", description: "Pre & post flood giants", theme: "giants" },
  ];

  const sourceCategories = [
    {
      title: "Canonical & Core",
      icon: <BookOpen className="h-5 w-5" />,
      sources: ["Hebrew Bible (Masoretic)", "Greek Septuagint (LXX)", "Latin Vulgate", "Greek New Testament", "KJV (1769)", "ASV (1901)", "WEB"]
    },
    {
      title: "Deuterocanon",
      icon: <Languages className="h-5 w-5" />,
      sources: ["Tobit", "Judith", "Wisdom of Solomon", "Sirach", "Baruch", "1-2 Maccabees", "Prayer of Manasseh"]
    },
    {
      title: "Pseudepigrapha",
      icon: <Users className="h-5 w-5" />,
      sources: ["1 Enoch", "2 Enoch", "3 Enoch", "Jubilees", "Testaments of Twelve Patriarchs", "Testament of Solomon", "Life of Adam and Eve"]
    },
    {
      title: "Dead Sea Scrolls",
      icon: <Clock className="h-5 w-5" />,
      sources: ["Community Rule", "War Scroll", "Damascus Document", "Hodayot", "Pesharim"]
    },
    {
      title: "Rabbinic Literature",
      icon: <Tag className="h-5 w-5" />,
      sources: ["Mishnah", "Tosefta", "Jerusalem Talmud", "Babylonian Talmud", "Genesis Rabbah", "Exodus Rabbah"]
    },
    {
      title: "Solomonic & Mystical",
      icon: <Globe className="h-5 w-5" />,
      sources: ["Greater Key of Solomon", "Lesser Key (Goetia)", "Heptameron", "Arbatel", "Picatrix", "John Dee Works"]
    }
  ];

  const features = [
    {
      icon: <Search className="h-6 w-6 text-primary" />,
      title: "Smart Search",
      description: "Search verses, phrases, people, places, and symbols with intelligent context matching"
    },
    {
      icon: <GitBranch className="h-6 w-6 text-sacred" />,
      title: "Cross-References Graph",
      description: "Visualize connections across Tanakh, NT, and extra-biblical sources"
    },
    {
      icon: <Languages className="h-6 w-6 text-primary" />,
      title: "Compare Translations",
      description: "Side-by-side Masoretic vs LXX vs modern translations with key differences highlighted"
    },
    {
      icon: <BookOpen className="h-6 w-6 text-sacred" />,
      title: "Word Studies",
      description: "Strong's numbers, morphology, usage patterns, and lexicon notes"
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "Themes & Timelines",
      description: "Trace concepts from Genesis through Prophets to Gospels and Letters"
    },
    {
      icon: <MapPin className="h-6 w-6 text-sacred" />,
      title: "Maps & Visuals",
      description: "Geographical context with historical annotations and visual aids"
    }
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Search Query Required",
        description: "Please enter a word, phrase, or topic to explore",
        variant: "destructive"
      });
      return;
    }
    
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const results = await ScriptureSearchService.search(searchQuery);
      setSearchResults(results);
      
      if (results.length > 0) {
        toast({
          title: "Search Complete",
          description: `Found ${results.length} result(s) for "${searchQuery}"`,
        });
      } else {
        toast({
          title: "No Results",
          description: "Try different search terms or browse our starter queries",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Search error:', error);
      toast({
        title: "Search Error",
        description: "There was an error performing the search. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleStarterQuery = async (query: string) => {
    setSearchQuery(query);
    
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const results = await ScriptureSearchService.search(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <div className="container mx-auto px-4 py-4">
        <Button 
          variant="outline" 
          onClick={() => navigate('/')}
          className="flex items-center gap-2"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Button>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-sacred/5 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 bg-gradient-to-r from-primary via-sacred to-primary bg-clip-text text-transparent">
              Scripture Explorer
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A comprehensive study hub for Scripture and related texts. Search any word, phrase, person, place, or symbol and instantly see verses, parallel passages, word roots, and thematic connections across biblical and extra-biblical sources.
            </p>
            
            {/* Search Interface */}
            <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search verses, people, places, themes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-lg"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <Button onClick={handleSearch} size="lg" className="px-8" disabled={isSearching}>
                {isSearching ? "Searching..." : "Explore"}
              </Button>
            </div>

            {/* Quick Start Chips */}
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="text-sm text-muted-foreground mr-2">Quick starts:</span>
              {starterQueries.slice(0, 4).map((item, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="cursor-pointer hover:bg-primary/10 transition-colors"
                  onClick={() => handleStarterQuery(item.query)}
                >
                  {item.query}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search Results */}
      {hasSearched && (
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <SearchResults 
              results={searchResults}
              searchQuery={searchQuery}
              isLoading={isSearching}
            />
          </div>
        </section>
      )}

      <ContentGate previewLength={400}>
        {/* Features Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold font-serif text-center mb-12">Explorer Features</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-primary/20 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      {feature.icon}
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

      {/* Starter Queries */}
      <section className="py-20 bg-gradient-to-br from-sacred/5 to-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Great Starter Queries</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {starterQueries.map((item, index) => (
              <Card 
                key={index} 
                className="cursor-pointer hover:shadow-lg transition-all hover:scale-105 border-sacred/20"
                onClick={() => handleStarterQuery(item.query)}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-primary">{item.query}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{item.description}</CardDescription>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {item.theme}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Source Collections */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">Source Collections</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sourceCategories.map((category, index) => (
              <Card key={index} className="border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    {category.icon}
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {category.sources.map((source, sourceIndex) => (
                      <div key={sourceIndex} className="text-sm text-muted-foreground">
                        • {source}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-sacred/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-serif mb-6">Begin Your Exploration</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover the connections between ancient texts and uncover the deeper meanings within Scripture. 
            Start with a simple search or dive into one of our curated themes.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" onClick={() => handleStarterQuery("Sons of God")}>
              Trace a Theme
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleStarterQuery("elohim")}>
              Start a Word Study
            </Button>
            <Button size="lg" variant="outline" onClick={() => setSearchQuery("Enoch")}>
              Open Explorer
            </Button>
          </div>
        </div>
      </section>

        {/* Footer Note */}
        <section className="py-8 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm text-muted-foreground">
              Text and cross-references show sources; disagreements are flagged with alternative readings so you can weigh the evidence.
            </p>
          </div>
        </section>
      </ContentGate>
    </div>
  );
};

export default ScriptureExplorerPage;