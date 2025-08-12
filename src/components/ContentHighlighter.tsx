import { useState, useEffect, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Highlighter, Copy, Plus } from "lucide-react";

interface ContentHighlighterProps {
  children: ReactNode;
  sourcePage: string;
}

export const ContentHighlighter = ({ children, sourcePage }: ContentHighlighterProps) => {
  const [selectedText, setSelectedText] = useState("");
  const [showActions, setShowActions] = useState(false);
  const [actionPosition, setActionPosition] = useState({ x: 0, y: 0 });
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user || null);
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      setShowActions(false);
      return;
    }

    const selectedContent = selection.toString().trim();
    if (selectedContent.length === 0) {
      setShowActions(false);
      return;
    }

    setSelectedText(selectedContent);
    
    // Get the position of the selection
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    setActionPosition({
      x: rect.left + rect.width / 2,
      y: rect.bottom + window.scrollY + 10
    });
    
    setShowActions(true);
  };

  const addToStudyPlan = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to save highlights to your study plans",
        variant: "destructive"
      });
      return;
    }

    try {
      // Get or create a default study plan
      let { data: studyPlans, error: fetchError } = await supabase
        .from('study_plans')
        .select('*')
        .eq('title', 'Quick Highlights')
        .limit(1);

      if (fetchError) throw fetchError;

      let studyPlanId;
      if (studyPlans && studyPlans.length > 0) {
        studyPlanId = studyPlans[0].id;
        const currentHighlights = Array.isArray(studyPlans[0].highlighted_content) 
          ? studyPlans[0].highlighted_content as Array<{text: string; source: string; timestamp: string}>
          : [];
        
        // Add new highlight
        const newHighlight = {
          text: selectedText,
          source: sourcePage,
          timestamp: new Date().toISOString()
        };

        const { error: updateError } = await supabase
          .from('study_plans')
          .update({
            highlighted_content: [...currentHighlights, newHighlight],
            updated_at: new Date().toISOString()
          })
          .eq('id', studyPlanId);

        if (updateError) throw updateError;
      } else {
        // Create new study plan
        const { data: newPlan, error: createError } = await supabase
          .from('study_plans')
          .insert({
            user_id: user.id,
            title: 'Quick Highlights',
            content: 'This study plan contains highlights collected from various pages.',
            highlighted_content: [{
              text: selectedText,
              source: sourcePage,
              timestamp: new Date().toISOString()
            }]
          })
          .select()
          .single();

        if (createError) throw createError;
        studyPlanId = newPlan.id;
      }

      toast({
        title: "Highlight Saved",
        description: "Added to your Quick Highlights study plan",
      });

      setShowActions(false);
      window.getSelection()?.removeAllRanges();
    } catch (error) {
      console.error('Error saving highlight:', error);
      toast({
        title: "Error",
        description: "Failed to save highlight",
        variant: "destructive"
      });
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(selectedText).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: "Selected text has been copied",
      });
      setShowActions(false);
      window.getSelection()?.removeAllRanges();
    });
  };

  const handleClickOutside = () => {
    setShowActions(false);
  };

  return (
    <div 
      onMouseUp={handleTextSelection}
      onClick={handleClickOutside}
      className="relative"
    >
      {children}
      
      {showActions && (
        <Card 
          className="fixed z-50 p-2 shadow-lg border bg-background"
          style={{
            left: `${actionPosition.x}px`,
            top: `${actionPosition.y}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={copyToClipboard}
              className="flex items-center gap-1 text-xs"
            >
              <Copy className="w-3 h-3" />
              Copy
            </Button>
            {user && (
              <Button
                size="sm"
                onClick={addToStudyPlan}
                className="flex items-center gap-1 text-xs"
              >
                <Plus className="w-3 h-3" />
                Add to Study Plan
              </Button>
            )}
            {!user && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  toast({
                    title: "Login Required",
                    description: "Please log in to save highlights",
                  });
                }}
                className="flex items-center gap-1 text-xs"
              >
                <Highlighter className="w-3 h-3" />
                Login to Save
              </Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};