import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Heart, PenTool } from "lucide-react";
import heroImage from "@/assets/hero-theology.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Sacred theology study with divine light"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-peaceful opacity-90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-soft border border-primary/20 text-primary font-medium">
            <BookOpen className="w-4 h-4" />
            Sacred Study Platform
          </div>
          
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-foreground leading-tight">
            Deepen Your
            <span className="bg-gradient-divine bg-clip-text text-transparent"> Faith</span>
            <br />
            Through Study
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover profound theological insights with our comprehensive study platform. 
            Explore scripture, take notes, and grow in your spiritual journey.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="sacred-button group">
              Begin Your Journey
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="divine-outline">
              Explore Features
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 pt-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-sacred" />
              <span>Spiritual Growth</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sacred" />
              <span>Deep Study</span>
            </div>
            <div className="flex items-center gap-2">
              <PenTool className="w-5 h-5 text-sacred" />
              <span>Personal Notes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};