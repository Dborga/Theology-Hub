import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { 
  BookOpen, 
  Plus, 
  Save, 
  Trash2, 
  ArrowLeft,
  FileText,
  Highlighter,
  Edit3,
  Star,
  Clock,
  Target,
  CheckCircle2,
  User,
  Book,
  Lightbulb,
  Heart,
  Quote
} from "lucide-react";

interface StudyPlan {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

const StudyPlansPage = () => {
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<StudyPlan | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/auth');
      return;
    }
    setUser(session.user);
    await fetchStudyPlans();
    setLoading(false);
  };

  const fetchStudyPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('study_plans')
        .select('id, title, content, created_at, updated_at')
        .order('updated_at', { ascending: false });

      if (error) {
        console.error('Supabase error:', error);
        return;
      }
      
      setStudyPlans(data || []);
      
      // Also load highlights from localStorage as a fallback
      loadSavedHighlights();
    } catch (error) {
      console.error('Error fetching study plans:', error);
    }
  };

  const loadSavedHighlights = () => {
    try {
      const highlights = JSON.parse(localStorage.getItem('study-highlights') || '[]');
      if (highlights.length > 0) {
        // Check if we have a "Quick Highlights" plan, if not create one
        const existingQuickPlan = studyPlans.find(plan => plan.title === 'Quick Highlights');
        if (!existingQuickPlan && highlights.length > 0) {
          const highlightContent = highlights.map((h: any) => 
            `**From ${h.source} (${new Date(h.timestamp).toLocaleDateString()}):**\n> ${h.text}\n`
          ).join('\n---\n\n');
          
          // Create a virtual plan for highlights
          const virtualPlan = {
            id: 'highlights',
            title: 'Quick Highlights',
            content: highlightContent,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          setStudyPlans(prev => [virtualPlan, ...prev]);
        }
      }
    } catch (error) {
      console.error('Error loading highlights:', error);
    }
  };

  const createNewPlan = () => {
    setSelectedPlan(null);
    setTitle("My New Study Plan");
    setContent("");
    setIsEditing(true);
  };

  const savePlan = async () => {
    if (!user || !title.trim()) return;

    try {
      if (selectedPlan) {
        // Update existing plan
        const { error } = await supabase
          .from('study_plans')
          .update({
            title: title.trim(),
            content: content.trim(),
            updated_at: new Date().toISOString()
          })
          .eq('id', selectedPlan.id);

        if (error) throw error;
        
        const updatedPlan = { 
          ...selectedPlan, 
          title: title.trim(), 
          content: content.trim(),
          updated_at: new Date().toISOString()
        };
        setSelectedPlan(updatedPlan);
      } else {
        // Create new plan
        const { data, error } = await supabase
          .from('study_plans')
          .insert({
            user_id: user.id,
            title: title.trim(),
            content: content.trim()
          })
          .select('id, title, content, created_at, updated_at')
          .single();

        if (error) throw error;
        setSelectedPlan(data);
      }

      setIsEditing(false);
      await fetchStudyPlans();
      toast({
        title: "Success",
        description: "Study plan saved successfully"
      });
    } catch (error) {
      console.error('Error saving study plan:', error);
      toast({
        title: "Error",
        description: "Failed to save study plan",
        variant: "destructive"
      });
    }
  };

  const deletePlan = async (planId: string) => {
    try {
      const { error } = await supabase
        .from('study_plans')
        .delete()
        .eq('id', planId);

      if (error) throw error;

      setStudyPlans(studyPlans.filter(plan => plan.id !== planId));
      if (selectedPlan?.id === planId) {
        setSelectedPlan(null);
        setIsEditing(false);
      }

      toast({
        title: "Success",
        description: "Study plan deleted successfully"
      });
    } catch (error) {
      console.error('Error deleting study plan:', error);
      toast({
        title: "Error",
        description: "Failed to delete study plan",
        variant: "destructive"
      });
    }
  };

  const selectPlan = (plan: StudyPlan) => {
    setSelectedPlan(plan);
    setTitle(plan.title);
    setContent(plan.content);
    setIsEditing(false);
  };

  const sampleContent = {
    welcome: `# Welcome to Your Study Plans! 📚

This is your personal theological study space where you can:

## ✨ Create Organized Notes
- Take detailed notes on sermons, books, and studies
- Organize your thoughts and insights
- Track your spiritual growth journey

## 📖 Study Scripture
- Deep dive into biblical passages
- Record your interpretations and questions
- Connect verses across different books

## 🎯 Set Study Goals
- Plan your reading schedules
- Track progress on theological topics
- Set reminders for prayer and reflection

## 💡 Capture Insights
- Record "aha" moments during study
- Save powerful quotes and revelations
- Build your personal theology library

---

**Getting Started:**
1. Click "Create New Study Plan" to begin
2. Give your study plan a meaningful title
3. Start writing your notes and insights
4. Save and organize multiple study plans

*"Study to show yourself approved unto God, a workman that needs not to be ashamed, rightly dividing the word of truth." - 2 Timothy 2:15*`,

    samplePlans: [
      {
        title: "Weekly Sermon Notes",
        preview: "Capture key insights from Sunday sermons...",
        content: `# Weekly Sermon Notes 🎤

## This Week's Message: [Title]
**Date:** [Date]
**Speaker:** [Pastor Name]
**Text:** [Scripture Reference]

### Key Points:
1. **Main Theme:** 
   - [Core message of the sermon]

2. **Supporting Scriptures:**
   - [Additional verses referenced]

3. **Personal Application:**
   - How does this apply to my life?
   - What changes do I need to make?

### Questions for Reflection:
- [Personal questions arising from the message]

### Prayer Points:
- [Things to pray about based on the sermon]

---
*"Faith comes by hearing, and hearing by the word of God." - Romans 10:17*`
      },
      {
        title: "Bible Study: Book of James",
        preview: "Deep dive into practical Christian living...",
        content: `# Bible Study: Book of James ⚖️

## Chapter 1: Trials and Temptations

### Key Verses:
- **James 1:2-4** - "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds..."

### Main Themes:
1. **Trials develop perseverance**
2. **Wisdom from God**
3. **The Word as a mirror**

### Personal Reflections:
- How do I typically respond to trials?
- What wisdom do I need to ask God for?
- Am I a hearer or doer of the Word?

### Cross References:
- Romans 5:3-5 (suffering produces perseverance)
- 1 Corinthians 10:13 (God's faithfulness in temptation)

---
*"Do not merely listen to the word, and so deceive yourselves. Do what it says." - James 1:22*`
      },
      {
        title: "Prayer Journal & Requests",
        preview: "Track prayers and God's faithfulness...",
        content: `# Prayer Journal & Requests 🙏

## Today's Date: [Date]

### Praise & Thanksgiving:
- [Things I'm grateful for today]
- [Ways I've seen God's goodness]

### Personal Prayers:
- **Spiritual Growth:** [Areas I want to grow in]
- **Relationships:** [Family, friends, colleagues]
- **Challenges:** [Current struggles or decisions]

### Intercession for Others:
- **Family:** [Specific prayer needs]
- **Church:** [Pastor, leaders, congregation]
- **Community:** [Local needs, government, missions]

### Answered Prayers:
- [Record how God has answered previous prayers]
- [Date and details of God's faithfulness]

### Scripture for Today:
- [Verse that spoke to me during prayer]
- [How it applies to my current situation]

---
*"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God." - Philippians 4:6*`
      }
    ]
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <BookOpen className="w-12 h-12 animate-pulse mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading your study plans...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8 space-y-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Return Home
            </Button>
          </div>
          
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-serif font-bold text-foreground flex items-center justify-center gap-3">
              <BookOpen className="w-10 h-10 text-primary" />
              Study Plans
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Organize your theological studies, capture insights, and track your spiritual growth
            </p>
          </div>
        </div>

        {studyPlans.length === 0 && !selectedPlan && !isEditing ? (
          // Welcome Content for New Users
          <div className="space-y-8">
            <Card className="max-w-4xl mx-auto">
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-primary-soft rounded-full flex items-center justify-center mx-auto mb-4">
                      <Star className="w-10 h-10 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">Welcome to Your Study Journey!</h2>
                    <p className="text-muted-foreground">
                      Create organized study plans to deepen your understanding of Scripture and theology.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Edit3 className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">Take Notes</h3>
                      <p className="text-sm text-muted-foreground">
                        Capture insights from sermons, books, and personal study
                      </p>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Target className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">Set Goals</h3>
                      <p className="text-sm text-muted-foreground">
                        Plan your reading schedules and study objectives
                      </p>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">Track Growth</h3>
                      <p className="text-sm text-muted-foreground">
                        Monitor your spiritual development and insights
                      </p>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Book className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">Organize</h3>
                      <p className="text-sm text-muted-foreground">
                        Keep multiple study plans for different topics
                      </p>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button onClick={createNewPlan} size="lg" className="mb-6">
                      <Plus className="w-5 h-5 mr-2" />
                      Create Your First Study Plan
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Or explore the sample plans below for inspiration
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sample Study Plans */}
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Study Plan Templates</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {sampleContent.samplePlans.map((sample, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        {index === 0 && <Lightbulb className="w-5 h-5 text-amber-500" />}
                        {index === 1 && <Book className="w-5 h-5 text-blue-500" />}
                        {index === 2 && <Heart className="w-5 h-5 text-red-500" />}
                        {sample.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm mb-4">
                        {sample.preview}
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setTitle(sample.title);
                          setContent(sample.content);
                          setSelectedPlan(null);
                          setIsEditing(true);
                        }}
                        className="w-full"
                      >
                        Use This Template
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Features Section */}
            <Card className="max-w-4xl mx-auto">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-center">Study Plan Features</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                      <div>
                        <h3 className="font-semibold">Rich Text Editor</h3>
                        <p className="text-sm text-muted-foreground">
                          Format your notes with headers, lists, and emphasis
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                      <div>
                        <h3 className="font-semibold">Auto-Save</h3>
                        <p className="text-sm text-muted-foreground">
                          Your work is automatically saved and synced
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                      <div>
                        <h3 className="font-semibold">Multiple Plans</h3>
                        <p className="text-sm text-muted-foreground">
                          Create separate plans for different study topics
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                      <div>
                        <h3 className="font-semibold">Search & Filter</h3>
                        <p className="text-sm text-muted-foreground">
                          Quickly find specific notes and insights
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                      <div>
                        <h3 className="font-semibold">Progress Tracking</h3>
                        <p className="text-sm text-muted-foreground">
                          Monitor your study goals and achievements
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                      <div>
                        <h3 className="font-semibold">Scripture Integration</h3>
                        <p className="text-sm text-muted-foreground">
                          Connect your notes with Bible verses and references
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Inspirational Quote */}
            <Card className="max-w-2xl mx-auto bg-gradient-to-br from-primary-soft/30 to-sacred-soft/30">
              <CardContent className="p-8 text-center">
                <Quote className="w-8 h-8 text-primary mx-auto mb-4" />
                <blockquote className="text-lg font-medium mb-4">
                  "Study to show yourself approved unto God, a workman that needs not to be ashamed, 
                  rightly dividing the word of truth."
                </blockquote>
                <cite className="text-muted-foreground">— 2 Timothy 2:15</cite>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Study Plans List */}
            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg">Your Plans</CardTitle>
                  <Button
                    size="sm"
                    onClick={createNewPlan}
                    className="flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    New
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {studyPlans.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No study plans yet</p>
                      <p className="text-xs">Create your first plan</p>
                    </div>
                  ) : (
                    studyPlans.map((plan) => (
                      <div
                        key={plan.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedPlan?.id === plan.id
                            ? 'bg-primary-soft border-primary'
                            : 'hover:bg-muted/50'
                        }`}
                        onClick={() => selectPlan(plan)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-sm truncate">
                              {plan.title}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(plan.updated_at).toLocaleDateString()}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deletePlan(plan.id);
                            }}
                            className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {selectedPlan || isEditing ? (
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <div className="flex-1">
                      {isEditing ? (
                        <Input
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="Study plan title..."
                          className="text-lg font-semibold border-none p-0 focus-visible:ring-0"
                        />
                      ) : (
                        <CardTitle className="text-2xl">{selectedPlan?.title}</CardTitle>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <Button onClick={savePlan} className="flex items-center gap-2">
                          <Save className="w-4 h-4" />
                          Save
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={() => setIsEditing(true)}
                          className="flex items-center gap-2"
                        >
                          <Edit3 className="w-4 h-4" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Start writing your study notes here... 

You can organize your thoughts with:
• Main points and insights
• Scripture references and verses
• Personal reflections and applications
• Prayer points and questions
• Cross-references and connections

Use markdown formatting like:
# Headings
## Subheadings
- Bullet points
**Bold text** and *italic text*"
                      className="min-h-96 resize-none font-mono text-sm"
                      readOnly={!isEditing}
                    />
                    {selectedPlan && (
                      <div className="mt-4 text-xs text-muted-foreground flex items-center gap-4">
                        <span>Created: {new Date(selectedPlan.created_at).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>Updated: {new Date(selectedPlan.updated_at).toLocaleDateString()}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="h-96 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <User className="w-16 h-16 mx-auto text-muted-foreground/50" />
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Select a Study Plan</h3>
                      <p className="text-muted-foreground mb-4">
                        Choose an existing plan from the sidebar or create a new one
                      </p>
                      <Button onClick={createNewPlan} className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Create New Study Plan
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default StudyPlansPage;