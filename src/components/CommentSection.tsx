import { ReactNode, useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  MessageSquare, 
  Send, 
  Heart, 
  Reply, 
  User as UserIcon, 
  Calendar,
  Shield,
  Trash2,
  Upload,
  X
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Comment {
  id: number;
  body: string;
  created_at: string;
  user_id: string;
  parent_id?: number;
  is_hidden: boolean;
  page_slug: string;
  media_url?: string;
  media_type?: string;
  media_thumbnail_url?: string;
  replies?: Comment[];
  user_profile?: {
    first_name?: string;
    last_name?: string;
  };
  like_count?: number;
  user_has_liked?: boolean;
  is_admin?: boolean;
}

interface CommentSectionProps {
  pageSlug: string;
  title?: string;
}

export const CommentSection = ({ pageSlug, title = "Comments" }: CommentSectionProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        if (session?.user) {
          const { data: roles } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', session.user.id)
            .eq('role', 'admin')
            .maybeSingle();
          setIsAdmin(!!roles);
        } else {
          setIsAdmin(false);
        }
      }
    );

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        const { data: roles } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .eq('role', 'admin')
          .maybeSingle();
        setIsAdmin(!!roles);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    loadComments();
  }, [pageSlug]);

  const loadComments = async () => {
    try {
      // Get comments with basic data first
      const { data: commentsData, error: commentsError } = await supabase
        .from('comments')
        .select('*')
        .eq('page_slug', pageSlug)
        .eq('is_hidden', false)
        .order('created_at', { ascending: false });

      if (commentsError) throw commentsError;

      // Get user profiles separately
      const userIds = [...new Set(commentsData?.map(c => c.user_id) || [])];
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, first_name, last_name')
        .in('id', userIds);

      // Get admin statuses
      const { data: adminData } = await supabase
        .from('user_roles')
        .select('user_id')
        .eq('role', 'admin')
        .in('user_id', userIds);

      const adminUserIds = new Set(adminData?.map(a => a.user_id) || []);

      // Get like counts and user likes
      const commentIds = commentsData?.map(c => c.id) || [];
      const { data: likeCounts } = await supabase
        .from('comment_like_counts')
        .select('*')
        .in('comment_id', commentIds);

      const { data: userLikes } = user ? await supabase
        .from('comment_likes')
        .select('comment_id')
        .eq('user_id', user.id)
        .in('comment_id', commentIds) : { data: [] };

      const userLikedIds = new Set(userLikes?.map(l => l.comment_id) || []);

      // Transform the data
      const transformedComments = commentsData
        ?.filter(comment => !comment.parent_id)
        .map(comment => {
          const profile = profilesData?.find(p => p.id === comment.user_id);
          const isAdminUser = adminUserIds.has(comment.user_id);
          
          return {
            ...comment,
            user_profile: profile ? {
              first_name: profile.first_name,
              last_name: profile.last_name
            } : undefined,
            like_count: likeCounts?.find(l => l.comment_id === comment.id)?.like_count || 0,
            user_has_liked: userLikedIds.has(comment.id),
            is_admin: isAdminUser,
            replies: commentsData
              ?.filter(reply => reply.parent_id === comment.id)
              .map(reply => {
                const replyProfile = profilesData?.find(p => p.id === reply.user_id);
                const isReplyAdminUser = adminUserIds.has(reply.user_id);
                
                return {
                  ...reply,
                  user_profile: replyProfile ? {
                    first_name: replyProfile.first_name,
                    last_name: replyProfile.last_name
                  } : undefined,
                  like_count: likeCounts?.find(l => l.comment_id === reply.id)?.like_count || 0,
                  user_has_liked: userLikedIds.has(reply.id),
                  is_admin: isReplyAdminUser,
                };
              })
          };
        }) || [];

      setComments(transformedComments);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const getDisplayName = (comment: Comment): string => {
    if (comment.is_admin) {
      return "Theology Hub";
    }
    if (comment.user_profile?.first_name && comment.user_profile?.last_name) {
      return `${comment.user_profile.first_name} ${comment.user_profile.last_name}`;
    }
    return comment.user_profile?.first_name || "Anonymous User";
  };

  const formatDate = (dateString: string): string => {
    try {
      return format(new Date(dateString), "MMM d, yyyy 'at' h:mm a");
    } catch (error) {
      return "Unknown date";
    }
  };

  const handleSubmitComment = async (isReply = false) => {
    const text = isReply ? replyText : newComment;
    if (!user || !text.trim()) {
      toast({
        title: "Error",
        description: "Please enter a comment.",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('comments')
        .insert({
          body: text.trim(),
          user_id: user.id,
          page_slug: pageSlug,
          parent_id: isReply ? replyingTo : null
        });

      if (error) throw error;

      if (isReply) {
        setReplyText("");
        setReplyingTo(null);
      } else {
        setNewComment("");
      }
      
      await loadComments();

      toast({
        title: "Success",
        description: "Comment posted successfully.",
      });
    } catch (error) {
      console.error("Error submitting comment:", error);
      toast({
        title: "Error",
        description: "Failed to post comment.",
        variant: "destructive",
      });
    }
  };

  const handleLikeComment = async (commentId: number) => {
    if (!user) return;

    try {
      // Check if user already liked this comment
      const { data: existingLike } = await supabase
        .from('comment_likes')
        .select('*')
        .eq('comment_id', commentId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (existingLike) {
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

      await loadComments();
    } catch (error) {
      console.error("Error handling like:", error);
      toast({
        title: "Error",
        description: "Failed to update like.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('comments')
        .delete()
        .eq('id', commentId);

      if (error) throw error;

      await loadComments();
      
      toast({
        title: "Success",
        description: "Comment deleted successfully.",
      });
    } catch (error) {
      console.error("Error deleting comment:", error);
      toast({
        title: "Error",
        description: "Failed to delete comment.",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return (
      <Card className="divine-card">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5" />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground mb-4">
            Sign in to join the discussion and share your thoughts
          </p>
          <Button onClick={() => window.location.href = '/auth'}>
            Sign In to Comment
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="divine-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Textarea
              placeholder="Share your thoughts and insights..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[100px] resize-none"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <UserIcon className="w-4 h-4" />
                <span>Signed in as {user.email}</span>
              </div>
              <Button onClick={() => handleSubmitComment(false)} className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                Post Comment
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {comments.length === 0 ? (
        <Card className="divine-card">
          <CardContent className="text-center py-8">
            <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              No comments yet. Be the first to share your thoughts!
            </p>
          </CardContent>
        </Card>
      ) : (
        comments.map((comment) => (
          <Card key={comment.id} className="divine-card">
            <CardHeader>
              <div className="flex items-start gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback>
                    {comment.is_admin ? (
                      <Shield className="w-4 h-4" />
                    ) : (
                      getDisplayName(comment).slice(0, 2).toUpperCase()
                    )}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">
                      {getDisplayName(comment)}
                    </span>
                    {comment.is_admin && (
                      <Badge variant="secondary" className="text-xs">
                        <Shield className="w-3 h-3 mr-1" />
                        Creator
                      </Badge>
                    )}
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(comment.created_at)}</span>
                    </div>
                  </div>
                </div>
                {(isAdmin || comment.user_id === user.id) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteComment(comment.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground leading-relaxed mb-4">
                {comment.body}
              </p>
              
              <div className="flex items-center gap-4 mb-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleLikeComment(comment.id)}
                  className={`flex items-center gap-2 ${comment.user_has_liked ? 'text-red-500' : 'text-muted-foreground'}`}
                >
                  <Heart className={`w-4 h-4 ${comment.user_has_liked ? 'fill-current' : ''}`} />
                  <span>{comment.like_count || 0}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <Reply className="w-4 h-4" />
                  Reply
                </Button>
              </div>

              {replyingTo === comment.id && (
                <div className="mb-4 space-y-2">
                  <Textarea
                    placeholder="Write your reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                  <div className="flex items-center gap-2">
                    <Button size="sm" onClick={() => handleSubmitComment(true)} className="flex items-center gap-2">
                      <Send className="w-3 h-3" />
                      Post Reply
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => {
                      setReplyingTo(null);
                      setReplyText("");
                    }}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
              
              {comment.replies && comment.replies.length > 0 && (
                <div className="border-l-2 border-primary/20 pl-4 space-y-4">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="space-y-2">
                      <div className="flex items-start gap-3">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs">
                            {reply.is_admin ? (
                              <Shield className="w-3 h-3" />
                            ) : (
                              getDisplayName(reply).slice(0, 2).toUpperCase()
                            )}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-xs">
                              {getDisplayName(reply)}
                            </span>
                            {reply.is_admin && (
                              <Badge variant="secondary" className="text-xs">
                                <Shield className="w-2 h-2 mr-1" />
                                Creator
                              </Badge>
                            )}
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="w-3 h-3" />
                              <span>{formatDate(reply.created_at)}</span>
                            </div>
                          </div>
                          <p className="text-xs text-foreground leading-relaxed mb-2">
                            {reply.body}
                          </p>
                          <div className="flex items-center gap-3">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleLikeComment(reply.id)}
                              className={`flex items-center gap-1 text-xs h-6 px-2 ${reply.user_has_liked ? 'text-red-500' : 'text-muted-foreground'}`}
                            >
                              <Heart className={`w-3 h-3 ${reply.user_has_liked ? 'fill-current' : ''}`} />
                              <span>{reply.like_count || 0}</span>
                            </Button>
                          </div>
                        </div>
                        {(isAdmin || reply.user_id === user.id) && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteComment(reply.id)}
                            className="text-destructive hover:text-destructive h-6 w-6 p-0"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};