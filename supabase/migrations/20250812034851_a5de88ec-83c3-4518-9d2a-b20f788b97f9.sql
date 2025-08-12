-- Create the update_updated_at_column function first
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create user roles enum and table for admin system
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- Create user_roles table
CREATE TABLE public.user_roles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL DEFAULT 'user',
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check user roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT public.has_role(_user_id, 'admin')
$$;

-- RLS policies for user_roles
CREATE POLICY "Users can view all roles"
ON public.user_roles
FOR SELECT
USING (true);

CREATE POLICY "Only admins can manage roles"
ON public.user_roles
FOR ALL
USING (public.is_admin(auth.uid()))
WITH CHECK (public.is_admin(auth.uid()));

-- Add media support to comments table
ALTER TABLE public.comments 
ADD COLUMN media_url text,
ADD COLUMN media_type text CHECK (media_type IN ('image', 'video')),
ADD COLUMN media_thumbnail_url text;

-- Update comments policies to allow admins to delete any comment
DROP POLICY IF EXISTS "comments_delete_own" ON public.comments;

CREATE POLICY "comments_delete_own_or_admin"
ON public.comments
FOR DELETE
USING (
  auth.uid() = user_id OR 
  public.is_admin(auth.uid())
);

-- Add admin display name function
CREATE OR REPLACE FUNCTION public.get_display_name_for_comment(user_id uuid)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT CASE 
    WHEN public.is_admin(user_id) THEN 'Theology Hub'
    ELSE COALESCE(
      p.first_name || ' ' || p.last_name,
      p.first_name,
      'Anonymous User'
    )
  END
  FROM public.profiles p
  WHERE p.id = user_id
$$;

-- Create storage bucket for comment media
INSERT INTO storage.buckets (id, name, public) 
VALUES ('comment-media', 'comment-media', true);

-- Storage policies for comment media
CREATE POLICY "Comment media is publicly accessible"
ON storage.objects
FOR SELECT
USING (bucket_id = 'comment-media');

CREATE POLICY "Authenticated users can upload comment media"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'comment-media' AND 
  auth.role() = 'authenticated'
);

CREATE POLICY "Users can update their own comment media"
ON storage.objects
FOR UPDATE
USING (
  bucket_id = 'comment-media' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own comment media or admins can delete any"
ON storage.objects
FOR DELETE
USING (
  bucket_id = 'comment-media' AND 
  (auth.uid()::text = (storage.foldername(name))[1] OR public.is_admin(auth.uid()))
);

-- Update timestamp function for user_roles
CREATE TRIGGER update_user_roles_updated_at
BEFORE UPDATE ON public.user_roles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();