import { ReactNode, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, UserPlus, LogIn } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";

interface ContentGateProps {
  children: ReactNode;
  previewLength?: number;
}

export const ContentGate = ({ children, previewLength = 200 }: ContentGateProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [showFull, setShowFull] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // If user is authenticated, show full content
  if (user) {
    return <>{children}</>;
  }

  // Extract text content for preview
  const getTextContent = (element: ReactNode): string => {
    if (typeof element === 'string') return element;
    if (typeof element === 'number') return element.toString();
    if (!element) return '';
    
    if (typeof element === 'object' && 'props' in element) {
      if (element.props.children) {
        if (Array.isArray(element.props.children)) {
          return element.props.children.map(getTextContent).join(' ');
        }
        return getTextContent(element.props.children);
      }
    }
    return '';
  };

  const textContent = getTextContent(children);
  const isLongContent = textContent.length > previewLength;

  if (showFull || !isLongContent) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* Preview content with fade effect */}
      <div className="relative overflow-hidden">
        <div className="max-h-48 overflow-hidden">
          {children}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Authentication prompt */}
      <Card className="divine-card mt-6">
        <CardContent className="text-center py-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-divine flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          
          <h3 className="text-xl font-serif font-bold text-foreground mb-2">
            Continue Reading
          </h3>
          
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Sign in to access the complete content and join our community of seekers exploring faith, wisdom, and spiritual growth.
          </p>

          <div className="flex items-center justify-center gap-2 mb-6">
            <Badge variant="outline" className="bg-primary-soft text-primary">
              <UserPlus className="w-3 h-3 mr-1" />
              Free Account
            </Badge>
            <Badge variant="outline" className="bg-sacred-soft text-sacred">
              Full Access
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button 
              onClick={() => navigate('/auth')} 
              className="sacred-button"
              size="lg"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
            <Button 
              variant="outline" 
              onClick={() => navigate('/auth')}
              size="lg"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Create Account
            </Button>
          </div>

          <button 
            onClick={() => setShowFull(true)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors mt-4 underline"
          >
            Continue without account (limited access)
          </button>
        </CardContent>
      </Card>
    </div>
  );
};