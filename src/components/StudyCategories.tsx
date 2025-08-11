import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Microscope, 
  Church, 
  Users, 
  Building2, 
  Cross,
  BookOpen,
  Lightbulb,
  Globe
} from "lucide-react";

interface StudyCategory {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: "primary" | "sacred";
  topics: string[];
  scripture: string;
  progress?: number;
}

export const StudyCategories = () => {
  const navigate = useNavigate();
  const categories: StudyCategory[] = [
    {
      id: "science-theology",
      title: "Science & Theology",
      description: "Exploring the harmony between scientific discovery and divine revelation",
      icon: Microscope,
      color: "primary",
      topics: ["Creation vs Evolution", "Quantum Physics & Faith", "Biblical Cosmology", "Natural Laws"],
      scripture: "Proverbs 9:10 - The fear of the LORD is the beginning of wisdom",
      progress: 0
    },
    {
      id: "world-religions",
      title: "World Religions",
      description: "Understanding global religious systems and their spiritual foundations",
      icon: Globe,
      color: "sacred",
      topics: ["Christianity 31.2%", "Islam 24.9%", "Hinduism 15%", "Buddhism 6%", "Judaism 0.2%"],
      scripture: "1 Peter 3:15 - Always be prepared to give an answer for your faith",
      progress: 0
    },
    {
      id: "human-nature",
      title: "Human Nature & Worship",
      description: "The innate desire to worship and its manifestations in modern society",
      icon: Users,
      color: "primary",
      topics: ["Desire to Worship", "Idolatry in Modern Times", "Celebrity Culture", "Spiritual Independence"],
      scripture: "Romans 1:25 - They worshiped the creature rather than the Creator",
      progress: 0
    },
    {
      id: "symbolism",
      title: "Symbolism & Society",
      description: "Hidden meanings in architecture, logos, and cultural symbols",
      icon: Building2,
      color: "sacred",
      topics: ["Ancient Symbols", "Corporate Logos", "Government Buildings", "Cultural Influences"],
      scripture: "Ephesians 5:11 - Expose the works of darkness",
      progress: 0
    },
    {
      id: "why-christianity",
      title: "Why Christianity?",
      description: "Exploring the unique claims and evidence for the Christian faith",
      icon: Cross,
      color: "primary",
      topics: ["Historical Evidence", "Fulfilled Prophecy", "Personal Transformation", "Biblical Authority"],
      scripture: "John 14:6 - I am the way, the truth, and the life",
      progress: 0
    },
    {
      id: "spiritual-discernment",
      title: "Spiritual Discernment",
      description: "Learning to test all things and hold fast to what is good",
      icon: Lightbulb,
      color: "sacred",
      topics: ["Testing the Spirits", "Biblical Worldview", "Media Influence", "Cultural Analysis"],
      scripture: "1 Thessalonians 5:21 - Test everything; hold fast what is good",
      progress: 0
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-peaceful">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Study Categories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Deep theological exploration across multiple dimensions of faith, science, and culture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card 
              key={category.id}
              className="divine-card group hover:shadow-divine transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    category.color === 'sacred' ? 'bg-sacred-soft' : 'bg-primary-soft'
                  }`}>
                    <category.icon className={`w-8 h-8 ${
                      category.color === 'sacred' ? 'text-sacred' : 'text-primary'
                    }`} />
                  </div>
                  {category.progress !== undefined && (
                    <Badge variant="secondary">{category.progress}% Complete</Badge>
                  )}
                </div>
                
                <div>
                  <CardTitle className="text-xl font-serif mb-2">{category.title}</CardTitle>
                  <CardDescription className="text-base mb-4">
                    {category.description}
                  </CardDescription>
                  
                  <div className="mb-4">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Key Topics:</p>
                    <div className="flex flex-wrap gap-2">
                      {category.topics.slice(0, 3).map((topic) => (
                        <Badge key={topic} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                      {category.topics.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{category.topics.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-3 bg-muted/30 rounded-lg border-l-4 border-primary/30">
                    <p className="text-sm italic text-muted-foreground">
                      {category.scripture}
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <Button 
                  variant="ghost" 
                  className="w-full group-hover:bg-primary-soft transition-colors"
                  onClick={() => {
                    if (category.id === 'science-theology') {
                      navigate('/science-theology');
                    } else if (category.id === 'world-religions') {
                      navigate('/world-religions-study');
                    }
                    // Add other category navigations here
                  }}
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Begin Study
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};