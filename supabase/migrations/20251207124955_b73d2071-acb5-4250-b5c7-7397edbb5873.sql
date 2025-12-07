-- Create a table for user inventory
CREATE TABLE public.user_inventory (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  ingredient TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.user_inventory ENABLE ROW LEVEL SECURITY;

-- Create policies for user access
CREATE POLICY "Users can view own inventory" 
ON public.user_inventory 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own inventory" 
ON public.user_inventory 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own inventory" 
ON public.user_inventory 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX idx_user_inventory_user_id ON public.user_inventory(user_id);