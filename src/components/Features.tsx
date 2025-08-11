import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, PenTool, Library, Calendar, Heart, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import scriptureIcon from "@/assets/scripture-icon.jpg";
import notesIcon from "@/assets/notes-icon.jpg";
import prayerIcon from "@/assets/prayer-icon.jpg";

export const Features = () => {
  const navigate = useNavigate();
  const features = [
    {
      icon: BookOpen,
      title: "Scripture Explorer",
      description: "Dive deep into sacred texts with powerful search and cross-references.",
      image: scriptureIcon,
      color: "primary"
    },
    {
      icon: PenTool,
      title: "Study Notes",
      description: "Capture insights and build your personal theology library.",
      image: notesIcon,
      color: "sacred"
    },
    {
      icon: Library,
      title: "Theology Library",
      description: "Access commentaries, historical texts, and modern interpretations.",
      image: null,
      color: "primary"
    },
    {
      icon: Calendar,
      title: "Study Plans",
      description: "Structured learning paths for systematic theological study.",
      image: null,
      color: "sacred"
    },
    {
      icon: Heart,
      title: "Prayer Journal",
      description: "Document your spiritual journey and prayer reflections.",
      image: prayerIcon,
      color: "primary"
    },
    {
      icon: Search,
      title: "Advanced Search",
      description: "Find passages, topics, and connections across all resources.",
      image: null,
      color: "sacred"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-peaceful">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Sacred Study Tools
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need for profound theological exploration and spiritual growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="divine-card group hover:shadow-divine transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="space-y-4">
                <div className="relative">
                  {feature.image ? (
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-soft">
                      <img 
                        src={feature.image} 
                        alt={`${feature.title} icon`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      feature.color === 'sacred' ? 'bg-sacred-soft' : 'bg-primary-soft'
                    }`}>
                      <feature.icon className={`w-8 h-8 ${
                        feature.color === 'sacred' ? 'text-sacred' : 'text-primary'
                      }`} />
                    </div>
                  )}
                </div>
                <div>
                  <CardTitle className="text-xl font-serif">{feature.title}</CardTitle>
                  <CardDescription className="text-base mt-2">
                    {feature.description}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="ghost" 
                  className="w-full group-hover:bg-primary-soft transition-colors"
                  onClick={() => {
                    if (feature.title === 'Scripture Explorer') {
                      navigate('/scripture-explorer');
                    }
                    // Add other feature navigations here
                  }}
                >
                  Explore Feature
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};