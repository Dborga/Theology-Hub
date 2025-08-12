import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Copy, Plus, Highlighter } from "lucide-react";

interface HighlightToolProps {
  children: React.ReactNode;
  sourcePage: string;
}

export const HighlightTool = ({ children, sourcePage }: HighlightToolProps) => {
  const [selectedText, setSelectedText] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Simple auth check - you can expand this
    const checkAuth = () => {
      const session = localStorage.getItem('sb-carvuhihliwpqriipqgv-auth-token');
      setIsLoggedIn(!!session);
    };
    checkAuth();
  }, []);

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      setShowPopup(false);
      return;
    }

    const text = selection.toString().trim();
    if (text.length < 10) { // Only show for meaningful selections
      setShowPopup(false);
      return;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    setSelectedText(text);
    setPopupPosition({
      x: rect.left + rect.width / 2,
      y: rect.bottom + window.scrollY + 10
    });
    setShowPopup(true);
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(selectedText);
      toast({
        title: "Copied!",
        description: "Text copied to clipboard"
      });
    } catch (error) {
      console.error('Failed to copy:', error);
    }
    closePopup();
  };

  const addToStudyPlan = () => {
    if (!isLoggedIn) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to save highlights"
      });
      return;
    }

    // Save to localStorage as a simple solution
    const highlights = JSON.parse(localStorage.getItem('study-highlights') || '[]');
    const newHighlight = {
      id: Date.now(),
      text: selectedText,
      source: sourcePage,
      timestamp: new Date().toISOString()
    };
    
    highlights.push(newHighlight);
    localStorage.setItem('study-highlights', JSON.stringify(highlights));
    
    toast({
      title: "Saved!",
      description: "Added to your quick highlights"
    });
    closePopup();
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedText("");
    window.getSelection()?.removeAllRanges();
  };

  return (
    <div onMouseUp={handleTextSelection} className="relative">
      {children}
      
      {showPopup && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={closePopup}
          />
          <Card 
            className="fixed z-50 p-3 shadow-lg bg-background border"
            style={{
              left: `${popupPosition.x}px`,
              top: `${popupPosition.y}px`,
              transform: 'translateX(-50%)'
            }}
          >
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={copyText}
                className="flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                Copy
              </Button>
              <Button
                size="sm"
                onClick={addToStudyPlan}
                disabled={!isLoggedIn}
                className="flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                {isLoggedIn ? 'Save' : 'Login to Save'}
              </Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
};