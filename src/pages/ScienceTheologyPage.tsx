import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ContentGate } from "@/components/ContentGate";
import { CommentSection } from "@/components/CommentSection";
import { 
  ArrowLeft, 
  Microscope, 
  Apple, 
  Rocket, 
  Globe, 
  Calculator,
  BookOpen,
  Quote
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ScienceTheologyPage = () => {
  const navigate = useNavigate();

  const comparisons = [
    {
      category: "The Apple & Knowledge",
      biblical: "Eve was deceived into eating an apple by a serpent, later known as Satan, who promised her knowledge in exchange for disobeying God. Satan is associated with the number 666.",
      scientific: "Isaac Newton is famously said to have developed his laws of motion and the universal law of gravitation after being struck on the head by an apple in 1666.",
      modern: "Steve Jobs traveled to India in search of inspiration, eventually returning to start Apple Inc., whose logo features a bitten apple. The company's first computer was priced at $666.66.",
      icon: Apple
    },
    {
      category: "Space & the Heavens",
      biblical: "NASA's logo is often noted for resembling a serpent's tongue. The Apollo mission, named after the Greek god of the sun, included a ritual where astronauts performed communion on the moon, breaking bread and drinking wine.",
      scientific: "Modern space exploration through NASA's missions, particularly the Apollo program that successfully landed humans on the moon.",
      modern: "Space exploration continues with missions to Mars and beyond, while maintaining connections to ancient mythological naming conventions.",
      icon: Rocket
    },
    {
      category: "Solar System Design",
      biblical: "We live in a heliocentric solar system, with 'Helios' being a sun god, whose symbol is a globe. The earth's orbital speed is approximately 66,616 mph, though it is often rounded to 67,000 mph.",
      scientific: "The heliocentric model places the Sun at the center of our solar system, with Earth orbiting at an average speed of about 67,000 mph.",
      modern: "Modern astronomy confirms the heliocentric model while studying the precise mechanics of planetary motion and orbital dynamics.",
      icon: Globe
    },
    {
      category: "Carbon & Humanity",
      biblical: "The Bible mentions the number of the beast is a number of a man in Revelation 13:18, and man happens to be a carbon-based organism consisting of 6 protons, 6 neutrons, and 6 electrons.",
      scientific: "Carbon (atomic number 6) is the fundamental building block of organic chemistry and all known life forms on Earth.",
      modern: "Carbon dating, carbon footprints, and carbon-based technology continue to shape our understanding of life and environmental impact.",
      icon: Calculator
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Study Categories
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-divine flex items-center justify-center">
              <Microscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                Science & Theology
              </h1>
              <p className="text-muted-foreground">
                Exploring the harmony between scientific discovery and divine revelation
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Opening Scripture */}
        <Card className="divine-card border-primary/20">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-divine flex items-center justify-center mb-4">
              <Quote className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-xl font-serif text-primary">
              Proverbs 9:10
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg italic text-muted-foreground">
              "The fear of the LORD is the beginning of wisdom, and knowledge of the Holy One is understanding."
            </p>
          </CardContent>
        </Card>

        {/* Core Philosophy */}
        <ContentGate>
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Unity of Truth</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground space-y-4">
              <p>
                While it is commonly accepted that science and theology are inherently oppositional 
                and contradictory, we firmly believe they have always been intertwined and will 
                continue to be so, unless altered by those in control of the narrative.
              </p>
              <p>
                Oftentimes, institutions or individuals may choose to elevate one field while 
                undermining the other, driven by motives such as political, religious, or personal 
                biases. Such actions are typically motivated by power, money, greed, or an 
                unrestrained curiosity.
              </p>
              <p className="font-medium text-primary">
                The Holy Scriptures serve as a user manual for this world, authored by the Creator. 
                When viewed through this lens, many elements of our scientific understanding take 
                on new significance.
              </p>
            </CardContent>
          </Card>
        </ContentGate>

        {/* Biblical Parallel Analysis */}
        <ContentGate previewLength={300}>
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
                Parallel Revelations
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Examining correlations between biblical accounts, scientific discoveries, and modern developments
              </p>
            </div>

            {comparisons.map((comparison, index) => (
              <Card key={comparison.category} className="divine-card">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-soft flex items-center justify-center">
                      <comparison.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-serif">{comparison.category}</CardTitle>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Biblical Perspective */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-sacred text-white">Biblical</Badge>
                        <BookOpen className="w-4 h-4 text-sacred" />
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {comparison.biblical}
                      </p>
                    </div>

                    {/* Scientific Perspective */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary text-white">Scientific</Badge>
                        <Microscope className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {comparison.scientific}
                      </p>
                    </div>

                    {/* Modern Application */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">Modern World</Badge>
                        <Globe className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {comparison.modern}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ContentGate>

        {/* Testing Scripture */}
        <ContentGate previewLength={150}>
          <Card className="divine-card bg-gradient-peaceful">
            <CardHeader>
              <CardTitle className="text-2xl font-serif text-center">Testing the Scriptures</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground space-y-4">
              <p>
                Reading the Holy Scriptures parallels the concept of the red pill and blue pill from The Matrix. 
                The Scriptures claim to speak about the very world we live in, so it's only logical to view 
                this world through the lens they provide.
              </p>
              
              <p>
                Many people dismiss religion as illogical, often because they claim it's "untestable" or 
                because they attempt to test it using a framework they've constructed themselves. However, 
                if you approach the Holy Scriptures on their own terms, you'll find that they often challenge 
                many of the things humanity has normalized and labeled as good.
              </p>
              
              <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
                <p className="font-medium text-primary text-center mb-4">
                  The Key to Understanding
                </p>
                <p className="text-center italic">
                  "If you genuinely want to test the Scriptures, it's important to do so according to their 
                  own teachings—without any preconceived biases. Let the Scriptures speak for themselves, 
                  and you may be surprised by what you discover."
                </p>
              </div>
            </CardContent>
          </Card>
        </ContentGate>

        {/* Study Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="sacred-button">
            <BookOpen className="w-5 h-5 mr-2" />
            Continue Deeper Study
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/')}>
            Explore Other Categories
          </Button>
        </div>

        {/* Comment Section */}
        <CommentSection 
          pageSlug="science-theology" 
          title="Science & Theology Discussion"
        />
      </div>
    </div>
  );
};