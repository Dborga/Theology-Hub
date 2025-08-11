import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Quote } from "lucide-react";

export const OpeningStatement = () => {
  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <Card className="divine-card border-primary/20">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-divine flex items-center justify-center mb-4">
              <Quote className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl md:text-3xl font-serif text-foreground">
              Foundation of Truth
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6 text-lg leading-relaxed">
            <div className="text-center mb-8">
              <p className="text-xl font-serif text-primary mb-2">Proverbs 9:10</p>
              <p className="italic text-muted-foreground">
                "The fear of the LORD is the beginning of wisdom, and knowledge of the Holy One is understanding."
              </p>
            </div>
            
            <div className="prose prose-lg max-w-none text-foreground">
              <p>
                Every religion carries a spiritual force behind its practice. When people commit to the 
                rules and rituals of any faith system, they open doors to influence—sometimes positive, 
                sometimes negative, depending on the forces they invite.
              </p>
              
              <p>
                Rather than finding intermediaries to bridge your relationship with the divine, we recommend 
                a direct approach first. This helps avoid confusion, as human nature naturally introduces 
                inconsistencies between what we preach and how we live. These contradictions can mislead 
                newcomers and create opportunities for exploitation.
              </p>
              
              <p className="font-medium text-primary">
                This is why we advocate for spiritual independence—eliminating any middleman unless 
                explicitly required by the sacred texts themselves.
              </p>
              
              <p>
                When faith becomes rooted in community, personality, or institution without personal 
                experience with the religious texts, believers risk being taken advantage of financially, 
                emotionally, or spiritually. True faith must be grounded in direct encounter with 
                divine revelation.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};