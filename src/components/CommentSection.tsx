import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MessageCircle, 
  Heart, 
  Reply, 
  Send, 
  Users,
  Lock,
  UserPlus
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface Comment {
  id: number;
  body: string;
  created_at: string;
  user_id: string;
  parent_id: number | null;
  profiles?: {
    first_name: string;
    last_name: string;
  } | null;
  comment_like_counts: {
    like_count: number;
  }[];
  user_liked: boolean;
}

interface CommentSectionProps {
  pageSlug: string;
  title?: string;
}

export const CommentSection = ({ pageSlug, title = "Community Discussion" }: CommentSectionProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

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

  useEffect(() => {
    loadComments();
  }, [pageSlug]);

  const loadComments = async () => {
    try {
      // First get comments
      const { data: commentsData, error: commentsError } = await supabase
        .from('comments')
        .select(`
          *,
          comment_like_counts(like_count)
        `)
        .eq('page_slug', pageSlug)
        .eq('is_hidden', false)
        .order('created_at', { ascending: true });

      if (commentsError) throw commentsError;

      // Get user profiles separately
      const userIds = [...new Set(commentsData?.map(c => c.user_id) || [])];
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, first_name, last_name')
        .in('id', userIds);

      // Create a map of profiles
      const profilesMap = new Map(profilesData?.map(p => [p.id, p]) || []);

      // Check which comments the current user has liked
      let likedCommentIds = new Set();
      if (user && commentsData) {
        const { data: userLikes } = await supabase
          .from('comment_likes')
          .select('comment_id')
          .eq('user_id', user.id)
          .in('comment_id', commentsData.map(c => c.id));

        likedCommentIds = new Set(userLikes?.map(like => like.comment_id) || []);
      }

      // Combine the data
      const commentsWithProfiles = commentsData?.map(comment => ({
        ...comment,
        profiles: profilesMap.get(comment.user_id) || null,
        user_liked: likedCommentIds.has(comment.id)
      })) || [];
      
      setComments(commentsWithProfiles);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const handleSubmitComment = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to post a comment.",
        variant: "destructive",
      });
      return;
    }

    if (!newComment.trim()) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('comments')
        .insert({
          body: newComment.trim(),
          page_slug: pageSlug,
          user_id: user.id,
          parent_id: replyTo
        });

      if (error) throw error;

      setNewComment("");
      setReplyTo(null);
      loadComments();
      
      toast({
        title: "Comment Posted",
        description: "Your comment has been added to the discussion.",
      });
    } catch (error) {
      console.error('Error posting comment:', error);
      toast({
        title: "Error",
        description: "Failed to post comment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLikeComment = async (commentId: number) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to like comments.",
        variant: "destructive",
      });
      return;
    }

    try {
      const comment = comments.find(c => c.id === commentId);
      if (!comment) return;

      if (comment.user_liked) {
        // Unlike the comment
        await supabase
          .from('comment_likes')
          .delete()
          .eq('comment_id', commentId)
          .eq('user_id', user.id);
      } else {
        // Like the comment
        await supabase
          .from('comment_likes')
          .insert({
            comment_id: commentId,
            user_id: user.id
          });
      }

      loadComments();
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const getDisplayName = (comment: Comment) => {
    if (!comment.profiles) return 'Anonymous User';
    const firstName = comment.profiles.first_name || 'Anonymous';
    const lastName = comment.profiles.last_name || '';
    return `${firstName} ${lastName}`.trim();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const mainComments = comments.filter(c => !c.parent_id);
  const getReplies = (parentId: number) => comments.filter(c => c.parent_id === parentId);

  if (!user) {
    return (
      <Card className="divine-card">
        <CardHeader className="text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-divine flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-xl font-serif">Join the Discussion</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-muted-foreground mb-6">
            Sign in to read comments and share your thoughts with our community of spiritual seekers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => navigate('/auth')} className="sacred-button">
              <UserPlus className="w-4 h-4 mr-2" />
              Sign In to Comment
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="divine-card">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary-soft flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-serif">{title}</CardTitle>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Users className="w-4 h-4" />
              {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* New Comment Form */}
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-primary-soft text-primary text-sm">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-3">
              <Textarea
                placeholder={replyTo ? "Write a reply..." : "Share your thoughts on this study..."}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px] resize-none"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {replyTo && (
                    <Badge variant="outline" className="text-xs">
                      <Reply className="w-3 h-3 mr-1" />
                      Replying
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {replyTo && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setReplyTo(null)}
                    >
                      Cancel
                    </Button>
                  )}
                  <Button
                    onClick={handleSubmitComment}
                    disabled={!newComment.trim() || isLoading}
                    size="sm"
                    className="sacred-button"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {isLoading ? 'Posting...' : 'Post'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {comments.length > 0 && <Separator />}

        {/* Comments List */}
        <div className="space-y-4">
          {mainComments.map((comment) => (
            <div key={comment.id} className="space-y-3">
              <div className="flex items-start gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-sacred-soft text-sacred text-sm">
                    {getDisplayName(comment).charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground text-sm">
                        {getDisplayName(comment)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(comment.created_at)}
                      </span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">
                      {comment.body}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLikeComment(comment.id)}
                      className={`h-7 px-2 ${comment.user_liked ? 'text-red-500' : 'text-muted-foreground'}`}
                    >
                      <Heart className={`w-3 h-3 mr-1 ${comment.user_liked ? 'fill-current' : ''}`} />
                      {comment.comment_like_counts?.[0]?.like_count || 0}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setReplyTo(comment.id)}
                      className="h-7 px-2 text-muted-foreground"
                    >
                      <Reply className="w-3 h-3 mr-1" />
                      Reply
                    </Button>
                  </div>
                </div>
              </div>

              {/* Replies */}
              {getReplies(comment.id).map((reply) => (
                <div key={reply.id} className="ml-12 flex items-start gap-3">
                  <Avatar className="w-7 h-7">
                    <AvatarFallback className="bg-primary-soft text-primary text-xs">
                      {getDisplayName(reply).charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-foreground text-sm">
                          {getDisplayName(reply)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(reply.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {reply.body}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLikeComment(reply.id)}
                        className={`h-6 px-2 ${reply.user_liked ? 'text-red-500' : 'text-muted-foreground'}`}
                      >
                        <Heart className={`w-3 h-3 mr-1 ${reply.user_liked ? 'fill-current' : ''}`} />
                        {reply.comment_like_counts?.[0]?.like_count || 0}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}

          {comments.length === 0 && (
            <div className="text-center py-8">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-2">Start the Discussion</h3>
              <p className="text-sm text-muted-foreground">
                Be the first to share your thoughts on this study.
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};