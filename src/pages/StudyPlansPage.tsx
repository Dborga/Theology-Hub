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
  Edit3
} from "lucide-react";

interface HighlightedContent {
  text: string;
  source: string;
  timestamp: string;
}

interface StudyPlan {
  id: string;
  title: string;
  content: string;
  highlighted_content: HighlightedContent[];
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
    fetchStudyPlans();
  };

  const fetchStudyPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('study_plans')
        .select('*')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      const formattedData = (data || []).map(plan => ({
        ...plan,
        highlighted_content: Array.isArray(plan.highlighted_content) 
          ? (plan.highlighted_content as unknown) as HighlightedContent[]
          : []
      }));
      setStudyPlans(formattedData);
    } catch (error) {
      console.error('Error fetching study plans:', error);
      toast({
        title: "Error",
        description: "Failed to load study plans",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const createNewPlan = () => {
    setSelectedPlan(null);
    setTitle("Untitled Study Plan");
    setContent("");
    setIsEditing(true);
  };

  const savePlan = async () => {
    if (!user) return;

    try {
      if (selectedPlan) {
        // Update existing plan
        const { error } = await supabase
          .from('study_plans')
          .update({
            title,
            content,
            updated_at: new Date().toISOString()
          })
          .eq('id', selectedPlan.id);

        if (error) throw error;
        
        setSelectedPlan({ ...selectedPlan, title, content });
      } else {
        // Create new plan
        const { data, error } = await supabase
          .from('study_plans')
          .insert({
            user_id: user.id,
            title,
            content
          })
          .select()
          .single();

        if (error) throw error;
        const formattedPlan = {
          ...data,
          highlighted_content: Array.isArray(data.highlighted_content) 
            ? (data.highlighted_content as unknown) as HighlightedContent[]
            : []
        };
        setSelectedPlan(formattedPlan);
      }

      setIsEditing(false);
      fetchStudyPlans();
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
              Create notes, collect highlighted content, and organize your theological studies
            </p>
          </div>
        </div>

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
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(plan.updated_at).toLocaleDateString()}
                          </p>
                          {plan.highlighted_content.length > 0 && (
                            <Badge variant="secondary" className="mt-2 text-xs">
                              <Highlighter className="w-3 h-3 mr-1" />
                              {plan.highlighted_content.length}
                            </Badge>
                          )}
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
                <CardContent className="space-y-6">
                  {/* Highlighted Content Section */}
                  {selectedPlan && selectedPlan.highlighted_content.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <Highlighter className="w-5 h-5 text-primary" />
                        Highlighted Content
                      </h3>
                      <div className="space-y-3">
                        {selectedPlan.highlighted_content.map((highlight, index) => (
                          <div key={index} className="p-4 bg-primary-soft/30 rounded-lg border-l-4 border-primary">
                            <p className="text-sm mb-2">{highlight.text}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>From: {highlight.source}</span>
                              <span>•</span>
                              <span>{new Date(highlight.timestamp).toLocaleDateString()}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Separator className="my-6" />
                    </div>
                  )}

                  {/* Notes Section */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Edit3 className="w-5 h-5 text-primary" />
                      Your Notes
                    </h3>
                    <Textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Start writing your study notes here... You can paste content, add your thoughts, or organize highlighted passages."
                      className="min-h-96 resize-none"
                      readOnly={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-96 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <BookOpen className="w-16 h-16 mx-auto text-muted-foreground/50" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Start Your Study Journey</h3>
                    <p className="text-muted-foreground mb-4">
                      Create a new study plan or select an existing one to begin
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
      </main>

      <Footer />
    </div>
  );
};

export default StudyPlansPage;