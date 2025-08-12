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
  User, 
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
  media_type?: 'image' | 'video';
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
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
      const { data: commentsData, error: commentsError } = await supabase
        .from('comments')
        .select(`
          *,
          profiles:user_id (
            first_name,
            last_name
          )
        `)
        .eq('page_slug', pageSlug)
        .eq('is_hidden', false)
        .order('created_at', { ascending: false });

      if (commentsError) throw commentsError;

      const commentIds = commentsData?.map(c => c.id) || [];
      let likeCounts: any[] = [];
      let userLikes: any[] = [];
      let adminStatuses: any[] = [];
      
      if (commentIds.length > 0) {
        const { data: likeCountsData } = await supabase
          .from('comment_like_counts')
          .select('comment_id, like_count')
          .in('comment_id', commentIds);
        
        likeCounts = likeCountsData || [];

        const userIds = [...new Set(commentsData?.map(c => c.user_id) || [])];
        const { data: adminData } = await supabase
          .from('user_roles')
          .select('user_id')
          .eq('role', 'admin')
          .in('user_id', userIds);
        
        adminStatuses = adminData || [];

        if (user) {
          const { data: userLikesData } = await supabase
            .from('comment_likes')
            .select('comment_id')
            .eq('user_id', user.id)
            .in('comment_id', commentIds);
          
          userLikes = userLikesData || [];
        }
      }

      const transformedComments = commentsData
        ?.filter(comment => !comment.parent_id)
        .map(comment => {
          const likeInfo = likeCounts.find(lc => lc.comment_id === comment.id);
          const userHasLiked = userLikes.some(ul => ul.comment_id === comment.id);
          const isAdminUser = adminStatuses.some(admin => admin.user_id === comment.user_id);
          
          return {
            ...comment,
            user_profile: comment.profiles || undefined,
            like_count: likeInfo?.like_count || 0,
            user_has_liked: userHasLiked,
            is_admin: isAdminUser,
            replies: commentsData
              ?.filter(reply => reply.parent_id === comment.id)
              .map(reply => {
                const replyLikeInfo = likeCounts.find(lc => lc.comment_id === reply.id);
                const userHasLikedReply = userLikes.some(ul => ul.comment_id === reply.id);
                const isReplyAdminUser = adminStatuses.some(admin => admin.user_id === reply.user_id);
                
                return {
                  ...reply,
                  user_profile: reply.profiles || undefined,
                  like_count: replyLikeInfo?.like_count || 0,
                  user_has_liked: userHasLikedReply,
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

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setMediaPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim() && !selectedFile) {
      toast({
        title: "Empty Comment",
        description: "Please enter a comment or select a media file.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    let mediaUrl: string | null = null;
    let mediaType: 'image' | 'video' | null = null;
    let mediaThumbnailUrl: string | null = null;

    try {
      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `comment-media/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('lovable-uploads')
          .upload(filePath, selectedFile, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          throw uploadError;
        }

        mediaUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/lovable-uploads/${filePath}`;
        mediaType = selectedFile.type.startsWith('image/') ? 'image' : 'video';

        if (mediaType === 'video') {
          // Generate thumbnail for video (simplified - consider server-side processing)
          mediaThumbnailUrl = '/path/to/default/thumbnail.jpg'; // Replace with actual thumbnail URL
        }
      }

      const { error: commentError } = await supabase
        .from('comments')
        .insert([{
          body: newComment,
          user_id: user!.id,
          page_slug: pageSlug,
          parent_id: replyingTo,
          media_url: mediaUrl,
          media_type: mediaType,
          media_thumbnail_url: mediaThumbnailUrl,
        }]);

      if (commentError) throw commentError;

      toast({
        title: "Comment Posted",
        description: "Your comment has been successfully posted.",
      });

      setNewComment("");
      setSelectedFile(null);
      setMediaPreview(null);
      setReplyingTo(null);
      setReplyText("");
      loadComments();
    } catch (error) {
      console.error("Error submitting comment:", error);
      toast({
        title: "Error Posting Comment",
        description: "There was an error posting your comment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleLike = async (commentId: number) => {
    try {
      const { data: existingLike, error: selectError } = await supabase
        .from('comment_likes')
        .select('*')
        .eq('user_id', user!.id)
        .eq('comment_id', commentId)
        .single();

      if (selectError && (selectError.message as string).includes('No rows found')) {
        const { error: insertError } = await supabase
          .from('comment_likes')
          .insert([{ user_id: user!.id, comment_id: commentId }]);

        if (insertError) throw insertError;

        toast({
          title: "Comment Liked",
          description: "You have liked this comment.",
        });
      } else if (existingLike) {
        const { error: deleteError } = await supabase
          .from('comment_likes')
          .delete()
          .eq('user_id', user!.id)
          .eq('comment_id', commentId);

        if (deleteError) throw deleteError;

        toast({
          title: "Comment Unliked",
          description: "You have unliked this comment.",
        });
      } else {
        console.error("Error selecting existing like:", selectError);
        throw selectError;
      }

      loadComments();
    } catch (error) {
      console.error("Error liking comment:", error);
      toast({
        title: "Error Liking Comment",
        description: "There was an error liking this comment. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleReply = async (commentId: number) => {
    if (!replyText.trim()) {
      toast({
        title: "Empty Reply",
        description: "Please enter a reply.",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error: replyError } = await supabase
        .from('comments')
        .insert([{
          body: replyText,
          user_id: user!.id,
          page_slug: pageSlug,
          parent_id: commentId,
        }]);

      if (replyError) throw replyError;

      toast({
        title: "Reply Posted",
        description: "Your reply has been successfully posted.",
      });

      setReplyingTo(null);
      setReplyText("");
      loadComments();
    } catch (error) {
      console.error("Error submitting reply:", error);
      toast({
        title: "Error Posting Reply",
        description: "There was an error posting your reply. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleAdminDelete = async (commentId: number) => {
    if (!isAdmin) {
      toast({
        title: "Unauthorized",
        description: "You do not have permission to delete comments.",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error: deleteError } = await supabase
        .from('comments')
        .update({ is_hidden: true })
        .eq('id', commentId);

      if (deleteError) throw deleteError;

      toast({
        title: "Comment Deleted",
        description: "The comment has been successfully deleted.",
      });

      loadComments();
    } catch (error) {
      console.error("Error deleting comment:", error);
      toast({
        title: "Error Deleting Comment",
        description: "There was an error deleting this comment. Please try again.",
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
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>Signed in as {user.email}</span>
                </div>
                <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                  <Upload className="w-4 h-4 mr-2" />
                  {uploading ? "Uploading..." : "Media"}
                </Button>
                <Input
                  type="file"
                  accept="image/*, video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  ref={fileInputRef}
                />
                {mediaPreview && (
                  <div className="relative w-24 h-24">
                    {selectedFile?.type.startsWith('image/') ? (
                      <img src={mediaPreview} alt="Media Preview" className="object-cover rounded-md" />
                    ) : (
                      <video src={mediaPreview} controls className="object-cover rounded-md"></video>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-0 right-0 rounded-full"
                      onClick={() => {
                        setSelectedFile(null);
                        setMediaPreview(null);
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
              <Button className="flex items-center gap-2" onClick={handleSubmitComment} disabled={uploading}>
                <Send className="w-4 h-4" />
                Post Comment
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {comments.map((comment) => (
        <Card key={comment.id} className="divine-card">
          <CardHeader className="flex items-center space-x-4">
            <Avatar>
              <AvatarFallback>{getDisplayName(comment).charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col space-y-1">
              <div className="text-sm font-semibold">{getDisplayName(comment)}</div>
              <div className="text-xs text-muted-foreground">
                {formatDate(comment.created_at)}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>{comment.body}</p>
            {comment.media_url && (
              <div>
                {comment.media_type === 'image' ? (
                  <img src={comment.media_url} alt="Comment Media" className="max-w-full h-auto rounded-md" />
                ) : (
                  <video src={comment.media_url} controls className="max-w-full h-auto rounded-md"></video>
                )}
              </div>
            )}
            <div className="flex items-center space-x-2 text-sm">
              <Button variant="ghost" size="sm" onClick={() => handleLike(comment.id)}>
                <Heart className="h-4 w-4 mr-1" />
                <span>{comment.like_count || 0} Likes</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setReplyingTo(comment.id)}>
                <Reply className="h-4 w-4 mr-1" />
                Reply
              </Button>
              {isAdmin && (
                <Button variant="ghost" size="sm" onClick={() => handleAdminDelete(comment.id)}>
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </Button>
              )}
            </div>
            {replyingTo === comment.id && (
              <div className="mt-4 space-y-2">
                <Textarea
                  placeholder="Write your reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="min-h-[80px] resize-none"
                />
                <div className="flex justify-end">
                  <Button variant="outline" size="sm" onClick={() => setReplyingTo(null)}>
                    Cancel
                  </Button>
                  <Button className="ml-2" size="sm" onClick={() => handleReply(comment.id)}>
                    Post Reply
                  </Button>
                </div>
              </div>
            )}
            {comment.replies && comment.replies.length > 0 && (
              <div className="mt-4 ml-4 space-y-4">
                {comment.replies.map((reply) => (
                  <Card key={reply.id} className="divine-card">
                    <CardHeader className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarFallback>{getDisplayName(reply).charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col space-y-1">
                        <div className="text-sm font-semibold">{getDisplayName(reply)}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatDate(reply.created_at)}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p>{reply.body}</p>
                      {reply.media_url && (
                        <div>
                          {reply.media_type === 'image' ? (
                            <img src={reply.media_url} alt="Reply Media" className="max-w-full h-auto rounded-md" />
                          ) : (
                            <video src={reply.media_url} controls className="max-w-full h-auto rounded-md"></video>
                          )}
                        </div>
                      )}
                      <div className="flex items-center space-x-2 text-sm">
                        <Button variant="ghost" size="sm" onClick={() => handleLike(reply.id)}>
                          <Heart className="h-4 w-4 mr-1" />
                          <span>{reply.like_count || 0} Likes</span>
                        </Button>
                        {isAdmin && (
                          <Button variant="ghost" size="sm" onClick={() => handleAdminDelete(reply.id)}>
                            <Trash2 className="h-4 w-4 mr-1" />
                            Delete
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
