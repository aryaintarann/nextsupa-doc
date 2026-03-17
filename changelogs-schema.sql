-- Table Definition
CREATE TABLE public.changelogs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  version text NOT NULL,
  content text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.changelogs ENABLE ROW LEVEL SECURITY;

-- 1. Create a policy that allows anyone to read (SELECT) the changelogs
CREATE POLICY "Enable read access for all users" ON public.changelogs
  FOR SELECT
  USING (true);

-- 2. Create a policy that only allows authenticated users to insert changelogs
CREATE POLICY "Enable insert for authenticated users only" ON public.changelogs
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- 3. Create a policy for updating (if needed later)
CREATE POLICY "Enable update for authenticated users only" ON public.changelogs
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 4. Create a policy for deleting (if needed later)
CREATE POLICY "Enable delete for authenticated users only" ON public.changelogs
  FOR DELETE
  USING (auth.role() = 'authenticated');
